"use client";

import * as React from "react";
import Link from "next/link";
import { useScroll, useSpring } from "motion/react";
import * as m from "motion/react-m";
import {
  Award,
  BookOpen,
  ChevronDown,
  ChevronLeft,
  Compass,
  ExternalLink,
  MessageCircle,
} from "lucide-react";
import type {
  CountryMapData,
  CountrySubGuide,
  GuideChapter,
  GuideCollapsibleItem,
} from "@/types/muchiler";
import { CouponCopyButton } from "@/components/home/CouponCopyButton";
import { Bdi } from "@/components/motion/MotionPrimitives";
import { PeruRouteMap } from "@/components/country/PeruRouteMap";
import { SectionBand, SectionHeading } from "@/components/ui/section-band";
import { InfoCard } from "@/components/ui/info-card";
import { PhotoCard } from "@/components/ui/photo-card";
import { getSubGuideImage } from "@/lib/country-images";

interface PeruGuideInteractiveProps {
  chapters: GuideChapter[];
  mapData?: CountryMapData;
  subGuides?: CountrySubGuide[];
  countryNameHe?: string;
  muchicardHref?: string;
  benefitsCount?: number;
  whatsappGroupUrl?: string;
  hasWarnings?: boolean;
}

const MARKDOWN_LINK_RE = /\[([^\]]+)\]\((https?:\/\/[^)\s]+|\/[^)\s]*)\)/g;
const PAREN_MARKDOWN_LINK_RE =
  /\(\s*\[[^\]]+\]\((?:https?:\/\/[^)\s]+|\/[^)\s]*)\)\s*\)/g;
const INVISIBLE_BIDI_RE = /[\u200B-\u200F\u202A-\u202E\u2066-\u2069\uFEFF]/g;

function sanitizeHref(href: string): string {
  return href.replace(INVISIBLE_BIDI_RE, "").trim();
}

function isMuchilerUrl(href: string): boolean {
  return (
    href.startsWith("/") ||
    /^https?:\/\/(www\.)?muchiler\.co\.il(\/|$)/i.test(href)
  );
}

function extractTitleLinks(title: string): {
  cleanTitle: string;
  links: { label: string; href: string }[];
} {
  const links: { label: string; href: string }[] = [];
  for (const match of title.matchAll(MARKDOWN_LINK_RE)) {
    links.push({
      label: match[1],
      href: sanitizeHref(match[2]),
    });
  }
  const cleanTitle = title
    .replace(PAREN_MARKDOWN_LINK_RE, "")
    .replace(MARKDOWN_LINK_RE, "")
    .replace(/\s+/g, " ")
    .trim();
  return { cleanTitle, links };
}

function renderInlineLinks(text: string, keyPrefix: string): React.ReactNode[] {
  const nodes: React.ReactNode[] = [];
  let lastIndex = 0;
  let matchIdx = 0;

  for (const match of text.matchAll(MARKDOWN_LINK_RE)) {
    const fullMatch = match[0];
    const label = match[1];
    const href = sanitizeHref(match[2]);
    const start = match.index ?? 0;

    if (start > lastIndex) {
      nodes.push(text.slice(lastIndex, start));
    }

    const isExternal = href.startsWith("http");
    if (isExternal) {
      nodes.push(
        <a
          key={`${keyPrefix}-lnk-${matchIdx}`}
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className="font-semibold text-primary underline decoration-primary/40 underline-offset-2 transition hover:text-primary-hover hover:decoration-primary"
        >
          {label}
          <span className="sr-only"> (נפתח בחלון חדש)</span>
        </a>
      );
    } else {
      nodes.push(
        <Link
          key={`${keyPrefix}-lnk-${matchIdx}`}
          href={href}
          className="font-semibold text-primary underline decoration-primary/40 underline-offset-2 transition hover:text-primary-hover hover:decoration-primary"
        >
          {label}
        </Link>
      );
    }

    lastIndex = start + fullMatch.length;
    matchIdx += 1;
  }

  if (lastIndex < text.length) {
    nodes.push(text.slice(lastIndex));
  }

  return nodes;
}

function findTopLevelDash(text: string, maxIdx: number): number {
  let depth = 0;
  const limit = Math.min(text.length - 3, maxIdx);
  for (let i = 0; i <= limit; i += 1) {
    const ch = text[i];
    if (ch === "(") {
      depth += 1;
    } else if (ch === ")" && depth > 0) {
      depth -= 1;
    } else if (depth === 0 && text.startsWith(" - ", i)) {
      return i;
    }
  }
  return -1;
}

