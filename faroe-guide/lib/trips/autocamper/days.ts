import type { DayPlan } from "@/lib/types";

export const days: DayPlan[] = [
  {
    n: 1,
    dato: "2026-10-01",
    ugedag: "Torsdag",
    titel: "Over broen til Bohuslän",
    tema: "Køredag — fra Danmark op til klippekysten",
    beskrivelse:
      "Kør over Öresundsbron og videre nord om Göteborg til Bohuslän (ca. 4–5 timer). Find en ställplats ved vandet omkring Smögen/Kungshamn, og slut dagen med solnedgang over granitklipperne.",
    emoji: "🚐",
    arrival: "aften",
    routeIds: [],
    restaurantIds: [],
    poiIds: ["smogen"],
    tips: [
      "BroBizz/bompenge til Öresundsbron — tjek pris og betaling i forvejen",
      "Find ställplatser i app'en Park4night undervejs",
    ],
  },
  {
    n: 2,
    dato: "2026-10-02",
    ugedag: "Fredag",
    titel: "Smögen & Sotenäs",
    tema: "Træbrygge, røde sjöbodar og granitøhav",
    beskrivelse:
      "Morgenkaffe på Smögenbryggan, gåtur langs sjöbodarna og bad for de modige. Om eftermiddagen klipperne ved Kungshamn/Sotenäs — evt. en afstikker til dyreparken Nordens Ark.",
    emoji: "🦞",
    routeIds: [],
    restaurantIds: [],
    poiIds: ["smogen", "kungshamn-sotenas"],
    tips: [
      "Skaldyr er bedst direkte fra bryggens restauranter",
      "Efterår = færre turister og fin lys til foto",
    ],
  },
  {
    n: 3,
    dato: "2026-10-03",
    ugedag: "Lørdag",
    titel: "Fjällbacka & Grebbestad",
    tema: "Filmkulisse, kløft og friske østers",
    beskrivelse:
      "Kør nord til Fjällbacka — gå op gennem Kungsklyftan-kløften for udsigt over skærgården. Videre til Grebbestad, Sveriges østers-hovedstad, og smag friske østers og rejer.",
    emoji: "🦪",
    routeIds: [],
    restaurantIds: [],
    poiIds: ["fjallbacka", "grebbestad"],
    weatherDependent: true,
    planB:
      "Ved regn: drop kløften og hold dig til havne, caféer og skaldyr — Bohuslän er hyggeligt også i gråvejr.",
    tips: [
      "Book evt. en østers-safari i Grebbestad",
      "Kungsklyftan kan være glat efter regn — gode sko",
    ],
  },
  {
    n: 4,
    dato: "2026-10-04",
    ugedag: "Søndag",
    titel: "Lysekil, Marstrand & hjem",
    tema: "Granitklipper, fæstning og retur",
    beskrivelse:
      "På vej sydpå: stop i Lysekil og gå en tur i Stångehuvuds rosa granitklipper, evt. sælsafari. Tag den bilfri ø Marstrand med Carlstens fæstning som sidste stop inden turen hjem.",
    emoji: "🦭",
    departure: "eftermiddag",
    routeIds: [],
    restaurantIds: [],
    poiIds: ["lysekil", "marstrand"],
    tips: [
      "Lille bilfærge over til Marstrand fra Koön (få minutter)",
      "Planlæg hjemturen så I rammer broen uden for myldretid",
    ],
  },
];

export const dayByN = (n: number) => days.find((d) => d.n === n);
