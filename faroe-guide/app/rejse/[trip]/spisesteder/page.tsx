import { notFound } from "next/navigation";
import { getTrip } from "@/lib/trips";
import { RestaurantCard } from "@/components/RestaurantCard";

export default async function RestaurantsPage({
  params,
}: {
  params: Promise<{ trip: string }>;
}) {
  const { trip: slug } = await params;
  const trip = getTrip(slug);
  if (!trip) notFound();

  // Aflæs områder fra rejsens egne spisesteder (kureret rækkefølge).
  const areaOrder: string[] = [];
  for (const r of trip.restaurants) {
    if (!areaOrder.includes(r.area)) areaOrder.push(r.area);
  }

  return (
    <div className="mx-auto max-w-6xl px-4 pt-4 sm:px-6">
      <header className="mb-6">
        <p className="text-xs font-semibold uppercase tracking-widest text-muted">
          {trip.restaurants.length} spisesteder · curated
        </p>
        <h1 className="mt-1 font-display text-4xl font-semibold">Spisesteder</h1>
        <p className="mt-2 max-w-2xl text-sm text-muted">
          Curated spisesteder for turen. Husk at de bedste ofte kræver reservation
          flere uger før.
        </p>
      </header>
      {areaOrder.map((a) => {
        const items = trip.restaurants.filter((r) => r.area === a);
        if (items.length === 0) return null;
        return (
          <section key={a} className="mb-8">
            <h2 className="mb-3 font-display text-2xl font-semibold">{a}</h2>
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {items.map((r) => (
                <RestaurantCard key={r.id} restaurant={r} />
              ))}
            </div>
          </section>
        );
      })}
    </div>
  );
}
