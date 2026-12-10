-- Le dashboard se réduit au nom, au téléphone, à l'email et à trois statuts (demande de Nico, 2026-12-10).
-- Les autres colonnes restent en base, inutilisées, pour ne rien perdre des 41 fiches importées.

update public.prospects set status = 'contacted'
  where status in ('meeting', 'quote_sent', 'not_interested');
update public.prospects set status = 'client' where status = 'signed';

alter table public.prospects drop constraint prospects_status_check;
alter table public.prospects
  add constraint prospects_status_check check (status in ('to_contact', 'contacted', 'client'));
