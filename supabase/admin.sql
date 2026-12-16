-- Ops Lab admin dashboard (#admin): run this once in the Supabase SQL editor (Database → SQL Editor → New query).
--
-- It adds a private list of admins and two functions the dashboard calls. Learners still can only read and
-- change their own progress row; only accounts listed in public.admins can call the function that lists everyone,
-- and that check happens in the database, not in the browser.

-- 1. Who is an admin. Row-level security is on with no policies, so nobody can read or change this table
--    through the API: add or remove admins here in the SQL editor.
create table if not exists public.admins (
  user_id  uuid primary key references auth.users (id) on delete cascade,
  added_at timestamptz not null default now()
);
alter table public.admins enable row level security;

-- 2. Is the signed-in user an admin? (The site uses this to show the Admin button.)
create or replace function public.ops_is_admin()
returns boolean
language sql stable security definer set search_path = ''
as $$
  select exists (select 1 from public.admins where user_id = auth.uid());
$$;

-- 3. Every account with its progress, for admins only. The profile photo is left out to keep it small.
create or replace function public.ops_admin_learners()
returns table (
  user_id          uuid,
  email            text,
  joined           timestamptz,
  last_sign_in     timestamptz,
  confirmed        boolean,
  progress         jsonb,
  progress_updated timestamptz
)
language plpgsql stable security definer set search_path = ''
as $$
begin
  if not public.ops_is_admin() then
    raise exception 'Only Ops Lab admins can list learners' using errcode = '42501';
  end if;
  return query
    select u.id, u.email::text, u.created_at, u.last_sign_in_at, u.email_confirmed_at is not null,
           p.data #- '{profile,avatar}', p.updated_at
    from auth.users u
    left join public.progress p on p.user_id = u.id
    order by u.created_at desc;
end;
$$;

revoke all on function public.ops_is_admin() from public, anon;
revoke all on function public.ops_admin_learners() from public, anon;
grant execute on function public.ops_is_admin() to authenticated;
grant execute on function public.ops_admin_learners() to authenticated;

-- 4. Make yourself an admin: replace the address with the email you sign in to Ops Lab with, then run.
insert into public.admins (user_id)
select id from auth.users where email = 'you@example.com'
on conflict do nothing;

-- To see the admins:    select a.user_id, u.email from public.admins a join auth.users u on u.id = a.user_id;
-- To remove an admin:   delete from public.admins where user_id = (select id from auth.users where email = 'them@example.com');
