# Relatório mestre — auditoria de portfólio, 06/12/2026

Pedido do dono (Thiago Piola): auditar, corrigir, publicar e verificar todos os projetos. Execução: Claude, 06/12/2026, 18h35–19h45 (horário de Brasília).

## Decisões desta rodada

- **Torre de controle no `hub`, não em um `rv-ops` novo.** O `hub` já é a fonte única de governança (README e PROJECT.md) e a sessão não tinha como criar repositório (token do `gh` inválido). Criar outro repositório de governança duplicaria a função do `hub`.
- **Nenhuma renomeação para `rv-*`.** Renomear repositório e projeto Vercel quebra integrações Git↔Vercel, links e badges, e a Vercel estava sem autorização nesta sessão. Fica como decisão do dono (lista de pendências).
- **Nenhum rebuild.** Os quatro sites de produção auditados já passavam no portão (build, testes, Lighthouse ≥ 90). Foram feitas correções pontuais com evidência, não reconstrução.
- **Publicação por push em `main`** (integração Git da Vercel). Antes de cada push foi criado `backup/pre-audit-20261206` no repositório. Sem force-push.

## Tabela mestre

Lighthouse de laboratório, 4 categorias (Performance / Acessibilidade / Boas práticas / SEO), medido na produção depois do último deploy. Sem dado de campo (CrUX) nesta rodada: a sessão não tinha chave da PSI API.

