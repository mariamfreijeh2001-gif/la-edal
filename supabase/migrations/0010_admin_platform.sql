-- The administration platform (2 December 2026): the order pipeline with
-- dispatch and refund records, inventory movements with reasons and balances,
-- discount codes, the audit log, the notification log, durable rate limits,
-- and atomic functions for every write that touches stock or money.

-- ── Roles ──────────────────────────────────────────────────────────────────
create or replace function public.is_admin() returns boolean language sql stable security definer set search_path = public as $$
  select exists (select 1 from public.profiles where id = auth.uid() and role in ('owner', 'admin', 'staff'));
$$;

-- ── Orders: dispatch, refund, cancellation and discount records ────────────
alter table public.orders
  add column if not exists courier text,
  add column if not exists tracking_number text,
  add column if not exists tracking_url text,
  add column if not exists shipped_at timestamptz,
  add column if not exists delivered_at timestamptz,
  add column if not exists refund_reference text,
  add column if not exists refund_amount numeric(10,2),
  add column if not exists refunded_at timestamptz,
  add column if not exists cancel_reason text,
  add column if not exists discount_code text,
  add column if not exists discount_amount numeric(10,2) not null default 0,
  add column if not exists discount jsonb;
alter table public.orders alter column is_test set default false;
create index if not exists orders_payment_status_idx on public.orders (payment_status);
create index if not exists orders_is_test_idx on public.orders (is_test);

-- ── Inventory movements: who, why, and the balance afterwards ──────────────
alter table public.inventory_movements
  add column if not exists note text,
  add column if not exists actor text,
  add column if not exists balance_after int;
create index if not exists inventory_movements_variant_idx on public.inventory_movements (variant_id, created_at desc);
create index if not exists inventory_movements_created_idx on public.inventory_movements (created_at desc);

