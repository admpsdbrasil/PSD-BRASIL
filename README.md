# PSD Brasil

Comunidade e banco de arquivos para designers brasileiros: PSDs, mockups, fontes, agentes de IA e Drive.

- **Site:** https://admpsdbrasil.github.io/PSD-BRASIL/ (GitHub Pages)
- **Servidor:** Supabase (login, banco de dados, arquivos e downloads)

## Arquivos

| Arquivo | O que é |
|---|---|
| `index.html` | Páginas e estilos do site |
| `app.js` | Lógica: login, catálogo, downloads, Drive, agentes, admin |
| `config.js` | Endereço e chave **pública** do Supabase, limites e contato |
| `img/` | Logo |
| `supabase/schema.sql` | Banco de dados completo (tabelas, regras de segurança, armazenamento) |
| `supabase/functions/agente/` | Função dos agentes de IA |

## Como virar admin

Crie sua conta no site e rode no **SQL Editor** do Supabase:

```sql
update public.profiles set is_admin = true
where id = (select id from auth.users where email = 'SEU-EMAIL');
```

Depois disso aparece o botão **Admin** no topo do site, para aprovar arquivos da comunidade e publicar arquivos oficiais.

## Mudar o plano de alguém (até o pagamento ser integrado)

```sql
update public.profiles set plan = 'plus', credits = 600
where id = (select id from auth.users where email = 'EMAIL-DA-PESSOA');
```

Planos: `gratis`, `lite`, `pro`, `plus`, `business`.

## Agentes de IA

A função `supabase/functions/agente` precisa ser publicada no Supabase (Edge Functions) e do segredo `ANTHROPIC_API_KEY`. Sem isso, os agentes mostram "sendo ativados".

## Limites do Supabase grátis

O site aceita arquivos de até 150 MB (`maxUploadBytes` no `config.js`). O plano grátis do Supabase só aceita até 50 MB: para os 150 MB valerem, o projeto precisa estar no plano Pro com o limite global de arquivo em 150 MB (Storage → Settings).
