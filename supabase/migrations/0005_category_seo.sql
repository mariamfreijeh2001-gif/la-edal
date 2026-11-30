-- Category landing-page hero image and per-locale search copy.
alter table public.categories
  add column if not exists hero_image text,
  add column if not exists seo_title jsonb not null default '{}'::jsonb,
  add column if not exists seo_description jsonb not null default '{}'::jsonb;
