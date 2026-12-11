-- Le besoin web affiché sur la fiche. web_presence garde le constat d'origine du tableau Olive Chicken.

alter table public.prospects
  add column web_need text;
