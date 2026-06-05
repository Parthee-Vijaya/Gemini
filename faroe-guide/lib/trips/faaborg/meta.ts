import type { TripMeta } from "@/lib/trips/types";
import { img } from "./images";

export const meta: TripMeta = {
  slug: "faaborg",
  name: "Hvedholm Slot",
  flag: "🇩🇰",
  country: "Danmark",
  blurb:
    "Slotsophold på Sydfyn — Faaborgs gamle by, Egeskov, de Fynske Alper og en dagstur til Ærø, med base på Hvedholm Slot.",
  startISO: "2026-06-24",
  endISO: "2026-06-27",
  baseName: "Faaborg, Sydfyn",
  baseCoord: [55.041, 10.1975],
  timeZone: "Europe/Copenhagen",
  heroImage: img("hvedholm"),
  accent: "#7c5cbf",
  features: ["dage", "ruter", "kort", "mad", "info"],
};
