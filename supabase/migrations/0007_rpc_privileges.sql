-- Order and stock functions run with SECURITY DEFINER and must only be callable
-- by the server (service role). Supabase grants EXECUTE on public functions to
-- anon/authenticated by default, which would let a browser holding the anon key
-- reserve stock or insert orders directly.
revoke execute on function public.reserve_stock(text, int, text) from public, anon, authenticated;
revoke execute on function public.create_order(jsonb, jsonb, jsonb) from public, anon, authenticated;
grant execute on function public.reserve_stock(text, int, text) to service_role;
grant execute on function public.create_order(jsonb, jsonb, jsonb) to service_role;
alter default privileges in schema public revoke execute on functions from public;

-- Newsletter sign-ups and enquiries are written by server actions with the
-- service role; anonymous clients do not need insert rights.
drop policy if exists "newsletter: insert" on public.newsletter_subscribers;
drop policy if exists "enquiries: insert" on public.contact_enquiries;

-- Settings, content and collection membership are read by the server with the
-- service role; anonymous clients do not need them (settings hold business data).
drop policy if exists "settings: public read" on public.site_settings;
drop policy if exists "content: public read" on public.site_content;
drop policy if exists "collection_products: public read" on public.collection_products;
create policy "collection_products: public read of active products" on public.collection_products for select
  using (exists (select 1 from public.products p where p.id = product_id and p.status = 'active') or public.is_admin());
