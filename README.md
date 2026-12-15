# ANGOBOT DIGITAL AO

Website institucional responsivo da ANGOBOT DIGITAL AO (Cuíto, Bié, Angola), desenvolvido com React 18, TypeScript e Vite 6. Inclui a biblioteca de 20 modelos de websites, o Universo interactivo e o **Blog** de novidades.

## Executar localmente

Requisitos: Node.js 22 (fixado em `engines.node` do `package.json`, usado também pela Vercel) e npm.

```bash
npm ci
npm run dev
```

O servidor de desenvolvimento escuta em `0.0.0.0` e aceita os anfitriões `localhost`, `127.0.0.1`, `*.e2b.app` e `*.vercel.app` (ver `allowedHosts` em `vite.config.ts`). Para expor outro túnel, acrescente o domínio nessa lista.

Para validar a versão de produção:

```bash
npm run build
npm run preview
```

## Scripts

| Comando | O que faz |
| --- | --- |
| `npm run dev` | Servidor de desenvolvimento Vite. |
| `npm run build` | `tsc -b` + `vite build` + geração dos shells SEO (`scripts/generate-seo-shells.mjs`). |
| `npm run preview` | Pré-visualização local do `dist/`. |
| `npm run typecheck` | Verificação de tipos (`tsc -b`). |
| `npm run lint` | ESLint (TypeScript, React Hooks, scripts e runtime dos modelos). |
| `npm run test` | Testes Vitest (SEO, catálogo, contrato das demonstrações, blog, runtime). |
| `npm run check` | Lint + typecheck + testes + build. |

## Deploy na Vercel

O único alvo de deploy é a **Vercel** (o antigo alvo Cloudflare Workers/wrangler foi removido). Configuração em `vercel.json`:

- Build command: `npm run build`; output directory: `dist`.
- Rewrites limpos para `/templates`, `/universo`, `/blog` e `/blog/:slug` para os respectivos shells HTML gerados no build (`templates.html`, `universo.html`, `blog.html`, `blog/<slug>.html`).
- `/preview/:slug` e `/templates/:slug` reescrevem para `/` (o cliente valida o slug e redirecciona para a demonstração autónoma).
- Não há catch-all: endereços desconhecidos recebem um 404 real da Vercel com `dist/404.html` (shell gerado sem canonical e com `noindex`), evitando “soft 404”.
- Cabeçalho `X-Robots-Tag: noindex, follow` em `/sites/*` como reforço das páginas de demonstração.

## Rotas

| Rota | Descrição |
| --- | --- |
| `/` | Página inicial (serviços, conceitos, modelos, blog, contacto). |
| `/templates` | Biblioteca pesquisável e filtrável com os 20 modelos. |
| `/templates/:slug` | Redirecciona para a demonstração autónoma em `/sites/<slug>/index.html`. |
| `/universo` | Mapa interactivo dos 20 modelos por sector; `/universo?demo=<id>` abre a demonstração. |
| `/blog` | Índice do blog com pesquisa, filtro por categoria e destaque. |
| `/blog/:slug` | Artigo individual (ex.: `/blog/lancamento-biblia-de-estudo-epignosis`). |
| `/preview/:slug` | Redirecciona para a demonstração autónoma. |

## Blog

Os artigos vivem em `src/data/blogPosts.json` e são tipados em `src/data/blog.ts`. Para publicar um novo artigo:

1. Adicione um objecto em `src/data/blogPosts.json` com `slug`, `title`, `description`, `excerpt`, `publishedAt`, `category`, `cover` e `content` (blocos `lead`, `paragraph`, `heading`, `list`, `facts`, `gallery`, `links`, `contacts`, `callout`, `quote`, `cta`).
2. Coloque as imagens em `public/images/blog/<tema>/` (WebP optimizado).
3. Execute `npm run build`: o script SEO gera automaticamente `dist/blog/<slug>.html`, actualiza `sitemap.xml` e os testes verificam capas e imagens.

