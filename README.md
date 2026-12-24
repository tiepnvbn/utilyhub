# UtilyHub

A hub that lists my apps and hosts a few small tools. Built with [Next.js](https://nextjs.org) and Tailwind CSS.

## Commands

Needs Node.js 20.9 or later.

- `npm run dev`: run the site at http://localhost:3000
- `npm test`: run the tests
- `npm run lint`: check the code
- `npm run build`: write the finished site to `out/`

## Add an app

Add an entry to `src/apps.js`. It gets a card on the home page, its own page at `/apps/<slug>`, and a line in the sitemap.

## Add a tool

Create `src/app/<tool-name>/page.js`, then add a link in `src/app/layout.js` and its path in `src/app/sitemap.js`.

## Deployment

The site is a static export, so any static host can serve `out/`. Netlify reads its settings from `netlify.toml`. Vercel detects Next.js without extra settings. The public address is set in `src/site.js`.
