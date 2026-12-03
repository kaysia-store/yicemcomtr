-- QR menüyü bakıma alma anahtarı. Varsayılan açık.
begin;

alter table public.order_settings
  add column if not exists menu_public_enabled boolean not null default true;

commit;