O primeiro artigo é o anúncio do lançamento da **Bíblia de Estudo Epignósis** (parceria com o Ministério Martinho S. S. Madureira): app gratuito para Android, Windows e Web, com suporte PWA, disponível em `https://portal-epignosis.vercel.app`, repositório público em `https://github.com/martinhossmadureiraministries/BEE-APP`, contactos `martinhossmadureiraministries@gmail.com` ou `angobotdigital@gmail.com`, e lançamento oficial a **25 de Dezembro de 2026**.

## Adicionar páginas novas (e manter o sitemap actualizado)

Sempre que for adicionada uma página pública (não sensível), o sitemap e o shell HTML têm de ser actualizados. O processo é declarativo:

1. Crie a página React em `src/pages/` e registe a rota em `src/App.tsx`.
2. Acrescente a entrada correspondente em `seo.config.json` → `pages`:
   ```json
   { "path": "/servicos", "file": "servicos.html", "title": "…", "description": "…", "lastmod": "2026-12-20" }
   ```
3. Acrescente o rewrite em `vercel.json` (`/servicos` → `/servicos.html`) e, se quiser testar em `npm run preview`, a regra equivalente em `vite.config.ts` (função `cleanUrlRewrite`).
4. Execute `npm run build`: o gerador cria `dist/servicos.html` e inclui automaticamente `/servicos` em `dist/sitemap.xml` (com `lastmod`).
5. Os testes (`tests/seo.test.ts`) garantem que todas as rotas de `seo.config.json` têm shell, rewrite e entrada no sitemap.

O sitemap é gerado a partir de `seo.config.json` (`pages`) + `src/data/blogPosts.json` (artigos). Páginas **não sensíveis** entram automaticamente; páginas sensíveis/internas (ex.: `/admin`) devem ser marcadas com `"indexable": false` (e opcionalmente `"private": true`) — o gerador cria o shell com `noindex` e exclui-as do sitemap, e `robots.txt` aplica `Disallow` às regras listadas em `seo.config.json` → `disallow` (`/admin`, `/preview/`, `/templates/`). Rotas privadas não devem ser adicionadas a `pages` com `indexable: true`.

## SEO e indexação

A origem pública configurada é `https://angobotdigitalao.vercel.app` (`seo.config.json`). O pipeline de SEO:

- `src/lib/seo.ts` + `src/components/SeoManager.tsx` — título, descrição, canonical, Open Graph, Twitter Card e `robots` por rota (incluindo `og:type=article` nas páginas de artigo e `noindex` em 404/redirects).
- `src/pages/BlogPostPage.tsx` — injecta JSON-LD `BlogPosting` com datas, capa e editor.
- `scripts/seo-shells-lib.mjs` + `scripts/generate-seo-shells.mjs` — no fim do build, gera shells HTML pré-renderizados para `/`, `/templates`, `/universo`, `/blog`, cada artigo (com metadados do artigo e sem dimensões da imagem genérica) e `404.html`, sincroniza o JSON-LD da organização com `seo.config.json` e `src/data/contact.json`, e produz `dist/sitemap.xml` (com `lastmod`) e `dist/robots.txt`.
- `public/sites/*` — as páginas de demonstração dos modelos estão marcadas `noindex`.

A verificação Google Search Console está embutida em `index.html` (propagada a todos os shells):

```html
<meta name="google-site-verification" content="GGalWT3VH9NriHxz1WU8RKYBTYjbKmEXXbtN9tjT25I" />
```

`seo.config.json` guarda o mesmo valor em `siteVerification.google` e o build falha se a tag desaparecer do `index.html`. O ficheiro de verificação também está pronto para o método HTML (meta tag) do Search Console.

URL do sitemap: **https://angobotdigitalao.vercel.app/sitemap.xml** (listado em `robots.txt`; `https://angobotdigitalao.vercel.app/robots.txt`).

Depois de publicar, verifique a propriedade no Google Search Console (a tag meta acima) e submeta `https://angobotdigitalao.vercel.app/sitemap.xml` em Sitemaps. O mesmo sitemap pode ser submetido no Bing Webmaster Tools. Se a origem mudar para um domínio próprio, actualize `seo.config.json` e `index.html` (restantes referências são geradas no build).

