export const droneRegler = {
  myndighed: "Trafikstovan (færøsk luftfartsmyndighed)",
  url: "https://www.tf.fo/en/aviation/drones/",
  regler: [
    "Maks 120 m over jorden",
    "Mindst 50 m fra mennesker, bygninger, husdyr",
    "ALDRIG over Mykines i fuglesæson (maj–august)",
    "ALDRIG inden 5 km af Vágar lufthavn uden tilladelse",
    "ALDRIG over kirker, kirkegårde, militære områder",
    "EU drone-regler gælder; A1/A3 typisk dækker turister",
    "Anbefales: tjek dronezoner.eu før hver flight",
  ],
};

export const pakkeliste = [
  { kategori: "Tøj", items: ["Regnjakke (hardshell)", "Vandtætte bukser", "Vandrestøvler (vandtætte)", "Varme lag (fleece + uld)", "Vandrestrømper x3", "Hue + hansker (ja, selv i august)", "Solbriller", "Badetøj (varmtvandskilder)"] },
  { kategori: "Vandring", items: ["Rygsæk 25L", "Vandflaske (1L+)", "Snacks/energiboller", "Førstehjælpskit", "Kompas eller GPS-app offline", "Vandrestaver (kan lejes i Tórshavn)"] },
  { kategori: "Praktisk", items: ["Kontanter (DKK — landowner-fees!)", "Power bank", "Adapter (UK-stik!)", "Førerkort + bil-papirer", "Mappy.fo eller Maps.me offline"] },
  { kategori: "Foto/drone", items: ["ND-filter (lyset er kraftigt)", "Ekstra batterier", "Vindbeskyttelse til mikrofon", "MicroSD-kort backup"] },
];

export const nodnumre = [
  { navn: "Alarm (politi/brand/ambulance)", nummer: "112" },
  { navn: "Politi (ikke akut)", nummer: "+298 351 448" },
  { navn: "Hospital Tórshavn", nummer: "+298 304 500" },
  { navn: "Vejredning", nummer: "+298 314 314" },
  { navn: "Vejrudsigt (færøsk)", nummer: "+298 311 313" },
];

export const reservationsTjekliste = [
  { sted: "KOKS", deadline: "2–3 måneder før", url: "https://koks.fo/reservations" },
  { sted: "Ræst", deadline: "3–4 uger før", url: "https://raest.fo" },
  { sted: "Áarstova", deadline: "2 uger før", url: "https://aarstova.fo" },
  { sted: "Barbara Fish House", deadline: "2 uger før", url: "https://barbara.fo" },
  { sted: "Katrina Christiansen", deadline: "1–2 uger før", url: "https://katrinachristiansen.fo" },
  { sted: "Roks", deadline: "1 uge før", url: "https://roks.fo" },
  { sted: "Mykines færge", deadline: "MINDST 2 uger før", url: "https://ssl.fo" },
  { sted: "Kalsoy bil-færge", deadline: "Online dagen før", url: "https://ssl.fo" },
  { sted: "Biludlejning Vágar", deadline: "1+ måned før", url: "https://www.62n.fo" },
];

export const offlineKort = {
  anbefaling: "Download Google Maps offline for HELE Færøerne inden afgang. Mobil-dækning er god i Tórshavn, dårlig i remote dale. Maps.me er god backup.",
  tipsy: [
    "Google Maps → Offline-kort → Vælg dit eget kort → vælg hele øgruppen",
    "Maps.me alternativ med vandreruter",
    "Strava offline kan også fungere",
  ],
};
