import { sortedTrips, tripStatus } from "@/lib/trips";
import { TripCard } from "@/components/TripCard";

export default function Home() {
  const trips = sortedTrips();
  const kommende = trips.filter((t) => tripStatus(t.meta) !== "afsluttet").length;

  return (
    <div className="pt-safe mx-auto max-w-5xl px-4 pb-16 sm:px-6">
      <header className="py-8 sm:py-12">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-muted">
          Bucket list
        </p>
        <h1 className="mt-2 font-display text-5xl font-semibold leading-[1.05] sm:text-6xl">
          Vores eventyr
        </h1>
        <p className="mt-3 max-w-xl text-sm text-muted sm:text-base">
          Alle vores rejser samlet ét sted —{" "}
          {kommende > 0 ? `${kommende} på vej` : "flere på vej"}. Tryk på et
          eventyr for ruter, kort, sol op/ned, spisesteder og nedtælling.
        </p>
      </header>

      <div className="grid gap-5 sm:grid-cols-2">
        {trips.map((t) => (
          <TripCard key={t.meta.slug} trip={t} status={tripStatus(t.meta)} />
        ))}
      </div>
    </div>
  );
}
