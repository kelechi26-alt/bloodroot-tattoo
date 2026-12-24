# Bloodroot Tattoo Collective

Website for **Bloodroot Tattoo Collective** in Morgantown, WV, built on Cloudflare Workers Static Assets, Vite, React 19, shadcn/ui (`base-nova`), and Tailwind CSS v4.

- **Configured staging hostname** is `bloodrootwv.peacockery.studio`. Verify DNS and the deployment before sharing it.
- **Studio Address:** 1315 Airport Blvd, Building 2, Morgantown, WV
- **Consent Form:** [InkedIn Studio Consent Form](https://link.inkedin.tools/widget/form/i9sPtInFOwsmfuBzlDfl)

## Resident Artists

- **Kelechi Ejimofor** ([@kelech](https://www.instagram.com/kelech/)) — `Kelechinks@gmail.com`
- **Alex Greene** ([@greenewitchtattoo](https://www.instagram.com/greenewitchtattoo/)) — `GreeneWitchTattoo@gmail.com`
- **Jameson Quinn** ([@inkbyjameson](https://www.instagram.com/inkbyjameson/)) — `InkByJameson@gmail.com` · [New Client Form](https://forms.gle/1NsvCjkU8yKuruf76)
- **Rocky Love** ([@rockylovetattoos](https://www.instagram.com/rockylovetattoos/)) — [rockylove.com](https://rockylove.com/) - `rockylovetattoos@gmail.com`

Profiles are served at `/artist/:slug`. Rocky's nine photos are from [her public portfolio](https://www.rockylove.com/blank-12). Her [booking instructions](https://www.rockylove.com/contact) direct inquiries to email. Update `src/data/artists.ts` when adding work. The FAQ lives at `/faq` and is linked in both menus.

## Architecture

- **Runtime & Hosting:** Cloudflare Workers Static Assets (`cloudflare.config.ts`, `worker/index.ts`)
- **Frontend:** React 19, TypeScript, Vite 8 (`@cloudflare/vite-plugin`), React Router DOM
- **Design System:** Tailwind CSS v4 (OKLCH dark botanical palette), shadcn/ui (`base-nova`, `@base-ui/react`, `cn`), Fraunces + Geist variable fonts
- **Branding** uses a single static JPEG for the header, homepage, footer, and social preview. The SVG view box in `BloodrootWordmark` frames the lettering without modifying the source.
- **Quality Gates:** Ultracite (`oxlint` + `oxfmt` with `core`, `react`, `vitest`, `anti-slop`, and `shadcn` presets), TypeScript `tsc -b`, and Vitest (React + Cloudflare Workers pool)

## Project Structure

```text
src/
├── components/
│   ├── artists/      # ArtistCard, ArtistGallery (Tabs + accessible lightbox)
│   ├── hero/         # Static logo, location and appointment links
│   ├── home/         # ArtistGrid, BookingSection
│   ├── icons/        # Studio icons
│   ├── layout/       # Header (+ mobile Sheet), Footer, Layout, ScrollToTop
│   ├── logo/         # BloodrootWordmark
│   └── ui/           # Official shadcn/ui base-nova primitives
├── data/             # Single source of truth for studio & artist metadata/media
├── pages/            # HomePage, ArtistPage, FaqPage, NotFoundPage
└── app.tsx           # Client router

worker/
├── index.ts          # Cloudflare Worker (health, JSON API errors and SPA asset fallback)
└── index.test.ts     # Workers runtime test

public/
├── artists/{kelechi,alex,jameson,rocky}/  # Profile photos and portfolio media
├── favicon.svg
└── bloodroot-logo.jpg
```

## Development

Use the pnpm version pinned in `package.json` and a supported version of Node.js. Before a domain change, update the Worker hostname in `cloudflare.config.ts`, the Open Graph and structured data URLs in `index.html`, and the social image URLs to use the final HTTPS origin. Confirm direct visits to `/faq` and `/artist/rocky` work on the intended host.

```bash
pnpm install --frozen-lockfile # Install dependencies
pnpm dev            # Local Vite + Cloudflare Workers dev server
pnpm fix            # Format & auto-fix with Ultracite
pnpm check          # Generate types, run TypeScript, lint and tests, build and validate with cf
pnpm run deploy     # Build and deploy Worker to bloodrootwv.peacockery.studio
```
