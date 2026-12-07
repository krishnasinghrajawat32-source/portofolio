# Krishna Singh — Immersive 3D Developer Portfolio

Interactive 3D developer portfolio built with **Next.js (App Router)**, **TypeScript**, **Tailwind CSS**, **Three.js**, **React Three Fiber**, **Drei**, **Motion (`motion/react`)**, and **Lucide React**.

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Production Verification

```bash
npm run typecheck
npm run lint
npm run build
```

## Assets (`public/`)

The app automatically detects files in `public/` at build/server time via `src/lib/assets.ts`:

- **Real Portrait**: `public/images/krishna-portrait.jpg`
- **Resume PDF** (optional, enables the *Resume* button in Hero): `public/resume.pdf`
- **Apna Ghar Desktop Screenshot** (optional override for Stage 1 & Stage 6 on the single 3D laptop screen): `public/images/apna-ghar-desktop.png`
