# La Tavola · Italian Fine Dining (Milano)

A complete, single-page React + TypeScript + Vite website for the fictional Milan restaurant **La Tavola**. Built with React Three Fiber for the 3D moments, Framer Motion for choreography, Tailwind CSS for the design system, and Sonner for toasts.

> *"Cucina Italiana dal 1987 — handmade pasta, wood-fired soul, Milano."*

---

## What's inside

- **Hero** — Three.js golden ring emblem + drifting flour particles
- **Our Story** — Real recipe-book photo, marquee strip
- **Il Menù** — 10 dishes, auto-scrolling horizontal card strip, dish modal with story + steps
- **L'Ambiente** — Cinematic featured photo + masonry grid + click-to-zoom lightbox
- **La Cantina** — Scroll-driven 3D wine glass that fills with red wine, featured wine list
- **Il Cuoco** — Three photo-led chef cards
- **Reservations** — Underline-style form with Sonner success/error toasts on submit (UI-only)
- **Footer** — Logo, nav, social icons, copyright

The reservation form is intentionally **UI-only**: submit triggers a toast, nothing is persisted. The FastAPI backend in `/app/backend` exists from the template but is not used.

---

## Tech stack

| Layer            | Library                                                     |
| ---------------- | ----------------------------------------------------------- |
| Bundler & dev    | Vite 5                                                      |
| Language         | TypeScript 5                                                |
| UI               | React 18, Tailwind CSS 3, shadcn/ui primitives              |
| 3D               | three, @react-three/fiber, @react-three/drei                |
| Motion           | framer-motion, lenis (smooth scroll)                        |
| Icons            | lucide-react                                                |
| Toasts           | sonner                                                      |

---

## Run it locally

### 1. Prerequisites

- **Node.js ≥ 18** (recommended LTS 20). Check with `node -v`.
- **Yarn 1.x** (the project is `yarn`-managed; do not switch to npm).  
  Install with `npm i -g yarn` or `corepack enable && corepack prepare yarn@1.22.22 --activate`.

### 2. Clone

```bash
git clone <your-repo-url> la-tavola
cd la-tavola/frontend
```

> Note: only the `frontend/` directory is required for this site. The `backend/` directory contains an unused FastAPI template and can be ignored.

### 3. Install dependencies

```bash
yarn install
```

### 4. Environment variables

The project reads `REACT_APP_BACKEND_URL` from `frontend/.env`. The site does **not** call any backend, but the variable is kept so the template stays compatible. Create a `frontend/.env` if it does not exist:

```env
REACT_APP_BACKEND_URL=http://localhost:8001
```

### 5. Start the dev server

```bash
yarn start
# or
yarn dev
```

Vite will serve the site at:

```
http://localhost:3000
```

It listens on `0.0.0.0:3000` so it's reachable from your LAN as well.

### 6. Build for production

```bash
yarn build
```

The static bundle is emitted to `frontend/dist/`. You can preview it with:

```bash
yarn preview
```

Deploy `dist/` to any static host (Vercel, Netlify, Cloudflare Pages, S3 + CloudFront, GitHub Pages, etc.).

---

## How to test it (manual checklist)

After `yarn start`, walk through this checklist in the browser:

1. **Hero** — TorusKnot-replacement gold ring emblem is rendered on the dark background. Particles drift up. Title reads *La Tavola*. Move the mouse and the ring tilts subtly.
2. **Navbar** — Scroll down past 80px; nav glass-blurs to parchment. Click *Menu / Our Story / Atmosphere / Reserve* — page anchors smoothly via Lenis.
3. **Our Story** — Recipe-book photo on the right. Read three paragraphs. The auto-scrolling gold ticker runs below.
4. **Il Menù** — The horizontal card strip auto-scrolls left. Hover → it pauses. Click any card → modal opens with three real photos, a story paragraph, five preparation steps, the price in gold, and an *Add to Reservation Notes* button.
   - Verify all 10 dishes are present: Pizza Margherita, Spaghetti alla Carbonara, Lasagna alla Bolognese, Risotto alla Milanese, Ossobuco, Frittata di Stagione, Tiramisù, Gnocchi di Patate, Bistecca alla Fiorentina, Parmigiana di Melanzane.
   - Close modal with the **X** button, the backdrop, or **Escape**.
