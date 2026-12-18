-- =====================================================================
-- PSD Brasil — atualização 02: perfil com foto, banner, bio e links
-- =====================================================================
alter table public.profiles
  add column if not exists bio          text check (char_length(bio) <= 400),
  add column if not exists location     text check (char_length(location) <= 80),
  add column if not exists avatar_path  text,
  add column if not exists banner_path  text,
  add column if not exists links        jsonb not null default '{}'::jsonb;

-- o usuário pode editar só os campos do próprio perfil público
grant update (name, role, handle, bio, location, avatar_path, banner_path, links) on public.profiles to authenticated;

-- perfil público: só o que o criador escolheu mostrar (sem e-mail, plano ou créditos)
drop view if exists public.public_profiles;
create view public.public_profiles as
  select id, handle, name, role, bio, location, avatar_path, banner_path, links, created_at
  from public.profiles;
grant select on public.public_profiles to anon, authenticated;

-- autores nos cartões passam a ter o @ para abrir o perfil
drop view if exists public.authors;
create view public.authors as
  select id, handle, coalesce(nullif(handle,''), nullif(split_part(name,' ',1),''), 'Criador') as display, avatar_path
  from public.profiles;
grant select on public.authors to anon, authenticated;

-- fotos de perfil e banners (público, só imagens, até 5 MB)
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types) values
  ('perfis','perfis', true, 5242880, array['image/jpeg','image/png','image/webp'])
on conflict (id) do nothing;

drop policy if exists "psdb enviar perfis" on storage.objects;
create policy "psdb enviar perfis" on storage.objects for insert to authenticated with check (
  bucket_id = 'perfis' and (storage.foldername(name))[1] = auth.uid()::text);
drop policy if exists "psdb apagar perfis" on storage.objects;
create policy "psdb apagar perfis" on storage.objects for delete to authenticated using (
  bucket_id = 'perfis' and (storage.foldername(name))[1] = auth.uid()::text);
