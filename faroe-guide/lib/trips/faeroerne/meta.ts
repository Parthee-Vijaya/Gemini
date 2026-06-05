import type { TripMeta } from "@/lib/trips/types";
import { img } from "./images";

export const meta: TripMeta = {
  slug: "faeroerne",
  name: "Færøerne",
  flag: "🇫🇴",
  country: "Færøerne",
  blurb:
    "Ruter, kort, sol op & ned, spisesteder og drone-zoner — alt I behøver i lommen.",
  startISO: "2026-08-04",
  endISO: "2026-08-09",
  baseName: "Tórshavn",
  baseCoord: [62.0118, -6.7717],
  timeZone: "Atlantic/Faroe",
  heroImage: img("torshavn"),
  accent: "#3a7d44",
  features: ["dage", "ruter", "kort", "mad", "info", "drone"],
};
