"use client";

import * as React from "react";
import Link from "next/link";
import { AnimatePresence, useReducedMotion } from "motion/react";
import * as m from "motion/react-m";
import {
  ArrowDown,
  ArrowLeftRight,
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Clock,
  Compass,
  MapPin,
  Mountain,
} from "lucide-react";
import type {
  CountryMapData,
  CountryMapRouteId,
  CountryMapStop,
} from "@/types/muchiler";
import { Bdi, EASE_OUT, SPRING_SNAPPY } from "@/components/motion/MotionPrimitives";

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

interface ViewBox {
  x: number;
  y: number;
  w: number;
  h: number;
}

const MOBILE_OVERVIEW_LABEL_IDS = new Set([
  "huaraz",
  "lima",
  "arequipa",
  "cusco",
  "puno",
  "mancora",
  "iquitos",
]);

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

function coordsToSmoothOpenPath(
  coords: [number, number][],
  project: (lon: number, lat: number) => ProjectedPoint
): string {
  if (coords.length < 2) return "";
  const pts = coords.map(([lon, lat]) => project(lon, lat));
  if (pts.length === 2) {
    return `M${pts[0].x},${pts[0].y} L${pts[1].x},${pts[1].y}`;
  }
  const commands = [`M${pts[0].x},${pts[0].y}`];
  for (let i = 1; i < pts.length - 1; i += 1) {
    const midX = Number(((pts[i].x + pts[i + 1].x) / 2).toFixed(1));
    const midY = Number(((pts[i].y + pts[i + 1].y) / 2).toFixed(1));
    commands.push(`Q${pts[i].x},${pts[i].y} ${midX},${midY}`);
  }
  const last = pts[pts.length - 1];
  commands.push(`L${last.x},${last.y}`);
  return commands.join(" ");
}

function pointsToCurvedPath(points: ProjectedPoint[], bend = 0.11): string {
  if (points.length === 0) return "";
  if (points.length === 1) return `M${points[0].x},${points[0].y}`;
  const commands = [`M${points[0].x},${points[0].y}`];
  for (let i = 0; i < points.length - 1; i += 1) {
    const p0 = points[i];
    const p1 = points[i + 1];
    const dx = p1.x - p0.x;
    const dy = p1.y - p0.y;
    const dist = Math.hypot(dx, dy);
    if (dist < 1) {
      commands.push(`L${p1.x},${p1.y}`);
      continue;
    }
    const mx = (p0.x + p1.x) / 2;
    const my = (p0.y + p1.y) / 2;
    const dir = i % 2 === 0 ? 1 : -1;
    const offset = Math.min(9, dist * bend) * dir;
    const cx = Number((mx + (-dy / dist) * offset).toFixed(1));
    const cy = Number((my + (dx / dist) * offset).toFixed(1));
    commands.push(`Q${cx},${cy} ${p1.x},${p1.y}`);
  }
  return commands.join(" ");
}

