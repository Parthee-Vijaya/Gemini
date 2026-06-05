import type { Trip } from "@/lib/trips/types";
import { meta } from "./meta";
import { routes } from "./routes";
import { restaurants } from "./restaurants";
import { pois } from "./pois";
import { days } from "./days";
import { accommodation } from "./accommodation";
import { ferries } from "./ferries";
import { tolls } from "./tolls";
import { imageCredits, allPhotoUrls } from "./images";
import {
  droneRegler,
  pakkeliste,
  nodnumre,
  reservationsTjekliste,
  offlineKort,
} from "./practical";

export const faeroerne: Trip = {
  meta,
  routes,
  restaurants,
  pois,
  days,
  accommodation,
  ferries,
  tolls,
  images: imageCredits,
  photoUrls: allPhotoUrls,
  practical: {
    droneRegler,
    pakkeliste,
    nodnumre,
    reservationsTjekliste,
    offlineKort,
  },
};