5. **L'Ambiente** — A cinematic dining-room photo with an overlay headline, then a masonry grid of 8 interior shots. Hover a tile → Italian phrase fades in. Click → fullscreen lightbox. Click anywhere outside the image to close.
6. **La Cantina** — Scroll slowly. The 3D wine glass fills with red wine as the section moves through the viewport. Read the four featured wines.
7. **Il Cuoco** — Three chef cards: Marco Ferretti, Giulia Conti, Lorenzo Bianchi.
8. **Reservations**
   - Submit the form empty → red toast *"Please complete name, email, and date."*
   - Fill name, email, date and submit → gold toast *"Grazie, {firstName}! …"*
9. **Mobile** — Resize the window below 768px. Tap the hamburger; a fullscreen dark overlay opens with stacked links. Tap *Reserve* to scroll to the form.

### Automated smoke test (optional)

If you have Playwright installed globally:

```bash
npx playwright codegen http://localhost:3000
```

This will open Playwright Inspector — record clicks for the dish modal and the reservation form, then save the resulting test file under `frontend/tests/`.

---

## Project layout

```
frontend/
├── index.html                  # Vite entry HTML (PostHog + Emergent badge live here)
├── vite.config.ts              # Vite config with `@` → `src` alias
├── tsconfig.json
├── tailwind.config.js          # Brand palette (parchment, espresso, gold, olive, cream)
├── postcss.config.js
├── src/
│   ├── main.tsx                # React entry
│   ├── App.tsx                 # Layout + Lenis smooth scroll + Toaster
│   ├── index.css               # Tailwind + base CSS variables + custom utilities
│   ├── data/
│   │   ├── dishes.ts           # The ten dishes: name, origin, price, story, steps
│   │   └── photos.ts           # Stable Unsplash photo IDs + fallback image
│   └── components/
│       ├── Navbar.tsx
│       ├── Hero.tsx
│       ├── Story.tsx
│       ├── Menu.tsx
│       ├── DishModal.tsx
│       ├── DishMeshes.tsx      # Per-dish 3D scenes (kept for reference)
│       ├── Ambiente.tsx
│       ├── RoomScene.tsx       # 3D restaurant interior (kept for reference)
│       ├── WineSection.tsx
│       ├── Chefs.tsx
│       ├── Reservations.tsx
│       ├── Footer.tsx
│       ├── Scene3D.tsx         # Lazy-mounted Canvas wrapper (IntersectionObserver)
│       └── shared/
│           ├── WavyDivider.tsx
│           ├── RomanNumeral.tsx
│           └── Laurel.tsx
└── public/
```

---

## Design system

| Token        | Value     | Used for                              |
| ------------ | --------- | ------------------------------------- |
| `parchment`  | `#F9F4EC` | Page background, light sections       |
| `cream`      | `#FFF8EE` | Hero text, light contrast surface     |
| `espresso`   | `#1C1208` | Body text on light bg, dark sections  |
| `gold`       | `#C9953C` | Accents, borders, hover, brand        |
| `gold-dark`  | `#A07828` | Hover state for gold buttons          |
| `olive`      | `#6B7C4A` | Secondary accent                      |

| Font (Google Fonts)     | Usage                          |
| ----------------------- | ------------------------------ |
| Cinzel Decorative       | Logo, all-caps section labels  |
| Cormorant Garamond      | Headings, italic pull quotes   |
| IM Fell English         | Dish names, decorative quotes  |
| Jost                    | Body, UI labels, prices        |

---

## Troubleshooting

- **Port 3000 is taken** → start with `yarn start --port 3001` or kill the conflicting process (`lsof -i :3000`).
- **Blank canvases / WebGL context lost** → modern browsers cap WebGL contexts (~16). The site lazy-mounts canvases via IntersectionObserver in `Scene3D.tsx`, so only canvases near the viewport stay live. Reload if you see context-lost warnings on first paint.
- **Some Unsplash photos don't load** → an `onError` handler swaps any failed photo to a guaranteed fallback (`fallbackFoodPhoto` in `src/data/photos.ts`). If you'd like different imagery, edit `src/data/photos.ts` and substitute photo IDs.
- **`yarn start` falls back to CRA / craco** → make sure you are inside `frontend/` (not the project root) and that `package.json` contains `"scripts": { "start": "vite ..." }`. If not, the dependencies were not migrated to Vite — re-run `yarn install`.

---

## License

This is a portfolio template. The Italian copy, dish stories, and structure are original; the imagery is sourced from Unsplash under the [Unsplash License](https://unsplash.com/license).

**Fatto con amore a Milano.**
