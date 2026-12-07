# ŞAM — Taş, Avlu ve Yedi Kapı / Damascus / دمشق

Old Damascus architectural monograph exploring *ablaq* basalt-limestone masonry, courtyard microclimates (*bahra*, *eyvan*, *dehliz*), and seven historic gates across **Turkish (`/`)**, **English (`/en/`)**, and **Arabic RTL (`/ar/`)**.

## Stack

- **Framework:** Next.js 16.5.0 (App Router, Turbopack, static pre-rendered routes) & React 19.3.1
- **Motion & Smooth Scroll:** GSAP 3.15.1 + ScrollTrigger, Lenis 1.3.30
- **WebGL Courtyard Shader:** OGL 1.0.11 (`src/engine/gl/` and `src/motion/ablak.ts`)
- **Typography:** `Archivo`, `Instrument Sans`, `IBM Plex Mono`, `IBM Plex Sans Arabic` (`next/font/google`)

## Routes

- `/` · `/en/` · `/ar/` — Editorial landing page, interactive SVG Courtyard Anatomy (`CourtyardPlan`), index plate list, and historic gates index
- `/hakkinda/` · `/en/hakkinda/` · `/ar/hakkinda/` — Monograph & archive notes
- `/yapi/[slug]/` · `/en/yapi/[slug]/` · `/ar/yapi/[slug]/` — Four architectural plates (`ablak-ve-bahra`, `eyvan-tonozu`, `sedef-ve-bazalt`, `bab-tuma-gecidi`)

## Scripts

```bash
npm install
npm run dev      # Development server
npm run build    # Production build
npm run start    # Production server (http://localhost:3000)
npm run lint     # ESLint
```
