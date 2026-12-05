# Adarsh Kesharwani — Open-Source Portfolio (`adarshk.me`)

An editorial, motion-driven open-source portfolio built with React 19, TypeScript, Vite, Tailwind CSS v4, React Bits, Watermelon UI, Coconut-style primitives, Apache ECharts, and Anime.js v4.

## Run Locally

```bash
npm install
npm run dev
```

## Production Build & Static Prerender

```bash
npm run build
npm run preview
```

`npm run build` runs:
1. `scripts/fetch-contributions.mjs` (fetches live Wikimedia Gerrit changes if `GERRIT_OWNER` is set, otherwise uses the verified fallback dataset in `src/data/content.ts`)
2. `tsc -b` strict TypeScript check
3. `vite build` client bundle
4. `vite build --ssr` + `scripts/prerender.mjs` (injects static HTML into `dist/index.html` so content works without JavaScript and link previews/SEO read full content)

## Deploy

- **Vercel / Cloudflare Pages / Netlify:**
  - Build command: `npm run build`
  - Output directory: `dist`
  - Optional env var: `GERRIT_OWNER=<your-wikimedia-gerrit-username>`
  - Optional serverless endpoint included at `api/contributions.ts` with edge caching (`s-maxage=3600`).

## Updating Content

All portfolio copy, headline fallbacks, tools, community milestones, skills, and the 45-patch ledger live in `src/data/content.ts`. Adding or editing a patch entry updates the headline counters, Exploded Codebase layers, ECharts visualizations, and Patch Ledger automatically.

## Effect Tuning Knobs

- Hero Aurora speed/intensity/stops: top of `src/components/sections/HeroSection.tsx`
- Spray canvas speed/intensity/fade/accent: top of `src/components/SprayOverlay.tsx`
- Exploded Codebase scroll sync/spread/parallax: top of `src/components/sections/ExplodedCodebaseSection.tsx`
- Shared motion easing & spring presets: `src/lib/motion.ts`
