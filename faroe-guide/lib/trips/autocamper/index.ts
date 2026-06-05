import type { Trip } from "@/lib/trips/types";
import { meta } from "./meta";
import { pois } from "./pois";
import { days } from "./days";
import { imageCredits, allPhotoUrls } from "./images";
import {
  pakkeliste,
  reservationsTjekliste,
  offlineKort,
  nodnumre,
} from "./practical";

export const autocamper: Trip = {
  meta,
  routes: [],
  restaurants: [],
  pois,
  days,
  ferries: [],
  tolls: [],
  images: imageCredits,
  photoUrls: allPhotoUrls,
  practical: { pakkeliste, reservationsTjekliste, offlineKort, nodnumre },
};
