-- Row Level Security. The storefront reads public catalogue data with the
-- anon key; all writes that touch money or stock go through server code using
-- the service role, which bypasses RLS. Admin users are profiles with role = 'admin'.

alter table public.profiles enable row level security;
alter table public.categories enable row level security;
alter table public.collections enable row level security;
alter table public.products enable row level security;
alter table public.product_variants enable row level security;
alter table public.product_images enable row level security;
alter table public.collection_products enable row level security;
alter table public.addresses enable row level security;
alter table public.carts enable row level security;
alter table public.cart_items enable row level security;
alter table public.wishlists enable row level security;
alter table public.wishlist_items enable row level security;
alter table public.orders enable row level security;
alter table public.order_items enable row level security;
alter table public.payments enable row level security;
alter table public.inventory_movements enable row level security;
alter table public.newsletter_subscribers enable row level security;
alter table public.contact_enquiries enable row level security;
alter table public.site_settings enable row level security;
alter table public.site_content enable row level security;

-- Profiles
create policy "profiles: own read" on public.profiles for select using (auth.uid() = id or public.is_admin());
create policy "profiles: own update" on public.profiles for update using (auth.uid() = id) with check (auth.uid() = id and role = (select role from public.profiles where id = auth.uid()));

-- Public catalogue (active only for anonymous and customers; admins see all)
create policy "categories: public read" on public.categories for select using (is_active or public.is_admin());
create policy "collections: public read" on public.collections for select using (is_active or public.is_admin());
create policy "products: public read" on public.products for select using (status = 'active' or public.is_admin());
create policy "variants: public read" on public.product_variants for select using (
  exists (select 1 from public.products p where p.id = product_id and (p.status = 'active' or public.is_admin()))
);
create policy "images: public read" on public.product_images for select using (
  exists (select 1 from public.products p where p.id = product_id and (p.status = 'active' or public.is_admin()))
);
create policy "collection_products: public read" on public.collection_products for select using (true);

-- Admin writes on catalogue
create policy "categories: admin write" on public.categories for all using (public.is_admin()) with check (public.is_admin());
create policy "collections: admin write" on public.collections for all using (public.is_admin()) with check (public.is_admin());
create policy "products: admin write" on public.products for all using (public.is_admin()) with check (public.is_admin());
create policy "variants: admin write" on public.product_variants for all using (public.is_admin()) with check (public.is_admin());
create policy "images: admin write" on public.product_images for all using (public.is_admin()) with check (public.is_admin());
create policy "collection_products: admin write" on public.collection_products for all using (public.is_admin()) with check (public.is_admin());

-- Customer-owned data
create policy "addresses: own" on public.addresses for all using (profile_id = auth.uid() or public.is_admin()) with check (profile_id = auth.uid() or public.is_admin());
create policy "carts: own" on public.carts for all using (profile_id = auth.uid() or public.is_admin()) with check (profile_id = auth.uid() or public.is_admin());
create policy "cart_items: own" on public.cart_items for all using (
  exists (select 1 from public.carts c where c.id = cart_id and (c.profile_id = auth.uid() or public.is_admin()))
) with check (
  exists (select 1 from public.carts c where c.id = cart_id and (c.profile_id = auth.uid() or public.is_admin()))
);
create policy "wishlists: own" on public.wishlists for all using (profile_id = auth.uid() or public.is_admin()) with check (profile_id = auth.uid() or public.is_admin());
create policy "wishlist_items: own" on public.wishlist_items for all using (
  exists (select 1 from public.wishlists w where w.id = wishlist_id and (w.profile_id = auth.uid() or public.is_admin()))
) with check (
  exists (select 1 from public.wishlists w where w.id = wishlist_id and (w.profile_id = auth.uid() or public.is_admin()))
);

-- Orders: customers read their own; only the service role creates them (server-side price validation).
create policy "orders: own read" on public.orders for select using (profile_id = auth.uid() or public.is_admin());
create policy "orders: admin update" on public.orders for update using (public.is_admin()) with check (public.is_admin());
create policy "order_items: own read" on public.order_items for select using (
  exists (select 1 from public.orders o where o.id = order_id and (o.profile_id = auth.uid() or public.is_admin()))
);
create policy "payments: admin read" on public.payments for select using (public.is_admin());
create policy "inventory: admin read" on public.inventory_movements for select using (public.is_admin());

-- Newsletter and enquiries: anyone may insert (through server actions), admins read.
create policy "newsletter: insert" on public.newsletter_subscribers for insert with check (true);
create policy "newsletter: admin read" on public.newsletter_subscribers for select using (public.is_admin());
create policy "enquiries: insert" on public.contact_enquiries for insert with check (true);
create policy "enquiries: admin" on public.contact_enquiries for all using (public.is_admin()) with check (public.is_admin());

-- Settings and content: public read, admin write.
create policy "settings: public read" on public.site_settings for select using (true);
create policy "settings: admin write" on public.site_settings for all using (public.is_admin()) with check (public.is_admin());
create policy "content: public read" on public.site_content for select using (true);
create policy "content: admin write" on public.site_content for all using (public.is_admin()) with check (public.is_admin());

-- Storage bucket for product photography (public read, admin write).
insert into storage.buckets (id, name, public) values ('products', 'products', true) on conflict (id) do nothing;
create policy "product images: public read" on storage.objects for select using (bucket_id = 'products');
create policy "product images: admin write" on storage.objects for all using (bucket_id = 'products' and public.is_admin()) with check (bucket_id = 'products' and public.is_admin());
