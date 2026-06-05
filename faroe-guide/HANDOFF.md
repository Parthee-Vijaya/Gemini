# Vores eventyr — Handoff

<!-- META:START -->
- **Status:** Live i produktion
- **Sidst opdateret:** 2026-06-05
<!-- META:END -->

> Dette dokument opdateres automatisk ved hvert commit (commit-loggen nederst
> regenereres af `scripts/update-handoff.sh` via en `pre-commit` git-hook).
> Det skal kunne læses koldt: en ny person/AI-session skal kunne overtage uden
> anden kontekst.

## Hvad er det

Multi-rejse "bucket list"-webapp (PWA) for **Parthee & Karishma**. Forsiden
lister alle deres eventyr; hver rejse har samme AllTrails-inspirerede oversigt:
ruter med kort/sværhedsgrad/tid/cost, rigtige fotos, sol op/ned (på rejsens
koordinater), vejr, spisesteder, dag-for-dag plan med valgbare alternativer,
bolig pinnet, drone-zoner, favoritter, afkrydselig pakkeliste og offline
foto-download. Favoritter/pakkeliste/offline gemmes lokalt **pr. rejse**.

**Rejser nu:** Færøerne (4.–9. aug 2026), Hvedholm Slot/Faaborg (24.–27. jun
2026, populeret: Egeskov, Svanninge, Ærø m.m.), Autocamper med Aslan (Bohuslän,
efterår 2026, tentativ — forslags-rute), Hamborg Julemarked (dec 2026, tentativ).
Hamborg er stadig sparsom (kun hero + nedtælling) indtil data fyldes på.
Hero-/POI-fotos er verificerede Wikimedia-URLs (HTTP 200) — opfind aldrig nye.

- **Live:** https://faroe-guide.vercel.app (domænet hedder stadig faroe-guide)
- **Repo:** https://github.com/Parthee-Vijaya/faroe-guide (privat — omdøbning til
  `vores-eventyr` er et bevidst, udestående skridt)
- **Mappe:** `~/Desktop/Claude/projekter/aktive/faroe-guide`

## Stack

| Lag | Valg |
|-----|------|
| Framework | Next.js 16 (App Router) + React 19 + TypeScript |
| Styling | Tailwind v4 (design-tokens i `app/globals.css`) |
| Kort | react-leaflet v5 + Leaflet + OpenStreetMap-tiles (ingen API-key) |
| Sol | suncalc (på hver rejses `baseCoord` + tidszone) |
| Vejr | Proxy mod api.met.no i `app/api/weather/route.ts` |
| PWA | @ducanh2912/next-pwa (SW cacher OSM-tiles + Wikimedia-fotos) |
| Ikoner | lucide-react |
| Hosting | Vercel (deploy via CLI: `vercel deploy --prod`) |

## Kør / byg / deploy

```bash
npm run dev      # dev-server (Turbopack-konflikt undgået: bruger --webpack)
npm run build    # produktionsbuild (--webpack pga. next-pwa)
npm run start    # serve produktionsbuild (brug denne til browse-test — instant)
git push origin main         # → auto-deploy til prod (Vercel git-integration, koblet juni 2026)
vercel deploy --prod --yes   # manuel deploy-fallback (kræver Vercel CLI + login)
```

## Hvor man redigerer indhold

Alt curated indhold ligger pr. rejse i `lib/trips/<slug>/` (statisk TypeScript —
ingen DB). Registeret er `lib/trips/index.ts` (`trips`, `getTrip`, `sortedTrips`);
typer + status-logik i `lib/trips/types.ts` (`TripMeta`, `Trip`, `tripStatus`).

```
lib/trips/
  index.ts            register: trips[], getTrip(slug), sortedTrips(), tripStatus
  types.ts            TripMeta, TripFeature, TripStatus, Trip
  faeroerne/          meta.ts + index.ts + (routes|restaurants|pois|days|
                      accommodation|ferries|tolls|practical|images).ts
  faaborg/  hamborg/  meta.ts + index.ts (tomme datasæt — fyldes løbende)
```

`meta.ts` = `TripMeta`: `slug, name, flag, country, blurb, startISO, endISO,
datesTentative?, baseName?, baseCoord, timeZone?, heroImage?, accent?, features[]`.
`features` (`dage|ruter|kort|mad|info|drone`) styrer hvilke faner/sektioner
rejsen viser. `index.ts` samler meta + datasæt til ét `Trip`-objekt.

**Tilføj en ny rejse:** lav `lib/trips/<slug>/meta.ts` + `index.ts` (kopiér
faaborg som tom skabelon), og importér den i `lib/trips/index.ts`. Sæt
`features` efterhånden som data fyldes på. Et nyt foto: læg URL i rejsens
`images.ts`, referér via `img("key")`.

