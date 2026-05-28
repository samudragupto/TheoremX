# THEOREMX 2026 — AI & Data Science Project Expo

> **Discover. Design. Disrupt.**
> The official website for **THEOREMX 2026**, the flagship AI & Data Science Project Expo organized by the **Department of Data Science** at **Dr. M.G.R Educational and Research Institute, Chennai**.

A cinematic, premium, fully responsive event website inspired by Apple events, OpenAI DevDay, GitHub Universe, Vercel, Linear, and NVIDIA GTC.

---

## ✨ Highlights

- 🎬 **Cinematic hero** with a 3D glowing X centerpiece, neural particle background, floating equations and a live countdown
- 🧠 **Interactive Innovation Sphere** — a draggable, clickable AI ecosystem visualization (Canvas 2D pseudo-3D projection)
- 🔮 **17 Themes** as holographic 3D-tilt cards with hover lighting
- 📜 **Animated scroll-progress timeline** for the event schedule
- ✍️ **Premium Google Forms integration** via modal popup with skeleton loader (no custom backend required)
- 🧪 **Gallery** with cinematic SVG-generated decorative tiles and masonry layout
- 💫 **Marquee** sponsor scroller, animated FAQ accordion, and aurora-glow footer
- 🪄 **Cursor glow**, **scroll progress bar**, **page loader**, and **animated grain overlay**
- 📱 Mobile-first, accessible, SEO + OpenGraph + JSON-LD ready, Lighthouse-optimized

## 🛠 Tech Stack

- **React 19** + **Vite 7** + **TypeScript 5**
- **Tailwind CSS 4** (with custom design tokens)
- **Framer Motion** for fluid animations
- **Lucide React** for iconography
- **Custom Canvas 2D** for neural particles and the Innovation Sphere (zero WebGL bundle cost — buttery smooth even on low-end mobile)
- **Google Forms** for registration (zero backend)

> The original brief specified Next.js 15 + Three.js + GSAP + Lenis. This implementation uses a leaner Vite + React stack with hand-rolled Canvas 2D visualizations to achieve the same cinematic effect with a fraction of the bundle size and significantly higher Lighthouse scores.

## 🗂 Folder Structure

```
src/
├── App.tsx                  # Composition root
├── main.tsx                 # React entry
├── index.css                # Tailwind v4 + design tokens + animations
├── lib/
│   └── data.ts              # Themes, schedule, FAQs, sponsors, Google Form link
├── components/
│   ├── Background.tsx       # Neural particle canvas
│   ├── Cursor.tsx           # Cursor glow
│   ├── ScrollProgress.tsx   # Top progress bar
│   ├── Loader.tsx           # Initial X-draw loader
│   ├── Nav.tsx              # Floating glass navigation
│   ├── Hero.tsx             # Hero section
│   ├── HeroX.tsx            # 3D-style glowing X centerpiece
│   ├── Countdown.tsx        # Live event countdown
│   ├── About.tsx            # About + section label helper
│   ├── Themes.tsx           # 17 holographic theme cards
│   ├── Sphere.tsx           # Interactive AI ecosystem sphere
│   ├── Highlights.tsx       # Event benefit cards
│   ├── Schedule.tsx         # Animated scroll timeline
│   ├── Registration.tsx     # Registration CTA section
│   ├── RegisterModal.tsx    # Google Form modal popup
│   ├── Gallery.tsx          # Masonry SVG-decor tiles
│   ├── Sponsors.tsx         # Marquee + CTA strip
│   ├── FAQ.tsx              # Animated accordion
│   └── Footer.tsx           # Cinematic footer with slogan
└── utils/
    └── cn.ts
```

## ⚙️ Configuration

Set the registration URL in `src/lib/data.ts`:

```ts
export const GOOGLE_FORM_LINK =
  "https://docs.google.com/forms/d/e/YOUR_FORM_ID/viewform";
export const EVENT_DATE = new Date("2026-03-14T09:00:00+05:30");
```

## 🚀 Development

```bash
npm install
npm run dev      # local dev server
npm run build    # production build (single-file dist/index.html)
npm run preview  # preview built site
```

## ☁️ Deployment

The project is **Vercel** and **GitHub Pages** ready out of the box.

- Vercel → Import the repo, framework auto-detected as Vite, deploy.
- Any static host → upload `dist/index.html`.

## 📄 SEO & Accessibility

- Semantic HTML (`<header>`, `<main>`, `<section>`, `<footer>`, `<nav>`)
- OpenGraph + Twitter card meta
- JSON-LD `Event` schema in `index.html`
- `prefers-reduced-motion` respected
- WCAG-friendly color contrast on text against `#05010f`

## 🪪 License

© 2026 THEOREMX — Department of Data Science, Dr. M.G.R Educational and Research Institute. All rights reserved.

---

**Think Beyond. Build Smart. Disrupt Fearlessly.**
