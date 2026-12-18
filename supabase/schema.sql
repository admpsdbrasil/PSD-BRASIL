-- =====================================================================
-- PSD Brasil — banco de dados (Supabase / Postgres)
-- Rode este arquivo inteiro uma vez no SQL Editor do projeto.
-- =====================================================================

-- ---------- PLANOS ----------
create table if not exists public.plans (
  id               text primary key,
  name             text not null,
  price_cents      int  not null default 0,
  daily_downloads  int  not null,
  ai_credits       int  not null,
  drive_bytes      bigint not null,
  max_file_bytes   bigint not null,
  premium_access   boolean not null default false,
  sort             int not null default 0
);

insert into public.plans (id, name, price_cents, daily_downloads, ai_credits, drive_bytes, max_file_bytes, premium_access, sort) values
  ('gratis',   'Grátis',              0,   3,   20,   1073741824,   104857600, false, 0),
  ('lite',     'Premium Lite',     3490,  10,  200,   5368709120,   524288000, true,  1),
  ('pro',      'Premium Pro',      4990,  20,  400,  10737418240,  1073741824, true,  2),
  ('plus',     'Premium Plus',     8990,  40,  600,  21474836480,  2147483648, true,  3),
  ('business', 'Premium Business',29990, 100, 3000, 107374182400,  5368709120, true,  4)
on conflict (id) do update set
  name = excluded.name, price_cents = excluded.price_cents, daily_downloads = excluded.daily_downloads,
  ai_credits = excluded.ai_credits, drive_bytes = excluded.drive_bytes, max_file_bytes = excluded.max_file_bytes,
  premium_access = excluded.premium_access, sort = excluded.sort;

-- ---------- PERFIS (1 por usuário do Auth) ----------
create table if not exists public.profiles (
  id                uuid primary key references auth.users on delete cascade,
  name              text not null default '',
  role              text not null default 'Designer',
  handle            text unique,
  plan              text not null default 'gratis' references public.plans,
  credits           int  not null default 20,
  credits_reset_at  timestamptz not null default now(),
  is_admin          boolean not null default false,
  created_at        timestamptz not null default now()
);

-- ---------- ARQUIVOS DO CATÁLOGO (equipe e comunidade) ----------
create table if not exists public.files (
  id            uuid primary key default gen_random_uuid(),
  title         text not null check (char_length(title) between 2 and 140),
  category      text not null,
  format        text not null,
  is_premium    boolean not null default false,
  source        text not null default 'equipe' check (source in ('equipe','comunidade')),
  author_id     uuid references public.profiles on delete set null,
  status        text not null default 'em_analise' check (status in ('publicado','em_analise','recusado')),
  bucket        text not null default 'arquivos' check (bucket in ('arquivos','drive')),
  storage_path  text not null,
  preview_path  text,
  size_bytes    bigint not null default 0,
  downloads     int not null default 0,
  created_at    timestamptz not null default now()
);
create index if not exists files_status_idx on public.files (status, downloads desc);

-- ---------- DRIVE (arquivos privados de cada usuário) ----------
create table if not exists public.drive_items (
  id            uuid primary key default gen_random_uuid(),
  owner         uuid not null default auth.uid() references public.profiles on delete cascade,
  name          text not null,
  size_bytes    bigint not null default 0,
  ext           text,
  storage_path  text not null,
  thumb_path    text,
  file_id       uuid references public.files on delete set null,
  created_at    timestamptz not null default now()
);
create index if not exists drive_owner_idx on public.drive_items (owner, created_at desc);

-- ---------- DOWNLOADS E FAVORITOS ----------
create table if not exists public.downloads (
  id          bigserial primary key,
  user_id     uuid not null references public.profiles on delete cascade,
  file_id     uuid not null references public.files on delete cascade,
  created_at  timestamptz not null default now()
);
create index if not exists downloads_user_idx on public.downloads (user_id, created_at desc);

