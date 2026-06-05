import Link from "next/link";
import { notFound } from "next/navigation";
import { getTrip } from "@/lib/trips";
import { Map } from "@/components/Map";
import { SunInfo } from "@/components/SunInfo";
import { WeatherSnapshot } from "@/components/WeatherSnapshot";
import { DroneZonesButton } from "@/components/DroneZonesButton";
import { AccommodationCard } from "@/components/AccommodationCard";
import { Countdown } from "@/components/Countdown";
import { ChevronRight, Sparkles } from "lucide-react";

const dayColors = ["#3a7d44", "#e07856", "#d4a017", "#5fa56a", "#b85a3c", "#6b6f6a"];

export default async function TripHome({
  params,
}: {
  params: Promise<{ trip: string }>;
}) {
  const { trip: slug } = await params;
  const trip = getTrip(slug);
  if (!trip) notFound();

  const m = trip.meta;
  const base = `/rejse/${m.slug}`;
  const hasDays = trip.days.length > 0;
  const hasRoutes = m.features.includes("ruter") && trip.routes.length > 0;
  const hasMap = m.features.includes("kort");

  const markers = [
    ...trip.routes.map((r) => ({
      id: `route-${r.id}`,
      coord: r.startCoord,
      emoji: r.emoji,
      title: r.name,
      subtitle: `${r.distanceKm} km · ${r.area}`,
      href: `${base}/ruter/${r.slug}`,
      color: "#3a7d44",
    })),
    ...trip.pois
      .filter((p) => p.category === "udsigt" || p.category === "bygd" || p.category === "kultur")
      .slice(0, 8)
      .map((p) => ({
        id: `poi-${p.id}`,
        coord: p.coord,
        emoji: p.emoji,
        title: p.name,
        subtitle: p.area,
        color: "#e07856",
      })),
    ...(trip.accommodation
      ? [
          {
            id: "home",
            coord: trip.accommodation.coord,
            emoji: "🏠",
            title: "Jeres bolig",
            subtitle: trip.accommodation.street,
            color: "#1c1f1d",
          },
        ]
      : []),
  ];
  const polylines = trip.routes
    .filter((r) => r.waypoints && r.waypoints.length > 1)
    .map((r) => ({ id: r.id, positions: r.waypoints!, color: "#e07856" }));

  return (
    <div className="mx-auto max-w-6xl px-4 pt-4 sm:px-6">
      <section className="grid gap-4 sm:grid-cols-[1.4fr_minmax(0,1fr)]">
        <div className="relative flex min-h-[280px] min-w-0 flex-col justify-end overflow-hidden rounded-3xl border border-border p-6 text-white shadow-md">
          {m.heroImage ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={m.heroImage}
              alt={m.name}
              className="absolute inset-0 size-full object-cover"
            />
          ) : (
            <div
              className="absolute inset-0 flex items-center justify-center text-[8rem]"
              style={{
                background: `radial-gradient(120% 120% at 30% 10%, ${m.accent ?? "#3a7d44"}, color-mix(in oklab, ${m.accent ?? "#3a7d44"} 55%, black))`,
              }}
              aria-hidden
            >
              <span className="opacity-90">{m.flag}</span>
            </div>
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/45 to-black/15" />
          <div className="relative">
            <p className="text-xs font-semibold uppercase tracking-widest opacity-90">
              {m.flag} {m.country}
              {m.baseName ? ` · ${m.baseName}` : ""}
            </p>
            <h1 className="mt-2 font-display text-4xl font-semibold leading-tight drop-shadow sm:text-5xl">
              {m.name}
            </h1>
            <p className="mt-2 max-w-md text-sm opacity-95">{m.blurb}</p>
            <div className="mt-4 flex flex-wrap gap-2">
              {hasDays && (
                <Link
                  href={`${base}/dag/1`}
                  className="rounded-full bg-white px-4 py-2 text-sm font-semibold text-foreground hover:bg-white/90"
                >
                  Start dag 1
                </Link>
              )}
              {hasRoutes && (
                <Link
                  href={`${base}/ruter`}
                  className="rounded-full border border-white/50 px-4 py-2 text-sm font-medium text-white hover:bg-white/10"
                >
                  Alle ruter
                </Link>
              )}
              {m.features.includes("drone") && <DroneZonesButton />}
            </div>
            <div className="mt-5">
              <Countdown
                targetISO={`${m.startISO}T09:00:00`}
                arrivedLabel={`${m.flag} I er i ${m.name} — god tur!`}
              />
            </div>
          </div>
        </div>
        <div className="flex min-w-0 flex-col gap-3">
          <SunInfo dateISO={m.startISO} coord={m.baseCoord} timeZone={m.timeZone} />
          <WeatherSnapshot coord={m.baseCoord} />
          {trip.accommodation && (
            <AccommodationCard accommodation={trip.accommodation} compact />
          )}
        </div>
      </section>

      {hasDays && (
        <section className="mt-8">
          <header className="mb-3 flex items-end justify-between">
            <h2 className="font-display text-2xl font-semibold">Dag for dag</h2>
            {hasRoutes && (
              <Link
                href={`${base}/ruter`}
                className="inline-flex items-center gap-1 text-sm text-topo"
              >
                Alle ruter <ChevronRight size={14} />
              </Link>
            )}
          </header>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {trip.days.map((d, i) => (
              <Link
                key={d.n}
                href={`${base}/dag/${d.n}`}
                className="group relative flex flex-col gap-2 overflow-hidden rounded-2xl border border-border bg-surface p-4 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
              >
                <div
                  className="absolute right-0 top-0 size-24 -translate-y-8 translate-x-6 rounded-full opacity-25 blur-2xl"
                  style={{ background: dayColors[i % dayColors.length] }}
                  aria-hidden
                />
                <div className="flex items-center gap-3">
                  <span className="flex size-10 items-center justify-center rounded-xl bg-surface-2 text-xl">
                    {d.emoji}
                  </span>
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-wider text-muted">
                      Dag {d.n} · {d.ugedag}
                    </p>
                    <h3 className="font-display text-lg font-semibold leading-tight">
                      {d.titel}
                    </h3>
                  </div>
                </div>
                <p className="line-clamp-2 text-sm text-muted">{d.tema}</p>
                <div className="mt-1 flex flex-wrap gap-1.5">
                  {d.routeIds.slice(0, 3).map((id) => {
                    const r = trip.routes.find((rt) => rt.id === id);
                    if (!r) return null;
                    return (
                      <span
                        key={id}
                        className="rounded-full bg-topo-tint px-2 py-0.5 text-[11px] text-topo-dark"
                      >
                        {r.emoji} {r.name.split(" ")[0]}
                      </span>
                    );
                  })}
                </div>
              </Link>
            ))}
          </div>
        </section>
      )}

      {hasMap && markers.length > 0 && (
        <section className="mt-8">
          <header className="mb-3 flex items-end justify-between">
            <h2 className="font-display text-2xl font-semibold">Kortet</h2>
            <span className="text-xs text-muted">Klik på en pin for detaljer</span>
          </header>
          <Map markers={markers} polylines={polylines} height="65vh" />
        </section>
      )}

      {m.features.length === 0 && (
        <section className="mt-8 rounded-3xl border border-dashed border-border bg-surface p-8 text-center">
          <Sparkles className="mx-auto text-topo" size={28} />
          <h2 className="mt-3 font-display text-xl font-semibold">
            Indhold er på vej
          </h2>
          <p className="mx-auto mt-2 max-w-md text-sm text-muted">
            Vi tilføjer ruter, spisesteder, kort og en dag-for-dag-plan til dette
            eventyr løbende. Kig forbi igen — nedtællingen kører allerede.
          </p>
        </section>
      )}
    </div>
  );
}