function renderWithBdiNumbers(text: string): React.ReactNode {
  const parts = text.split(/(\d[\d,.\-–]*)/g);
  return parts.map((part, idx) =>
    /^\d/.test(part) ? <Bdi key={idx}>{part}</Bdi> : part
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
  const prefersReducedMotion = useReducedMotion();
  const mapCanvasRef = React.useRef<HTMLDivElement>(null);
  const stopScrollerRef = React.useRef<HTMLDivElement>(null);
  const stopChipRefs = React.useRef(new Map<string, HTMLButtonElement>());
  const hasStopMountedRef = React.useRef(false);
  const [hasEnteredView, setHasEnteredView] = React.useState(false);

  const isMapRevealed = hasEnteredView || Boolean(prefersReducedMotion);

  React.useEffect(() => {
    if (isMapRevealed) return;
    const node = mapCanvasRef.current;
    if (!node || typeof IntersectionObserver === "undefined") {
      const frameId = window.requestAnimationFrame(() =>
        setHasEnteredView(true)
      );
      return () => window.cancelAnimationFrame(frameId);
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setHasEnteredView(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, [isMapRevealed]);

  const project = React.useMemo(() => createProjector(mapData), [mapData]);

  const outlinePath = React.useMemo(
    () => coordsToSvgPath(mapData.outlineCoords, project),
    [mapData.outlineCoords, project]
  );

  const continentPath = React.useMemo(
    () =>
      mapData.continentBackdropCoords
        ? coordsToSvgPath(mapData.continentBackdropCoords, project)
        : "",
    [mapData.continentBackdropCoords, project]
  );

  const amazonZonePath = React.useMemo(
    () =>
      mapData.amazonZoneCoords
        ? coordsToSvgPath(mapData.amazonZoneCoords, project)
        : "",
    [mapData.amazonZoneCoords, project]
  );

  const andesSpinePath = React.useMemo(
    () =>
      mapData.andesSpineCoords
        ? coordsToSvgPath(mapData.andesSpineCoords, project)
        : "",
    [mapData.andesSpineCoords, project]
  );

  const riverPaths = React.useMemo(
    () =>
      (mapData.rivers ?? []).map((coords) =>
        coordsToSmoothOpenPath(coords, project)
      ),
    [mapData.rivers, project]
  );

  const neighborBorderPaths = React.useMemo(
    () =>
      (mapData.neighborBorders ?? []).map((coords) =>
        coordsToSmoothOpenPath(coords, project)
      ),
    [mapData.neighborBorders, project]
  );

  const peakPoints = React.useMemo(
    () => (mapData.mountainPeaks ?? []).map(([lon, lat]) => project(lon, lat)),
    [mapData.mountainPeaks, project]
  );

  const graticuleLines = React.useMemo(() => {
    const lons = [-80, -75, -70].map((lon) => ({
      x: project(lon, 0).x,
      y1: 0,
      y2: mapData.viewBoxHeight,
    }));
    const lats = [-5, -10, -15].map((lat) => ({
      y: project(-75, lat).y,
      x1: 0,
      x2: mapData.viewBoxWidth,
    }));
    return { lons, lats };
  }, [mapData.viewBoxHeight, mapData.viewBoxWidth, project]);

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

  const selectedStopIdx = filteredStops.findIndex(
    (s) => s.id === selectedStop.id
  );

  const handleStepStop = (delta: -1 | 1) => {
    if (filteredStops.length <= 1) return;
    const baseIdx = selectedStopIdx >= 0 ? selectedStopIdx : 0;
    const nextIdx =
      (baseIdx + delta + filteredStops.length) % filteredStops.length;
    setSelectedStopId(filteredStops[nextIdx].id);
  };

  const fullViewBox = React.useMemo<ViewBox>(
    () => ({ x: 0, y: 0, w: mapData.viewBoxWidth, h: mapData.viewBoxHeight }),
    [mapData.viewBoxWidth, mapData.viewBoxHeight]
  );

  const targetViewBox = React.useMemo<ViewBox>(() => {
    if (routeFilter === "all" || filteredStops.length === 0) {
      return fullViewBox;
    }

    const pts = filteredStops
      .map((s) => projectedStops.get(s.id))
      .filter((p): p is ProjectedPoint => Boolean(p));
    if (pts.length === 0) return fullViewBox;

    let minX = Infinity;
    let maxX = -Infinity;
    let minY = Infinity;
    let maxY = -Infinity;
    for (const pt of pts) {
      if (pt.x < minX) minX = pt.x;
      if (pt.x > maxX) maxX = pt.x;
      if (pt.y < minY) minY = pt.y;
      if (pt.y > maxY) maxY = pt.y;
    }

    const padX = 62;
    const padY = 54;
    let w = Math.max(190, maxX - minX + padX * 2);
    let h = Math.max(220, maxY - minY + padY * 2);

    const ratio = w / h;
    if (ratio < 0.72) {
      w = h * 0.72;
    } else if (ratio > 1.15) {
      h = w / 1.15;
    }

    w = Math.min(w, mapData.viewBoxWidth);
    h = Math.min(h, mapData.viewBoxHeight);

    const cx = (minX + maxX) / 2;
    const cy = (minY + maxY) / 2;
    const x = Math.max(0, Math.min(mapData.viewBoxWidth - w, cx - w / 2));
    const y = Math.max(0, Math.min(mapData.viewBoxHeight - h, cy - h / 2));

    return { x, y, w, h };
  }, [
    filteredStops,
    fullViewBox,
    mapData.viewBoxHeight,
    mapData.viewBoxWidth,
    projectedStops,
    routeFilter,
  ]);

  const [viewBox, setViewBox] = React.useState<ViewBox>(fullViewBox);
  const viewBoxRef = React.useRef<ViewBox>(fullViewBox);

  React.useEffect(() => {
    const start = viewBoxRef.current;
    const end = targetViewBox;

    if (
      Math.abs(start.x - end.x) < 0.2 &&
      Math.abs(start.y - end.y) < 0.2 &&
      Math.abs(start.w - end.w) < 0.2 &&
      Math.abs(start.h - end.h) < 0.2
    ) {
      return;
    }

    let rafId = 0;

    if (prefersReducedMotion) {
      rafId = window.requestAnimationFrame(() => {
        viewBoxRef.current = end;
        setViewBox(end);
      });
      return () => window.cancelAnimationFrame(rafId);
    }

    const duration = 280;
    const startTime = performance.now();

    const step = (now: number) => {
      const t = Math.min(1, (now - startTime) / duration);
      const eased = 1 - Math.pow(1 - t, 3);
      const next: ViewBox = {
        x: start.x + (end.x - start.x) * eased,
        y: start.y + (end.y - start.y) * eased,
        w: start.w + (end.w - start.w) * eased,
        h: start.h + (end.h - start.h) * eased,
      };
      viewBoxRef.current = next;
      setViewBox(next);
      if (t < 1) {
        rafId = window.requestAnimationFrame(step);
      }
    };

    rafId = window.requestAnimationFrame(step);
    return () => window.cancelAnimationFrame(rafId);
  }, [prefersReducedMotion, targetViewBox]);

  const zoomScale = mapData.viewBoxWidth / Math.max(1, viewBox.w);
  const labelScale = 1 / Math.pow(zoomScale, 0.45);

  // Horizontally scroll selected stop chip into view on mobile without scrolling the page vertically
  React.useEffect(() => {
    if (!hasStopMountedRef.current) {
      hasStopMountedRef.current = true;
      return;
    }
    const scroller = stopScrollerRef.current;
    const chip = stopChipRefs.current.get(selectedStop.id);
    if (!scroller || !chip) return;
    if (scroller.scrollWidth <= scroller.clientWidth) return;

    const scrollerRect = scroller.getBoundingClientRect();
    const chipRect = chip.getBoundingClientRect();
    const padding = 16;

    let delta = 0;
    if (chipRect.left < scrollerRect.left + padding) {
      delta = chipRect.left - (scrollerRect.left + padding);
    } else if (chipRect.right > scrollerRect.right - padding) {
      delta = chipRect.right - (scrollerRect.right - padding);
    }

    if (delta !== 0) {
      scroller.scrollTo({
        left: scroller.scrollLeft + delta,
        behavior: prefersReducedMotion ? "auto" : "smooth",
      });
    }
  }, [prefersReducedMotion, selectedStop.id]);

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
          className="flex flex-wrap items-center gap-2 py-0.5"
        >
          <button
            type="button"
            aria-pressed={routeFilter === "all"}
            onClick={() => handleSelectFilter("all")}
            className={`inline-flex min-h-11 shrink-0 cursor-pointer items-center whitespace-nowrap rounded-lg px-3 py-2 text-xs font-bold transition-colors sm:min-h-10 sm:px-3.5 sm:text-sm ${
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
                className={`inline-flex min-h-11 shrink-0 cursor-pointer items-center whitespace-nowrap rounded-lg px-3 py-2 text-xs font-bold transition-colors sm:min-h-10 sm:px-3.5 sm:text-sm ${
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

      {/* Main Split: Interactive SVG Map + Mobile Stop Chips + Selected Stop Detail Panel */}
      <div className="grid grid-cols-1 sm:grid-cols-12">
        {/* SVG Map Canvas */}
        <div
          ref={mapCanvasRef}
          className="order-1 flex flex-col justify-center bg-primary-soft/75 p-2 sm:col-span-7 sm:p-4"
        >
          <div
            dir="ltr"
            className="mx-auto w-full overflow-hidden rounded-lg border border-border/70 bg-primary-soft sm:max-w-[370px]"
          >
            <svg
              viewBox={`${viewBox.x.toFixed(1)} ${viewBox.y.toFixed(1)} ${viewBox.w.toFixed(1)} ${viewBox.h.toFixed(1)}`}
              preserveAspectRatio="xMidYMid meet"
              role="img"
              aria-label={mapData.title}
              className="block h-auto max-h-[42svh] w-full select-none sm:max-h-none"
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
                  floodOpacity="0.08"
                />
              </filter>
              <clipPath id="peru-land-clip">
                <path d={outlinePath} />
              </clipPath>
              <marker
                id="border-arrow"
                viewBox="0 0 8 8"
                refX="6"
                refY="4"
                markerWidth="5"
                markerHeight="5"
                orient="auto-start-reverse"
              >
                <path d="M1,1 L7,4 L1,7 Z" fill="var(--muted-foreground)" />
              </marker>
            </defs>

            {/* Classic Map Ocean Backdrop */}
            <rect
              width={mapData.viewBoxWidth}
              height={mapData.viewBoxHeight}
              fill="var(--primary)"
              fillOpacity="0.14"
              aria-hidden="true"
            />

            {/* Subtle Ocean & Map Graticule */}
            <g
              aria-hidden="true"
              stroke="var(--primary)"
              strokeOpacity="0.08"
              strokeWidth="0.75"
            >
              {graticuleLines.lons.map((line, i) => (
                <line
                  key={`lon-${i}`}
                  x1={line.x}
                  y1={line.y1}
                  x2={line.x}
                  y2={line.y2}
                />
              ))}
              {graticuleLines.lats.map((line, i) => (
                <line
                  key={`lat-${i}`}
                  x1={line.x1}
                  y1={line.y}
                  x2={line.x2}
                  y2={line.y}
                />
              ))}
            </g>

            {/* South America Neighboring Landmass Backdrop */}
            {continentPath && (
              <path
                d={continentPath}
                fill="var(--muted)"
                stroke="var(--border)"
                strokeWidth="1.25"
                strokeLinejoin="round"
              />
            )}

            {/* Subtle Neighbor International Borders */}
            {neighborBorderPaths.map((d, idx) => (
              <path
                key={`nb-${idx}`}
                d={d}
                fill="none"
                stroke="var(--border)"
                strokeWidth="1.1"
                strokeDasharray="3 3"
              />
            ))}

            {/* Peru Landmass Silhouette */}
            <path
              d={outlinePath}
              fill="var(--card)"
              stroke="var(--border)"
              strokeWidth="1.75"
              strokeLinejoin="round"
              filter="url(#peru-land-shadow)"
            />

            {/* Clipped Editorial Topography Inside Peru (Amazon Basin, Andes Corridor, Rivers, Peaks) */}
            <g clipPath="url(#peru-land-clip)" aria-hidden="true">
              {amazonZonePath && (
                <path d={amazonZonePath} fill="var(--nature-soft)" opacity="0.82" />
              )}
              {andesSpinePath && (
                <path d={andesSpinePath} fill="var(--muted)" opacity="0.58" />
              )}
              {riverPaths.map((d, idx) => (
                <path
                  key={`river-${idx}`}
                  d={d}
                  fill="none"
                  stroke="var(--primary)"
                  strokeOpacity="0.24"
                  strokeWidth="1.35"
                  strokeLinecap="round"
                />
              ))}
              {peakPoints.map((pt, idx) => (
                <path
                  key={`peak-${idx}`}
                  d={`M${pt.x - 4},${pt.y + 2} L${pt.x},${pt.y - 2.5} L${pt.x + 4},${pt.y + 2}`}
                  fill="none"
                  stroke="var(--muted-foreground)"
                  strokeOpacity="0.3"
                  strokeWidth="1.1"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              ))}
            </g>

            {/* Crisp Peru Border Highlight */}
            <path
              d={outlinePath}
              fill="none"
              stroke="var(--primary)"
              strokeOpacity="0.25"
              strokeWidth="1.25"
              strokeLinejoin="round"
            />

            {/* Lake Titicaca */}
            {lakesPaths.map((lake) => (
              <path
                key={lake.nameHe}
                d={lake.d}
                fill="var(--primary)"
                fillOpacity="0.22"
                stroke="var(--primary)"
                strokeOpacity="0.55"
                strokeWidth="1.2"
                strokeLinejoin="round"
              />
            ))}

            {/* Border Crossing Direction Arrows */}
            {(mapData.borderCrossings ?? []).map((crossing, idx) => {
              const fromPt = projectedStops.get(crossing.fromStopId);
              if (!fromPt) return null;
              const toPt = project(crossing.toLon, crossing.toLat);
              const isMatched =
                routeFilter === "all" || routeFilter === crossing.routeId;
              const pathD = pointsToCurvedPath([fromPt, toPt], 0.08);
              return (
                <path
                  key={`crossing-${idx}`}
                  d={pathD}
                  fill="none"
                  stroke="var(--muted-foreground)"
                  strokeWidth="1.25"
                  strokeDasharray="2.5 2.5"
                  strokeOpacity={isMatched ? 0.6 : 0.14}
                  markerEnd="url(#border-arrow)"
                  className="transition-opacity duration-200"
                />
              );
            })}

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
                  opacity={neighbor.isWater ? 0.72 : 0.78}
                  fontSize="12.5"
                  fontWeight="500"
                  className="pointer-events-none"
                >
                  {neighbor.nameHe}
                </text>
              );
            })}

            {/* Curved Route Paths */}
            {mapData.segments.map((seg, idx) => {
              const pts = seg.stopIds
                .map((id) => projectedStops.get(id))
                .filter((pt): pt is ProjectedPoint => Boolean(pt));
              const pathD = pointsToCurvedPath(pts, 0.1);

              const isMatched =
                routeFilter === "all" || routeFilter === seg.routeId;
              const isAmazon = seg.routeId === "amazon";
              const useDashed =
                seg.routeId === "main"
                  ? Boolean(seg.dashed)
                  : Boolean(seg.dashed) &&
                    (routeFilter === "all" || routeFilter !== seg.routeId);

              const targetOpacity = isMatched
                ? seg.dashed
                  ? 0.72
                  : 0.9
                : 0.16;
              const strokeWidth = isMatched
                ? seg.routeId === "main" && !seg.dashed
                  ? 2.75
                  : 2.15
                : 1.5;

              if (isMatched && !useDashed) {
                return (
                  <m.path
                    key={`${routeFilter}-${seg.routeId}-${idx}`}
                    d={pathD}
                    fill="none"
                    stroke={isAmazon ? "var(--nature)" : "var(--primary)"}
                    strokeWidth={strokeWidth}
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    initial={
                      prefersReducedMotion
                        ? false
                        : { pathLength: 0, strokeOpacity: 0.25 }
                    }
                    animate={
                      isMapRevealed
                        ? { pathLength: 1, strokeOpacity: targetOpacity }
                        : { pathLength: 0, strokeOpacity: 0.25 }
                    }
                    transition={
                      prefersReducedMotion
                        ? { duration: 0 }
                        : {
                            pathLength: {
                              duration: 0.65,
                              ease: EASE_OUT,
                              delay: Math.min(idx * 0.05, 0.25),
                            },
                            strokeOpacity: {
                              duration: 0.25,
                              ease: EASE_OUT,
                            },
                          }
                    }
                  />
                );
              }

              return (
                <m.path
                  key={`${seg.routeId}-${idx}`}
                  d={pathD}
                  fill="none"
                  stroke={isAmazon ? "var(--nature)" : "var(--primary)"}
                  strokeWidth={strokeWidth}
                  initial={false}
                  animate={{ strokeOpacity: targetOpacity }}
                  transition={{ duration: 0.25, ease: EASE_OUT }}
                  strokeDasharray={useDashed ? "5 4" : undefined}
                  strokeLinecap="round"
                  strokeLinejoin="round"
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
                  aria-label={`${stop.nameHe} - ${stop.regionLabel}`}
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
                  <circle r="20" fill="transparent" />

                  {/* Active selection halo (compositor-only scale on fixed radius) */}
                  {isSelected && (
                    <m.circle
                      key={`halo-${stop.id}`}
                      r={11.5}
                      fill={pinColor}
                      style={{
                        transformBox: "fill-box",
                        transformOrigin: "center",
                      }}
                      initial={
                        prefersReducedMotion ? false : { scale: 0.6, opacity: 0 }
                      }
                      animate={{ scale: 1, opacity: 0.22 }}
                      transition={
                        prefersReducedMotion ? { duration: 0 } : SPRING_SNAPPY
                      }
                    />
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

                  {/* City label (decluttered on mobile overview; all shown when zoomed or selected) */}
                  {(isMatched || isSelected) && (() => {
                    const hideOnMobileOverview =
                      routeFilter === "all" &&
                      !isSelected &&
                      !MOBILE_OVERVIEW_LABEL_IDS.has(stop.id);
                    const baseFontSize = isSelected
                      ? 18
                      : stop.isAnchor
                        ? 17
                        : 15.5;
                    return (
                      <text
                        x={labelProps.dx}
                        y={labelProps.dy}
                        textAnchor={labelProps.textAnchor}
                        unicodeBidi="plaintext"
                        fontSize={Number((baseFontSize * labelScale).toFixed(1))}
                        fontWeight={isSelected || stop.isAnchor ? 800 : 700}
                        fill={
                          isSelected
                            ? isAmazonStop
                              ? "var(--nature)"
                              : "var(--primary)"
                            : "var(--heading)"
                        }
                        paintOrder="stroke"
                        stroke="var(--card)"
                        strokeWidth={Number((4.2 * labelScale).toFixed(2))}
                        strokeLinejoin="round"
                        className={hideOnMobileOverview ? "hidden sm:block" : undefined}
                      >
                        {displayLabel}
                      </text>
                    );
                  })()}
                </g>
              );
            })}
            </svg>
          </div>

          {/* Compact Map Legend */}
          <div className="mt-2.5 flex flex-wrap items-center justify-center gap-x-4 gap-y-1.5 border-t border-border/70 pt-2.5 text-xs font-medium text-muted-foreground">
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
              <span>הרחבות וחלופות</span>
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span
                className="h-2.5 w-2.5 rounded-full bg-nature"
                aria-hidden="true"
              />
              <span>אזורי האמזונס</span>
            </span>
            <span className="inline-flex items-center gap-1">
              <ArrowLeftRight
                className="h-3 w-3 shrink-0 text-muted-foreground"
                aria-hidden="true"
              />
              <span>מעבר גבול</span>
            </span>
          </div>
        </div>

        {/* Selected Stop Details */}
        <div className="order-3 flex flex-col justify-center border-t border-border bg-card p-4 sm:order-2 sm:col-span-5 sm:border-s sm:border-t-0 sm:p-5">
          <AnimatePresence mode="wait" initial={false}>
            <m.div
              key={selectedStop.id}
              initial={
                prefersReducedMotion
                  ? { opacity: 0 }
                  : { opacity: 0, y: 6 }
              }
              animate={{ opacity: 1, y: 0 }}
              exit={
                prefersReducedMotion
                  ? { opacity: 0 }
                  : { opacity: 0, y: -4 }
              }
              transition={{ duration: 0.18, ease: EASE_OUT }}
              className="space-y-3"
            >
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

            {(selectedStop.elevationLabel ||
              selectedStop.recommendedDays ||
              selectedStop.borderCrossingNote) && (
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-medium text-muted-foreground">
                {selectedStop.recommendedDays && (
                  <span className="inline-flex items-center gap-1">
                    <Clock
                      className="h-3.5 w-3.5 shrink-0 text-primary"
                      aria-hidden="true"
                    />
                    <span>{renderWithBdiNumbers(selectedStop.recommendedDays)}</span>
                  </span>
                )}
                {selectedStop.elevationLabel && (
                  <span className="inline-flex items-center gap-1">
                    <Mountain
                      className="h-3.5 w-3.5 shrink-0 text-nature"
                      aria-hidden="true"
                    />
                    <span>
                      גובה {renderWithBdiNumbers(selectedStop.elevationLabel)}
                    </span>
                  </span>
                )}
                {selectedStop.borderCrossingNote && (
                  <span className="inline-flex items-center gap-1 text-foreground/80">
                    <ArrowLeftRight
                      className="h-3.5 w-3.5 shrink-0 text-primary"
                      aria-hidden="true"
                    />
                    <span>{selectedStop.borderCrossingNote}</span>
                  </span>
                )}
              </div>
            )}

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
                      className="inline-flex min-h-11 cursor-pointer items-center gap-1 text-sm font-bold text-primary hover:underline sm:min-h-9"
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
                      className="inline-flex min-h-11 items-center gap-1 text-sm font-bold text-primary hover:underline sm:min-h-9"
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
            </m.div>
          </AnimatePresence>
        </div>

        {/* Accessible Stop Chips + Prev/Next Route Stepper (below map on mobile, footer strip on sm+) */}
        <div className="order-2 space-y-2.5 border-t border-border bg-muted/40 px-4 py-3 sm:order-3 sm:col-span-12 sm:px-5 sm:py-3.5">
          <div className="flex items-center justify-between gap-2">
            <div className="text-xs font-semibold text-muted-foreground">
              תחנות במסלול (<Bdi>{filteredStops.length}</Bdi>)
            </div>
            {filteredStops.length > 1 && (
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  aria-label="התחנה הקודמת במסלול"
                  onClick={() => handleStepStop(-1)}
                  className="inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-lg border border-border bg-card text-foreground transition-colors hover:bg-muted sm:h-8 sm:w-8"
                >
                  <ChevronRight className="h-4 w-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  aria-label="התחנה הבאה במסלול"
                  onClick={() => handleStepStop(1)}
                  className="inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-lg border border-border bg-card text-foreground transition-colors hover:bg-muted sm:h-8 sm:w-8"
                >
                  <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            )}
          </div>
          <div
            ref={stopScrollerRef}
            className="flex items-center gap-2 overflow-x-auto no-scrollbar scroll-fade-end sm:[mask-image:none] sm:[-webkit-mask-image:none] pb-0.5 sm:flex-wrap sm:overflow-visible sm:pb-0"
          >
            {filteredStops.map((stop) => {
              const isSelected = stop.id === selectedStop.id;
              const isAmazonOnly =
                stop.routes.length === 1 && stop.routes[0] === "amazon";
              return (
                <button
                  key={stop.id}
                  ref={(node) => {
                    if (node) {
                      stopChipRefs.current.set(stop.id, node);
                    } else {
                      stopChipRefs.current.delete(stop.id);
                    }
                  }}
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => setSelectedStopId(stop.id)}
                  className={`inline-flex min-h-11 shrink-0 cursor-pointer items-center whitespace-nowrap rounded-lg border px-3 text-sm font-semibold transition-colors sm:min-h-8 sm:px-2.5 sm:py-1.5 sm:text-xs ${
                    isSelected
                      ? isAmazonOnly
                        ? "border-nature/40 bg-nature-soft text-nature-soft-foreground"
                        : "border-primary/40 bg-primary-soft text-primary-soft-foreground"
                      : "border-border bg-card text-foreground hover:bg-muted"
                  }`}
                >
                  {stop.shortLabel ?? stop.nameHe}
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
