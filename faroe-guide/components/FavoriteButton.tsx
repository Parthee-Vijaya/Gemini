"use client";

import { Heart } from "lucide-react";
import { useFavorites } from "@/lib/useFavorites";

// Toggle til at gemme en rute som favorit. Designet til at ligge oven på et
// kort der selv er et <Link> — derfor preventDefault/stopPropagation så et tryk
// på hjertet ikke også navigerer ind på rute-siden.
export function FavoriteButton({
  tripSlug,
  routeId,
  variant = "overlay",
}: {
  tripSlug: string;
  routeId: string;
  variant?: "overlay" | "inline";
}) {
  const { isFavorite, toggle, ready } = useFavorites(tripSlug);
  const active = ready && isFavorite(routeId);

  const look =
    variant === "overlay"
      ? "size-9 bg-surface/85 shadow-sm backdrop-blur hover:bg-surface"
      : "size-9 border border-border bg-surface hover:bg-surface-2";

  return (
    <button
      type="button"
      aria-pressed={active}
      aria-label={active ? "Fjern fra favoritter" : "Gem som favorit"}
      title={active ? "Fjern fra favoritter" : "Gem som favorit"}
      onClick={(e) => {
        e.preventDefault();
        e.stopPropagation();
        toggle(routeId);
      }}
      className={`inline-flex items-center justify-center rounded-full transition active:scale-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent ${look}`}
    >
      <Heart
        size={18}
        className={active ? "fill-accent text-accent" : "text-foreground/55"}
        aria-hidden
      />
    </button>
  );
}
