# Inventário — 06/12/2026

Fonte: lista de repositórios acessíveis à sessão (14), `git log` de cada clone, `curl` nos domínios. A Vercel não pôde ser listada (token do conector inválido), então a coluna Vercel vem dos arquivos AGENTS.md/README de cada repositório e do cabeçalho `server`/`x-vercel-*` das respostas.

Classificação: ATIVO (commit nos últimos 90 dias), STALE (> 90 dias sem commit), FORK, ÓRFÃO (domínio sem projeto ou projeto sem fonte conhecida).

| Repositório | Visib. | Último commit | Classe | Stack | Produção | HTTP | Vercel (fonte) | Observação |
|---|---|---|---|---|---|---|---|---|
| reidasvendas | público | 06/12/2026 | ATIVO | Next 16 | www.reidasvendas.com.br (apex 308 → www) | 200 | prj_pcMEMsQCigN8NVGVqm8uiWgSSLVL (AGENTS.md) | Flagship |
| thiagopiola | público | 06/12/2026 | ATIVO | Next 16 | thiagopiola.com.br (www 308 → apex) | 200 | prj_jxFRkFQJJ2Vzpyl3p9vSMBpvazaw (AGENTS.md) | |
| saudegpt | público | 06/12/2026 | ATIVO | Next | saudegpt.com (www 308 → apex) | 200 | "thiagoso/saudegpt-com" (README) | saudegpt.com.br é outro site (Cloudflare + Vite), ÓRFÃO de fonte |
| sentinela-saude-ambiental | público | 06/12/2026 | ATIVO | Next em `site/` | www.sentinelasaudeambiental.com.br (apex 308 → www) | 200 | servidor Vercel | Cliente |
| valdecikeeus | público | 06/12/2026 | ATIVO | Next 16 | valdecikeeus.vercel.app | 200 | servidor Vercel | keeus.com.br sem resposta |
| drogalar | público | 25/11/2026 | ATIVO | HTML estático | drogalar.vercel.app (noindex) | 200 | servidor Vercel | Projeto Farmácia Sete Lírios; farmaciasetelirios.com.br não resolve |
| farmaciapopulartiaozinho | público | 24/11/2026 | ATIVO | HTML estático | farmaciapopulartiaozinho.vercel.app (noindex) | 200 | servidor Vercel | Proposta para cliente |
| tpiolalocal | público | 25/08/2026 | ATIVO (limite) | Next | tpiolalocal.vercel.app → /dashboard | 307 | servidor Vercel | Hub diz "Pausado; não publicar", mas está no ar |
| hub | público | 14/08/2026 | STALE | docs | — | — | não publicar | Governança (agora com esta auditoria) |
| inema-skills | público | 05/08/2026 | STALE | 1 arquivo | — | — | — | Manifesto de skills |
| ai-job-search | público | 03/08/2026 | FORK, STALE | — | — | — | — | |
| saudegpt-core | público | 30/07/2026 | STALE | Next (lib) | — | — | não conectar (hub) | Biblioteca experimental |
| piola-site-template | público | 04/07/2026 | STALE | Next | — | — | não publicar (hub) | Template |
| cofre-os | privado | — | não auditado | — | — | — | — | Fora do escopo de leitura da sessão |

## Domínios sem fonte

| Domínio | Resposta | Situação |
|---|---|---|
| spes.blog / www.spes.blog | 404 `x-vercel-error: DEPLOYMENT_NOT_FOUND` | Repositório `spes` não aparece na conta |
| thiagolab.com | 404 `DEPLOYMENT_NOT_FOUND` | Repositório `thiago-lab` não aparece na conta |
| saudegpt.com.br | 200, Cloudflare, SPA Vite | Fonte desconhecida; diverge de saudegpt.com |
| keeus.com.br | sem resposta | Citado em `src/lib/constants.ts` do Keeus |
| farmaciasetelirios.com.br | sem DNS público (egress 502) | Citado no projeto Sete Lírios |

## Repositórios citados no README do hub e ausentes da conta

`thiago-lab`, `spes`, `terapeuta`, `chuteiras` (e os legados já marcados para exclusão). Se foram excluídos de propósito, o README do hub precisa ser atualizado; se foram transferidos, falta acesso desta sessão.
