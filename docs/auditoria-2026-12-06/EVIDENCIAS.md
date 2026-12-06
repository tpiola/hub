# Evidências — auditoria de 06/12/2026

Cada linha: comando → resultado resumido. Sem evidência registrada aqui, a afirmação não entra no relatório.

## Acesso

- `gh auth status` → falha: token em GH_TOKEN inválido.
- Vercel MCP `list_teams` → time `thiagopiola` (team_X4bKucsxm1xNovRCzLleI3JC); `list_projects` e `list_domains` → 403 (token inválido).
- `git ls-remote https://github.com/tpiola/reidasvendas HEAD` → 600a2da (leitura pelo proxy Git funciona).
- Push com escopo concedido na sessão: reidasvendas, valdecikeeus, thiagopiola, sentinela-saude-ambiental, saudegpt, farmaciapopulartiaozinho, hub.

## Segredos

- Regex sobre `git log --all -p` dos 13 repositórios clonados → 0 achados.
- `git log --all --name-only` procurando `.env*` → só `apps/web/.env.production` (reidasvendas, 20ab1fb) com 4 chaves `NEXT_PUBLIC_*`.
- `gitleaks` → não executado (download de binário bloqueado pela política da sessão).

## Rei das Vendas (flagship)

- `pnpm install --frozen-lockfile` → ok.
- `pnpm check` / `pnpm lint` → limpos (antes e depois).
- `pnpm test` → 59/59 (antes e depois).
- `pnpm build` → 61 páginas estáticas, ok.
- `pnpm audit` → antes: 18 (1 crítico, 10 altos, 6 moderados, 1 baixo), todos em @lhci/cli e eslint-config-next. Depois de `pnpm audit --fix update` + `--fix override`: 2 altos (extract-zip dentro de @lhci/cli, sem versão corrigida).
- `pnpm e2e` local → 35/35 (antes, depois das dependências e depois do refinamento).
- `BASE_URL=https://www.reidasvendas.com.br pnpm e2e` → 35/35 (antes das mudanças).
- `pnpm budget` → home 143,7 kB JS gzip / 150 kB (com next/image: 149,6 kB; trocado por img).
- Lighthouse produção antes: mobile 99/100/96/100, desktop 100/100/96/100, LCP 2,0 s.
- Lighthouse produção depois (22:24 UTC): mobile 98/100/96/100, desktop 100/100/96/100, LCP 2,0 s, CLS 0.
- BP 96: único item é `inspector-issues` (aviso do painel Issues do Chrome), sem erro de console.
- Produção depois do push: HTML contém `rv-projeto-tela`; `/projetos/thiagopiola.webp` 200 image/webp 70.494 B; `/projetos/saudegpt.webp` 200 50.238 B; `/casos` 200 sem spes.blog.
- Commits: bac5857 (deps), bc6fe85 (SPES fora do ar), 43eae1f (capturas reais). Backup: `backup/pre-audit-20261206` = 600a2da.

## Thiago Piola

- `npm run lint`, `npm run typecheck` → ok.
- `npm run build` local → falha no `next/font/google` (regex do loader sobre a resposta via proxy da sessão); limitação do ambiente. Build da Vercel conferido pelo CSS servido em produção.
- `curl -I https://www.thiagopiola.com.br/` → antes 200 (duplicado do apex); depois 308 → https://thiagopiola.com.br/.
- CSS em produção depois do deploy: `--muted:#526077`, `--tp-dim:#5F6E84`.
- Lighthouse produção antes: mobile 95/97/100/100; depois: mobile 90/100/100/100, desktop 100/100/100/100. A performance mobile oscila entre 90 e 95 entre medições (TBT 200–350 ms).
- Commits: 4767c82 (redirect www), ceeb4aa, 029cacc, 598e5a3 (contraste). Backup: `backup/pre-audit-20261206` = 7a85451.

## Escola de Saúde (saudegpt.com)

- `npm run validate` → ok.
- Lighthouse saudegpt.com antes: mobile 96/96/100/100; depois: 97/100/100/100.
- saudegpt.com.br: `server: cloudflare`, HTML referencia `/assets/index-C2Xgpdem.js` (Vite), Lighthouse mobile 35/100/96/100, LCP 17,0 s, CLS 0,338.
- Commit c168b6e. Backup = a285dd1.

## Sentinela

- `npx tsc --noEmit` ok; `npm run lint` → 4 erros herdados (mesmo número antes da mudança); build ok.
- Lighthouse acessibilidade local depois: 100 (duas medições).
- Lighthouse produção antes: mobile 97/97/100/100; depois: 95/100/100/100.
- Produção contém `text-[#0B2E1B]`. Commit e964b9c. Backup = 41f1852.

## Keeus

- `npx tsc --noEmit` ok; `npm run lint` → 12 erros e 10 avisos herdados (mesmo número antes); build ok.
- Build antes: aviso "Node.js module 'crypto' ... not supported in the Edge Runtime" em `src/middleware.ts`; depois da migração para `src/proxy.ts`: sem aviso.
- Servidor local depois: `/` 200, `/admin` 503 (sem variável de ambiente, fail-closed), `/colecao` 200, rota inexistente 404. Produção `/admin` → 503.
- Lighthouse acessibilidade local depois: home 100, produto 100, checkout 100, sobre 100, coleção 98 (heading-order).
- Lighthouse produção antes: mobile 88/93/100/100, LCP 3,1 s; depois: 87/100/100/100, LCP 2,6 s, TBT 390 ms (chunk de framer-motion com tarefas de 253 e 168 ms).
- `/llms.txt` → 200; os 7 links internos citados → 200.
- Commits d650411, 6729aa7, 95b704f, 01dcccf. Backup = a12cbe4.

## Smoke final (7 sites)

- `node scripts/smoke.mjs ...` → todos 200 (390 e 1440 px), 404 real, robots/sitemap/llms 200, 0 erro de console, sem overflow horizontal. Arquivo: smoke.json.

## Verificação dos links deste relatório

- URLs de produção citadas → 200 (`curl`); www.thiagopiola.com.br → 308 de propósito (redirect para o apex).
- Links de repositório → `git ls-remote` ok para os 7 repositórios da tabela mestre. A página web do github.com responde 403 através do proxy desta sessão, por isso a conferência foi pelo protocolo Git.
