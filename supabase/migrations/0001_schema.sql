-- LA EDEL — core commerce schema
-- Localised text is stored as jsonb {"en": "...", "ar": "..."} so every
-- translatable field travels with its record.

create extension if not exists "pgcrypto";

create type product_status as enum ('active', 'draft', 'archived');
create type order_status as enum ('pending', 'confirmed', 'processing', 'shipped', 'delivered', 'cancelled', 'refunded');
create type payment_status as enum ('unpaid', 'test', 'authorised', 'paid', 'refunded', 'failed');
create type payment_method_type as enum ('cod', 'card', 'wallet');
create type enquiry_status as enum ('new', 'read', 'replied', 'closed');
create type app_role as enum ('customer', 'admin');

-- Profiles mirror auth.users and carry the role used by RLS.
create table public.profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  email text not null,
  full_name text,
  phone text,
  locale text not null default 'en' check (locale in ('en', 'ar')),
  role app_role not null default 'customer',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create or replace function public.handle_new_user()
returns trigger language plpgsql security definer set search_path = public as $$
begin
  insert into public.profiles (id, email, full_name)
  values (new.id, new.email, coalesce(new.raw_user_meta_data ->> 'full_name', ''));
  return new;
end; $$;

create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();

create or replace function public.is_admin()
returns boolean language sql stable security definer set search_path = public as $$
  select exists (select 1 from public.profiles where id = auth.uid() and role = 'admin');
$$;

create table public.categories (
  id text primary key,
  slug text not null unique,
  kind text not null default 'dresses',
  name jsonb not null,
  description jsonb not null default '{}'::jsonb,
  image text,
  sort_order int not null default 0,
  is_active boolean not null default true
);

create table public.collections (
  id text primary key,
  slug text not null unique,
  name jsonb not null,
  description jsonb not null default '{}'::jsonb,
  image text,
  is_active boolean not null default true
);

