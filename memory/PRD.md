# La Tavola — Italian Fine Dining (Milano) · PRD

## Original Problem
Complete production-ready single-page React + TypeScript + Vite website for the fictional Italian fine-dining restaurant "La Tavola" in Milano. 8 sections: Hero · Our Story · Il Menù · L'Ambiente · La Cantina · Il Cuoco · Reservations · Footer. Tech: R3F (Three.js), Framer Motion, Tailwind, Lucide, Lenis, sonner. Old-Italian-trattoria-meets-modern-editorial aesthetic.

## Architecture
- Frontend stack: Vite + TypeScript (converted from CRA), Tailwind, R3F (@react-three/fiber + drei), Framer Motion, lenis smooth scroll, sonner toasts, lucide-react icons.
- No backend in use — reservation form is UI-only and triggers sonner toast on submit.
- WebGL contexts lazy-mounted via IntersectionObserver in `Scene3D.tsx` to stay under the browser's WebGL context limit.

## Implemented (2026-12-13)
- Vite + TypeScript setup (replaces CRA): `index.html` at root, `vite.config.ts`, `tsconfig.json`, `src/main.tsx`, `src/App.tsx`.
- Tailwind theme with palette (parchment / espresso / gold / olive / cream) and font families (Cinzel Decorative, Cormorant Garamond, IM Fell English, Jost).
- Components: `Navbar`, `Hero` (TorusKnot + flour particles + CTA), `Story` (3D book + marquee), `Menu` (auto-scrolling 10 dish 3D cards), `DishModal`, `DishMeshes` (10 dish 3D scenes), `Ambiente` (CSS masonry + 3D RoomScene + lightbox), `WineSection` (scroll-driven LatheGeometry wine glass), `Chefs` (3D busts + photos), `Reservations` (gold particles BG + form + sonner toast), `Footer`.
- Data files: `data/dishes.ts` (real evocative Italian copy for all 10 dishes), `data/photos.ts` (stable Unsplash photo IDs).
- E2E testing passed at 100% (frontend) — see /app/test_reports/iteration_1.json.

## Backlog (P2)
- Add real backend persistence for reservations.
- Email/SMS confirmation via Resend or Twilio.
- Wine pairing AI recommendation (claude/gpt-5.2).
- Online ordering & gift-card purchase.
- Multilingual support (it/en).

## Next Actions
- Optional: replace Unsplash photo IDs with bespoke food photography.
- Optional: add `cookieless` analytics dashboard for reservation requests.

## UI Modernization Pass (2026-12-13 · v2)
- Replaced hero TorusKnot with elegant concentric gold ring emblem (lower geo complexity, no edge-on issues).
- Replaced 3D book in Story with a real Unsplash recipe-book photograph (faster, more authentic).
- Replaced 3D dish previews on menu cards with real food photos from `dishPhotos` (huge perf win, both card & modal now show photos).
- Removed heavy 3D restaurant scene in Ambiente; replaced with cinematic featured photo + masonry.
- Removed 3D chef busts; chef cards now lead with a tall portrait photo with name/title overlay.
- Increased Hero lighting (frontal PointLight) so gold reads properly.
- Removed React.StrictMode to avoid double-mount WebGL context issues.
- Forced Canvas to fill its wrapper with explicit `position:absolute; inset:0` style.

## Known Constraints
- Wine glass 3D shape uses LatheGeometry — looks proper but is non-photorealistic.
- Unsplash image IDs can occasionally 404 if Unsplash retires them; we use stable widely-shared IDs.
