-- Les colonnes du tableau « Prospects profil Olive Chicken », reprises pour l'import.

alter table public.prospects
  add column score smallint check (score between 0 and 100),
  add column web_presence text,
  add column reputation text,
  add column pitch_reason text,
  add column approach text,
  add column revenue numeric,
  add column net_income numeric,
  add column accounts_year smallint,
  add column headcount text,
  add column founded_year smallint,
  add column siren text,
  add column to_verify text,
  add column maps_url text,
  add column registry_url text;

create index prospects_score_idx on public.prospects (score desc nulls last);
