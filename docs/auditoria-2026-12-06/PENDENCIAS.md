# Lista única de pendências — 06/12/2026

## Precisa de acesso (5 minutos seus)

1. **Reconectar o conector da Vercel** no claude.ai (respondeu 403 nesta sessão). Sem ele não dá para listar projetos/domínios/variáveis, ver IDs de deployment nem fazer rollback por API.
2. **Token do GitHub CLI** válido na sessão (`gh auth login`), para: arquivar repositórios, editar descrição/topics, proteção de branch e criar repositório se você ainda quiser um `rv-ops` separado do `hub`.
3. **Search Console, GA4/Meta e Bing Webmaster**: conectar para medir campo (CrUX), enviar sitemaps e conferir eventos `whatsapp_click`.

## [DADO REAL NECESSÁRIO]

4. Foto real do Thiago para a home da Rei das Vendas (`data/oferta.ts → thiago.foto`).
5. Os 15 negócios reais de Franca para as demonstrações (nome, endereço, nota e nº de avaliações conferidos no Google).
6. Autorização por escrito do Valdeci para mostrar a Keeus como case na Rei das Vendas.
7. Conferir no site thiagopiola.com.br: o texto diz "há mais de 12 anos" e a ficha diz "14 anos como RT no varejo". Qual é o número certo?

## Decisões que só você toma (nada foi feito)

8. **saudegpt.com.br**: hoje é outro site (Cloudflare, SPA Vite, Lighthouse mobile 35, LCP 17 s). Opções: 301 para saudegpt.com, ou apontar para o projeto Vercel do repositório. Onde está a fonte desse SPA?
9. **spes.blog e thiagolab.com**: domínios na Vercel sem deployment (404). Republicar, apontar para outro lugar ou soltar o domínio?
10. **tpiolalocal.vercel.app** está no ar, mas o hub diz "Pausado; não publicar". Pausar o projeto na Vercel ou mudar a regra?
11. **Repositórios `thiago-lab`, `spes`, `terapeuta`, `chuteiras`** sumiram da conta. Excluídos de propósito? Se sim, atualizo o README do hub.
12. **Renomear tudo para `rv-<cliente>-<tipo>`**: quebra links e a integração Git↔Vercel se feito sem cuidado. Recomendo só depois de a Vercel estar conectada, um projeto por vez, com redirect de repositório do GitHub ativo.
13. **Páginas de serviço da Rei das Vendas** (tráfego, social media, CRM, consultoria, follow-up) seguem no ar e no sitemap, mas a oferta única não inclui anúncios nem redes sociais. Manter, reescrever ou redirecionar para /planos?
14. **Canibalização** de intenção em 4 grupos de URLs (ver mapa-palavra-chave-pagina.md).
15. **Arquivar** `ai-job-search` (fork parado), `inema-skills` (1 arquivo) e `piola-site-template`? Arquivar é reversível; não fiz sem OK.

## Técnico, próximo lote

16. Keeus: performance mobile 87 (TBT ~390 ms do framer-motion no hero). Trocar o parallax do hero por CSS (`animation-timeline: scroll()`) com fallback, e corrigir os 12 erros de lint herdados.
17. Tiãozinho: CLS 0,18 no mobile quando o app.js substitui o HTML pré-renderizado de `main#view`. Hidratar no lugar em vez de trocar o conteúdo.
18. Sentinela: 4 erros de lint herdados.
19. Rei das Vendas: 2 avisos altos restantes no `pnpm audit` (extract-zip dentro do @lhci/cli, sem correção publicada). Avaliar trocar o @lhci/cli pelo `lighthouse` direto no CI.
20. thiagopiola: o build local falha no `next/font/google` atrás de proxy. Self-host das fontes (woff2 em /public) remove a dependência de rede no build e acelera o LCP.
