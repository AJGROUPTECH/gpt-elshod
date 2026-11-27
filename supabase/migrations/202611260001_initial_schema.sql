create type public.inquiry_status as enum ('new', 'contacted', 'confirmed', 'cancelled');

create table public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  full_name text,
  is_admin boolean not null default false,
  created_at timestamptz not null default now()
);

create table public.inquiries (
  id uuid primary key default gen_random_uuid(),
  customer_name text not null check (char_length(customer_name) between 2 and 100),
  phone text not null check (char_length(phone) between 7 and 30),
  service_type text not null check (service_type in ('toy-hona', 'choyxona', 'shamshodbek', 'futbol', 'billiard')),
  requested_at timestamptz not null,
  guest_count integer check (guest_count is null or guest_count between 1 and 10000),
  note text check (note is null or char_length(note) <= 1000),
  status public.inquiry_status not null default 'new',
  created_at timestamptz not null default now()
);

create index inquiries_created_at_idx on public.inquiries (created_at desc);
create index inquiries_status_idx on public.inquiries (status);
create index inquiries_service_type_idx on public.inquiries (service_type);

alter table public.profiles enable row level security;
alter table public.inquiries enable row level security;

grant usage on schema public to anon, authenticated;
grant select on table public.profiles to authenticated;
grant insert on table public.inquiries to anon, authenticated;
grant select, update on table public.inquiries to authenticated;

create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer set search_path = public
as $$
begin
  insert into public.profiles (id, full_name)
  values (new.id, new.raw_user_meta_data ->> 'full_name');
  return new;
end;
$$;

create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();

create or replace function public.is_admin()
returns boolean
language sql
stable
security definer set search_path = public
as $$
  select coalesce((select is_admin from public.profiles where id = auth.uid()), false);
$$;

create policy "profiles are visible to their owner"
on public.profiles for select to authenticated
using (auth.uid() = id);

create policy "public can submit new inquiries"
on public.inquiries for insert to anon, authenticated
with check (status = 'new');

create policy "admins can view inquiries"
on public.inquiries for select to authenticated
using (public.is_admin());

create policy "admins can update inquiries"
on public.inquiries for update to authenticated
using (public.is_admin())
with check (public.is_admin());

revoke execute on function public.is_admin() from public;
grant execute on function public.is_admin() to authenticated;

-- Promote an authenticated account to administrator only from the Supabase SQL Editor:
-- update public.profiles set is_admin = true where id = '<auth-user-uuid>';
