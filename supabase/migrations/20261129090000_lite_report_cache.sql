-- =============================================================================
-- lite_report_cache — server-side cache for the free Blueprint Lite reports
-- (POST /api/v2/lite/essence, /api/v2/lite/current; lib/v2/lite/runLiteLlm.ts).
--
-- Before: the Lite report was kept only in the browser's localStorage, so a
-- new device, a fresh sign-in or cleared storage re-ran the OpenAI call
-- (10-20 s) every time the Blueprint result was opened.
--
-- cache_key = sha256 of the exact request sent to the model (model id,
-- temperature, max_tokens, system + user prompt). Same input -> same key; any
-- prompt or model change produces a new key, so stale entries are simply never
-- read again (no invalidation step). No user id, report id or birth date is
-- stored -- only the hash and the generated report JSON.
--
-- The server code tolerates this table being absent (lookup/insert errors fall
-- through to the normal LLM call), so the code can deploy before or after this
-- migration.
--
-- Additive and re-runnable.
-- =============================================================================

create table if not exists public.lite_report_cache (
  cache_key text primary key check (char_length(cache_key) = 64),
  kind text not null check (kind in ('essence_self_lite', 'current_self_lite')),
  report jsonb not null,
  created_at timestamptz not null default now()
);

alter table public.lite_report_cache enable row level security;
revoke all on table public.lite_report_cache from public, anon, authenticated, service_role;
-- Server code only reads and inserts (insert ... on conflict do nothing).
grant select, insert on table public.lite_report_cache to service_role;

comment on table public.lite_report_cache is
  'RLS enabled; service-role API only. Cache of generated Blueprint Lite reports keyed by sha256 of the exact LLM request (lib/v2/lite/runLiteLlm.ts). Holds no user/report identifiers.';

-- Rollback:
--   drop table if exists public.lite_report_cache;