function renderFormattedText(
  text: string,
  keyPrefix: string,
  boldLead = true
): React.ReactNode {
  if (!boldLead) {
    return renderInlineLinks(text, keyPrefix);
  }

  const firstLinkIdx = text.indexOf("[");
  const dashIdx = findTopLevelDash(text, 96);
  const colonIdx = text.indexOf(":");

  const hasValidDash =
    dashIdx > 0 && (firstLinkIdx === -1 || dashIdx < firstLinkIdx);
  const hasValidColon =
    colonIdx > 0 &&
    colonIdx <= 36 &&
    !text.slice(0, colonIdx).toLowerCase().includes("http") &&
    (firstLinkIdx === -1 || colonIdx < firstLinkIdx);

  // Prefer ":" when it clearly introduces a bullet before any top-level " - " (e.g., "מסלול מרכזי: לימה - ...")
  if (hasValidColon && (!hasValidDash || colonIdx < dashIdx)) {
    const lead = text.slice(0, colonIdx + 1);
    const rest = text.slice(colonIdx + 1);
    return (
      <>
        <strong className="font-bold text-foreground">{lead}</strong>
        {renderInlineLinks(rest, `${keyPrefix}-r`)}
      </>
    );
  }

  // Otherwise bold the lead before the first top-level " - " (ignoring ranges inside parentheses like "(דצמבר - פברואר)")
  if (hasValidDash) {
    const lead = text.slice(0, dashIdx);
    const rest = text.slice(dashIdx);
    return (
      <>
        <strong className="font-bold text-foreground">{lead}</strong>
        {renderInlineLinks(rest, `${keyPrefix}-r`)}
      </>
    );
  }

  return renderInlineLinks(text, keyPrefix);
}

function splitLongBodyParagraphs(body: string): string[] {
  if (body.includes("\n\n")) {
    return body
      .split(/\n\n+/)
      .map((part) => part.trim())
      .filter(Boolean);
  }
  if (body.length <= 420) return [body];

  const paragraphs: string[] = [];
  let parenDepth = 0;
  let bracketDepth = 0;
  let chunkStart = 0;

  for (let i = 0; i < body.length; i += 1) {
    const ch = body[i];
    if (ch === "(") {
      parenDepth += 1;
    } else if (ch === ")" && parenDepth > 0) {
      parenDepth -= 1;
    } else if (ch === "[") {
      bracketDepth += 1;
    } else if (ch === "]" && bracketDepth > 0) {
      bracketDepth -= 1;
    } else if (
      parenDepth === 0 &&
      bracketDepth === 0 &&
      ch === "." &&
      body[i + 1] === " " &&
      i + 1 - chunkStart > 260
    ) {
      paragraphs.push(body.slice(chunkStart, i + 1));
      chunkStart = i + 2;
      i += 1;
    }
  }

  const tail = body.slice(chunkStart);
  if (tail.trim()) {
    paragraphs.push(tail);
  }
  return paragraphs.length > 0 ? paragraphs : [body];
}