create table if not exists public.favorites (
  user_id     uuid not null default auth.uid() references public.profiles on delete cascade,
  file_id     uuid not null references public.files on delete cascade,
  created_at  timestamptz not null default now(),
  primary key (user_id, file_id)
);

-- ---------- AUTORES PÚBLICOS (só nome/@, nada privado) ----------
create or replace view public.authors as
  select id, coalesce(nullif(handle,''), nullif(split_part(name,' ',1),''), 'Criador') as display
  from public.profiles;

-- =====================================================================
-- FUNÇÕES
-- =====================================================================
create or replace function public.is_admin() returns boolean
language sql stable security definer set search_path = public as $$
  select coalesce((select is_admin from public.profiles where id = auth.uid()), false)
$$;

-- cria o perfil quando alguém se cadastra
create or replace function public.handle_new_user() returns trigger
language plpgsql security definer set search_path = public as $$
begin
  insert into public.profiles (id, name, role)
  values (new.id,
          coalesce(new.raw_user_meta_data->>'name', new.raw_user_meta_data->>'full_name', split_part(new.email,'@',1)),
          coalesce(new.raw_user_meta_data->>'role', 'Designer'))
  on conflict (id) do nothing;
  return new;
end $$;
drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created after insert on auth.users
  for each row execute function public.handle_new_user();

-- espaço usado no Drive (soma real do Storage)
create or replace function public.drive_used(uid uuid) returns bigint
language sql stable security definer set search_path = public, storage as $$
  select coalesce(sum((metadata->>'size')::bigint), 0)
  from storage.objects
  where bucket_id = 'drive' and (storage.foldername(name))[1] = uid::text
$$;

-- espaço usado pelo próprio usuário (usado nas regras do Storage)
create or replace function public.my_drive_used() returns bigint
language sql stable security definer set search_path = public as $$
  select public.drive_used(auth.uid())
$$;

-- renova os créditos de IA no início de cada mês
create or replace function public._refresh_credits(uid uuid) returns void
language sql security definer set search_path = public as $$
  update public.profiles p
     set credits = pl.ai_credits, credits_reset_at = now()
    from public.plans pl
   where p.id = uid and pl.id = p.plan
     and p.credits_reset_at < date_trunc('month', now() at time zone 'America/Sao_Paulo') at time zone 'America/Sao_Paulo'
$$;

-- downloads feitos hoje (horário de Brasília)
create or replace function public._downloads_today(uid uuid) returns int
language sql stable security definer set search_path = public as $$
  select count(distinct file_id)::int from public.downloads
  where user_id = uid
    and created_at >= date_trunc('day', now() at time zone 'America/Sao_Paulo') at time zone 'America/Sao_Paulo'
$$;

-- tudo que o painel do usuário precisa, numa chamada
create or replace function public.my_usage() returns json
language plpgsql security definer set search_path = public as $$
declare uid uuid := auth.uid(); r json;
begin
  if uid is null then raise exception 'login_required'; end if;
  perform public._refresh_credits(uid);
  select json_build_object(
    'plan', p.plan, 'plan_name', pl.name, 'credits', p.credits, 'is_admin', p.is_admin,
    'daily_downloads', pl.daily_downloads, 'ai_credits', pl.ai_credits,
    'drive_bytes', pl.drive_bytes, 'max_file_bytes', pl.max_file_bytes, 'premium_access', pl.premium_access,
    'downloads_today', public._downloads_today(uid), 'drive_used', public.drive_used(uid))
  into r
  from public.profiles p join public.plans pl on pl.id = p.plan where p.id = uid;
  return r;
end $$;

