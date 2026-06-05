import type { Restaurant } from "@/lib/types";

export const restaurants: Restaurant[] = [
  {
    id: "falsled-kro",
    name: "Falsled Kro",
    area: "Sydfyn",
    kitchen: "Gourmet · fransk-dansk",
    priceLevel: 4,
    coord: [55.1183, 10.2331],
    description:
      "Klassisk gourmet-kro mellem Faaborg og Millinge, kendt for et af Fyns fineste køkkener i romantiske, stråtækte rammer. Book i god tid.",
    bookingRequired: true,
    website: "https://falsledkro.dk",
    emoji: "🍽️",
    tags: ["gourmet", "kro", "romantisk"],
  },
  {
    id: "mumm-aeroskobing",
    name: "Restaurant Mumm",
    area: "Ærø",
    kitchen: "Dansk · sæson",
    priceLevel: 2,
    coord: [54.8866, 10.411],
    description:
      "Hyggelig restaurant i en gammel gård i Ærøskøbing med sæsonens danske retter — godt stop på en Ærø-dagstur.",
    bookingRequired: true,
    emoji: "🍴",
    tags: ["ærøskøbing", "hygge"],
  },
];

export const restaurantById = (id: string) =>
  restaurants.find((r) => r.id === id);
