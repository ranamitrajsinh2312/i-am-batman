# BATMAN — The Dark Sentinel
## Next.js 15 Scroll-Driven Frame Sequence Site

---

## Project Structure

```
batman-next-export/
├── app/
│   ├── globals.css        — dark theme, fonts, grain, scanline
│   ├── layout.tsx         — root layout + metadata
│   └── page.tsx           — main page, section config
├── components/
│   ├── FrameSequence.tsx  — THE CORE: scroll → canvas frame player
│   ├── Nav.tsx            — fixed nav + progress bar + section dots
│   └── SectionOverlays.tsx — all 5 section text overlays
├── public/
│   └── frames/
│       ├── 1Vigil/        — 240 frames (ezgif-frame-001.jpg ... 240)
│       ├── 2Arsenal/      — 240 frames
│       ├── 3Batmobile/    — 240 frames
│       ├── 4Intel/        — 240 frames
│       └── 5Descent/      — 240 frames
├── next.config.ts
├── package.json
└── tsconfig.json
```

---

## Quick Start

```bash
# 1. Install dependencies
npm install

# 2. Run development server
npm run dev
# → Open http://localhost:3000

# 3. Build for production
npm run build
npm start
```

---

## How It Works

### FrameSequence.tsx
The core engine. For each section:
1. **Preloads** all 240 frames into memory on mount
2. **Sticks** the canvas to viewport while user scrolls through `scrollHeight` vh
3. **Maps** scroll progress (0–1) → frame index (0–239)
4. Uses `requestAnimationFrame` for smooth drawing — no jank
5. Shows a loading bar with bat symbol until frames are ready

### Scroll Heights
Each section is configured in `page.tsx`:
```ts
{ id: "vigil", folder: "1Vigil", frames: 240, scrollHeight: 400 }
```
`scrollHeight: 400` means 400vh of scroll = plays through all 240 frames.
**Increase this number** to slow down the frame playback per scroll.
**Decrease** for faster playback.

### Adding/Changing Content
- **Text overlays**: edit `components/SectionOverlays.tsx`
- **Section order**: edit the `SECTIONS` array in `app/page.tsx`
- **Scroll speed**: change `scrollHeight` values in `app/page.tsx`

---

## Performance Notes

- All frames load in parallel on page load
- Canvas is GPU-accelerated via `will-change: transform`
- Images are served as static assets from `/public/frames/`
- For deployment: use a CDN (Vercel, Netlify) for best frame loading speed

## Deployment

```bash
# Vercel (recommended — auto CDN for frames)
npm i -g vercel
vercel

# Or static export
# In next.config.ts add: output: 'export'
npm run build
# Serve the /out folder
```
