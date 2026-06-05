import type { Toll } from "@/lib/types";

export const tolls: Toll[] = [
  {
    id: "vagatunnilin",
    name: "Vágatunnilin",
    shortName: "Vágar-tunnel",
    costDKK: 100,
    connects: "Streymoy ↔ Vágar (lufthavnen)",
    payMethod: "Automatisk via nummerplade — betal på tunnil.fo inden 3 dage",
    url: "https://www.tunnil.fo",
  },
  {
    id: "eysturoyartunnilin",
    name: "Eysturoyartunnilin",
    shortName: "Eysturoy-tunnel",
    costDKK: 175,
    connects: "Streymoy ↔ Eysturoy (Runavík/Strendur) — verdens første undersøiske rundkørsel",
    payMethod: "Automatisk via nummerplade — betal på tunnil.fo inden 3 dage",
    url: "https://www.tunnil.fo",
  },
  {
    id: "sandoyartunnilin",
    name: "Sandoyartunnilin",
    shortName: "Sandoy-tunnel",
    costDKK: 175,
    connects: "Streymoy ↔ Sandoy",
    payMethod: "Automatisk via nummerplade — betal på tunnil.fo inden 3 dage",
    url: "https://www.tunnil.fo",
  },
];

export const tollById = (id: string) => tolls.find((t) => t.id === id);
