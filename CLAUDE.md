@AGENTS.md

# Seal Logistics (seallog.com)

One-page site, five sections: Home, Services, How it works, About, Contact. English and Spanish.
Same look, libraries and structure as `customs-clearance` (ccptympto.com), with per-language URLs like `msgltd`.

## Facts (from the client, 2026-12-22)
- Founded in **2015**. Must stand out ("Since 2015").
- 100% in Miami: 8450 NW 70th St, Miami, FL 33166.
- Warehouse, freight forwarder and shipping.
- info@seallog.com, (786) 400-6782.
- The logo is just the word "Seal".

Company facts live in `lib/site.ts`. The year is also written in `messages/*.json`.

## Do not claim
- That Seal is a licensed customs broker. The copy says customs is coordinated with licensed brokers.
- Figures, testimonials, delivery times, insurance or business hours: the client has given none.
- Tracking: there is no real tracking system behind this site.

## How it works
- Next.js (App Router), Tailwind 4, shadcn/ui on Base UI, framer-motion, next-intl, react-hook-form + zod, Resend, maplibre-gl.
- Copy: `messages/en.json` and `messages/es.json`, same keys in both. Routes are `/en` and `/es`; `proxy.ts` picks the language.
- Contact form: `app/api/contact/route.ts` sends through Resend. Without `RESEND_API_KEY` and `CONTACT_FROM_EMAIL` it returns 503 and the visitor sees an error, never a false success.
- `components/ui/map.tsx` is third-party (mapcn) and excluded from lint.
- Keep this folder a git repository: `~/Projects/.gitignore` ignores everything, and without its own `.git` Tailwind generates no styles.

## Commands
`pnpm dev`, `pnpm build`, `pnpm lint`, `pnpm typecheck`