## Contactos

Os dados de contacto são a fonte única em `src/data/contact.json` (WhatsApp `+244 974 723 062`, e-mail `angobotdigital@gmail.com`, e-mail do ministério parceiro), consumidos por `src/lib/contact.ts`, pelo JSON-LD e pelos ecrãs do blog.

## Estrutura

- `src/pages/HomePage.tsx` — página inicial, serviços, conceitos, modelos em destaque, notícias e contacto.
- `src/pages/TemplatesPage.tsx` — biblioteca pesquisável e filtrável com 20 modelos.
- `src/pages/BlogPage.tsx` / `src/pages/BlogPostPage.tsx` — índice e leitura de artigos.
- `src/features/universe/` — experiência “Universo” (mapa, HUD, painel comercial, pré-visualização de demonstrações).
- `src/data/templates.ts` — catálogo tipado dos modelos e categorias.
- `src/data/blogPosts.json` + `src/data/blog.ts` — conteúdo e utilitários do blog.
- `public/sites/<slug>/index.html` — páginas HTML independentes para explorar cada modelo sem a moldura da Angobot; `site-runtime.js` e `site.js` são os utilitários partilhados.
- `src/immersive-home.css`, `src/blog.css`, `src/blog-news.css` — estilos específicos carregados sob demanda.
- `tests/` — testes Vitest; `scripts/` — pipeline de shells SEO.
- `eslint.config.js`, `.github/workflows/ci.yml` — lint e integração contínua (lint, typecheck, testes, build).

Os cartões de modelos abrem as páginas de demonstração em novas abas. As marcas, contactos e conteúdos dos 20 sites são exemplos fictícios; os formulários não enviam dados. Os pedidos de orçamento abrem o WhatsApp comercial.

## Resolução de problemas

- **`tsc -b` falha por imports JSON**: `resolveJsonModule` deve continuar activo em `tsconfig.app.json` (`seo.config.json`, `contact.json` e `blogPosts.json` são importados em TypeScript).
- **Página dá 404 na Vercel após deploy**: confirme que `vercel.json` foi incluído e que o build gerou `templates.html`, `universo.html`, `blog.html` e `blog/<slug>.html`.
- **Imagem de partilha errada num artigo**: a capa vem do campo `cover.src` em `blogPosts.json`; depois de mudar, rebuild para regenerar `dist/blog/<slug>.html`.
- **Teste de contrato falha**: algum `public/sites/<slug>/site.js` passou a ler um campo de `site.*` inexistente no respectivo `data.json` ou uma pasta de modelo foi renomeada sem actualizar `src/data/templates.ts`.
- **Build falha na Vercel em `tsc -b` (`Cannot find module 'node:fs'`, `Cannot find name '__dirname'`) mas passa localmente**: `@types/node` é usado por `vite.config.ts`, por isso precisa de ser uma `devDependency` explícita do `package.json`. Sem essa declaração, o npm 10 (Node 22) ainda a instala por ser peer dependency do Vite, mas o npm 11 (Node 24+) já não instala peers opcionais e o typecheck falha no CI/Vercel. Não remova `@types/node` de `devDependencies` e mantenha `engines.node: "22.x"` para o ambiente local, CI e Vercel usarem a mesma versão.
- **Vercel: "The deployment was blocked because the commit author did not have contributing access to the project on Vercel"**: aconteceu enquanto o repositório era privado no plano Hobby (que não suporta colaboração). Foi resolvido em 15/12/2026 tornando o repositório público — a colaboração é gratuita em repositórios públicos. Se voltar a acontecer (por exemplo, se o repositório voltar a ser privado), as opções são: manter o repositório público; ligar a conta GitHub `martinhossmadureiraministries` à conta Vercel dona da equipa (Account Settings → Login Connections); ou passar ao plano Pro e adicionar o membro à equipa. Depois de resolver, fazer Redeploy em Vercel → Deployments ou um novo push para `main`.
