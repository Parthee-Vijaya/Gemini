import type { TripMeta } from "@/lib/trips/types";
import { img } from "./images";

// FORSLAG: forlænget weekend i autocamper langs Bohusläns klippekyst (Sverige).
// Datoer er tentative (efterår 2026) — opdateres når de kendes. Alternativ rute
// (dansk vestkyst / Skagen) kan let svippes ind i stedet.
export const meta: TripMeta = {
  slug: "autocamper",
  name: "Autocamper med Aslan",
  flag: "🇸🇪",
  country: "Sverige",
  blurb:
    "Forlænget weekend i autocamper langs Bohusläns klippekyst med Aslan — fiskelejer, friske skaldyr, kanelbullar og ställplatser lige ved vandet. Datoer i efteråret følger.",
  startISO: "2026-10-01",
  endISO: "2026-10-04",
  datesTentative: true,
  baseName: "Bohuslän",
  baseCoord: [58.3553, 11.2247],
  timeZone: "Europe/Stockholm",
  heroImage: img("smogen"),
  accent: "#2c7a9c",
  features: ["dage", "kort", "info"],
};
