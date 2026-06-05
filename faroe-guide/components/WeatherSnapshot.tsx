"use client";

import { useEffect, useState } from "react";
import { Cloud, CloudRain, Sun, Wind } from "lucide-react";
import type { LatLon } from "@/lib/types";

type Forecast = {
  date: string;
  temp: number;
  wind: number;
  symbol: string;
};

function symbolIcon(symbol: string) {
  if (symbol.includes("rain") || symbol.includes("sleet"))
    return <CloudRain size={18} className="text-accent" />;
  if (symbol.includes("clear") || symbol.includes("fair"))
    return <Sun size={18} className="text-warn" />;
  return <Cloud size={18} className="text-muted" />;
}

export function WeatherSnapshot({
  coord,
  targetDate,
}: {
  coord: LatLon;
  targetDate?: string;
}) {
  const [data, setData] = useState<Forecast[] | null>(null);
  const [error, setError] = useState<string | null>(null);
  useEffect(() => {
    let cancelled = false;
    fetch(`/api/weather?lat=${coord[0]}&lon=${coord[1]}`)
      .then((r) => {
        if (!r.ok) throw new Error("Vejret kunne ikke hentes");
        return r.json();
      })
      .then((j) => {
        if (!cancelled) setData(j.forecast);
      })
      .catch((e) => {
        if (!cancelled) setError(e.message);
      });
    return () => {
      cancelled = true;
    };
  }, [coord]);
  if (error) {
    return (
      <div className="rounded-xl border border-border bg-surface p-3 text-xs text-muted">
        Vejret er ikke tilgængeligt lige nu — tjek yr.no/Tórshavn
      </div>
    );
  }
  if (!data) {
    return (
      <div className="rounded-xl border border-border bg-surface p-3 text-xs text-muted">
        Henter vejr…
      </div>
    );
  }
  if (targetDate) {
    const d = data.find((f) => f.date === targetDate);
    if (!d) {
      return (
        <div className="rounded-xl border border-border bg-surface p-3 text-xs text-muted">
          Ingen prognose for {targetDate} endnu
        </div>
      );
    }
    return (
      <div className="flex items-center gap-3 rounded-xl border border-border bg-surface p-3">
        {symbolIcon(d.symbol)}
        <div>
          <div className="text-sm font-semibold">{Math.round(d.temp)}°C</div>
          <div className="flex items-center gap-1 text-[11px] text-muted">
            <Wind size={11} /> {Math.round(d.wind)} m/s
          </div>
        </div>
      </div>
    );
  }
  return (
    <div className="flex min-w-0 gap-2 overflow-x-auto pb-1">
      {data.slice(0, 7).map((d) => (
        <div
          key={d.date}
          className="flex shrink-0 flex-col items-center gap-1 rounded-xl border border-border bg-surface px-3 py-2 text-xs"
        >
          <span className="text-[10px] uppercase text-muted">
            {new Date(d.date).toLocaleDateString("da-DK", { weekday: "short" })}
          </span>
          {symbolIcon(d.symbol)}
          <span className="font-semibold">{Math.round(d.temp)}°</span>
          <span className="text-[10px] text-muted">{Math.round(d.wind)} m/s</span>
        </div>
      ))}
    </div>
  );
}
