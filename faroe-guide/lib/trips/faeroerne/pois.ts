import type { Poi } from "@/lib/types";
import { img } from "./images";

export const pois: Poi[] = [
  {
    id: "tinganes",
    name: "Tinganes",
    area: "Tórshavn",
    coord: [62.0078, -6.7677],
    category: "kultur",
    description:
      "Verdens ældste fungerende parlamentssted (siden ~825). Sorte træhuse med græstørvstage; stadig regeringssæde.",
    freeAccess: true,
    emoji: "🏛️",
    image: img("tinganes"),
  },
  {
    id: "skansin",
    name: "Skansin Fortet",
    area: "Tórshavn",
    coord: [62.0102, -6.7625],
    category: "udsigt",
    description:
      "Fort fra 1580 med 2 store WWII britiske kanoner. Udsigt over hele havnen.",
    freeAccess: true,
    emoji: "🛡️",
    image: img("skansin"),
  },
  {
    id: "listasavn",
    name: "Listasavn Føroya",
    area: "Tórshavn",
    coord: [62.0144, -6.7689],
    category: "kultur",
    description:
      "Færøernes nationalkunstmuseum. Mikines, Heinesen og samtidskunst. Smukt parkanlæg udenom.",
    freeAccess: false,
    costDKK: 95,
    emoji: "🎨",
  },
  {
    id: "havnar-kirkja",
    name: "Havnar Kirkja",
    area: "Tórshavn",
    coord: [62.0089, -6.7681],
    category: "kultur",
    description:
      "Tórshavn katedral (1788) — sortmalet med rødt tag. Hyggeligt indre.",
    freeAccess: true,
    emoji: "⛪",
  },
  {
    id: "risin-kellingin",
    name: "Risin og Kellingin (udsigt)",
    area: "Streymoy",
    coord: [62.2956, -7.1186],
    category: "udsigt",
    description:
      "Havstak-formationerne 'Risen og Kællingen' (71 + 68 m). Set bedst fra Tjørnuvík eller Eiði.",
    freeAccess: true,
    emoji: "🪨",
    image: img("risin_kellingin"),
  },
  {
    id: "kirkjubour",
    name: "Kirkjubøur",
    area: "Streymoy",
    coord: [61.9558, -6.7894],
    category: "kultur",
    description:
      "Færøernes middelalder-hovedstad. Ruinerne af Magnus Domkirke (1300) + Roykstovan (Europas ældste beboede træhus, 1100-tallet).",
    freeAccess: true,
    emoji: "⛪",
    image: img("kirkjubour"),
  },
  {
    id: "bosdalafossur",
    name: "Bøsdalafossur",
    area: "Vágar",
    coord: [62.054, -7.244],
    category: "udsigt",
    description:
      "Vandfaldet hvor Sørvágsvatn løber direkte i havet — nås på Trælanípa-vandringen.",
    freeAccess: true,
    emoji: "💦",
  },
  {
    id: "gasadalur-bygd",
    name: "Gásadalur bygd",
    area: "Vágar",
    coord: [62.1031, -7.4347],
    category: "bygd",
    description:
      "Isoleret bygd (16 indbyggere) — tilgængelig via tunnel siden 2004. Inden da: vandring eller helikopter.",
    freeAccess: true,
    emoji: "🏘️",
    image: img("gasadalur"),
  },
  {
    id: "viking-statue-fugloy",
    name: "Fámjin (vimplernes hus)",
    area: "Tórshavn",
    coord: [62.0119, -6.7698],
    category: "shopping",
    description:
      "Hovedindkøbsgade Niels Finsens Gøta. Suvenirer, færøsk uld-strik, Guðrun & Guðrun-butik.",
    freeAccess: true,
    emoji: "🛍️",
  },
  {
    id: "bramah",
    name: "Bramah boghandel",
    area: "Tórshavn",
    coord: [62.0103, -6.7717],
    category: "shopping",
    description:
      "Lille smuk boghandel midt i Tórshavn. Færøsk litteratur + designede genstande.",
    freeAccess: true,
    emoji: "📚",
  },
  {
    id: "lufthavn",
    name: "Vágar Lufthavn",
    area: "Vágar",
    coord: [62.0636, -7.2772],
    category: "praktisk",
    description:
      "Færøernes eneste lufthavn. ~45 min kørsel fra Tórshavn gennem Vágatunnilin.",
    freeAccess: true,
    emoji: "✈️",
  },
];

export const poiById = (id: string) => pois.find((p) => p.id === id);
