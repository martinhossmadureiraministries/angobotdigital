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

## Estrutura

- `src/pages/HomePage.tsx` — página inicial, serviços, conceitos, vantagens e contacto.
- `src/pages/TemplatesPage.tsx` — biblioteca pesquisável e filtrável com 20 modelos.
- `src/data/templates.ts` — catálogo tipado dos modelos e categorias.
- `src/components/TemplatePreview.tsx` — cartões visuais da biblioteca, com fotografia por sector.
- `public/sites/<slug>/index.html` — páginas HTML independentes para explorar cada modelo sem a moldura da Angobot.
- `public/sites/site-data.json`, `site.css` e `site.js` — conteúdo fictício, estilos e interacções das demonstrações autónomas.
- `src/lib/contact.ts` — número comercial e construção dos links para WhatsApp.

Os cartões abrem as páginas de demonstração em novas abas. As marcas, contactos e conteúdos dos 20 sites são exemplos fictícios; os formulários não enviam dados. Os pedidos de orçamento na biblioteca continuam a abrir o WhatsApp comercial.
