create table public.assignees (
  id uuid primary key default gen_random_uuid(),
  name text not null check (length(trim(name)) > 0),
  color text not null check (color ~ '^#[0-9a-fA-F]{6}$')
);

create table public.prospect_assignees (
  prospect_id uuid not null references public.prospects (id) on delete cascade,
  assignee_id uuid not null references public.assignees (id) on delete cascade,
  primary key (prospect_id, assignee_id)
);

create index prospect_assignees_assignee_id_idx on public.prospect_assignees (assignee_id);

alter table public.assignees enable row level security;
alter table public.prospect_assignees enable row level security;

create policy "L'équipe lit les personnes" on public.assignees
  for select to authenticated using ((select public.is_team_member()));

create policy "L'équipe lit les attributions" on public.prospect_assignees
  for select to authenticated using ((select public.is_team_member()));
create policy "L'équipe attribue des prospects" on public.prospect_assignees
  for insert to authenticated with check ((select public.is_team_member()));
create policy "L'équipe retire des attributions" on public.prospect_assignees
  for delete to authenticated using ((select public.is_team_member()));

insert into public.assignees (name, color) values
  ('Nico', '#261fec'),
  ('Collègue 1', '#0f8a5f'),
  ('Collègue 2', '#d9480f');
