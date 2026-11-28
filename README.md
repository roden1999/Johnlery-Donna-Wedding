# Johnlery & Dona Wedding Invitation

A responsive midnight-blue and silver wedding invitation for Johnlery Ramos and Dona Maala.

## Run locally

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

For deployment, set `NEXT_PUBLIC_SITE_URL` to the final public URL so social sharing images resolve correctly.

## Update before publishing

- The date is currently set to **December 18, 2026**, inferred from the supplied save-the-date portrait.
- Ceremony time and venue remain intentionally marked **To be announced**.
- Update `WEDDING_DATE`, the date copy, and the details section in `app/page.tsx` when the couple confirms them.

## Motion & animation

The invitation uses GSAP (ScrollTrigger + SplitText) and Lenis smooth scrolling:

- `app/components/OpeningGate.tsx` — the “Open invitation” doors (also starts the music)
- `app/components/CinematicIntro.tsx` — cinematic fly-through of the photo inside the giant “J & D” monogram
- `app/components/MotionDirector.tsx` — every scroll animation on the page (headline reveals, pinned quote, polaroids, gallery, parallax)
- `app/components/SmoothScroll.tsx` — Lenis smooth scrolling, paused while the gate, menu or photo viewer is open

Visitors with “reduce motion” turned on get the static layout.
