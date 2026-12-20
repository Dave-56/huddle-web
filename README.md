# Huddle website

Static landing page (Vite + React). No server code.

- `npm install`, then `npm run dev` to work on it, `npm run build` to build into `dist/`.
- Copy and demo scripts: `src/Page.tsx`. Styles: `src/globals.css`. Privacy page: `privacy.html`.
- Waitlist posts to a Loops form. The form ID lives in `.env` as `VITE_LOOPS_FORM_ID` (it is public, not a secret).
- Share image source: `art-src/og.svg` (exported to `public/og.png`).

Share tags in `index.html` point at huddle.uselayer.sh; update them if the domain changes.
