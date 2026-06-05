# Vores eventyr — multi-rejse rejseguide (design)

**Dato:** 2026-06-05 · **Status:** Godkendt, under implementering

## Formål

Gør den nuværende single-trip Færøerne-guide til en **bucket-list app** ("Vores
eventyr") der rummer flere rejser. Hver ny rejse får nøjagtig samme oversigt
(forside, ruter, kort, mad, info) når der gives destination + data. Første tre
rejser: Færøerne (eksisterende), Faaborg Hvedholm Slot (24–27 juni 2026),
Hamborg Julemarked (december 2026, datoer følger).

## Beslutninger (bekræftet)

1. **Identitet:** App/branding omdøbes til "Vores eventyr" nu. GitHub-repo +
   Vercel-domæne omdøbes som sidste, bevidste skridt (beskytter den nyligt
   koblede Vercel-deploy).
2. **URL-struktur:** Bucket-list på `/`; rejse-indhold under `/rejse/[slug]/…`.
3. **Sparsomme rejser:** Fuldt stillads + "kommer snart"-tilstande nu; data
   fyldes på løbende. År = 2026.

## Data-model

```
lib/trips/
  types.ts        TripMeta, TripStatus, TripFeature, Trip; tripStatus(meta, today)
  index.ts        trips[], getTrip(slug), getAllTripSlugs()
  faeroerne/      meta.ts + index.ts + (routes|restaurants|pois|days|
                  accommodation|ferries|tolls|practical|images).ts  ← flyttet fra lib/data/
  faaborg/        meta.ts + index.ts (tomme datasæt)
  hamborg/        meta.ts + index.ts (tomme datasæt)
```

`TripMeta`: `{ slug, name, flag, country, blurb, startISO, endISO,
datesTentative?, baseName?, baseCoord, heroImage?, accent?, features[] }`.

`TripFeature = "ruter" | "kort" | "mad" | "dage" | "info" | "drone"` — styrer
hvilke faner/sektioner rejsen viser. Sparsomme rejser har få/ingen features.

`TripStatus = "kommende" | "aktiv" | "afsluttet"` — udledt af datoer ift. i dag.

`Trip = { meta, routes, restaurants, pois, days, accommodation?, ferries,
tolls, practical?, images }`. Hver rejse-mappes `index.ts` samler dette.

Nuværende `lib/data/*` flyttes uforandret til `lib/trips/faeroerne/`. Relative
imports (`./images`) overlever flytningen. Sider læser data via `getTrip(slug)`.

## Routing

```
app/
  page.tsx                         bucket-list (alle eventyr)
  rejse/[trip]/
    layout.tsx                     validerer trip (notFound ved ukendt), rendrer rejse-nav
    page.tsx                       rejse-forside
    ruter/page.tsx · ruter/[slug]/page.tsx
    dag/[n]/page.tsx
    kort/page.tsx
    spisesteder/page.tsx
    info/page.tsx
```

`generateStaticParams` fra registeret → alt forbliver statisk pre-rendered.
Nuværende sider flyttes ind og parametriseres på `getTrip(params.trip)`.

## Navigation

Top/Bottom-nav flyttes ind i `app/rejse/[trip]/layout.tsx`, bliver rejse-scoped:
viser rejsens flag + navn, "← Eventyr"-tilbage-link til `/`, og kun faner for
de `features` rejsen har. Bucket-listen `/` har sin egen enkle "Vores
eventyr"-header (ingen rejse-faner). Root-`layout.tsx` beholder kun html/body/fonts.

## Bucket-list forside

Image-forward kort pr. eventyr: hero (fallback gradient + flag-emoji hvis intet
billede), flag + navn, datoer, status-badge, nedtælling for kommende. Sorteret:
aktiv → kommende (snarest først) → afsluttede.

## Sparsomme rejser

Rejse-forside uden meget data: hero + nedtælling + blurb + "Vi tilføjer indhold
løbende". Faner uden data skjules (drevet af `features`). Direkte navigation til
en tom sektion viser en pæn tom-tilstand.

## Per-rejse lokal state

localStorage-nøgler får rejse-præfiks: `eventyr-<slug>-fav-routes`,
`eventyr-<slug>-packing`, `eventyr-<slug>-offline-photos`. `useFavorites(slug)`,
`PackingList(slug, list)`, `OfflineDownloadButton(slug, photos)`. Dag-valg:
`eventyr-<slug>-day-N`. (Eksisterende Færø-state nulstilles — nye nøgler.)

## Sol / vejr pr. rejse

`SunInfo`/`WeatherSnapshot`/kort-center bruger rejsens `baseCoord`.
`/api/weather` udvides til at tage `lat`/`lon` query-params (default Tórshavn
for bagudkompatibilitet).

## Identitet

Root-metadata + `manifest.webmanifest` → "Vores eventyr". Bucket-listen brander
"Vores eventyr"; hver rejse beholder eget flag/navn i rejse-nav. Drone-zoner
bliver en per-rejse feature (kun Færøerne nu).

## Faser (build + verifikation undervejs)

1. Data-model: `lib/trips/` register + flyt Færø-data + `Trip`-typer.
2. Routing: flyt sider til `/rejse/[trip]/`, parametrisér på `getTrip`.
3. Bucket-list forside `/`.
4. Rejse-scoped nav (top/bottom i trip-layout) + feature-gating.
5. Per-rejse localStorage + sol/vejr-koordinater.
6. De to nye rejser (meta + placeholders + tom-tilstande).
7. Identitet (manifest, metadata, branding) → build → deploy.

## De tre rejser (meta)

| slug | navn | flag | datoer | base | features |
|------|------|------|--------|------|----------|
| faeroerne | Færøerne | 🇫🇴 | 4–9 aug 2026 | Tórshavn (62.0118, −6.7717) | alle + drone |
| faaborg | Hvedholm Slot | 🇩🇰 | 24–27 jun 2026 | Faaborg, Fyn (~55.04, 10.20) | info (udvides) |
| hamborg | Hamborg Julemarked | 🇩🇪 | dec 2026 (tentativ) | Hamburg (~53.55, 9.99) | (udvides) |
