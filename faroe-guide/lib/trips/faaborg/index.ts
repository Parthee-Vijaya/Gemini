import type { Trip } from "@/lib/trips/types";
import { meta } from "./meta";
import { routes } from "./routes";
import { restaurants } from "./restaurants";
import { pois } from "./pois";
import { days } from "./days";
import { accommodation } from "./accommodation";
import { imageCredits, allPhotoUrls } from "./images";
import {
  pakkeliste,
  reservationsTjekliste,
  offlineKort,
  nodnumre,
} from "./practical";

export const faaborg: Trip = {
  meta,
  routes,
  restaurants,
  pois,
  days,
  accommodation,
  ferries: [],
  tolls: [],
  images: imageCredits,
  photoUrls: allPhotoUrls,
  practical: { pakkeliste, reservationsTjekliste, offlineKort, nodnumre },
};
