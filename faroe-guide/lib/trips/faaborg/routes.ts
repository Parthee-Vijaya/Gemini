import type { Route } from "@/lib/types";

export const routes: Route[] = [
  {
    id: "svanninge-bakker",
    slug: "svanninge-bakker",
    name: "Svanninge Bakker rundt",
    area: "Sydfyn",
    startCoord: [55.1233, 10.2453],
    distanceKm: 5,
    durationMin: 90,
    elevationM: 120,
    difficulty: "let",
    costDKK: 0,
    description:
      "Afmærket rundtur i 'de Fynske Alper' — kuperet morænelandskab med skov, lyng og udsigt over Det Sydfynske Øhav. Flere ruter i forskellige længder fra P-pladsen.",
    tips: [
      "Gratis P-plads ved Svanninge Bakker / Naturama-skilte",
      "Tag madkurv med — der er fine udsigtspunkter",
      "Forbind evt. med Øhavsstien for en længere tur",
    ],
    emoji: "⛰️",
    badge: "Gratis",
  },
  {
    id: "ohavsstien-faaborg",
    slug: "ohavsstien-faaborg",
    name: "Øhavsstien — Faaborg-etape",
    area: "Sydfyn",
    startCoord: [55.0955, 10.2447],
    distanceKm: 9,
    durationMin: 150,
    elevationM: 90,
    difficulty: "middel",
    costDKK: 0,
    description:
      "Etape af den 220 km lange Øhavssti langs Sydfyns kyst — fjordudsigt, strandenge og bakker. Start ved Faaborg havn og gå mod Svanninge / Bøjden.",
    tips: [
      "Stien er afmærket med Øhavsstiens logo",
      "Gode sko — kan være mudret efter regn",
      "Bus tilbage til Faaborg fra flere punkter",
    ],
    emoji: "🥾",
    badge: "Gratis",
  },
];

export const routeById = (id: string) => routes.find((r) => r.id === id);
export const routeBySlug = (slug: string) => routes.find((r) => r.slug === slug);