**Lokal state (localStorage, pr. rejse):** favoritter
(`eventyr-<slug>-fav-routes` via `lib/useFavorites.ts`), pakkeliste
(`eventyr-<slug>-packing`), offline-fotos (`eventyr-<slug>-offline-photos`),
dag-valg (`eventyr-<slug>-day-N`). Sværhedsgrad-filteret er ephemeral.

## Sider (App Router)

`/` **bucket-list** (alle eventyr, sorteret aktiv→kommende→afsluttet, status +
live nedtælling). Rejse-indhold under `/rejse/[trip]/`:
forside (hero + countdown + sol/vejr + dag-grid + kort) · `dag/[n]` · `ruter`
(favorit-hjerter + sværhedsgrad-filter) + `ruter/[slug]` · `kort` · `spisesteder`
· `info` (pakkeliste + offline-download). `/api/weather?lat=&lon=`.

`app/rejse/[trip]/layout.tsx` validerer rejsen (`notFound` ved ukendt) og rendrer
den **rejse-scoped** top/bund-nav (flag + navn, "← Eventyr", kun faner for
rejsens `features`). Sparsomme rejser uden features har ingen bund-nav.

## Gotchas (vigtigt — sparer tid)

- **Git-email:** maskinen har INGEN global git-config → commits får en ugyldig
  auto-email der **blokerer Vercel-deploy**. Repoet er sat til
  `partivijaya@icloud.com`. Brug altid den.
- **Build bruger `--webpack`:** next-pwa er ikke kompatibel med Next 16 Turbopack.
  Fjern ikke flaget i `package.json` scripts.
- **browse-test:** dev-serveren recompiler og giver 15s timeouts der nulstiller
  browser-viewport. Test mod `npm run start` (produktionsbuild) i stedet.
- **Leaflet** skal indlæses client-only — sker via `components/Map.tsx` (dynamic import, ssr:false).
- **PWA-opdatering:** efter deploy skal appen lukkes/genåbnes på iPhone for at
  hente ny version (service worker).
- **met.no** kræver `User-Agent`-header (sat i weather-route).
- **Mobil-overflow:** hold `min-w-0` på grid/flex-kolonner; body har `overflow-x: clip`.

## Backlog / mulige næste skridt

- ✅ Multi-rejse bucket list "Vores eventyr" (3 rejser) — gjort
- ✅ Favoritter + filter + afkrydselig pakkeliste + offline-download — gjort
- **Omdøb repo + Vercel-domæne** til `vores-eventyr` (`gh repo rename` +
  `git remote set-url` + Vercel project/domain) — app-navnet er allerede ændret
- Fyld data på Hamborg når program kendes (sæt `features`)
- Autocamper: lås datoer + evt. byg dansk alternativ-rute (vestkyst/Skagen)
- Idé: offline-download af kortfliser; favorit-spisesteder; del-eventyr-link

## Commit-log

<!-- COMMITLOG:START -->
- `967c0af` 2026-06-05 — refactor: flyt Færø-data til lib/trips/faeroerne + opdater docs til Vores eventyr
- `2453871` 2026-06-05 — feat: multi-rejse bucket list "Vores eventyr"
- `5df0c87` 2026-06-05 — docs: spec for Vores eventyr multi-rejse-ombygning
- `136d615` 2026-06-05 — fix: top-nav respekterer iOS safe-area (ur dækkede ikke længere header)
- `1bd5989` 2026-06-05 — docs: HANDOFF — deploy sker nu via git-push (Vercel git-integration koblet)
- `286d9c7` 2026-06-05 — docs: opdater HANDOFF — favoritter, filter, pakkeliste, offline-download
- `b630eaa` 2026-06-05 — feat: offline foto-download før afrejse (PWA pre-cache)
- `89a9e99` 2026-06-05 — feat: filtrér ruter efter sværhedsgrad på /ruter
- `f5d0350` 2026-06-05 — feat: favorit-ruter (localStorage) + afkrydselig pakkeliste
- `58e671f` 2026-06-05 — fix: ret sidste juli-referencer til august (manifest, pakkeliste, tips)
- `e129110` 2026-06-05 — docs: erstat Next-boilerplate README med projekt-README
- `f203068` 2026-06-05 — docs: tilføj HANDOFF.md + auto-opdaterende pre-commit hook
- `1c1c961` 2026-06-05 — feat: mobil-fix, bottom-nav, fuldskærms kort & nedtællingsur
- `b195d9d` 2026-06-05 — feat: august-datoer, AllTrails-look med fotos, bolig-pin & alternativ-vælger
- `fa768f6` 2026-06-05 — feat: initial Færøerne rejseguide-webapp
- `498ed00` 2026-06-05 — Initial commit from Create Next App
<!-- COMMITLOG:END -->
