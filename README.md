# Naveen R | Portfolio

Source code for [naveenr-portfolio-nine.vercel.app](https://naveenr-portfolio-nine.vercel.app), built as an editorial, token-driven engineering portfolio covering AI automation, document reasoning pipelines, and full-stack web tools.

## Highlights
- **Design system:** Warm archival light and matte-carbon dark themes using CSS custom properties, Newsreader / IBM Plex Sans / IBM Plex Mono typography, hairline rules, and a single vermilion accent.
- **Interactive architecture diagrams:** Inline SVG schematics where every node is clickable and keyboard-focusable to inspect its layer, responsibility, and interface contract.
- **Official local icons:** 35 Simple Icons vector marks bundled locally with zero runtime CDN requests.
- **Optimized media:** Compressed WebP project screenshots and a 300 DPI resume preview (`public/Naveen_R_Resume.png`).
- **AI / crawler discoverability:** Static `<noscript>` profile summary, JSON-LD `Person` + `ScholarlyArticle` schema, `public/llms.txt`, `public/robots.txt`, and `public/sitemap.xml`.
- **Contact form:** Sends via EmailJS when `VITE_EMAILJS_*` variables are configured; otherwise opens a pre-filled `mailto:` draft with a one-click Copy Draft button.

## Tech Stack
- Vite 5 · React 18 · TypeScript 5 · Tailwind CSS 3
- Zod validation · `@emailjs/browser` · `react-helmet-async` · `lucide-react`

## Local Development

```bash
npm install
npm run dev
```

## Build & Checks

```bash
npm run build
npx tsc -p tsconfig.app.json --noEmit
npm run lint
```

## Environment Variables (Optional)
Create `.env` from `.env.example` if enabling direct EmailJS delivery:

```env
VITE_EMAILJS_SERVICE_ID=your_service_id
VITE_EMAILJS_TEMPLATE_ID=your_template_id
VITE_EMAILJS_PUBLIC_KEY=your_public_key
```

## Deployment
Deployed automatically on Vercel from the `main` branch.