function CollapsibleDestinationList({
  items,
  label,
  openIds,
  onToggleItem,
  onSetItemOpen,
  onSetManyOpen,
}: {
  items: GuideCollapsibleItem[];
  label?: string;
  openIds: Set<string>;
  onToggleItem: (id: string) => void;
  onSetItemOpen: (id: string, isOpen: boolean) => void;
  onSetManyOpen: (ids: string[], isOpen: boolean) => void;
}) {
  const allOpen =
    items.length > 0 && items.every((item) => openIds.has(item.id));

  const toggleAll = () => {
    onSetManyOpen(
      items.map((item) => item.id),
      !allOpen
    );
  };

  return (
    <div className="space-y-2.5 pt-1">
      <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
        <span className="font-medium text-muted-foreground">
          <Bdi>{items.length}</Bdi> {label ?? "יעדים באזור"} · לחצו לפתיחת
          הפירוט המלא
        </span>
        <button
          type="button"
          onClick={toggleAll}
          aria-expanded={allOpen}
          className="cursor-pointer rounded font-bold text-primary transition hover:text-primary-hover hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
        >
          {allOpen ? "כווץ הכול" : "פתח את כל היעדים"}
        </button>
      </div>

      <div className="divide-y divide-border overflow-hidden rounded-xl border border-card-edge bg-card shadow-card">
        {items.map((item) => {
          const isOpen = openIds.has(item.id);
          const { cleanTitle, links } = extractTitleLinks(item.title);
          const bodyParagraphs = splitLongBodyParagraphs(item.body);
          return (
            <details
              key={item.id}
              id={`guide-item-${item.id}`}
              open={isOpen}
              onToggle={(e) => {
                onSetItemOpen(item.id, e.currentTarget.open);
              }}
              className="group scroll-mt-36"
            >
              <summary
                onClick={(e) => {
                  e.preventDefault();
                  onToggleItem(item.id);
                }}
                className="flex min-h-12 cursor-pointer list-none items-center justify-between gap-3 px-4 py-3 text-base font-bold text-heading transition-colors hover:bg-muted/60 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-primary sm:text-[17px] [&::-webkit-details-marker]:hidden"
              >
                <span className="leading-snug">{cleanTitle}</span>
                <ChevronDown
                  className={`h-4 w-4 shrink-0 text-muted-foreground transition-transform duration-200 ${
                    isOpen ? "rotate-180 text-primary" : ""
                  }`}
                  aria-hidden="true"
                />
              </summary>
              <div className="break-words border-t border-border/60 bg-muted/25 px-4 py-3.5 text-base leading-[1.75] text-foreground sm:text-[17px] sm:leading-[1.75]">
                <div className="space-y-3">
                  {bodyParagraphs.map((para, pIdx) => (
                    <p key={pIdx}>
                      {renderInlineLinks(para, `${item.id}-b-${pIdx}`)}
                    </p>
                  ))}
                </div>
                {links.length > 0 && (
                  <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-border/50 pt-2.5 text-sm">
                    {links.map((lnk, lnkIdx) => {
                      const isInternalMuchiler = isMuchilerUrl(lnk.href);
                      const isRelative = lnk.href.startsWith("/");
                      const linkClassName =
                        "group/lnk inline-flex min-h-11 sm:min-h-9 items-center gap-1 font-bold text-primary underline decoration-primary/40 underline-offset-2 transition hover:text-primary-hover hover:decoration-primary";
                      if (isRelative) {
                        return (
                          <Link
                            key={`${item.id}-hl-${lnkIdx}`}
                            href={lnk.href}
                            className={linkClassName}
                          >
                            <span>{lnk.label}</span>
                            <ChevronLeft
                              className="h-4 w-4 shrink-0 transition-transform duration-200 group-hover/lnk:-translate-x-0.5 motion-reduce:transform-none"
                              aria-hidden="true"
                            />
                          </Link>
                        );
                      }
                      return (
                        <a
                          key={`${item.id}-hl-${lnkIdx}`}
                          href={lnk.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className={linkClassName}
                        >
                          <span>{lnk.label}</span>
                          {isInternalMuchiler ? (
                            <ChevronLeft
                              className="h-4 w-4 shrink-0 transition-transform duration-200 group-hover/lnk:-translate-x-0.5 motion-reduce:transform-none"
                              aria-hidden="true"
                            />
                          ) : (
                            <ExternalLink
                              className="h-3.5 w-3.5 shrink-0"
                              aria-hidden="true"
                            />
                          )}
                          <span className="sr-only"> (נפתח בחלון חדש)</span>
                        </a>
                      );
                    })}
                  </div>
                )}
              </div>
            </details>
          );
        })}
      </div>
    </div>
  );
}

function normalizeInternalHref(href: string): string {
  if (href.startsWith("/muchicard?country=")) {
    const country = href.replace("/muchicard?country=", "").split("&")[0];
    return country ? `/muchicard/${country}` : "/muchicard";
  }
  return href;
}

function formatChapterNum(idx: number): string {
  return String(idx + 1).padStart(2, "0");
}

function SubGuideLinksStrip({
  id,
  title,
  items,
}: {
  id?: string;
  title: string;
  items: CountrySubGuide[];
}) {
  if (items.length === 0) return null;

  return (
    <div
      id={id}
      className="scroll-mt-32 rounded-xl border border-card-edge bg-surface/70 p-4 sm:p-5 space-y-3 md:scroll-mt-36"
    >
      <div className="flex items-center gap-2">
        <BookOpen className="h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
        <h3 className="font-heading text-sm font-bold text-heading sm:text-base">
          {title}
        </h3>
      </div>

      <div
        className={`grid grid-cols-1 gap-2.5 ${
          items.length > 1 ? "sm:grid-cols-2" : ""
        }`}
      >
        {items.map((sg) => (
          <a
            key={sg.id}
            href={sg.href}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex min-h-11 items-start justify-between gap-3 rounded-lg border border-card-edge bg-card p-3.5 text-start shadow-card transition hover:border-primary/45 hover:shadow-card-hover"
          >
            <div className="min-w-0 space-y-0.5">
              {sg.categoryLabel && (
                <div className="text-xs font-medium text-primary">
                  {sg.categoryLabel}
                </div>
              )}
              <div className="font-heading text-sm font-bold leading-snug text-heading transition-colors group-hover:text-primary">
                {sg.title}
              </div>
              <p className="text-sm leading-snug text-muted-foreground">
                {sg.subtitle}
              </p>
            </div>
            {isMuchilerUrl(sg.href) ? (
              <ChevronLeft
                className="mt-0.5 h-4 w-4 shrink-0 text-primary/70 transition-all duration-200 group-hover:-translate-x-0.5 group-hover:text-primary motion-reduce:transform-none"
                aria-hidden="true"
              />
            ) : (
              <ExternalLink
                className="mt-0.5 h-4 w-4 shrink-0 text-primary/70 transition-colors group-hover:text-primary"
                aria-hidden="true"
              />
            )}
          </a>
        ))}
      </div>
    </div>
  );
}

export function PeruGuideInteractive({
  chapters,
  mapData,
  subGuides = [],
  countryNameHe = "פרו",
  muchicardHref = "/muchicard/peru",
  benefitsCount = 85,
  whatsappGroupUrl = "https://whatsapp.com/channel/0029VaJj0X7Fi8xk9SazhZ04",
  hasWarnings = false,
}: PeruGuideInteractiveProps) {
  const featuredSubGuides = React.useMemo(
    () =>
      subGuides.filter((sg) => sg.featured && Boolean(getSubGuideImage(sg.imageKey))),
    [subGuides]
  );

  const chapterSubGuidesMap = React.useMemo(() => {
    const map = new Map<string, CountrySubGuide[]>();
    for (const sg of subGuides) {
      if (!sg.featured && sg.chapterId) {
        const list = map.get(sg.chapterId) ?? [];
        list.push(sg);
        map.set(sg.chapterId, list);
      }
    }
    return map;
  }, [subGuides]);

  const hasFeaturedGuides = featuredSubGuides.length > 0;
  const hasAllGuidesAnchor =
    (chapterSubGuidesMap.get("routes-cities")?.length ?? 0) > 0;

  const navTargetIds = React.useMemo(
    () =>
      hasFeaturedGuides
        ? ["sub-guides", ...chapters.map((ch) => ch.id)]
        : chapters.map((ch) => ch.id),
    [hasFeaturedGuides, chapters]
  );

  const firstChapterId = navTargetIds[0] ?? "";
  const [activeChapterId, setActiveChapterId] =
    React.useState<string>(firstChapterId);
  const [openIds, setOpenIds] = React.useState<Set<string>>(() => new Set());

  const navRef = React.useRef<HTMLElement>(null);
  const pillTrackRef = React.useRef<HTMLDivElement>(null);
  const pillRefs = React.useRef<Record<string, HTMLAnchorElement | null>>({});
  const hasMountedRef = React.useRef(false);
  const programmaticJumpUntilRef = React.useRef<number>(0);
  const [pillIndicator, setPillIndicator] = React.useState<{
    x: number;
    top: number;
    width: number;
    height: number;
    ready: boolean;
    animate: boolean;
  }>({ x: 0, top: 0, width: 0, height: 0, ready: false, animate: false });

  // Smooth 3px reading progress bar (RTL right-to-left)
  const { scrollYProgress } = useScroll();
  const progressScaleX = useSpring(scrollYProgress, {
    stiffness: 240,
    damping: 32,
    restDelta: 0.001,
  });

  const measurePillIndicator = React.useCallback(
    (shouldAnimate: boolean) => {
      const track = pillTrackRef.current;
      const activePill = pillRefs.current[activeChapterId];
      if (!track || !activePill) return;

      const trackRect = track.getBoundingClientRect();
      const pillRect = activePill.getBoundingClientRect();
      if (pillRect.width === 0) return;

      setPillIndicator((prev) => ({
        x: pillRect.left - trackRect.left,
        top: pillRect.top - trackRect.top,
        width: pillRect.width,
        height: pillRect.height,
        ready: true,
        animate: prev.ready ? shouldAnimate : false,
      }));
    },
    [activeChapterId]
  );

  React.useLayoutEffect(() => {
    measurePillIndicator(true);
  }, [measurePillIndicator]);

  React.useEffect(() => {
    const track = pillTrackRef.current;
    if (!track || typeof ResizeObserver === "undefined") return;

    const observer = new ResizeObserver(() => {
      measurePillIndicator(false);
    });
    observer.observe(track);
    return () => observer.disconnect();
  }, [measurePillIndicator]);

  // Horizontally center the active pill inside mobile navRef without touching vertical scroll
  React.useEffect(() => {
    if (!hasMountedRef.current) {
      hasMountedRef.current = true;
      return;
    }

    const nav = navRef.current;
    const pill = pillRefs.current[activeChapterId];
    if (!nav || !pill || nav.offsetParent === null) return;

    const navRect = nav.getBoundingClientRect();
    const pillRect = pill.getBoundingClientRect();
    const pillCenter = pillRect.left + pillRect.width / 2;
    const navCenter = navRect.left + navRect.width / 2;
    const delta = pillCenter - navCenter;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    nav.scrollTo({
      left: nav.scrollLeft + delta,
      behavior: prefersReducedMotion ? "auto" : "smooth",
    });
  }, [activeChapterId]);

  // Sync active pill with URL hash on mount and hashchange
  React.useEffect(() => {
    const syncFromHash = () => {
      const hashId = decodeURIComponent(window.location.hash.slice(1));
      if (!hashId) {
        if (window.scrollY < 100 && firstChapterId) {
          setActiveChapterId(firstChapterId);
        }
        return;
      }
      const matched = navTargetIds.find((id) => id === hashId);
      if (matched) {
        setActiveChapterId(matched);
      }
    };

    const rafId = requestAnimationFrame(syncFromHash);
    window.addEventListener("hashchange", syncFromHash);
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("hashchange", syncFromHash);
    };
  }, [navTargetIds, firstChapterId]);

  // Deterministic reading-line scrollspy synchronized with IntersectionObserver + scroll
  React.useEffect(() => {
    const sections = navTargetIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));

    if (sections.length === 0) return;

    const ACTIVATION_OFFSET = 168;
    let rafId = 0;

    const updateActiveChapter = () => {
      if (Date.now() < programmaticJumpUntilRef.current) return;
      if (window.scrollY < 100 && firstChapterId) {
        setActiveChapterId((prev) =>
          prev === firstChapterId ? prev : firstChapterId
        );
        return;
      }

      let currentId = firstChapterId || sections[0].id;
      for (const sec of sections) {
        if (sec.getBoundingClientRect().top <= ACTIVATION_OFFSET) {
          currentId = sec.id;
        } else {
          break;
        }
      }

      setActiveChapterId((prev) => (prev === currentId ? prev : currentId));
    };

    const scheduleUpdate = () => {
      if (rafId) return;
      rafId = requestAnimationFrame(() => {
        rafId = 0;
        updateActiveChapter();
      });
    };

    const observer = new IntersectionObserver(scheduleUpdate, {
      rootMargin: "-144px 0px -60% 0px",
      threshold: [0, 0.1],
    });

    for (const sec of sections) {
      observer.observe(sec);
    }

    scheduleUpdate();
    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", scheduleUpdate);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [navTargetIds, firstChapterId]);

  const handleToggleGuideItem = React.useCallback((id: string) => {
    setOpenIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
      }
      return next;
    });
  }, []);

  const handleSetGuideItemOpen = React.useCallback(
    (id: string, isOpen: boolean) => {
      setOpenIds((prev) => {
        if (prev.has(id) === isOpen) return prev;
        const next = new Set(prev);
        if (isOpen) {
          next.add(id);
        } else {
          next.delete(id);
        }
        return next;
      });
    },
    []
  );

  const handleSetManyGuideItemsOpen = React.useCallback(
    (ids: string[], isOpen: boolean) => {
      setOpenIds((prev) => {
        const next = new Set(prev);
        for (const id of ids) {
          if (isOpen) {
            next.add(id);
          } else {
            next.delete(id);
          }
        }
        return next;
      });
    },
    []
  );

  const handleJumpToGuideItem = React.useCallback(
    (guideItemId: string) => {
      handleSetGuideItemOpen(guideItemId, true);

      const prefersReducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;

      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          const targetEl = document.getElementById(`guide-item-${guideItemId}`);
          if (targetEl) {
            targetEl.scrollIntoView({
              behavior: prefersReducedMotion ? "auto" : "smooth",
              block: "start",
            });
            const summaryEl = targetEl.querySelector("summary");
            if (summaryEl instanceof HTMLElement) {
              summaryEl.focus({ preventScroll: true });
            }
          }
        });
      });
    },
    [handleSetGuideItemOpen]
  );

  const handleAnchorJump = (
    e: React.MouseEvent<HTMLAnchorElement>,
    targetId: string,
    updateActive = true
  ) => {
    e.preventDefault();
    if (updateActive) {
      programmaticJumpUntilRef.current = Date.now() + 650;
      setActiveChapterId(targetId);
    }

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    requestAnimationFrame(() => {
      const targetEl = document.getElementById(targetId);
      if (targetEl) {
        targetEl.scrollIntoView({
          behavior: prefersReducedMotion ? "auto" : "smooth",
          block: "start",
        });
        targetEl.focus({ preventScroll: true });
        window.history.replaceState(null, "", `#${targetId}`);
      }
    });
  };

  return (
    <div>
      {/* Mobile-only Sticky Anchor Pills + 3px Reading Progress Bar (Desktop lg+ has the sticky TOC sidebar) */}
      <div className="sticky top-14 md:top-16 z-30 w-full bg-background/[0.98] backdrop-blur-md border-b border-card-edge lg:hidden">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <nav
            ref={navRef}
            aria-label={`ניווט מהיר בפרקי מדריך ${countryNameHe}`}
            className="overflow-x-auto no-scrollbar"
          >
            <div
              ref={pillTrackRef}
              className="relative flex w-max min-w-full items-center gap-1.5 py-2"
            >
              {/* Physical left: 0 pairs with getBoundingClientRect().left offset in RTL */}
              <span
                aria-hidden="true"
                className={`pointer-events-none absolute z-0 rounded-lg bg-primary-soft motion-reduce:transition-none ${
                  pillIndicator.animate
                    ? "transition-[transform,width] duration-250 ease-[cubic-bezier(0.22,1,0.36,1)]"
                    : ""
                }`}
                style={{
                  left: 0,
                  top: pillIndicator.top,
                  width: pillIndicator.width,
                  height: pillIndicator.height,
                  transform: `translate3d(${pillIndicator.x}px, 0, 0)`,
                  opacity: pillIndicator.ready ? 1 : 0,
                }}
              />

              {hasFeaturedGuides && (
                <a
                  ref={(el) => {
                    pillRefs.current["sub-guides"] = el;
                  }}
                  href="#sub-guides"
                  aria-current={activeChapterId === "sub-guides" ? "true" : undefined}
                  onClick={(e) => handleAnchorJump(e, "sub-guides")}
                  className={`relative z-10 inline-flex min-h-11 items-center rounded-lg px-2.5 py-1.5 text-sm whitespace-nowrap md:min-h-0 shrink-0 transition-colors ${
                    activeChapterId === "sub-guides"
                      ? pillIndicator.ready
                        ? "font-bold text-primary"
                        : "bg-primary-soft font-bold text-primary"
                      : "font-medium text-muted-foreground hover:bg-surface hover:text-heading"
                  }`}
                >
                  יעדים
                </a>
              )}

              {chapters.map((ch) => {
                const isCurrent = activeChapterId === ch.id;
                return (
                  <a
                    key={ch.id}
                    ref={(el) => {
                      pillRefs.current[ch.id] = el;
                    }}
                    href={`#${ch.id}`}
                    aria-current={isCurrent ? "true" : undefined}
                    onClick={(e) => handleAnchorJump(e, ch.id)}
                    className={`relative z-10 inline-flex min-h-11 items-center rounded-lg px-2.5 py-1.5 text-sm whitespace-nowrap md:min-h-0 shrink-0 transition-colors ${
                      isCurrent
                        ? pillIndicator.ready
                          ? "font-bold text-primary"
                          : "bg-primary-soft font-bold text-primary"
                        : "font-medium text-muted-foreground hover:bg-surface hover:text-heading"
                    }`}
                  >
                    {ch.shortLabel}
                  </a>
                );
              })}

              {hasWarnings && (
                <a
                  href="#country-warnings"
                  className="relative z-10 inline-flex min-h-11 items-center rounded-lg px-2.5 py-1.5 text-sm md:min-h-0 font-medium text-muted-foreground whitespace-nowrap shrink-0 hover:bg-surface hover:text-heading transition-colors"
                >
                  אזהרות שטח
                </a>
              )}

              <Link
                href={muchicardHref}
                className="relative z-10 inline-flex min-h-11 items-center rounded-lg px-2.5 py-1.5 text-sm md:min-h-0 font-semibold text-primary whitespace-nowrap shrink-0 hover:bg-primary-soft/60 transition-colors"
              >
                הטבות מוצ׳יקארד
              </Link>
            </div>
          </nav>
        </div>

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-[2px] bg-primary/10"
        >
          <m.div
            style={{ scaleX: progressScaleX, transformOrigin: "right center" }}
            className="h-full w-full origin-right bg-primary"
          />
        </div>
      </div>

      {/* Featured Top Visual Grid of Specific Peru Sub-Guides */}
      {hasFeaturedGuides && (
        <SectionBand
          id="sub-guides"
          surface="white"
          bordered={false}
          padding="compact"
          ariaLabelledBy="sub-guides-heading"
          className="scroll-mt-32 md:scroll-mt-36 lg:scroll-mt-24 pt-5 sm:pt-8 pb-6 sm:pb-8 border-b border-card-edge"
        >
          <SectionHeading
            id="sub-guides-heading"
            title={`יעדים ומדריכים ב${countryNameHe}`}
            className="flex-row items-center justify-between gap-3"
            endSlot={
              hasAllGuidesAnchor ? (
                <a
                  href="#peru-all-guides"
                  onClick={(e) => handleAnchorJump(e, "peru-all-guides", false)}
                  className="inline-flex w-fit items-center gap-1 text-sm font-bold text-primary hover:underline whitespace-nowrap shrink-0"
                >
                  <span>לכל המדריכים</span>
                  <ChevronLeft className="h-4 w-4 shrink-0" aria-hidden="true" />
                </a>
              ) : undefined
            }
          />

          <div className="mt-4 sm:mt-5 grid grid-cols-2 gap-3.5 sm:gap-5 lg:grid-cols-4">
            {featuredSubGuides.map((sg) => {
              const img = getSubGuideImage(sg.imageKey)!;
              return (
                <PhotoCard
                  key={sg.id}
                  href={sg.href}
                  image={img}
                  title={sg.title}
                  subtitle={sg.subtitle}
                />
              );
            })}
          </div>
        </SectionBand>
      )}

      {/* 2-Column Editorial Layout on Open White Canvas */}
      <SectionBand surface="white" bordered={false} padding="none" className="py-6 sm:py-12">
        <div className="lg:grid lg:grid-cols-12 lg:gap-10">
          {/* Main Continuous Editorial Article */}
          <article className="w-full min-w-0 max-w-[68ch] space-y-12 lg:col-span-8">
            {chapters.map((chapter, chapterIdx) => (
              <section
                key={chapter.id}
                id={chapter.id}
                tabIndex={-1}
                className={`scroll-mt-32 space-y-6 focus:outline-none md:scroll-mt-36 ${
                  chapterIdx > 0 ? "border-t border-card-edge pt-10" : ""
                }`}
              >
                {/* Editorial 01–06 Chapter Header */}
                <header className="flex items-start gap-3.5">
                  <span
                    dir="ltr"
                    aria-hidden="true"
                    className="shrink-0 select-none pt-0.5 font-heading text-2xl font-extrabold leading-none text-primary/80 tabular-nums sm:text-3xl"
                  >
                    {formatChapterNum(chapterIdx)}
                  </span>
                  <div className="space-y-1.5">
                    <h2 className="text-xl font-bold leading-snug text-heading sm:text-2xl">
                      {chapter.title}
                    </h2>
                    {chapter.intro && (
                      <p className="text-sm leading-relaxed text-muted-foreground sm:text-base">
                        {chapter.intro}
                      </p>
                    )}
                  </div>
                </header>

                {/* Interactive Country Route Map in Routes & Cities Chapter */}
                {mapData && chapter.id === "routes-cities" && (
                  <PeruRouteMap
                    mapData={mapData}
                    muchicardHref={muchicardHref}
                    onJumpToGuideItem={handleJumpToGuideItem}
                  />
                )}

                {/* Open Editorial Sub-sections */}
                <div className="space-y-8 ps-0">
                  {chapter.subSections.map((sub) => {
                    const actionHref = sub.actionCard
                      ? normalizeInternalHref(sub.actionCard.href)
                      : "";

                    return (
                      <div
                        key={sub.id}
                        id={sub.id}
                        className="scroll-mt-32 space-y-3 md:scroll-mt-36"
                      >
                        <div className="space-y-1">
                          <h3 className="text-base font-bold leading-snug text-heading sm:text-lg">
                            {sub.originalHeading}
                          </h3>
                          {sub.summary && (
                            <p className="text-xs leading-relaxed text-muted-foreground sm:text-sm">
                              {sub.summary}
                            </p>
                          )}
                        </div>

                        {sub.paragraphs && sub.paragraphs.length > 0 && (
                          <div className="space-y-3.5">
                            {sub.paragraphs.map((para, pIdx) => (
                              <p
                                key={pIdx}
                                className="break-words text-base leading-[1.75] text-foreground sm:text-[17px] sm:leading-[1.75]"
                              >
                                {renderFormattedText(
                                  para,
                                  `${sub.id}-p-${pIdx}`,
                                  false
                                )}
                              </p>
                            ))}
                          </div>
                        )}

                        {sub.bullets.length > 0 && (
                          <ul className="space-y-3.5">
                            {sub.bullets.map((bullet, idx) => (
                              <li
                                key={idx}
                                className="flex items-start gap-2.5 text-base leading-[1.75] text-foreground sm:text-[17px] sm:leading-[1.75]"
                              >
                                <span
                                  className="mt-[0.7rem] h-1.5 w-1.5 shrink-0 rounded-full bg-primary"
                                  aria-hidden="true"
                                />
                                <span className="min-w-0 break-words">
                                  {renderFormattedText(
                                    bullet,
                                    `${sub.id}-b-${idx}`,
                                    true
                                  )}
                                </span>
                              </li>
                            ))}
                          </ul>
                        )}

                        {sub.collapsibleItems &&
                          sub.collapsibleItems.length > 0 && (
                            <CollapsibleDestinationList
                              items={sub.collapsibleItems}
                              label={sub.collapsibleLabel}
                              openIds={openIds}
                              onToggleItem={handleToggleGuideItem}
                              onSetItemOpen={handleSetGuideItemOpen}
                              onSetManyOpen={handleSetManyGuideItemsOpen}
                            />
                          )}

                        {sub.quickLinks && sub.quickLinks.length > 0 && (
                          <div className="flex flex-wrap gap-2 pt-1">
                            {sub.quickLinks.map((ql) => (
                              <a
                                key={ql.href + ql.label}
                                href={ql.href}
                                target="_blank"
                                rel="noopener noreferrer"
                                className={
                                  ql.isWhatsApp
                                    ? "inline-flex min-h-11 sm:min-h-10 items-center gap-1.5 rounded-lg bg-nature px-3.5 py-2 text-sm font-bold text-nature-foreground transition hover:bg-nature-hover"
                                    : "inline-flex min-h-11 sm:min-h-10 items-center gap-1.5 rounded-lg border border-card-edge bg-card px-3.5 py-2 text-sm font-semibold text-heading transition hover:bg-surface"
                                }
                              >
                                {ql.isWhatsApp && (
                                  <MessageCircle
                                    className="h-3.5 w-3.5 shrink-0"
                                    aria-hidden="true"
                                  />
                                )}
                                <span>{ql.label}</span>
                                <ChevronLeft
                                  className="h-3.5 w-3.5 shrink-0 opacity-85"
                                  aria-hidden="true"
                                />
                              </a>
                            ))}
                          </div>
                        )}

                        {sub.actionCard && (
                          <div className="pt-2">
                            <InfoCard
                              tier={
                                sub.actionCard.variant === "warning"
                                  ? "danger"
                                  : sub.actionCard.variant === "muchicard"
                                    ? "caution"
                                    : "neutral"
                              }
                              eyebrow={
                                sub.actionCard.variant === "warning"
                                  ? "אזהרת בטיחות"
                                  : sub.actionCard.variant === "muchicard"
                                    ? "שימו לב · הטבה"
                                    : sub.actionCard.badge
                              }
                              location={
                                sub.actionCard.variant !== "partner"
                                  ? sub.actionCard.badge
                                  : undefined
                              }
                              title={sub.actionCard.title}
                            >
                              <p>{sub.actionCard.description}</p>
                              <div className="flex flex-wrap items-center gap-2 pt-3">
                                {sub.actionCard.couponCode && (
                                  <CouponCopyButton
                                    code={sub.actionCard.couponCode}
                                  />
                                )}

                                {actionHref.startsWith("http") ? (
                                  <a
                                    href={actionHref}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className={`inline-flex min-h-10 w-full items-center justify-center gap-1.5 rounded-lg px-4 py-2 text-sm font-bold transition sm:w-auto ${
                                      sub.actionCard.variant === "warning"
                                        ? "bg-nature text-nature-foreground hover:bg-nature-hover"
                                        : "bg-primary text-primary-foreground hover:bg-primary-hover"
                                    }`}
                                  >
                                    <span>{sub.actionCard.ctaLabel}</span>
                                    <ChevronLeft
                                      className="h-4 w-4 shrink-0"
                                      aria-hidden="true"
                                    />
                                  </a>
                                ) : (
                                  <Link
                                    href={actionHref}
                                    className="inline-flex min-h-10 w-full items-center justify-center gap-1.5 rounded-lg bg-vip-surface px-4 py-2 text-sm font-bold text-vip-gold transition hover:opacity-95 sm:w-auto"
                                  >
                                    <span>{sub.actionCard.ctaLabel}</span>
                                    <ChevronLeft
                                      className="h-4 w-4 shrink-0"
                                      aria-hidden="true"
                                    />
                                  </Link>
                                )}
                              </div>
                            </InfoCard>
                          </div>
                        )}
                      </div>
                    );
                  })}

                  <SubGuideLinksStrip
                    id={
                      chapter.id === "routes-cities"
                        ? "peru-all-guides"
                        : undefined
                    }
                    title={
                      chapter.id === "routes-cities"
                        ? "כל מדריכי היעדים והטרקים בפרו"
                        : "מדריכים מורחבים נוספים בפרק זה"
                    }
                    items={chapterSubGuidesMap.get(chapter.id) ?? []}
                  />
                </div>
              </section>
            ))}
          </article>

          {/* Desktop Sticky TOC & Field-Action Sidebar */}
          <aside
            aria-label={`תוכן עניינים ופעולות מהירות למדריך ${countryNameHe}`}
            className="hidden lg:col-span-4 lg:block"
          >
            <div className="sticky top-24 space-y-3">
              <nav
                aria-label="פרקי המדריך"
                className="space-y-2 rounded-xl border border-card-edge bg-card p-3.5 shadow-card"
              >
                <div className="flex items-center justify-between border-b border-card-edge pb-2">
                  <h2 className="text-sm font-bold text-heading">
                    תוכן המדריך
                  </h2>
                  <span className="text-xs font-medium text-muted-foreground">
                    <Bdi>{chapters.length}</Bdi> פרקים
                  </span>
                </div>

                <ol className="space-y-0.5">
                  {hasFeaturedGuides && (
                    <li>
                      <a
                        href="#sub-guides"
                        aria-current={
                          activeChapterId === "sub-guides" ? "true" : undefined
                        }
                        onClick={(e) => handleAnchorJump(e, "sub-guides")}
                        className={`relative flex items-center gap-3 rounded-lg px-3 py-1.5 text-sm transition-colors ${
                          activeChapterId === "sub-guides"
                            ? "bg-primary-soft font-bold text-primary"
                            : "font-medium text-muted-foreground hover:bg-surface hover:text-heading"
                        }`}
                      >
                        <Compass
                          className={`h-3.5 w-3.5 shrink-0 ${
                            activeChapterId === "sub-guides"
                              ? "text-primary"
                              : "text-muted-foreground"
                          }`}
                          aria-hidden="true"
                        />
                        <span className="truncate">יעדים ומדריכים</span>
                      </a>
                    </li>
                  )}

                  {chapters.map((ch, idx) => {
                    const isCurrent = activeChapterId === ch.id;
                    return (
                      <li key={ch.id}>
                        <a
                          href={`#${ch.id}`}
                          aria-current={isCurrent ? "true" : undefined}
                          onClick={(e) => handleAnchorJump(e, ch.id)}
                          className={`relative flex items-center gap-3 rounded-lg px-3 py-1.5 text-sm transition-colors ${
                            isCurrent
                              ? "bg-primary-soft font-bold text-primary"
                              : "font-medium text-muted-foreground hover:bg-surface hover:text-heading"
                          }`}
                        >
                          <span
                            dir="ltr"
                            className={`font-heading text-xs font-extrabold tabular-nums ${
                              isCurrent
                                ? "text-primary"
                                : "text-muted-foreground"
                            }`}
                          >
                            {formatChapterNum(idx)}
                          </span>
                          <span className="truncate">{ch.shortLabel}</span>
                        </a>
                      </li>
                    );
                  })}
                </ol>
              </nav>

              <div className="space-y-2">
                <a
                  href={whatsappGroupUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex min-h-11 items-center justify-between gap-2.5 rounded-xl border border-nature-soft-border bg-nature-soft px-3.5 py-2.5 text-sm font-bold text-nature-deep shadow-card transition-colors hover:bg-nature-soft/80"
                >
                  <span className="flex min-w-0 items-center gap-2">
                    <MessageCircle
                      className="h-4 w-4 shrink-0 text-nature"
                      aria-hidden="true"
                    />
                    <span className="truncate">
                      {`קבוצת הוואטסאפ של ${countryNameHe}`}
                    </span>
                  </span>
                  <ChevronLeft
                    className="h-4 w-4 shrink-0 text-nature transition-transform duration-200 group-hover:-translate-x-0.5 motion-reduce:transform-none"
                    aria-hidden="true"
                  />
                </a>

                <Link
                  href={muchicardHref}
                  className="group flex min-h-11 items-center justify-between gap-2.5 rounded-xl border border-vip-gold/35 bg-vip-surface px-3.5 py-2.5 text-sm font-bold text-white shadow-card transition-opacity hover:opacity-95"
                >
                  <span className="flex min-w-0 items-center gap-2">
                    <Award
                      className="h-4 w-4 shrink-0 text-vip-gold"
                      aria-hidden="true"
                    />
                    <span className="truncate">
                      מעל <Bdi>{benefitsCount}</Bdi> הטבות ב{countryNameHe}
                    </span>
                  </span>
                  <ChevronLeft
                    className="h-4 w-4 shrink-0 text-vip-gold transition-transform duration-200 group-hover:-translate-x-0.5 motion-reduce:transform-none"
                    aria-hidden="true"
                  />
                </Link>
              </div>
            </div>
          </aside>
        </div>
      </SectionBand>
    </div>
  );
}
