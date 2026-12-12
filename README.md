# Suyash Pawar — Portfolio

Single-page portfolio for Suyash Pawar, a full-stack developer.

## Stack

- Vite + React 19
- Plain CSS with custom properties
- Instrument Serif display type and Inter interface type
- One fixed full-screen hero film behind the whole page, with an animated aurora fallback
- One scroll engine (GSAP ScrollTrigger) drives the valley veil, hero exit and progress bar via CSS variables; GSAP also choreographs the About reveal, the drawing experience timeline, and the stacking project panels
- CSS handles hover, entrance, ticker, and the reveal-on-scroll used by headings, skills, and contact; count-up stats and a cursor spotlight are small React hooks
- To show real project screenshots, add `shot: { src, alt }` to a project in `src/sections/Projects.jsx`
- Dark glass design; reduced-motion preferences are respected

The resume is served from `public/resume.pdf` at `/resume.pdf`.

## Develop

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
npm run preview
```