create table public.products (
  id text primary key,
  sku text not null unique,
  slug text not null unique,
  name jsonb not null,
  description jsonb not null default '{}'::jsonb,
  details jsonb not null default '[]'::jsonb,
  category_id text not null references public.categories (id),
  price numeric(10,2) not null check (price >= 0),
  compare_at_price numeric(10,2),
  currency text not null default 'QAR',
  color_slug text not null,
  color_name jsonb not null,
  color_hex text not null,
  featured boolean not null default false,
  new_arrival boolean not null default false,
  status product_status not null default 'draft',
  seo_title jsonb not null default '{}'::jsonb,
  seo_description jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create index products_category_idx on public.products (category_id);
create index products_status_idx on public.products (status);

create table public.product_variants (
  id text primary key,
  product_id text not null references public.products (id) on delete cascade,
  sku text not null unique,
  size text not null check (size in ('XS', 'S', 'M', 'L', 'XL')),
  stock int not null default 0 check (stock >= 0),
  unique (product_id, size)
);

create table public.product_images (
  id text primary key,
  product_id text not null references public.products (id) on delete cascade,
  url text not null,
  alt jsonb not null default '{}'::jsonb,
  kind text not null default 'front',
  sort_order int not null default 0
);

create table public.collection_products (
  collection_id text references public.collections (id) on delete cascade,
  product_id text references public.products (id) on delete cascade,
  primary key (collection_id, product_id)
);

create table public.addresses (
  id uuid primary key default gen_random_uuid(),
  profile_id uuid references public.profiles (id) on delete cascade,
  full_name text not null,
  phone text not null,
  area text not null,
  zone text,
  street text not null,
  building text not null,
  apartment text,
  notes text,
  country text not null default 'QA',
  is_default boolean not null default false,
  created_at timestamptz not null default now()
);

create table public.carts (
  id uuid primary key default gen_random_uuid(),
  profile_id uuid references public.profiles (id) on delete cascade,
  session_token text unique,
  updated_at timestamptz not null default now()
);
create table public.cart_items (
  id uuid primary key default gen_random_uuid(),
  cart_id uuid not null references public.carts (id) on delete cascade,
  variant_id text not null references public.product_variants (id) on delete cascade,
  quantity int not null check (quantity > 0),
  unique (cart_id, variant_id)
);

create table public.wishlists (
  id uuid primary key default gen_random_uuid(),
  profile_id uuid not null unique references public.profiles (id) on delete cascade
);
create table public.wishlist_items (
  wishlist_id uuid references public.wishlists (id) on delete cascade,
  product_id text references public.products (id) on delete cascade,
  added_at timestamptz not null default now(),
  primary key (wishlist_id, product_id)
);

create table public.orders (
  id text primary key,
  number text not null unique,
  profile_id uuid references public.profiles (id),
  email text not null,
  locale text not null default 'en',
  status order_status not null default 'pending',
  payment_status payment_status not null default 'unpaid',
  payment_method payment_method_type not null,
  payment_reference text,
  shipping_address jsonb not null,
  shipping_method_id text not null,
  shipping_method_name jsonb not null,
  subtotal numeric(10,2) not null,
  shipping_fee numeric(10,2) not null default 0,
  total numeric(10,2) not null,
  currency text not null default 'QAR',
  is_test boolean not null default true,
  notes text,
  timeline jsonb not null default '[]'::jsonb,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create index orders_email_idx on public.orders (email);
create index orders_status_idx on public.orders (status);
create index orders_created_idx on public.orders (created_at desc);

create table public.order_items (
  id text primary key,
  order_id text not null references public.orders (id) on delete cascade,
  product_id text references public.products (id),
  variant_id text references public.product_variants (id),
  sku text not null,
  slug text not null,
  name jsonb not null,
  color_name jsonb not null,
  size text not null,
  quantity int not null check (quantity > 0),
  unit_price numeric(10,2) not null,
  line_total numeric(10,2) not null,
  image text
);

create table public.payments (
  id uuid primary key default gen_random_uuid(),
  order_id text not null references public.orders (id) on delete cascade,
  provider text not null,
  method payment_method_type not null,
  status payment_status not null,
  amount numeric(10,2) not null,
  currency text not null default 'QAR',
  reference text,
  raw jsonb,
  created_at timestamptz not null default now()
);

create table public.inventory_movements (
  id uuid primary key default gen_random_uuid(),
  variant_id text not null references public.product_variants (id) on delete cascade,
  delta int not null,
  reason text not null,
  order_id text references public.orders (id),
  created_at timestamptz not null default now()
);

create table public.newsletter_subscribers (
  id uuid primary key default gen_random_uuid(),
  email text not null unique,
  locale text not null default 'en',
  consent boolean not null default true,
  created_at timestamptz not null default now()
);

create table public.contact_enquiries (
  id uuid primary key default gen_random_uuid(),
  full_name text not null,
  email text not null,
  phone text not null,
  subject text not null,
  order_number text,
  message text not null,
  locale text not null default 'en',
  status enquiry_status not null default 'new',
  created_at timestamptz not null default now()
);

-- Single-row configuration tables.
create table public.site_settings (
  id int primary key default 1 check (id = 1),
  data jsonb not null,
  updated_at timestamptz not null default now()
);
create table public.site_content (
  id int primary key default 1 check (id = 1),
  data jsonb not null,
  updated_at timestamptz not null default now()
);

-- Atomic stock reservation used at checkout.
create or replace function public.reserve_stock(p_variant_id text, p_quantity int, p_order_id text)
returns boolean language plpgsql security definer set search_path = public as $$
declare updated int;
begin
  update public.product_variants
     set stock = stock - p_quantity
   where id = p_variant_id and stock >= p_quantity;
  get diagnostics updated = row_count;
  if updated = 1 then
    insert into public.inventory_movements (variant_id, delta, reason, order_id)
    values (p_variant_id, -p_quantity, 'order', p_order_id);
    return true;
  end if;
  return false;
end; $$;

create or replace function public.touch_updated_at()
returns trigger language plpgsql as $$
begin new.updated_at = now(); return new; end; $$;

create trigger products_touch before update on public.products for each row execute procedure public.touch_updated_at();
create trigger orders_touch before update on public.orders for each row execute procedure public.touch_updated_at();
create trigger profiles_touch before update on public.profiles for each row execute procedure public.touch_updated_at();
