-- A category can sit inside another (capes-and-sleeves and strapless-gowns inside evening-dresses):
-- the parent's listing shows the gowns of both, and the children appear under it in the menu.
alter table public.categories
  add column if not exists parent_slug text references public.categories (slug) on delete set null;
