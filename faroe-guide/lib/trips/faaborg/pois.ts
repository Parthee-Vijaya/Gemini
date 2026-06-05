import type { Poi } from "@/lib/types";
import { img } from "./images";

export const pois: Poi[] = [
  {
    id: "faaborg-by",
    name: "Faaborg gamle by & Klokketårnet",
    area: "Faaborg",
    coord: [55.0955, 10.2447],
    category: "bygd",
    description:
      "Hyggelig købstad med brostensgader, gamle gavlhuse og Klokketårnet (byens vartegn) — bestig det for udsigt over de røde tage, fjorden og Det Sydfynske Øhav. Husk Den Gamle Gaard og Torvet.",
    freeAccess: true,
    emoji: "🏘️",
    image: img("faaborg_by"),
  },
  {
    id: "egeskov",
    name: "Egeskov Slot",
    area: "Sydfyn",
    coord: [55.1759, 10.4707],
    category: "kultur",
    description:
      "Europas bedst bevarede renæssance-vandborg fra 1554. Slot, prisvindende have, oldtimer-museer, kæmpe legeplads, labyrint og hængebro i trætoppene — nemt en hel dag, særligt med børn.",
    freeAccess: false,
    costDKK: 260,
    emoji: "🏰",
    image: img("egeskov"),
  },
  {
    id: "svanninge-bakker",
    name: "Svanninge Bakker & Bjerge",
    area: "Sydfyn",
    coord: [55.1233, 10.2453],
    category: "udsigt",
    description:
      "De 'Fynske Alper' tre km nord for Faaborg — kuperet morænelandskab med afmærkede stier, skov og vid udsigt over øhavet. Start for flere etaper af Øhavsstien.",
    freeAccess: true,
    emoji: "⛰️",
  },
  {
    id: "aeroskobing",
    name: "Ærøskøbing",
    area: "Ærø",
    coord: [54.8868, 10.4119],
    category: "bygd",
    description:
      "En af Danmarks bedst bevarede købstæder — brostensgader, skæve bindingsværkshuse, stokroser og de farverige badehuse på stranden. Færge fra Svendborg (ca. 75 min).",
    freeAccess: true,
    emoji: "🌸",
    image: img("aeroskobing"),
  },
  {
    id: "marstal",
    name: "Marstal",
    area: "Ærø",
    coord: [54.8556, 10.5147],
    category: "bygd",
    description:
      "Ærøs gamle søfartsby med maritimt museum, lang badebro og en levende havn. Carsten Jensens 'Vi, de druknede' foregår her.",
    freeAccess: true,
    emoji: "⚓",
    image: img("marstal"),
  },
  {
    id: "svendborg",
    name: "Svendborg",
    area: "Svendborg",
    coord: [55.0599, 10.6076],
    category: "bygd",
    description:
      "Livlig havneby — udgangspunkt for øhavet, gode caféer og det maritime Svendborg Havn. Veteranskibet M/S Helge sejler til Valdemars Slot.",
    freeAccess: true,
    emoji: "🚢",
    image: img("svendborg"),
  },
  {
    id: "valdemars-slot",
    name: "Valdemars Slot, Tåsinge",
    area: "Tåsinge",
    coord: [55.0247, 10.6353],
    category: "kultur",
    description:
      "Et af Danmarks største privatejede slotte, smukt placeret ved vandet på Tåsinge. Slot, kirke, strand og café — nås også med veteranskibet fra Svendborg.",
    freeAccess: false,
    costDKK: 135,
    emoji: "🏯",
  },
  {
    id: "faaborg-museum",
    name: "Faaborg Museum",
    area: "Faaborg",
    coord: [55.0948, 10.2436],
    category: "kultur",
    description:
      "Skattekammer for Fynbomalerne (Johannes Larsen, Peter Hansen m.fl.) i en fin nyklassicistisk bygning midt i byen.",
    freeAccess: false,
    costDKK: 110,
    emoji: "🎨",
  },
];

export const poiById = (id: string) => pois.find((p) => p.id === id);