-- registra um download respeitando plano, Premium e limite diário
create or replace function public.register_download(p_file uuid) returns json
language plpgsql security definer set search_path = public as $$
declare uid uuid := auth.uid(); f public.files; pl public.plans; used int; again boolean;
begin
  if uid is null then raise exception 'login_required'; end if;
  select * into f from public.files
   where id = p_file and (status = 'publicado' or author_id = uid or public.is_admin());
  if not found then raise exception 'not_found'; end if;
  select pl2.* into pl from public.profiles p join public.plans pl2 on pl2.id = p.plan where p.id = uid;
  if f.is_premium and not pl.premium_access and f.author_id is distinct from uid then
    raise exception 'premium_required';
  end if;
  -- baixar de novo o mesmo arquivo em 24h não gasta outro download
  select exists(select 1 from public.downloads where user_id = uid and file_id = p_file
                and created_at > now() - interval '24 hours') into again;
  used := public._downloads_today(uid);
  if not again then
    if used >= pl.daily_downloads then raise exception 'limit_reached'; end if;
    update public.files set downloads = downloads + 1 where id = p_file;
    used := used + 1;
  end if;
  insert into public.downloads (user_id, file_id) values (uid, p_file);
  return json_build_object('bucket', f.bucket, 'path', f.storage_path, 'remaining', greatest(pl.daily_downloads - used, 0));
end $$;

-- gasta créditos de IA (chamada pela função dos agentes)
create or replace function public.spend_credits(n int) returns int
language plpgsql security definer set search_path = public as $$
declare uid uuid := auth.uid(); left_ int;
begin
  if uid is null then raise exception 'login_required'; end if;
  if n is null or n < 1 or n > 50 then raise exception 'invalid_amount'; end if;
  perform public._refresh_credits(uid);
  update public.profiles set credits = credits - n where id = uid and credits >= n returning credits into left_;
  if left_ is null then raise exception 'no_credits'; end if;
  return left_;
end $$;

-- devolve créditos se a IA falhar (só o servidor chama)
create or replace function public.refund_credits(uid uuid, n int) returns void
language sql security definer set search_path = public as $$
  update public.profiles set credits = credits + n where id = uid
$$;
revoke execute on function public.refund_credits(uuid, int) from public, anon, authenticated;
revoke execute on function public._refresh_credits(uuid) from public, anon, authenticated;
revoke execute on function public._downloads_today(uuid) from public, anon, authenticated;
revoke execute on function public.drive_used(uuid) from public, anon, authenticated;

-- =====================================================================
-- SEGURANÇA (Row Level Security)
-- =====================================================================
alter table public.plans       enable row level security;
alter table public.profiles    enable row level security;
alter table public.files       enable row level security;
alter table public.drive_items enable row level security;
alter table public.downloads   enable row level security;
alter table public.favorites   enable row level security;

drop policy if exists "planos públicos" on public.plans;
create policy "planos públicos" on public.plans for select using (true);

drop policy if exists "ver o próprio perfil" on public.profiles;
create policy "ver o próprio perfil" on public.profiles for select using (id = auth.uid() or public.is_admin());
drop policy if exists "editar o próprio perfil" on public.profiles;
create policy "editar o próprio perfil" on public.profiles for update using (id = auth.uid()) with check (id = auth.uid());
-- o usuário só pode mudar nome, perfil e @ — plano, créditos e admin só pelo servidor
revoke update on public.profiles from anon, authenticated;
grant update (name, role, handle) on public.profiles to authenticated;

drop policy if exists "ver arquivos" on public.files;
create policy "ver arquivos" on public.files for select
  using (status = 'publicado' or author_id = auth.uid() or public.is_admin());
drop policy if exists "comunidade envia para análise" on public.files;
create policy "comunidade envia para análise" on public.files for insert to authenticated
  with check (public.is_admin() or (author_id = auth.uid() and source = 'comunidade' and status = 'em_analise' and bucket = 'drive'
              and storage_path like auth.uid()::text || '/%'));
drop policy if exists "admin edita arquivos" on public.files;
create policy "admin edita arquivos" on public.files for update using (public.is_admin()) with check (public.is_admin());
drop policy if exists "autor ou admin apaga" on public.files;
create policy "autor ou admin apaga" on public.files for delete using (author_id = auth.uid() or public.is_admin());
revoke update on public.files from anon, authenticated;
grant update (title, category, format, is_premium, status, preview_path) on public.files to authenticated;

