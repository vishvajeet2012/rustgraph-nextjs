# RustGraph Landing Page (Next.js Latest + Anime.js + SEO/GEO/AEO)

Official-palette landing page for [RustGraph](https://github.com/vishvajeet2012/RustGraph), built with **Next.js (latest App Router)**, **React 19**, **Tailwind CSS v4**, and **Anime.js**.

## Brand & Design Tokens (from `docs/logo.svg`)
- Vault Background: `#1a1814` / `#13110e`
- Surface / Card: `#2a241c` / `#221e18`
- Accent Node (Rust): `#e25b2a`
- Wordmark Cream: `#f4efe6`
- Primary Graph Stroke: `#d9cbb8`
- Secondary Text / Edges: `#b7aa98` / `#8d8274`
- Fonts: `Space Grotesk` (Display), `Inter` (Body), `JetBrains Mono` (Code/MCP)

## SEO, GEO & AEO Features Included
- Full Next.js `Metadata` API (`title`, `description`, `openGraph`, `twitter`, `canonical`, `robots`)
- JSON-LD `@graph` structured data (`WebSite`, `SoftwareApplication`, `FAQPage`)
- `public/llms.txt` for AI search & generative engine discovery (GEO)
- Native `src/app/robots.ts` (allowing `GPTBot`, `ClaudeBot`, `PerplexityBot`, `Google-Extended`) and `src/app/sitemap.ts`

## Run Locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).
