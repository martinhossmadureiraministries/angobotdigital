# ANGOBOT DIGITAL AO

Website institucional responsivo da ANGOBOT DIGITAL AO, desenvolvido com React, TypeScript e Vite.

## Executar localmente

```bash
npm install
npm run dev
```

Para validar a versão de produção:

```bash
npm run build
npm run preview
```

## SEO e indexação

A origem pública actualmente configurada é `https://angobotdigitalao.vercel.app`. O site inclui metadados por rota, HTML inicial com títulos e canonicals específicos, dados estruturados da organização, imagem Open Graph, ícones, `robots.txt` e `sitemap.xml`.

Depois de publicar, registe esta origem no Google Search Console e no Bing Webmaster Tools e submeta `https://angobotdigitalao.vercel.app/sitemap.xml` em ambos. A verificação de propriedade depende das contas do proprietário e deve ser concluída nelas; não há tokens de verificação guardados no repositório. Se a origem pública mudar para um domínio próprio, actualize-a em `seo.config.json`, `index.html`, `public/robots.txt` e `public/sitemap.xml`.

A homepage, a biblioteca de modelos e o Universo estão incluídos no sitemap. As páginas autónomas dos modelos são demonstrações conceptuais com marcas fictícias e estão marcadas `noindex` para não serem apresentadas como sites reais da Angobot ou dos seus clientes.

## Estrutura

- `src/pages/HomePage.tsx` — página inicial, serviços, conceitos, vantagens e contacto.
- `src/pages/TemplatesPage.tsx` — biblioteca pesquisável e filtrável com 20 modelos.
- `src/data/templates.ts` — catálogo tipado dos modelos e categorias.
- `src/components/TemplatePreview.tsx` — cartões visuais da biblioteca, com fotografia por sector.
- `public/sites/<slug>/index.html` — páginas HTML independentes para explorar cada modelo sem a moldura da Angobot.
- `public/sites/<slug>/data.json` e os renderizadores de `public/sites/<slug>/` — conteúdo e interacções fictícias de cada demonstração autónoma. `public/sites/site.css` contém apenas a base comum; cada `design.css` e `interactions.css` carrega exclusivamente o tema e os controlos daquele modelo.
- `src/immersive-home.css` — identidade visual escura, carregada apenas na página inicial.
- `public/images/templates/detail-*.webp` — imagens optimizadas das demonstrações; `previews/` contém versões leves para cartões.
- `src/lib/contact.ts` — número comercial e construção dos links para WhatsApp.

Os cartões abrem as páginas de demonstração em novas abas. As marcas, contactos e conteúdos dos 20 sites são exemplos fictícios; os formulários não enviam dados. Os pedidos de orçamento na biblioteca continuam a abrir o WhatsApp comercial.