drop policy if exists "meu drive" on public.drive_items;
create policy "meu drive" on public.drive_items for all using (owner = auth.uid()) with check (owner = auth.uid());

drop policy if exists "meus downloads" on public.downloads;
create policy "meus downloads" on public.downloads for select using (user_id = auth.uid() or public.is_admin());

drop policy if exists "meus favoritos" on public.favorites;
create policy "meus favoritos" on public.favorites for all using (user_id = auth.uid()) with check (user_id = auth.uid());

grant select on public.authors to anon, authenticated;

-- =====================================================================
-- STORAGE (buckets e regras)
--   arquivos  → arquivos oficiais da equipe (privado, só baixa quem registrou download)
--   drive     → Drive de cada usuário, pasta = id do usuário (privado)
--   previas   → miniaturas e prévias (público)
-- =====================================================================
insert into storage.buckets (id, name, public) values
  ('arquivos','arquivos', false), ('drive','drive', false)
on conflict (id) do nothing;
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types) values
  ('previas','previas', true, 5242880, array['image/jpeg','image/png','image/webp'])
on conflict (id) do nothing;

-- baixar: dono da pasta, admin, ou quem registrou download do arquivo nas últimas 24h
drop policy if exists "psdb ler arquivos" on storage.objects;
create policy "psdb ler arquivos" on storage.objects for select to authenticated using (
  bucket_id in ('arquivos','drive') and (
    public.is_admin()
    or (bucket_id = 'drive' and (storage.foldername(name))[1] = auth.uid()::text)
    or exists (select 1 from public.downloads d join public.files f on f.id = d.file_id
               where d.user_id = auth.uid() and f.bucket = storage.objects.bucket_id
                 and f.storage_path = storage.objects.name and d.created_at > now() - interval '24 hours')
  ));

-- enviar para o Drive: só na própria pasta e só se ainda há espaço no plano
drop policy if exists "psdb enviar drive" on storage.objects;
create policy "psdb enviar drive" on storage.objects for insert to authenticated with check (
  bucket_id = 'drive' and (storage.foldername(name))[1] = auth.uid()::text
  and public.my_drive_used() < (select pl.drive_bytes from public.profiles p join public.plans pl on pl.id = p.plan where p.id = auth.uid())
);
drop policy if exists "psdb apagar drive" on storage.objects;
create policy "psdb apagar drive" on storage.objects for delete to authenticated using (
  bucket_id = 'drive' and (storage.foldername(name))[1] = auth.uid()::text);

-- arquivos oficiais: só admin envia/apaga
drop policy if exists "psdb admin arquivos" on storage.objects;
create policy "psdb admin arquivos" on storage.objects for insert to authenticated with check (
  bucket_id = 'arquivos' and public.is_admin());
drop policy if exists "psdb admin apaga arquivos" on storage.objects;
create policy "psdb admin apaga arquivos" on storage.objects for delete to authenticated using (
  bucket_id = 'arquivos' and public.is_admin());

-- prévias: cada um na sua pasta; admin em qualquer uma
drop policy if exists "psdb enviar previas" on storage.objects;
create policy "psdb enviar previas" on storage.objects for insert to authenticated with check (
  bucket_id = 'previas' and ((storage.foldername(name))[1] = auth.uid()::text or public.is_admin()));
drop policy if exists "psdb apagar previas" on storage.objects;
create policy "psdb apagar previas" on storage.objects for delete to authenticated using (
  bucket_id = 'previas' and ((storage.foldername(name))[1] = auth.uid()::text or public.is_admin()));

-- =====================================================================
-- DEPOIS DE CRIAR SUA CONTA NO SITE, torne-se admin rodando:
--   update public.profiles set is_admin = true where id = (select id from auth.users where email = 'SEU-EMAIL');
-- Para mudar o plano de alguém (até o pagamento ser integrado):
--   update public.profiles set plan = 'plus', credits = 600 where id = (select id from auth.users where email = 'EMAIL');
-- =====================================================================
