-- Administration roles. "owner" manages the team and every setting, "admin"
-- runs the shop, "staff" handles orders, customers and enquiries. The values
-- are added here and used from 0010 on (a new enum value cannot be used in
-- the transaction that adds it).
alter type public.app_role add value if not exists 'owner';
alter type public.app_role add value if not exists 'staff';
