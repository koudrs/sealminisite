"use client";

import { useTranslations } from "next-intl";
import { Map, MapArc, MapMarker, MarkerContent, MarkerLabel } from "@/components/ui/map";

const MIAMI: [number, number] = [-80.19, 25.76];

const DESTINATIONS = [
  { key: "panama", at: [-79.52, 8.98] },
  { key: "southAmerica", at: [-46.63, -23.55] },
  { key: "europe", at: [-3.7, 40.42] },
  { key: "asia", at: [121.47, 31.23] },
] as const;

const arcs = DESTINATIONS.map((d) => ({
  id: d.key,
  from: MIAMI,
  to: [d.at[0], d.at[1]] as [number, number],
}));

export default function RoutesMap() {
  const t = useTranslations("hero.map");

  return (
    <Map
      bounds={[[-105, -42], [148, 62]]}
      theme="light"
      interactive={false}
    >
      <MapArc
        data={arcs}
        curvature={0.25}
        paint={{ "line-color": "#041532", "line-width": 2, "line-opacity": 0.55 }}
        interactive={false}
      />
      {DESTINATIONS.map((d) => (
        <MapMarker key={d.key} longitude={d.at[0]} latitude={d.at[1]}>
          <MarkerContent>
            <span className="block h-3 w-3 rounded-full border-2 border-white bg-foreground shadow" />
            <MarkerLabel position="bottom">{t(d.key)}</MarkerLabel>
          </MarkerContent>
        </MapMarker>
      ))}
      <MapMarker longitude={MIAMI[0]} latitude={MIAMI[1]}>
        <MarkerContent>
          <span className="relative flex h-5 w-5">
            <span className="absolute inset-0 rounded-full bg-primary/40 motion-safe:animate-ping" />
            <span className="relative h-5 w-5 rounded-full border-[3px] border-white bg-primary shadow-lg" />
          </span>
          <MarkerLabel position="top">
            <span className="text-sm font-bold text-primary">Miami</span>
          </MarkerLabel>
        </MarkerContent>
      </MapMarker>
    </Map>
  );
}
