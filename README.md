# UtilyHub

A hub that lists my apps and hosts a few small tools. Built with [Next.js](https://nextjs.org) and Tailwind CSS.

## Commands

Needs Node.js 20.9 or later.

- `npm run dev`: run the site at http://localhost:3000
- `npm test`: run the tests
- `npm run lint`: check the code
- `npm run build`: build the site for production
- `npm start`: serve that build at http://localhost:3000

## Add an app

Add an entry to `src/apps.js`. It gets a shop on the home page, its own page at `/apps/<slug>`, and a line in the sitemap. To put a drawing in its shop window, add one to `src/components/scenes.js`; without it the window shows the app's first letter.

## Add a tool

Create `src/app/<tool-name>/page.js`, then add a link in `src/components/Header.js` and `src/components/Footer.js`, and its path in `src/app/sitemap.js`.

## Look

Colours are in `src/app/globals.css`, with a day set and a night set that follows the visitor's device. The logo is `src/components/Logo.js`. If it changes, update `src/app/icon.svg`, the PNG and ICO icons, and `public/og.png` to match.

## Deployment

The site is deployed on Vercel, which detects Next.js without extra settings. Canonical links and the sitemap use the project's domain on Vercel, so redeploy after changing the domain.
