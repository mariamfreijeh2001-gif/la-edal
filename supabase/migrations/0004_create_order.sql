-- Atomic order creation: reserves stock for every line and inserts the order,
-- its items and the payment record in one transaction. Raises on insufficient
-- stock so nothing is partially written.
create or replace function public.create_order(p_order jsonb, p_items jsonb, p_payment jsonb)
returns void language plpgsql security definer set search_path = public as $$
declare
  item jsonb;
  updated int;
begin
  for item in select * from jsonb_array_elements(p_items) loop
    update public.product_variants
       set stock = stock - (item->>'quantity')::int
     where id = item->>'variant_id' and stock >= (item->>'quantity')::int;
    get diagnostics updated = row_count;
    if updated <> 1 then
      raise exception 'OUT_OF_STOCK:%', item->>'sku';
    end if;
    insert into public.inventory_movements (variant_id, delta, reason, order_id)
    values (item->>'variant_id', -((item->>'quantity')::int), 'order', p_order->>'id');
  end loop;

  insert into public.orders (id, number, email, locale, status, payment_status, payment_method, shipping_address,
    shipping_method_id, shipping_method_name, subtotal, shipping_fee, total, is_test, notes, timeline)
  values (p_order->>'id', p_order->>'number', p_order->>'email', p_order->>'locale',
    (p_order->>'status')::order_status, (p_order->>'payment_status')::payment_status,
    (p_order->>'payment_method')::payment_method_type, p_order->'shipping_address',
    p_order->>'shipping_method_id', p_order->'shipping_method_name',
    (p_order->>'subtotal')::numeric, (p_order->>'shipping_fee')::numeric, (p_order->>'total')::numeric,
    (p_order->>'is_test')::boolean, p_order->>'notes', p_order->'timeline');

  insert into public.order_items (id, order_id, product_id, variant_id, sku, slug, name, color_name, size, quantity, unit_price, line_total, image)
  select i->>'id', p_order->>'id', i->>'product_id', i->>'variant_id', i->>'sku', i->>'slug', i->'name', i->'color_name',
         i->>'size', (i->>'quantity')::int, (i->>'unit_price')::numeric, (i->>'line_total')::numeric, i->>'image'
  from jsonb_array_elements(p_items) as i;

  insert into public.payments (order_id, provider, method, status, amount)
  values (p_order->>'id', p_payment->>'provider', (p_payment->>'method')::payment_method_type,
          (p_payment->>'status')::payment_status, (p_payment->>'amount')::numeric);
end; $$;
