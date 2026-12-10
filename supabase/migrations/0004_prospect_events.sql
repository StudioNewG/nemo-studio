-- Historique des ajouts, modifications et suppressions, écrit par un déclencheur pour que personne ne puisse le contourner ni le réécrire.

create table public.prospect_events (
  id bigint generated always as identity primary key,
  prospect_id uuid references public.prospects (id) on delete set null,
  business_name text not null,
  actor_email text,
  action text not null check (action in ('created', 'updated', 'deleted')),
  changes jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now()
);

create index prospect_events_created_at_idx on public.prospect_events (created_at desc);
create index prospect_events_prospect_id_idx on public.prospect_events (prospect_id);

create function public.log_prospect_event()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
declare
  field text;
  diff jsonb := '{}'::jsonb;
  old_row jsonb;
  new_row jsonb;
begin
  if tg_op = 'DELETE' then
    insert into public.prospect_events (prospect_id, business_name, actor_email, action)
    values (null, old.business_name, lower(auth.jwt() ->> 'email'), 'deleted');
    return old;
  end if;

  new_row := to_jsonb(new);
  if tg_op = 'INSERT' then
    foreach field in array array['business_name', 'phone', 'email', 'status'] loop
      if new_row ->> field is not null then
        diff := diff || jsonb_build_object(field, jsonb_build_object('from', null, 'to', new_row -> field));
      end if;
    end loop;
  else
    old_row := to_jsonb(old);
    foreach field in array array['business_name', 'phone', 'email', 'status'] loop
      if old_row -> field is distinct from new_row -> field then
        diff := diff || jsonb_build_object(field, jsonb_build_object('from', old_row -> field, 'to', new_row -> field));
      end if;
    end loop;
    if diff = '{}'::jsonb then
      return new;
    end if;
  end if;

  insert into public.prospect_events (prospect_id, business_name, actor_email, action, changes)
  values (
    new.id,
    new.business_name,
    lower(auth.jwt() ->> 'email'),
    case when tg_op = 'INSERT' then 'created' else 'updated' end,
    diff
  );
  return new;
end;
$$;

create trigger prospects_log_event
after insert or update or delete on public.prospects
for each row execute function public.log_prospect_event();

revoke execute on function public.log_prospect_event() from anon, authenticated, public;

alter table public.prospect_events enable row level security;

create policy "L'équipe lit l'historique" on public.prospect_events
  for select to authenticated using ((select public.is_team_member()));

create policy "L'équipe supprime des prospects" on public.prospects
  for delete to authenticated using ((select public.is_team_member()));
