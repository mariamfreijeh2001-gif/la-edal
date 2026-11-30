-- Atomic product save for the admin: product row, variants and images in one
-- transaction. Variants that were removed in the admin but are referenced by
-- past orders are kept (stock set to 0) rather than deleted, so order history
-- never loses its foreign keys. Server-only (service role), like create_order.
create or replace function public.upsert_product(p_product jsonb, p_variants jsonb, p_images jsonb)
returns void
language plpgsql
security definer
set search_path = public
as $$
declare
  v_id text := p_product->>'id';
  keep text[];
begin
  insert into public.products (id, sku, slug, name, description, details, category_id, price, compare_at_price,
    color_slug, color_name, color_hex, colorways, featured, new_arrival, status, seo_title, seo_description, updated_at)
  values (v_id, p_product->>'sku', p_product->>'slug', p_product->'name', p_product->'description', p_product->'details',
    p_product->>'category_id', (p_product->>'price')::numeric, nullif(p_product->>'compare_at_price', '')::numeric,
    p_product->>'color_slug', p_product->'color_name', p_product->>'color_hex', p_product->'colorways',
    (p_product->>'featured')::boolean, (p_product->>'new_arrival')::boolean, (p_product->>'status')::product_status,
    p_product->'seo_title', p_product->'seo_description', now())
  on conflict (id) do update set
    sku = excluded.sku, slug = excluded.slug, name = excluded.name, description = excluded.description, details = excluded.details,
    category_id = excluded.category_id, price = excluded.price, compare_at_price = excluded.compare_at_price,
    color_slug = excluded.color_slug, color_name = excluded.color_name, color_hex = excluded.color_hex, colorways = excluded.colorways,
    featured = excluded.featured, new_arrival = excluded.new_arrival, status = excluded.status,
    seo_title = excluded.seo_title, seo_description = excluded.seo_description, updated_at = now();

  select coalesce(array_agg(v->>'id'), '{}') into keep from jsonb_array_elements(p_variants) as v;

  -- Removed variants: delete when unreferenced, otherwise retire with zero stock.
  delete from public.product_variants pv
   where pv.product_id = v_id and not (pv.id = any(keep))
     and not exists (select 1 from public.order_items oi where oi.variant_id = pv.id);
  update public.product_variants pv set stock = 0
   where pv.product_id = v_id and not (pv.id = any(keep));

  insert into public.product_variants (id, product_id, sku, color_slug, size, stock)
  select v->>'id', v_id, v->>'sku', v->>'color_slug', v->>'size', (v->>'stock')::int
    from jsonb_array_elements(p_variants) as v
  on conflict (id) do update set sku = excluded.sku, color_slug = excluded.color_slug, size = excluded.size, stock = excluded.stock;

  delete from public.product_images where product_id = v_id;
  insert into public.product_images (id, product_id, url, alt, kind, sort_order)
  select i->>'id', v_id, i->>'url', i->'alt', i->>'kind', (i->>'sort_order')::int
    from jsonb_array_elements(p_images) as i;
end;
$$;

revoke execute on function public.upsert_product(jsonb, jsonb, jsonb) from public, anon, authenticated;
grant execute on function public.upsert_product(jsonb, jsonb, jsonb) to service_role;
