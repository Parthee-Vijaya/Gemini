// Verificerede frit-licenserede fotos fra Wikimedia Commons (HTTP 200, image/jpeg).
import type { ImageCredit } from "@/lib/types";

export type { ImageCredit };

export const images = {
  smogen: {
    key: "smogen",
    subject: "Smögen, Bohuslän",
    url: "https://upload.wikimedia.org/wikipedia/commons/thumb/6/6d/Sm%C3%B6gen_as_seen_from_Kungshamn.jpg/1280px-Sm%C3%B6gen_as_seen_from_Kungshamn.jpg",
    credit: "W.carter / Wikimedia Commons",
    license: "CC BY-SA 4.0",
  },
  fjallbacka: {
    key: "fjallbacka",
    subject: "Fjällbacka",
    url: "https://upload.wikimedia.org/wikipedia/commons/thumb/3/3d/Fjallbacka_IMG_9581.jpg/1280px-Fjallbacka_IMG_9581.jpg",
    credit: "Bjoertvedt / Wikimedia Commons",
    license: "CC BY-SA 4.0",
  },
} as const;

export type ImageKey = keyof typeof images;

export const img = (key: ImageKey) => images[key].url;
export const imageCredits: ImageCredit[] = Object.values(images);
export const allPhotoUrls: string[] = imageCredits.map((c) => c.url);
