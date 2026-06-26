# Grandma's Kitchen · Bếp Bà Ngoại — Website

Elegant one-page site for the French–Vietnamese restaurant in Dương Đông, Phú Quốc.
Built with **Next.js 16** (App Router), **Tailwind CSS v4**, and **Framer Motion**.

## Run locally

```bash
npm install        # first time only
npm run dev        # dev server with hot reload → http://localhost:3000
npm run build      # production build
npm run start      # serve the production build
```

## Project structure

```
src/
  app/
    layout.tsx        # fonts (Playfair Display + Inter), SEO metadata, <head>
    page.tsx          # composes all sections + JSON-LD structured data
    globals.css       # design tokens (colors, fonts, motion) + base styles
  components/
    Nav.tsx           # sticky nav, frosted-on-scroll, mobile drawer
    Hero.tsx          # full-screen lantern hero, ken-burns + parallax
    Marquee.tsx       # scrolling brand strip
    Story.tsx         # about + chef/dining-room images + stats
    Specialties.tsx   # signature dish cards
    Menu.tsx          # animated category tabs + bilingual price lists
    Gallery.tsx       # masonry grid + lightbox (keyboard navigable)
    Reservation.tsx   # booking form → WhatsApp or email
    Visit.tsx         # hours, address, OpenStreetMap, contact buttons
    Footer.tsx
    motion.tsx        # reusable scroll-reveal animation helpers
    icons.tsx         # brand SVGs (WhatsApp, ornaments)
  lib/
    site.ts           # ⭐ contact, hours, address, links — edit here
    menu.ts           # ⭐ full menu data — edit here
public/images/        # optimized photos (hero / story / dishes / gallery / brand)
```

## Editing content

- **Menu items & prices** → `src/lib/menu.ts`
- **Hours, address, phone, WhatsApp, Instagram, email** → `src/lib/site.ts`
- **Photos** → replace files in `public/images/**` (keep the same filenames, or
  update the references). Source photos are optimized JPEGs (~150–300 KB each).

## Reservations

The booking form has no backend. On submit it opens the guest's WhatsApp (or email)
with all the booking details pre-filled, sent to the number in `site.whatsapp`.
Nothing to host or maintain — replies are handled directly in WhatsApp.

## Map

The embedded map uses **OpenStreetMap** (no API key, embeds anywhere). The
"Open in Google Maps" links use the exact text address for directions. To fine-tune
the pin, edit `mapEmbed` (marker lat/lon) in `src/lib/site.ts`.

## Deploy

Static-optimized — deploy anywhere that runs Next.js (Vercel recommended:
`vercel` / push to a connected repo). The build output is fully static (`○ Static`),
so it can also be exported to a CDN.

## Brand

- Fonts: Playfair Display (display) · Inter (body)
- Palette: warm cream, espresso ink, brand gold, lantern terracotta, jade green
- Logo: `public/images/brand/logo.png`
