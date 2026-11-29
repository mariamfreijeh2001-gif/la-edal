-- Colourways: a product can be offered in several colours, each with its own
-- photography; stock is held per colour × size.
alter table public.products add column if not exists colorways jsonb not null default '[]'::jsonb;
alter table public.product_variants add column if not exists color_slug text not null default '';
alter table public.product_variants drop constraint if exists product_variants_product_id_size_key;
alter table public.product_variants add constraint product_variants_product_color_size_key unique (product_id, color_slug, size);