-- ── Discount codes ─────────────────────────────────────────────────────────
create table if not exists public.discount_codes (
  id text primary key,
  code text not null unique,
  type text not null check (type in ('percent', 'fixed', 'free_shipping')),
  value numeric(10,2) not null default 0 check (value >= 0),
  min_subtotal numeric(10,2),
  starts_at timestamptz,
  ends_at timestamptz,
  usage_limit int check (usage_limit is null or usage_limit >= 0),
  used_count int not null default 0,
  active boolean not null default true,
  note text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create trigger discount_codes_touch before update on public.discount_codes for each row execute function public.touch_updated_at();

-- ── Audit log: every change an administrator makes ─────────────────────────
create table if not exists public.admin_audit_log (
  id text primary key,
  actor_id text not null,
  actor_name text not null,
  action text not null,
  entity_type text not null,
  entity_id text not null,
  summary text not null,
  data jsonb,
  created_at timestamptz not null default now()
);
create index if not exists admin_audit_log_created_idx on public.admin_audit_log (created_at desc);
create index if not exists admin_audit_log_entity_idx on public.admin_audit_log (entity_type, entity_id);

-- ── Notification log: which emails went out, and whether they arrived ──────
create table if not exists public.notification_log (
  id text primary key,
  kind text not null,
  recipient text not null,
  subject text not null,
  status text not null check (status in ('sent', 'skipped', 'failed')),
  provider_id text,
  error text,
  order_id text references public.orders (id) on delete set null,
  created_at timestamptz not null default now()
);
create index if not exists notification_log_order_idx on public.notification_log (order_id);
create index if not exists notification_log_created_idx on public.notification_log (created_at desc);

-- ── Durable rate limits (checkout, forms, admin login) ─────────────────────
create table if not exists public.rate_limits (
  key text primary key,
  count int not null default 0,
  reset_at timestamptz not null
);

create or replace function public.hit_rate_limit(p_key text, p_max int, p_window_seconds int)
returns boolean language plpgsql security definer set search_path = public as $$
declare
  v_count int;
begin
  insert into public.rate_limits (key, count, reset_at)
  values (p_key, 1, now() + make_interval(secs => p_window_seconds))
  on conflict (key) do update
    set count = case when public.rate_limits.reset_at < now() then 1 else public.rate_limits.count + 1 end,
        reset_at = case when public.rate_limits.reset_at < now() then now() + make_interval(secs => p_window_seconds) else public.rate_limits.reset_at end
  returning count into v_count;
  -- Keep the table small: drop windows that closed more than a day ago, now and then.
  if random() < 0.01 then delete from public.rate_limits where reset_at < now() - interval '1 day'; end if;
  return v_count <= p_max;
end; $$;

-- ── Stock adjustments: one function for every change, with the balance recorded ──
create or replace function public.adjust_stock(p_variant_id text, p_delta int, p_reason text, p_note text default null, p_actor text default null, p_order_id text default null)
returns int language plpgsql security definer set search_path = public as $$
declare
  v_balance int;
begin
  update public.product_variants
     set stock = stock + p_delta
   where id = p_variant_id and stock + p_delta >= 0
  returning stock into v_balance;
  if v_balance is null then
    raise exception 'OUT_OF_STOCK:%', p_variant_id;
  end if;
  insert into public.inventory_movements (variant_id, delta, reason, order_id, note, actor, balance_after)
  values (p_variant_id, p_delta, p_reason, p_order_id, p_note, p_actor, v_balance);
  return v_balance;
end; $$;

-- reserve_stock stays for compatibility and now records the balance too (its return type changes, so it is dropped first).
drop function if exists public.reserve_stock(text, int, text);
create function public.reserve_stock(p_variant_id text, p_quantity int, p_order_id text)
returns void language plpgsql security definer set search_path = public as $$
begin
  perform public.adjust_stock(p_variant_id, -p_quantity, case when p_quantity < 0 then 'restock' else 'order' end, null, null, p_order_id);
end; $$;

-- ── Order creation: stock, discount usage, order, items and payment in one transaction ──
create or replace function public.create_order(p_order jsonb, p_items jsonb, p_payment jsonb)
returns void language plpgsql security definer set search_path = public as $$
declare
  item jsonb;
  updated int;
  v_balance int;
begin
  for item in select * from jsonb_array_elements(p_items) loop
    update public.product_variants
       set stock = stock - (item->>'quantity')::int
     where id = item->>'variant_id' and stock >= (item->>'quantity')::int
    returning stock into v_balance;
    get diagnostics updated = row_count;
    if updated <> 1 then
      raise exception 'OUT_OF_STOCK:%', item->>'sku';
    end if;
    insert into public.inventory_movements (variant_id, delta, reason, order_id, balance_after)
    values (item->>'variant_id', -((item->>'quantity')::int), 'order', p_order->>'id', v_balance);
  end loop;

  if coalesce(p_order->>'discount_code', '') <> '' then
    update public.discount_codes
       set used_count = used_count + 1
     where code = upper(p_order->>'discount_code') and active
       and (usage_limit is null or used_count < usage_limit)
       and (starts_at is null or starts_at <= now())
       and (ends_at is null or ends_at >= now());
    get diagnostics updated = row_count;
    if updated <> 1 then
      raise exception 'DISCOUNT_INVALID:%', p_order->>'discount_code';
    end if;
  end if;

  insert into public.orders (id, number, email, locale, status, payment_status, payment_method, shipping_address,
    shipping_method_id, shipping_method_name, subtotal, shipping_fee, discount_code, discount_amount, discount, total,
    is_test, notes, gift_note, timeline)
  values (p_order->>'id', p_order->>'number', p_order->>'email', p_order->>'locale',
    (p_order->>'status')::order_status, (p_order->>'payment_status')::payment_status,
    (p_order->>'payment_method')::payment_method_type, p_order->'shipping_address',
    p_order->>'shipping_method_id', p_order->'shipping_method_name',
    (p_order->>'subtotal')::numeric, (p_order->>'shipping_fee')::numeric,
    nullif(p_order->>'discount_code', ''), coalesce((p_order->>'discount_amount')::numeric, 0), p_order->'discount',
    (p_order->>'total')::numeric, (p_order->>'is_test')::boolean, p_order->>'notes', p_order->>'gift_note', p_order->'timeline');

  insert into public.order_items (id, order_id, product_id, variant_id, sku, slug, name, color_name, size, quantity, unit_price, line_total, image)
  select i->>'id', p_order->>'id', i->>'product_id', i->>'variant_id', i->>'sku', i->>'slug', i->'name', i->'color_name',
         i->>'size', (i->>'quantity')::int, (i->>'unit_price')::numeric, (i->>'line_total')::numeric, i->>'image'
  from jsonb_array_elements(p_items) as i;

  insert into public.payments (order_id, provider, method, status, amount)
  values (p_order->>'id', p_payment->>'provider', (p_payment->>'method')::payment_method_type,
          (p_payment->>'status')::payment_status, (p_payment->>'amount')::numeric);
end; $$;

-- ── Order status changes: the pipeline enforced, stock returned once, fields and timeline written together ──
create or replace function public.update_order_status(p_order_id text, p_status order_status, p_note text, p_fields jsonb, p_actor text)
returns void language plpgsql security definer set search_path = public as $$
declare
  v_order public.orders%rowtype;
  v_allowed boolean;
  v_restock boolean;
  item record;
  v_entry jsonb;
  v_payment payment_status;
begin
  select * into v_order from public.orders where id = p_order_id for update;
  if not found then raise exception 'ORDER_NOT_FOUND'; end if;

  if p_status is not null and p_status <> v_order.status then
    v_allowed := case v_order.status
      when 'pending' then p_status in ('confirmed', 'processing', 'cancelled')
      when 'confirmed' then p_status in ('processing', 'shipped', 'cancelled', 'refunded')
      when 'processing' then p_status in ('shipped', 'cancelled', 'refunded')
      when 'shipped' then p_status in ('delivered', 'refunded')
      when 'delivered' then p_status in ('refunded')
      when 'cancelled' then p_status in ('refunded')
      else false end;
    if not v_allowed then raise exception 'TRANSITION_NOT_ALLOWED:%->%', v_order.status, p_status; end if;

    v_restock := p_status in ('cancelled', 'refunded')
      and v_order.status not in ('shipped', 'delivered')
      and not exists (select 1 from jsonb_array_elements(v_order.timeline) t where t->>'status' in ('cancelled', 'refunded'));
    if v_restock then
      for item in select variant_id, quantity from public.order_items where order_id = p_order_id loop
        perform public.adjust_stock(item.variant_id, item.quantity, 'restock', 'Order ' || v_order.number || ' ' || p_status::text, p_actor, p_order_id);
      end loop;
    end if;

    v_entry := jsonb_build_object('at', to_char(now() at time zone 'utc', 'YYYY-MM-DD"T"HH24:MI:SS.MS"Z"'), 'status', p_status::text, 'by', p_actor);
    if coalesce(p_note, '') <> '' then v_entry := v_entry || jsonb_build_object('note', p_note); end if;
  elsif coalesce(p_note, '') <> '' then
    v_entry := jsonb_build_object('at', to_char(now() at time zone 'utc', 'YYYY-MM-DD"T"HH24:MI:SS.MS"Z"'), 'status', 'note', 'note', p_note, 'by', p_actor);
  end if;

  if p_fields ? 'payment_status' and coalesce(p_fields->>'payment_status', '') <> '' then
    v_payment := (p_fields->>'payment_status')::payment_status;
  end if;

  update public.orders set
    status = coalesce(p_status, status),
    payment_status = coalesce(v_payment, payment_status),
    courier = coalesce(nullif(p_fields->>'courier', ''), courier),
    tracking_number = coalesce(nullif(p_fields->>'tracking_number', ''), tracking_number),
    tracking_url = coalesce(nullif(p_fields->>'tracking_url', ''), tracking_url),
    shipped_at = case when p_status = 'shipped' then coalesce(shipped_at, now()) else shipped_at end,
    delivered_at = case when p_status = 'delivered' then coalesce(delivered_at, now()) else delivered_at end,
    refund_reference = coalesce(nullif(p_fields->>'refund_reference', ''), refund_reference),
    refund_amount = coalesce((nullif(p_fields->>'refund_amount', ''))::numeric, refund_amount),
    refunded_at = case when p_status = 'refunded' then coalesce(refunded_at, now()) else refunded_at end,
    cancel_reason = coalesce(nullif(p_fields->>'cancel_reason', ''), cancel_reason),
    timeline = case when v_entry is null then timeline else timeline || jsonb_build_array(v_entry) end,
    updated_at = now()
  where id = p_order_id;
end; $$;

-- ── Product upsert: stock is never overwritten by the product form (inventory has its own ledger) ──
create or replace function public.upsert_product(p_product jsonb, p_variants jsonb, p_images jsonb)
returns void language plpgsql security definer set search_path = public as $$
declare
  v_id text := p_product->>'id';
  keep text[];
begin
  insert into public.products (id, sku, slug, name, description, details, category_id, price, compare_at_price, currency,
    color_slug, color_name, color_hex, colorways, featured, new_arrival, status, seo_title, seo_description)
  values (v_id, p_product->>'sku', p_product->>'slug', p_product->'name', p_product->'description', coalesce(p_product->'details', '[]'::jsonb),
    p_product->>'category_id', (p_product->>'price')::numeric, (p_product->>'compare_at_price')::numeric, coalesce(p_product->>'currency', 'QAR'),
    p_product->>'color_slug', p_product->'color_name', p_product->>'color_hex', coalesce(p_product->'colorways', '[]'::jsonb),
    coalesce((p_product->>'featured')::boolean, false), coalesce((p_product->>'new_arrival')::boolean, false),
    (p_product->>'status')::product_status, p_product->'seo_title', p_product->'seo_description')
  on conflict (id) do update set
    sku = excluded.sku, slug = excluded.slug, name = excluded.name, description = excluded.description, details = excluded.details,
    category_id = excluded.category_id, price = excluded.price, compare_at_price = excluded.compare_at_price,
    color_slug = excluded.color_slug, color_name = excluded.color_name, color_hex = excluded.color_hex, colorways = excluded.colorways,
    featured = excluded.featured, new_arrival = excluded.new_arrival, status = excluded.status,
    seo_title = excluded.seo_title, seo_description = excluded.seo_description, updated_at = now();

  select coalesce(array_agg(v->>'id'), '{}') into keep from jsonb_array_elements(p_variants) as v;

  delete from public.product_variants pv
   where pv.product_id = v_id and not (pv.id = any(keep))
     and not exists (select 1 from public.order_items oi where oi.variant_id = pv.id);
  update public.product_variants pv set stock = 0
   where pv.product_id = v_id and not (pv.id = any(keep));

  insert into public.product_variants (id, product_id, sku, color_slug, size, stock)
  select v->>'id', v_id, v->>'sku', v->>'color_slug', v->>'size', coalesce((v->>'stock')::int, 0)
    from jsonb_array_elements(p_variants) as v
  on conflict (id) do update set sku = excluded.sku, color_slug = excluded.color_slug, size = excluded.size;

  -- Opening stock of brand-new variants goes into the ledger.
  insert into public.inventory_movements (variant_id, delta, reason, note, balance_after)
  select v->>'id', (v->>'stock')::int, 'received', 'Opening stock', (v->>'stock')::int
    from jsonb_array_elements(p_variants) as v
   where coalesce((v->>'stock')::int, 0) > 0
     and not exists (select 1 from public.inventory_movements m where m.variant_id = v->>'id');

  delete from public.product_images where product_id = v_id;
  insert into public.product_images (id, product_id, url, alt, kind, sort_order)
  select i->>'id', v_id, i->>'url', i->'alt', i->>'kind', (i->>'sort_order')::int
    from jsonb_array_elements(p_images) as i;
end;
$$;

-- ── Collections: membership replaced in one statement ──────────────────────
create or replace function public.set_collection_products(p_collection_id text, p_product_ids jsonb)
returns void language plpgsql security definer set search_path = public as $$
begin
  delete from public.collection_products where collection_id = p_collection_id;
  insert into public.collection_products (collection_id, product_id)
  select p_collection_id, x from jsonb_array_elements_text(p_product_ids) as x
  on conflict do nothing;
end; $$;

-- ── Row-level security and privileges ──────────────────────────────────────
alter table public.discount_codes enable row level security;
alter table public.admin_audit_log enable row level security;
alter table public.notification_log enable row level security;
alter table public.rate_limits enable row level security;
create policy "discounts: admin all" on public.discount_codes for all using (public.is_admin()) with check (public.is_admin());
create policy "audit: admin read" on public.admin_audit_log for select using (public.is_admin());
create policy "notifications: admin read" on public.notification_log for select using (public.is_admin());
-- rate_limits: no policies; only the service role reaches it.

revoke execute on function public.hit_rate_limit(text, int, int) from public, anon, authenticated;
revoke execute on function public.adjust_stock(text, int, text, text, text, text) from public, anon, authenticated;
revoke execute on function public.update_order_status(text, order_status, text, jsonb, text) from public, anon, authenticated;
revoke execute on function public.set_collection_products(text, jsonb) from public, anon, authenticated;
grant execute on function public.hit_rate_limit(text, int, int) to service_role;
grant execute on function public.adjust_stock(text, int, text, text, text, text) to service_role;
grant execute on function public.update_order_status(text, order_status, text, jsonb, text) to service_role;
grant execute on function public.set_collection_products(text, jsonb) to service_role;
grant execute on function public.create_order(jsonb, jsonb, jsonb) to service_role;
grant execute on function public.upsert_product(jsonb, jsonb, jsonb) to service_role;
