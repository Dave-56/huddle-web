# Huddle website

Static landing page (Vite + React). No server code.

- `npm install`, then `npm run dev` to work on it, `npm run build` to build into `dist/`.
- Copy and demo scripts: `src/Page.tsx`. Styles: `src/globals.css`. Privacy page: `privacy.html`.
- Waitlist posts to a Loops form. Put the form ID in `.env.local` as `VITE_LOOPS_FORM_ID` (see `.env.example`) and in the Vercel project's environment variables.
- Share image source: `art-src/og.svg` (exported to `public/og.png`).

Before launch: replace `CONTACT_EMAIL` in `privacy.html`, and make the `og:image` URL in `index.html` absolute once the domain is chosen.
