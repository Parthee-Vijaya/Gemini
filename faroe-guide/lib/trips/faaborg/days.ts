import type { DayPlan } from "@/lib/types";

export const days: DayPlan[] = [
  {
    n: 1,
    dato: "2026-06-24",
    ugedag: "Onsdag",
    titel: "Ankomst & Faaborg",
    tema: "Check ind på Hvedholm Slot — gåtur i den gamle by",
    beskrivelse:
      "Kør til Sydfyn og tjek ind på Hvedholm Slot. Brug eftermiddagen i Faaborg: brostensgader, Den Gamle Gaard, bestig Klokketårnet for udsigt over øhavet, og slut med en fin middag.",
    emoji: "🏰",
    arrival: "eftermiddag",
    routeIds: [],
    restaurantIds: ["falsled-kro"],
    poiIds: ["faaborg-by", "faaborg-museum"],
    tips: [
      "Faaborg Havnebad ligger få hundrede meter fra centrum — tag badetøj med",
      "Falsled Kro skal bookes i forvejen",
    ],
  },
  {
    n: 2,
    dato: "2026-06-25",
    ugedag: "Torsdag",
    titel: "Ærø-dagstur",
    tema: "Færge til en af Danmarks smukkeste øer",
    beskrivelse:
      "Tag færgen til Ærø (fra Svendborg til Ærøskøbing, ca. 75 min). Gå en tur i Ærøskøbings eventyrlige gader, se de farverige badehuse, og kør videre til søfartsbyen Marstal. Tilbage til slottet om aftenen.",
    emoji: "⛴️",
    routeIds: [],
    restaurantIds: ["mumm-aeroskobing"],
    poiIds: ["aeroskobing", "marstal"],
    weatherDependent: true,
    planB:
      "Ved hård vind/regn: bliv på Fyn — Egeskov Slot eller Faaborg Museum er gode indendørs-dage.",
    tips: [
      "Book bil-plads på færgen i forvejen i højsæsonen",
      "Lej evt. cykler i Ærøskøbing — øen er flad og hyggelig",
    ],
  },
  {
    n: 3,
    dato: "2026-06-26",
    ugedag: "Fredag",
    titel: "Egeskov & de Fynske Alper",
    tema: "Renæssanceslot + vandring i Svanninge Bakker",
    beskrivelse:
      "Brug formiddagen på Egeskov Slot — have, museer, labyrint og hængebro i trætoppene. Om eftermiddagen en luftig vandretur i Svanninge Bakker med udsigt over øhavet.",
    emoji: "🏰",
    routeIds: ["svanninge-bakker"],
    restaurantIds: [],
    poiIds: ["egeskov"],
    alternativeRouteIds: ["ohavsstien-faaborg"],
    tips: [
      "Køb Egeskov-billetter online — der kan være kø i højsæsonen",
      "Egeskov er nemt en hel dag med børn",
    ],
  },
  {
    n: 4,
    dato: "2026-06-27",
    ugedag: "Lørdag",
    titel: "Svendborg & hjem",
    tema: "Havneby, Valdemars Slot og afrejse",
    beskrivelse:
      "Sidste dag: gå en tur i Svendborgs havnemiljø og caféer. Har I tid, så sejl med veteranskibet M/S Helge til Valdemars Slot på Tåsinge inden turen hjem.",
    emoji: "🚢",
    departure: "eftermiddag",
    routeIds: [],
    restaurantIds: [],
    poiIds: ["svendborg", "valdemars-slot"],
    tips: [
      "Tjek M/S Helges sejlplan hvis I vil til Valdemars Slot fra vandet",
      "Svendborg lørdag formiddag = liv på torvet",
    ],
  },
];

export const dayByN = (n: number) => days.find((d) => d.n === n);
