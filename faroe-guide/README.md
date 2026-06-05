# Vores eventyr

Multi-rejse "bucket list"-PWA. Forsiden lister alle vores eventyr; hver rejse
har samme oversigt — ruter, kort, sol op/ned, vejr, spisesteder, dag-for-dag og
nedtælling. Bygget med Next.js 16 (App Router) + React 19 + Tailwind v4 +
react-leaflet + next-pwa.

Live: https://faroe-guide.vercel.app (domænet hedder stadig faroe-guide)

Rejser: Færøerne (aug 2026, fuld), Hvedholm Slot ved Faaborg (jun 2026),
Hamborg Julemarked (dec 2026).

## Kør lokalt

```bash
npm install
npm run dev      # dev-server (--webpack pga. next-pwa)
npm run build    # produktionsbuild
npm run start    # serve produktionsbuild — brug denne til mobil-test
```

## Deploy

`git push origin main` → auto-deploy via Vercel git-integration. Fallback:
`vercel deploy --prod --yes`.

## Hvor man redigerer indhold

Indhold ligger pr. rejse i `lib/trips/<slug>/` (statisk TypeScript). Registeret
er `lib/trips/index.ts`; typer i `lib/trips/types.ts`. Tilføj en rejse = lav en
ny mappe (kopiér `faaborg` som tom skabelon) og importér den i registeret.

Se [`HANDOFF.md`](./HANDOFF.md) for fuld dokumentation og gotchas.
