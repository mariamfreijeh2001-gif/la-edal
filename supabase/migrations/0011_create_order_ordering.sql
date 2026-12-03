-- create_order wrote each stock movement (which references the order) before the
-- order row existed, so the foreign key refused every live checkout. The order
-- is now inserted first; stock, movements, items and payment follow in the same
-- transaction, so a failure anywhere still writes nothing.
create or replace function public.create_order(p_order jsonb, p_items jsonb, p_payment jsonb)
returns void language plpgsql security definer set search_path = public as $$
declare
  item jsonb;
  updated int;
  v_balance int;
begin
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

  insert into public.order_items (id, order_id, product_id, variant_id, sku, slug, name, color_name, size, quantity, unit_price, line_total, image)
  select i->>'id', p_order->>'id', i->>'product_id', i->>'variant_id', i->>'sku', i->>'slug', i->'name', i->'color_name',
         i->>'size', (i->>'quantity')::int, (i->>'unit_price')::numeric, (i->>'line_total')::numeric, i->>'image'
  from jsonb_array_elements(p_items) as i;

  insert into public.payments (order_id, provider, method, status, amount)
  values (p_order->>'id', p_payment->>'provider', (p_payment->>'method')::payment_method_type,
          (p_payment->>'status')::payment_status, (p_payment->>'amount')::numeric);
end; $$;
grant execute on function public.create_order(jsonb, jsonb, jsonb) to service_role;