| Projeto | Repo | URL produção (verificada 200) | Stack | Mobile P/A/BP/SEO | Desktop P/A/BP/SEO | LCP mobile | CLS | Mudanças desta rodada | Pendências |
|---|---|---|---|---|---|---|---|---|---|
| Rei das Vendas (flagship) | [tpiola/reidasvendas](https://github.com/tpiola/reidasvendas) | https://www.reidasvendas.com.br/ | Next 16.4.6, React 19.3, pnpm | 98/100/96/100 | 100/100/96/100 | 2,0 s | 0 | Dependências (18→2 avisos, só dev); seção de projetos com capturas reais; SPES fora da home e de /casos enquanto estiver fora do ar | Foto real do Thiago; 15 demonstrações; páginas de serviço antigas × oferta única; possível canibalização (ver abaixo) |
| Thiago Piola | [tpiola/thiagopiola](https://github.com/tpiola/thiagopiola) | https://thiagopiola.com.br/ | Next 16.4.0, webpack | 90/100/100/100 | 100/100/100/100 | 2,4 s | 0 | www → apex 308; contraste AA (muted, dim, kicker, rótulos) | Conferir "12 anos" no texto × "14 anos como RT" na ficha |
| Escola de Saúde (SaúdeGPT) | [tpiola/saudegpt](https://github.com/tpiola/saudegpt) | https://saudegpt.com/ | Next | 97/100/100/100 | 100/100/100/100 | 2,1 s | 0 | Botões do consentimento em emerald-700 (AA) | saudegpt.com.br é outro site (ver abaixo) |
| Sentinela Saúde Ambiental | [tpiola/sentinela-saude-ambiental](https://github.com/tpiola/sentinela-saude-ambiental) | https://www.sentinelasaudeambiental.com.br/ | Next (pasta `site/`) | 95/100/100/100 | 100/100/100/100 | 2,5 s | 0 | Contraste AA: verde-lima, botões de WhatsApp, rodapé | 4 erros de lint herdados |
| Keeus | [tpiola/valdecikeeus](https://github.com/tpiola/valdecikeeus) | https://valdecikeeus.vercel.app/ | Next 16, framer-motion | **87**/100/100/100 | 100/100/100/100 | 2,6 s | 0 | Contraste AA no sistema inteiro (A 93→100); middleware → proxy (Node); preload do pôster do hero (LCP 3,1→2,6 s); llms.txt | Performance mobile < 90 por TBT (framer-motion); 12 erros de lint herdados; domínio keeus.com.br não responde |
| Drogalar / Sete Lírios | [tpiola/drogalar](https://github.com/tpiola/drogalar) | https://drogalar.vercel.app/ | HTML estático | 99/100/100/69 | 100/100/100/69 | 1,6 s | 0 | Nenhuma | SEO 69 = `noindex` intencional (em desenvolvimento); farmaciasetelirios.com.br não resolve |
| Drogaria Popular do Tiãozinho | [tpiola/farmaciapopulartiaozinho](https://github.com/tpiola/farmaciapopulartiaozinho) | https://farmaciapopulartiaozinho.vercel.app/ | HTML estático + app.js | 89/100/100/69 | 100/100/100/69 | 2,4 s | 0,183 | Nenhuma | `noindex` intencional (README: aguarda domínio .com.br e dados reais); CLS 0,18 quando o app.js troca o conteúdo de `main#view` |

Tabela completa de antes/depois e comandos em [EVIDENCIAS.md](./EVIDENCIAS.md). Inventário de todos os 14 repositórios em [INVENTARIO.md](./INVENTARIO.md). Lista única de pendências em [PENDENCIAS.md](./PENDENCIAS.md). Scripts de WhatsApp em [whatsapp-scripts.md](./whatsapp-scripts.md). Dados estruturados em [projetos.json](./projetos.json) e estado para retomada em [AUDIT_STATE.json](./AUDIT_STATE.json).

## Smoke test na produção (todos os 7 sites, depois do último deploy)

Playwright Chromium, 390×844 e 1440×900. Todos: HTTP 200 nas duas larguras, 404 real para rota inexistente, robots.txt 200, sitemap.xml 200, llms.txt 200, um H1, zero erro de console, sem rolagem horizontal. Capturas em [screenshots/](./screenshots/). Resultado bruto em [smoke.json](./smoke.json).

## Flagship — passe de refinamento

A seção mais fraca da home era "O padrão de entrega que você recebe": três blocos chapados só com o nome do projeto, o tipo de coisa que um template faria. Além disso, o terceiro card dizia "Projeto próprio no ar" e apontava para spes.blog, que responde 404 (DEPLOYMENT_NOT_FOUND).

Agora a seção mostra a página inicial real de cada projeto no ar, em moldura com a barra do domínio e a sombra dura do Design System v1.0, e o SPES saiu até voltar ao ar (registro preservado em `data/portfolio.json` com `online: false`). Imagens WebP de 50–70 kB com `loading="lazy"`; não usei `next/image` porque ele somava ~6 kB de JS a uma home que já estava a 0,4 kB do orçamento de 150 kB.

## Achados que pedem decisão

1. **saudegpt.com.br não é o repositório `saudegpt`.** Responde 200 via Cloudflare com um SPA Vite (`/assets/index-*.js`), Lighthouse mobile 35 (LCP 17 s, CLS 0,34). O produto do repositório está em saudegpt.com. Não achei a fonte desse SPA entre os repositórios. Decidir: redirecionar .com.br → .com (301) ou apontar o .com.br para o projeto Vercel.
2. **spes.blog e thiagolab.com** apontam para a Vercel e respondem 404 DEPLOYMENT_NOT_FOUND. Os repositórios `spes` e `thiago-lab` (e também `terapeuta` e `chuteiras`), listados no README do hub, não aparecem mais na conta.
3. **tpiolalocal.vercel.app está publicado** (307 → /dashboard), mas o hub classifica `tpiolalocal` como "Pausado; não publicar".
4. **Páginas de serviço do flagship × oferta única.** Gestão de tráfego, social media, CRM, follow-up e consultoria comercial seguem no sitemap com páginas próprias, enquanto a oferta pública é uma só (R$ 10.000 + R$ 700/mês). Não mexi em copy ou preço sem instrução sua.
5. **Possível canibalização no flagship** (mesma intenção em duas URLs): `/sites-para-pequenos-negocios` × `/servicos/criacao-de-sites-franca`; `/seo-local-franca` × `/blog/seo-local-para-pme-franca`; `/diagnostico` × `/servicos/diagnostico-de-funil-franca`; três URLs sobre follow-up. Mapa em [mapa-palavra-chave-pagina.md](./mapa-palavra-chave-pagina.md).
6. **Keeus como case dentro da Rei das Vendas.** Você já disse que quer, mas as regras do repositório pedem autorização documentada do cliente para case. Falta o OK do Valdeci por escrito.

## O que não foi possível nesta sessão

- **Vercel**: o conector respondeu 403 (token inválido). Sem lista de projetos, domínios, variáveis de ambiente, IDs de deployment nem rollback por API. Publicação conferida só pelo conteúdo servido no domínio público (classes CSS, arquivos novos e redirects novos visíveis em produção).
- **GitHub CLI**: `GH_TOKEN` inválido. Leitura e push funcionaram pelo proxy Git da sessão; renomear, arquivar, criar repositório, topics e proteção de branch, não.
- **Search Console, GA4, Meta Pixel, Bing Webmaster, Google Business Profile**: sem conector nesta sessão.
- **gitleaks**: baixar e rodar o binário foi bloqueado pela política da sessão. Substituí por varredura de regex sobre o histórico completo de todos os repositórios (chaves AWS, Stripe, Anthropic, OpenAI, GitHub, Slack, Google, chaves privadas, JWT, URLs de banco com senha, Vercel, webhooks, Mercado Pago): nenhum achado. O único `.env` no histórico (`apps/web/.env.production` do reidasvendas, commit 20ab1fb) só tem variáveis `NEXT_PUBLIC_*` (públicas por definição).
- **cofre-os** (privado): não clonado; fora do escopo de leitura desta sessão.
