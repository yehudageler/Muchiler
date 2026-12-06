"use client";

import * as React from "react";
import Link from "next/link";
import { ArrowDown, ArrowRight, Compass, MapPin } from "lucide-react";
import type {
  CountryMapData,
  CountryMapRouteId,
  CountryMapStop,
} from "@/types/muchiler";
import { Bdi } from "@/components/motion/MotionPrimitives";

type RouteFilter = "all" | CountryMapRouteId;

interface PeruRouteMapProps {
  mapData: CountryMapData;
  muchicardHref: string;
  onJumpToGuideItem: (guideItemId: string) => void;
}

interface ProjectedPoint {
  x: number;
  y: number;
}

function createProjector(mapData: CountryMapData) {
  const { viewBoxWidth, viewBoxHeight, bounds } = mapData;
  const { lonMin, lonMax, latMin, latMax, cosLat, padX, padY } = bounds;

  const spanX = (lonMax - lonMin) * cosLat;
  const spanY = latMax - latMin;
  const innerW = viewBoxWidth - padX * 2;
  const innerH = viewBoxHeight - padY * 2;
  const scale = Math.min(innerW / spanX, innerH / spanY);

  const offsetX = padX + (innerW - spanX * scale) / 2;
  const offsetY = padY + (innerH - spanY * scale) / 2;

  return (lon: number, lat: number): ProjectedPoint => ({
    x: Number((offsetX + (lon - lonMin) * cosLat * scale).toFixed(1)),
    y: Number((offsetY + (latMax - lat) * scale).toFixed(1)),
  });
}

function coordsToSvgPath(
  coords: [number, number][],
  project: (lon: number, lat: number) => ProjectedPoint
): string {
  if (coords.length === 0) return "";
  return (
    coords
      .map(([lon, lat], idx) => {
        const pt = project(lon, lat);
        return `${idx === 0 ? "M" : "L"}${pt.x},${pt.y}`;
      })
      .join(" ") + " Z"
  );
}

function getLabelProps(stop: CountryMapStop) {
  const dxExtra = stop.labelDx ?? 0;
  const dyExtra = stop.labelDy ?? 0;

  switch (stop.labelPlacement) {
    case "left":
      return {
        dx: -10 + dxExtra,
        dy: 4 + dyExtra,
        textAnchor: "end" as const,
      };
    case "right":
      return {
        dx: 10 + dxExtra,
        dy: 4 + dyExtra,
        textAnchor: "start" as const,
      };
    case "top":
      return {
        dx: dxExtra,
        dy: -11 + dyExtra,
        textAnchor: "middle" as const,
      };
    case "bottom":
      return {
        dx: dxExtra,
        dy: 17 + dyExtra,
        textAnchor: "middle" as const,
      };
  }
}

