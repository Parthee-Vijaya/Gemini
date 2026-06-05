// Verificerede frit-licenserede fotos fra Wikimedia Commons (HTTP 200, image/jpeg).
import type { ImageCredit } from "@/lib/types";

export type { ImageCredit };

export const images = {
  hvedholm: {
    key: "hvedholm",
    subject: "Hvedholm Slot",
    url: "https://upload.wikimedia.org/wikipedia/commons/thumb/3/3e/Hvedholm_Slot.JPG/1280px-Hvedholm_Slot.JPG",
    credit: "PodracerHH / Wikimedia Commons",
    license: "CC BY 3.0",
  },
  faaborg_by: {
    key: "faaborg_by",
    subject: "Faaborg set fra Klokketårnet",
    url: "https://upload.wikimedia.org/wikipedia/commons/thumb/9/9c/Faaborg_set_fra_Klokket%C3%A5rnet.jpg/1280px-Faaborg_set_fra_Klokket%C3%A5rnet.jpg",
    credit: "Orf3us / Wikimedia Commons",
    license: "CC BY-SA 4.0",
  },
  egeskov: {
    key: "egeskov",
    subject: "Egeskov Slot",
    url: "https://upload.wikimedia.org/wikipedia/commons/thumb/d/d3/Egeskov_Slot_spejling_Edit_2.jpg/1280px-Egeskov_Slot_spejling_Edit_2.jpg",
    credit: "Malene Thyssen / Wikimedia Commons",
    license: "CC BY-SA 3.0",
  },
  aeroskobing: {
    key: "aeroskobing",
    subject: "Ærøskøbing",
    url: "https://upload.wikimedia.org/wikipedia/commons/thumb/d/dc/%C3%86r%C3%B8sk%C3%B8bing_g%C3%A5gade.jpg/1280px-%C3%86r%C3%B8sk%C3%B8bing_g%C3%A5gade.jpg",
    credit: "Erik Christensen / Wikimedia Commons",
    license: "CC BY-SA 3.0",
  },
  marstal: {
    key: "marstal",
    subject: "Marstal, Ærø",
    url: "https://upload.wikimedia.org/wikipedia/commons/thumb/1/18/Marstal._%C3%86r%C3%B8.1.jpg/1280px-Marstal._%C3%86r%C3%B8.1.jpg",
    credit: "Erik Christensen / Wikimedia Commons",
    license: "CC BY-SA 4.0",
  },
  svendborg: {
    key: "svendborg",
    subject: "Svendborg havn",
    url: "https://upload.wikimedia.org/wikipedia/commons/thumb/3/31/Svendborg_Hafen_vom_Wasser_02.jpg/1280px-Svendborg_Hafen_vom_Wasser_02.jpg",
    credit: "Soluvo / Wikimedia Commons",
    license: "CC BY-SA 4.0",
  },
} as const;

export type ImageKey = keyof typeof images;

export const img = (key: ImageKey) => images[key].url;
export const imageCredits: ImageCredit[] = Object.values(images);
export const allPhotoUrls: string[] = imageCredits.map((c) => c.url);
