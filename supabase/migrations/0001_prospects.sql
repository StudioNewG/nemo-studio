-- Dashboard admin des prospects (ADR 0002). Seuls les emails de team_members lisent et écrivent.

create table public.team_members (
  email text primary key,
  first_name text not null
);

create table public.prospects (
  id uuid primary key default gen_random_uuid(),
  business_name text not null check (length(trim(business_name)) > 0),
  activity text,
  city text,
  postal_code text,
  address text,
  contact_name text,
  phone text,
  email text,
  profile text,
  status text not null default 'to_contact'
    check (status in ('to_contact', 'contacted', 'meeting', 'quote_sent', 'signed', 'not_interested')),
  owner_email text references public.team_members (email) on update cascade on delete set null,
  note text,
  last_contact_at timestamptz,
  created_at timestamptz not null default now()
);

create index prospects_status_idx on public.prospects (status);
create index prospects_owner_email_idx on public.prospects (owner_email);

create function public.is_team_member()
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (
    select 1 from public.team_members where email = lower(auth.jwt() ->> 'email')
  );
$$;

-- Le dernier échange se date tout seul à chaque changement de statut.
create function public.touch_last_contact()
returns trigger
language plpgsql
set search_path = ''
as $$
begin
  if new.status is distinct from old.status then
    new.last_contact_at := now();
  end if;
  return new;
end;
$$;

create trigger prospects_touch_last_contact
before update on public.prospects
for each row execute function public.touch_last_contact();

alter table public.team_members enable row level security;
alter table public.prospects enable row level security;

create policy "L'équipe voit l'équipe" on public.team_members
  for select to authenticated using ((select public.is_team_member()));

create policy "L'équipe lit les prospects" on public.prospects
  for select to authenticated using ((select public.is_team_member()));
create policy "L'équipe ajoute des prospects" on public.prospects
  for insert to authenticated with check ((select public.is_team_member()));
create policy "L'équipe modifie les prospects" on public.prospects
  for update to authenticated
  using ((select public.is_team_member())) with check ((select public.is_team_member()));

revoke execute on function public.is_team_member() from anon, public;