export function PeruRouteMap({
  mapData,
  muchicardHref,
  onJumpToGuideItem,
}: PeruRouteMapProps) {
  const [routeFilter, setRouteFilter] = React.useState<RouteFilter>("all");
  const [selectedStopId, setSelectedStopId] = React.useState<string>(
    mapData.defaultStopId
  );

  const project = React.useMemo(() => createProjector(mapData), [mapData]);

  const outlinePath = React.useMemo(
    () => coordsToSvgPath(mapData.outlineCoords, project),
    [mapData.outlineCoords, project]
  );

  const lakesPaths = React.useMemo(
    () =>
      (mapData.lakes ?? []).map((lake) => ({
        nameHe: lake.nameHe,
        d: coordsToSvgPath(lake.coords, project),
      })),
    [mapData.lakes, project]
  );

  const stopsById = React.useMemo(() => {
    const map = new Map<string, CountryMapStop>();
    for (const stop of mapData.stops) {
      map.set(stop.id, stop);
    }
    return map;
  }, [mapData.stops]);

  const projectedStops = React.useMemo(() => {
    const map = new Map<string, ProjectedPoint>();
    for (const stop of mapData.stops) {
      map.set(stop.id, project(stop.lon, stop.lat));
    }
    return map;
  }, [mapData.stops, project]);

  const filteredStops = React.useMemo(() => {
    if (routeFilter === "all") return mapData.stops;
    return mapData.stops.filter((stop) => stop.routes.includes(routeFilter));
  }, [mapData.stops, routeFilter]);

  const selectedStop =
    stopsById.get(selectedStopId) ?? filteredStops[0] ?? mapData.stops[0];

  const handleSelectFilter = (nextFilter: RouteFilter) => {
    setRouteFilter(nextFilter);
    if (nextFilter === "all") return;
    const current = stopsById.get(selectedStopId);
    if (!current || !current.routes.includes(nextFilter)) {
      const firstMatch = mapData.stops.find((s) =>
        s.routes.includes(nextFilter)
      );
      if (firstMatch) {
        setSelectedStopId(firstMatch.id);
      }
    }
  };

  // Paint non-selected stops first, active stops next, selected stop last so its pin & label stay on top
  const orderedStops = React.useMemo(() => {
    const matchesFilter = (stop: CountryMapStop) =>
      routeFilter === "all" || stop.routes.includes(routeFilter);

    return [...mapData.stops].sort((a, b) => {
      if (a.id === selectedStop.id) return 1;
      if (b.id === selectedStop.id) return -1;
      const aMatch = matchesFilter(a) ? 1 : 0;
      const bMatch = matchesFilter(b) ? 1 : 0;
      return aMatch - bMatch;
    });
  }, [mapData.stops, routeFilter, selectedStop.id]);

  const activeRouteMeta =
    routeFilter === "all"
      ? null
      : mapData.routes.find((r) => r.id === routeFilter) ?? null;

  const selectedRouteSummary = selectedStop.routes
    .map((rId) => mapData.routes.find((r) => r.id === rId)?.label)
    .filter(Boolean)
    .join(" · ");

  return (
    <section
      aria-labelledby="peru-route-map-heading"
      className="overflow-hidden rounded-xl border border-border bg-card"
    >
      {/* Header + Route Filter Tabs */}
      <div className="space-y-3 border-b border-border bg-muted px-4 py-3.5 sm:px-5 sm:py-4">
        <div className="flex flex-wrap items-start justify-between gap-2">
          <div className="space-y-0.5">
            <h3
              id="peru-route-map-heading"
              className="flex items-center gap-2 text-base font-bold leading-snug text-foreground sm:text-lg"
            >
              <Compass
                className="h-4 w-4 shrink-0 text-primary"
                aria-hidden="true"
              />
              <span>{mapData.title}</span>
            </h3>
            <p className="text-xs leading-relaxed text-muted-foreground">
              {activeRouteMeta ? activeRouteMeta.description : mapData.subtitle}
            </p>
          </div>
        </div>

        <div
          role="group"
          aria-label="סינון מסלולים במפה"
          className="flex flex-wrap items-center gap-1.5 py-0.5"
        >
          <button
            type="button"
            aria-pressed={routeFilter === "all"}
            onClick={() => handleSelectFilter("all")}
            className={`inline-flex min-h-10 shrink-0 cursor-pointer items-center whitespace-nowrap rounded-lg px-3 py-2 text-xs font-bold transition-colors sm:px-3.5 sm:text-sm ${
              routeFilter === "all"
                ? "bg-primary text-primary-foreground"
                : "border border-border bg-card text-foreground hover:bg-background"
            }`}
          >
            הכול
          </button>
          {mapData.routes.map((route) => {
            const isActive = routeFilter === route.id;
            const activeClass =
              route.tone === "nature"
                ? "bg-nature text-nature-foreground"
                : "bg-primary text-primary-foreground";
            return (
              <button
                key={route.id}
                type="button"
                aria-pressed={isActive}
                onClick={() => handleSelectFilter(route.id)}
                className={`inline-flex min-h-10 shrink-0 cursor-pointer items-center whitespace-nowrap rounded-lg px-3 py-2 text-xs font-bold transition-colors sm:px-3.5 sm:text-sm ${
                  isActive
                    ? activeClass
                    : "border border-border bg-card text-foreground hover:bg-background"
                }`}
              >
                {route.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Main Split: Interactive SVG Map + Selected Stop Detail Panel */}
      <div className="grid grid-cols-1 sm:grid-cols-12">
        {/* SVG Map Canvas */}
        <div className="flex flex-col justify-between bg-primary-soft/55 p-3 sm:col-span-7 sm:p-4">
          <div
            dir="ltr"
            className="mx-auto w-full max-w-[330px] sm:max-w-[360px]"
          >
            <svg
              viewBox={`0 0 ${mapData.viewBoxWidth} ${mapData.viewBoxHeight}`}
              role="img"
              aria-label={mapData.title}
              className="h-auto w-full select-none"
            >
            <defs>
              <filter
                id="peru-land-shadow"
                x="-8%"
                y="-8%"
                width="116%"
                height="116%"
              >
                <feDropShadow
                  dx="0"
                  dy="2"
                  stdDeviation="3"
                  floodColor="var(--foreground)"
                  floodOpacity="0.06"
                />
              </filter>
            </defs>

            {/* Peru Landmass Silhouette */}
            <path
              d={outlinePath}
              fill="var(--card)"
              stroke="var(--border)"
              strokeWidth="1.75"
              strokeLinejoin="round"
              filter="url(#peru-land-shadow)"
            />

            {/* Lake Titicaca */}
            {lakesPaths.map((lake) => (
              <path
                key={lake.nameHe}
                d={lake.d}
                fill="var(--primary-soft)"
                stroke="var(--primary)"
                strokeOpacity="0.45"
                strokeWidth="1.2"
                strokeLinejoin="round"
              />
            ))}

            {/* Neighboring Countries & Pacific Ocean Labels */}
            {mapData.neighbors.map((neighbor) => {
              const pt = project(neighbor.lon, neighbor.lat);
              return (
                <text
                  key={neighbor.nameHe}
                  x={pt.x}
                  y={pt.y}
                  textAnchor="middle"
                  unicodeBidi="plaintext"
                  fill={
                    neighbor.isWater
                      ? "var(--primary-soft-foreground)"
                      : "var(--muted-foreground)"
                  }
                  opacity={neighbor.isWater ? 0.55 : 0.72}
                  fontSize="12"
                  fontWeight="500"
                  className="pointer-events-none"
                >
                  {neighbor.nameHe}
                </text>
              );
            })}

            {/* Route Polylines */}
            {mapData.segments.map((seg, idx) => {
              const points = seg.stopIds
                .map((id) => projectedStops.get(id))
                .filter((pt): pt is ProjectedPoint => Boolean(pt))
                .map((pt) => `${pt.x},${pt.y}`)
                .join(" ");

              const isMatched =
                routeFilter === "all" || routeFilter === seg.routeId;
              const isAmazon = seg.routeId === "amazon";
              const useDashed =
                seg.dashed &&
                (routeFilter === "all" || routeFilter !== seg.routeId);

              return (
                <polyline
                  key={`${seg.routeId}-${idx}`}
                  points={points}
                  fill="none"
                  stroke={isAmazon ? "var(--nature)" : "var(--primary)"}
                  strokeWidth={isMatched ? (seg.routeId === "main" ? 2.75 : 2.3) : 1.5}
                  strokeOpacity={isMatched ? 0.88 : 0.16}
                  strokeDasharray={useDashed ? "5 4" : undefined}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="transition-opacity duration-200"
                />
              );
            })}

            {/* Interactive Stop Pins */}
            {orderedStops.map((stop) => {
              const pt = projectedStops.get(stop.id);
              if (!pt) return null;

              const isSelected = selectedStop.id === stop.id;
              const isMatched =
                routeFilter === "all" || stop.routes.includes(routeFilter);
              const isAmazonStop =
                stop.routes.includes("amazon") &&
                (routeFilter === "amazon" ||
                  (stop.routes.length === 1 && stop.routes[0] === "amazon"));

              const pinColor = isAmazonStop ? "var(--nature)" : "var(--primary)";
              const labelProps = getLabelProps(stop);
              const displayLabel = stop.shortLabel ?? stop.nameHe;
              const radius = isSelected ? 6.5 : stop.isAnchor ? 5 : 4;

              return (
                <g
                  key={stop.id}
                  transform={`translate(${pt.x}, ${pt.y})`}
                  role="button"
                  tabIndex={isMatched ? 0 : -1}
                  aria-label={`${stop.nameHe} — ${stop.regionLabel}`}
                  aria-pressed={isSelected}
                  onClick={() => setSelectedStopId(stop.id)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      setSelectedStopId(stop.id);
                    }
                  }}
                  opacity={isMatched ? 1 : 0.22}
                  className="cursor-pointer transition-opacity duration-200 focus:outline-none"
                >
                  {/* Generous mobile tap area */}
                  <circle r="15" fill="transparent" />

                  {/* Active selection halo */}
                  {isSelected && (
                    <circle r="11.5" fill={pinColor} opacity="0.2" />
                  )}

                  {/* Pin circle */}
                  <circle
                    r={radius}
                    fill={pinColor}
                    stroke="var(--card)"
                    strokeWidth="2"
                  />

                  {/* Center highlight dot for selected stop */}
                  {isSelected && (
                    <circle r="2.2" fill="var(--vip-gold)" />
                  )}

                  {/* City label (shown when route matches or stop is selected) */}
                  {(isMatched || isSelected) && (
                    <text
                      x={labelProps.dx}
                      y={labelProps.dy}
                      textAnchor={labelProps.textAnchor}
                      unicodeBidi="plaintext"
                      fontSize={isSelected ? 14 : stop.isAnchor ? 13 : 12}
                      fontWeight={isSelected || stop.isAnchor ? 700 : 600}
                      fill={
                        isSelected
                          ? isAmazonStop
                            ? "var(--nature)"
                            : "var(--primary-soft-foreground)"
                          : "var(--foreground)"
                      }
                      paintOrder="stroke"
                      stroke="var(--card)"
                      strokeWidth="3.5"
                      strokeLinejoin="round"
                    >
                      {displayLabel}
                    </text>
                  )}
                </g>
              );
            })}
            </svg>
          </div>

          {/* Compact Map Legend */}
          <div className="mt-2 flex flex-wrap items-center justify-center gap-x-4 gap-y-1.5 border-t border-border/70 pt-2.5 text-xs font-medium text-muted-foreground">
            <span className="inline-flex items-center gap-1.5">
              <span
                className="h-0.5 w-4 rounded-full bg-primary"
                aria-hidden="true"
              />
              <span>המסלול המרכזי</span>
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span
                className="h-0.5 w-4 border-b-2 border-dashed border-primary"
                aria-hidden="true"
              />
              <span>הרחבות צפון</span>
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span
                className="h-0.5 w-4 border-b-2 border-dashed border-nature"
                aria-hidden="true"
              />
              <span>האמזונס</span>
            </span>
          </div>
        </div>

        {/* Selected Stop Details + Route Stops Quick Switcher */}
        <div className="flex flex-col justify-between gap-5 border-t border-border bg-card p-4 sm:col-span-5 sm:border-s sm:border-t-0 sm:p-5">
          {/* Top: Selected Destination Card */}
          <div className="space-y-3">
            <div className="flex items-center gap-1.5 text-xs font-medium text-muted-foreground">
              <MapPin
                className="h-3.5 w-3.5 shrink-0 text-primary"
                aria-hidden="true"
              />
              <span>
                {selectedStop.regionLabel} · {selectedRouteSummary}
              </span>
            </div>

            <p className="font-heading text-lg font-bold leading-snug text-foreground">
              {selectedStop.nameHe}
            </p>

            <p className="text-sm leading-relaxed text-muted-foreground">
              {selectedStop.summary}
            </p>

            <div className="space-y-2 pt-1">
              {/* Single Primary CTA */}
              <button
                type="button"
                onClick={() => onJumpToGuideItem(selectedStop.guideItemId)}
                className="inline-flex min-h-11 w-full cursor-pointer items-center justify-center gap-1.5 rounded-lg bg-primary px-4 text-sm font-bold text-primary-foreground transition-colors hover:bg-primary-hover sm:min-h-10"
              >
                <span>לפירוט המלא במדריך</span>
                <ArrowDown className="h-4 w-4 shrink-0" aria-hidden="true" />
              </button>

              {/* Secondary Text Links */}
              {(selectedStop.secondaryGuideItem ||
                selectedStop.muchicardCityQuery) && (
                <div className="flex flex-col items-start gap-1 pt-0.5">
                  {selectedStop.secondaryGuideItem && (
                    <button
                      type="button"
                      onClick={() =>
                        onJumpToGuideItem(
                          selectedStop.secondaryGuideItem!.guideItemId
                        )
                      }
                      className="inline-flex min-h-9 cursor-pointer items-center gap-1 text-sm font-bold text-primary hover:underline"
                    >
                      <span>{selectedStop.secondaryGuideItem.label}</span>
                      <ArrowDown
                        className="h-3.5 w-3.5 shrink-0"
                        aria-hidden="true"
                      />
                    </button>
                  )}

                  {selectedStop.muchicardCityQuery && (
                    <Link
                      href={`${muchicardHref}?q=${encodeURIComponent(selectedStop.muchicardCityQuery)}`}
                      className="inline-flex min-h-9 items-center gap-1 text-sm font-bold text-primary hover:underline"
                    >
                      <span>
                        {`הטבות מוצ׳יקארד ב${selectedStop.muchicardCityQuery}`}
                      </span>
                      <ArrowRight
                        className="h-3.5 w-3.5 shrink-0 rtl:rotate-180"
                        aria-hidden="true"
                      />
                    </Link>
                  )}
                </div>
              )}
            </div>
          </div>

          {/* Bottom: Accessible Stop Chips for Quick Switching */}
          <div className="space-y-2 border-t border-border pt-3.5">
            <div className="text-xs font-semibold text-muted-foreground">
              תחנות במסלול (<Bdi>{filteredStops.length}</Bdi>)
            </div>
            <div className="flex flex-wrap gap-1.5">
              {filteredStops.map((stop) => {
                const isSelected = stop.id === selectedStop.id;
                const isAmazonOnly =
                  stop.routes.length === 1 && stop.routes[0] === "amazon";
                return (
                  <button
                    key={stop.id}
                    type="button"
                    aria-pressed={isSelected}
                    onClick={() => setSelectedStopId(stop.id)}
                    className={`cursor-pointer rounded-lg border px-2.5 py-1.5 text-xs font-semibold transition-colors ${
                      isSelected
                        ? isAmazonOnly
                          ? "border-nature/40 bg-nature-soft text-nature-soft-foreground"
                          : "border-primary/40 bg-primary-soft text-primary-soft-foreground"
                        : "border-border bg-muted/50 text-foreground hover:bg-muted"
                    }`}
                  >
                    {stop.shortLabel ?? stop.nameHe}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
