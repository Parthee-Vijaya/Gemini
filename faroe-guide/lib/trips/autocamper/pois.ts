import type { Poi } from "@/lib/types";
import { img } from "./images";

export const pois: Poi[] = [
  {
    id: "smogen",
    name: "Smögen",
    area: "Sotenäs",
    coord: [58.3553, 11.2247],
    category: "bygd",
    description:
      "Et af Bohusläns mest ikoniske fiskelejer — den lange træbrygge (Smögenbryggan) kantet af røde sjöbodar, skaldyrsrestauranter og badeklipper. Perfekt morgenstund med kaffe og havudsigt.",
    freeAccess: true,
    emoji: "🦞",
    image: img("smogen"),
  },
  {
    id: "kungshamn-sotenas",
    name: "Kungshamn & Sotenäs",
    area: "Sotenäs",
    coord: [58.3636, 11.2569],
    category: "udsigt",
    description:
      "Granitøhav lige over for Smögen — Sotekanalen, klipper til solnedgang og dyreparken Nordens Ark i nærheden. Mange ställplatser ved vandet.",
    freeAccess: true,
    emoji: "🪨",
  },
  {
    id: "fjallbacka",
    name: "Fjällbacka",
    area: "Bohuslän",
    coord: [58.5994, 11.2872],
    category: "bygd",
    description:
      "Pittoresk by under det stejle Vetteberget. Gå op gennem Kungsklyftan-kløften for udsigt over skærgården, og se Ingrid Bergmans torv ved havnen.",
    freeAccess: true,
    emoji: "⛰️",
    image: img("fjallbacka"),
  },
  {
    id: "grebbestad",
    name: "Grebbestad",
    area: "Bohuslän",
    coord: [58.6939, 11.2558],
    category: "cafe",
    description:
      "Sveriges østers-hovedstad — 90% af svenske østers fanges her. Smag friske østers og rejer direkte fra havet, eller tag på en østers-safari.",
    freeAccess: true,
    emoji: "🦪",
  },
  {
    id: "lysekil",
    name: "Lysekil & Stångehuvud",
    area: "Bohuslän",
    coord: [58.2742, 11.4357],
    category: "udsigt",
    description:
      "Havneby ved Gullmarn-fjorden. Stångehuvud naturreservat byder på glatslebne, rosa granitklipper ud mod havet — og der er sælsafari fra havnen.",
    freeAccess: true,
    emoji: "🦭",
  },
  {
    id: "marstrand",
    name: "Marstrand",
    area: "Bohuslän",
    coord: [57.8869, 11.5903],
    category: "kultur",
    description:
      "Bilfri ø-by i den sydlige skærgård med Carlstens fæstning på toppen og elegant sejler-stemning. Lille færge over fra Koön — godt stop på vej hjem.",
    freeAccess: true,
    emoji: "🏰",
  },
];

export const poiById = (id: string) => pois.find((p) => p.id === id);
