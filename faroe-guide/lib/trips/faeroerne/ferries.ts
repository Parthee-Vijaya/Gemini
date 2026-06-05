import type { Ferry } from "@/lib/types";

export const ferries: Ferry[] = [
  {
    id: "mykines-ferry",
    name: "Mykines færgen (Jósup)",
    from: "Sørvágur (Vágar)",
    to: "Mykines",
    durationMin: 45,
    costDKK: 110,
    costNote: "Retur, voksen. Børn under 16 år halv pris.",
    schedule:
      "Maj–august: typisk 10:20 ud, 17:00 hjem (tjek ssl.fo dagen før).",
    bookingUrl: "https://ssl.fo/en/timetable-and-route-map/passenger-ferries/mykines/",
    bookingNote:
      "BOOK MINDST 2 UGER FØR — sælger ofte ud. Reserver tidlig morgen + sen retur for tid på øen.",
    cancellationRisk: "hoej",
  },
  {
    id: "kalsoy-ferry",
    name: "Kalsoy færgen (Sam)",
    from: "Klaksvík (Borðoy)",
    to: "Syðradalur (Kalsoy)",
    durationMin: 20,
    costDKK: 60,
    costNote: "Pr. bil + 2 voksne, retur.",
    schedule:
      "Sommer: ~6 daglige afgange. Først til mølle (lokale prioriteres).",
    bookingUrl: "https://ssl.fo/en/timetable-and-route-map/car-ferries/",
    bookingNote:
      "Bil-pladser online. Vær fremme 30 min før — bus uden plads = nej.",
    cancellationRisk: "lav",
  },
  {
    id: "suduroy-ferry",
    name: "Smyril (Suðuroy)",
    from: "Tórshavn",
    to: "Tvøroyri",
    durationMin: 120,
    costDKK: 240,
    costNote: "Bil + 2 voksne, retur.",
    schedule: "2–3 daglige afgange.",
    bookingUrl: "https://ssl.fo/en/timetable-and-route-map/car-ferries/",
    cancellationRisk: "lav",
  },
];

export const ferryById = (id: string) => ferries.find((f) => f.id === id);
