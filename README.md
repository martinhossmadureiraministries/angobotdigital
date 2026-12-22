# AngoBot Digital AO — website público

Site de apresentação estático (HTML/CSS/JS) para a AngoBot Digital AO, com blog, labs, portfólio e formulário de contacto. Versão **1.4.0 (lançamento)**.

## Estado
- **Indexável**: `vercel.json` define `X-Robots-Tag: index, follow` nas páginas (`noindex` só em `/api/*`); `robots.txt` com `Allow: /` e `Sitemap:`.
- `public/sitemap.xml` com 18 endereços.
- Cada página tem `<link rel="canonical">` e JSON-LD Organization.
- Favicon do mascote (`public/favicon.png` e `public/favicon.ico`).
- Página de privacidade (`public/privacidade.html`), ligada no rodapé.

## Estrutura
- `public/` — site estático servido pela Vercel (`outputDirectory: public`).
- `server.js` / `publication.js` — **apenas para o servidor Node local** (envio direto de e-mail com `GMAIL_APP_PASSWORD`); não correm no alojamento estático da Vercel.
- `vercel.json`, `package.json`, `.gitignore` — configuração de alojamento.
- `PLANO.md` — estado e checklist de lançamento.
- `GUIA-GITHUB-VERCEL.md` — guia de publicação na Vercel Pro.

## Servidor local (opcional)
Requer Node 22+. O servidor serve `public/` e, se configurado, envia o contacto por e-mail:
```bash
npm ci
GMAIL_APP_PASSWORD=sua_app_password npm start
```
Sem a palavra-passe de aplicação Gmail, o formulário prepara um rascunho no Gmail que o visitante confirma; WhatsApp também está disponível.

## Contacto
WhatsApp: +244 927 791 547 · +244 974 723 062 · angobotdigital@gmail.com

## Notas de lançamento
Antes de divulgar, confirmar: autorização dos projectos do fundador no portfólio, preços e textos em `servicos/*`, e o texto final de privacidade. Ver `PLANO.md`.
