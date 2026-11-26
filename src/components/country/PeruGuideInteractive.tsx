"use client";

import * as React from "react";
import Link from "next/link";
import {
  AlertTriangle,
  ArrowLeft,
  Bus,
  ChevronDown,
  ChevronsDownUp,
  ChevronsUpDown,
  ExternalLink,
  Map,
  MessageCircle,
  ShieldAlert,
  Sun,
  Users,
  Wallet,
} from "lucide-react";
import type { GuideChapter } from "@/types/muchiler";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { CouponCopyButton } from "@/components/home/CouponCopyButton";

const CHAPTER_ICONS: Record<
  string,
  React.ComponentType<{ className?: string }>
> = {
  Sun,
  Map,
  Wallet,
  Bus,
  ShieldAlert,
  Users,
};

interface PeruGuideInteractiveProps {
  chapters: GuideChapter[];
}

function renderFormattedBullet(text: string): React.ReactNode {
  const colonIdx = text.indexOf(":");
  if (
    colonIdx > 0 &&
    colonIdx <= 36 &&
    !text.slice(0, colonIdx).toLowerCase().startsWith("http")
  ) {
    const lead = text.slice(0, colonIdx + 1);
    const rest = text.slice(colonIdx + 1);
    return (
      <>
        <strong className="font-extrabold text-foreground">{lead}</strong>
        {rest}
      </>
    );
  }
  return text;
}

export function PeruGuideInteractive({ chapters }: PeruGuideInteractiveProps) {
  // Track open state of every subSection ID so Sticky Bar clicks auto-open target chapter
  const [openMap, setOpenMap] = React.useState<Record<string, boolean>>(() => {
    const initial: Record<string, boolean> = {};
    for (const ch of chapters) {
      for (const sub of ch.subSections) {
        initial[sub.id] = Boolean(sub.defaultOpen);
      }
    }
    return initial;
  });

  const [activeChapterId, setActiveChapterId] = React.useState<string>(
    chapters[0]?.id ?? ""
  );

  const navRef = React.useRef<HTMLElement>(null);
  const pillRefs = React.useRef<Record<string, HTMLAnchorElement | null>>({});

  // Horizontally center the active pill inside navRef without touching vertical scroll
  React.useEffect(() => {
    const nav = navRef.current;
    const pill = pillRefs.current[activeChapterId];
    if (!nav || !pill) return;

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

  // Expand matching chapter subSections & highlight pill on mount and hashchange
  React.useEffect(() => {
    const syncFromHash = () => {
      const hashId = decodeURIComponent(window.location.hash.slice(1));
      if (!hashId) return;
      const matched = chapters.find((ch) => ch.id === hashId);
      if (!matched) return;

      setOpenMap((prev) => {
        let changed = false;
        const next = { ...prev };
        for (const sub of matched.subSections) {
          if (!next[sub.id]) {
            next[sub.id] = true;
            changed = true;
          }
        }
        return changed ? next : prev;
      });
      setActiveChapterId(matched.id);
    };

    const rafId = requestAnimationFrame(syncFromHash);
    window.addEventListener("hashchange", syncFromHash);
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("hashchange", syncFromHash);
    };
  }, [chapters]);

  // IntersectionObserver for Scrollspy activeChapterId
  React.useEffect(() => {
    const sections = chapters
      .map((ch) => document.getElementById(ch.id))
      .filter((el): el is HTMLElement => Boolean(el));

    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveChapterId(entry.target.id);
          }
        }
      },
      { rootMargin: "-25% 0px -60% 0px", threshold: 0 }
    );

    for (const sec of sections) {
      observer.observe(sec);
    }

    return () => observer.disconnect();
  }, [chapters]);

  const allSubIds = React.useMemo(
    () => chapters.flatMap((c) => c.subSections.map((s) => s.id)),
    [chapters]
  );

  const allExpanded = allSubIds.every((id) => openMap[id]);

  const toggleAll = () => {
    const nextState = !allExpanded;
    const updated: Record<string, boolean> = {};
    for (const id of allSubIds) {
      updated[id] = nextState;
    }
    setOpenMap(updated);
  };

  const handleAnchorJump = (
    e: React.MouseEvent<HTMLAnchorElement>,
    chapter: GuideChapter
  ) => {
    e.preventDefault();
    // 1. Automatically open all sub-accordions inside the target chapter
    setOpenMap((prev) => {
      const next = { ...prev };
      for (const sub of chapter.subSections) {
        next[sub.id] = true;
      }
      return next;
    });
    setActiveChapterId(chapter.id);

    // 2. Respect prefers-reduced-motion when scrolling to chapter section
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    requestAnimationFrame(() => {
      const targetEl = document.getElementById(chapter.id);
      if (targetEl) {
        targetEl.scrollIntoView({
          behavior: prefersReducedMotion ? "auto" : "smooth",
          block: "start",
        });
        targetEl.focus({ preventScroll: true });
        window.history.replaceState(null, "", `#${chapter.id}`);
      }
    });
  };

  return (
    <div className="space-y-6">
      {/* Sticky Horizontal Anchor Bar */}
      <div className="sticky top-14 sm:top-16 z-30 -mx-4 border-b border-border bg-background/95 px-4 py-2.5 backdrop-blur sm:mx-0 sm:rounded-2xl sm:border">
        <div className="flex items-center justify-between gap-2">
          <nav
            ref={navRef}
            aria-label="ניווט מהיר בפרקי מדריך פרו"
            className="scroll-fade-x flex items-center gap-1.5 overflow-x-auto no-scrollbar py-0.5"
          >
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
                  onClick={(e) => handleAnchorJump(e, ch)}
                  className={`shrink-0 rounded-full border px-3.5 py-1.5 text-xs transition ${
                    isCurrent
                      ? "border-primary bg-primary font-bold text-primary-foreground shadow-xs"
                      : "border-border bg-card font-semibold text-foreground hover:bg-muted"
                  }`}
                >
                  {ch.shortLabel}
                </a>
              );
            })}
          </nav>

          <button
            type="button"
            onClick={toggleAll}
            aria-expanded={allExpanded}
            className="hidden sm:inline-flex shrink-0 items-center gap-1 rounded-xl border border-border bg-card px-2.5 py-1.5 text-xs font-bold text-muted-foreground hover:text-foreground transition cursor-pointer"
          >
            {allExpanded ? (
              <>
                <ChevronsDownUp className="h-3.5 w-3.5" aria-hidden="true" />
                <span>כווץ הכול</span>
              </>
            ) : (
              <>
                <ChevronsUpDown className="h-3.5 w-3.5" aria-hidden="true" />
                <span>פתח את כל הסעיפים</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Mobile Expand/Collapse All Helper */}
      <div className="flex items-center justify-between sm:hidden px-1">
        <span className="text-xs font-semibold text-muted-foreground">
          16 נושאי המדריך מאורגנים ב-6 פרקים:
        </span>
        <button
          type="button"
          onClick={toggleAll}
          aria-expanded={allExpanded}
          className="inline-flex items-center gap-1 text-xs font-bold text-primary cursor-pointer"
        >
          {allExpanded ? "כווץ את כל הפרקים" : "פתח את כל הפרקים"}
        </button>
      </div>

      {/* 6 Main Chapters — Semantic <section> with real <h2> for SEO & Screen Readers */}
      <div className="space-y-8">
        {chapters.map((chapter) => {
          const ChapterIcon = CHAPTER_ICONS[chapter.iconName] ?? Map;

          return (
            <section
              key={chapter.id}
              id={chapter.id}
              tabIndex={-1}
              className="scroll-mt-32 space-y-3 focus:outline-none"
            >
              <div className="flex items-start gap-2.5">
                <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-primary-soft text-primary">
                  <ChapterIcon className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <h2 className="text-lg font-extrabold text-foreground sm:text-xl">
                    {chapter.title}
                  </h2>
                  <p className="text-xs sm:text-sm text-muted-foreground">
                    {chapter.intro}
                  </p>
                </div>
              </div>

              <div className="space-y-2.5">
                {chapter.subSections.map((sub) => {
                  const isOpen = Boolean(openMap[sub.id]);

                  return (
                    <Card key={sub.id} className="overflow-hidden">
                      <details
                        open={isOpen}
                        onToggle={(e) => {
                          const nextOpen = (e.currentTarget as HTMLDetailsElement)
                            .open;
                          setOpenMap((prev) =>
                            prev[sub.id] === nextOpen
                              ? prev
                              : { ...prev, [sub.id]: nextOpen }
                          );
                        }}
                        className="guide-disclosure group"
                      >
                        <summary className="flex cursor-pointer items-center gap-2.5 p-4 hover:bg-muted/50 transition select-none">
                          <ChevronDown
                            className={`h-4 w-4 shrink-0 text-primary transition-transform duration-200 ${
                              isOpen ? "rotate-0" : "rtl:rotate-90 -rotate-90"
                            }`}
                            aria-hidden="true"
                          />
                          <div className="flex-1 text-start">
                            <span className="block text-sm font-extrabold text-foreground sm:text-base">
                              {sub.originalHeading}
                            </span>
                            <span className="block text-xs text-muted-foreground mt-0.5">
                              {sub.summary}
                            </span>
                          </div>
                        </summary>

                        <div className="border-t border-border bg-background/50 p-4 space-y-4">
                          <ul className="space-y-2.5">
                            {sub.bullets.map((bullet, idx) => (
                              <li
                                key={idx}
                                className="flex items-start gap-2 text-xs sm:text-sm text-foreground leading-relaxed"
                              >
                                <span
                                  className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-primary"
                                  aria-hidden="true"
                                />
                                <span>{renderFormattedBullet(bullet)}</span>
                              </li>
                            ))}
                          </ul>

                          {sub.quickLinks && sub.quickLinks.length > 0 && (
                            <div className="flex flex-wrap gap-2">
                              {sub.quickLinks.map((ql) => (
                                <a
                                  key={ql.href + ql.label}
                                  href={ql.href}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className={
                                    ql.isWhatsApp
                                      ? "inline-flex items-center gap-1.5 rounded-full bg-whatsapp px-3.5 py-1.5 text-xs font-extrabold text-white hover:bg-whatsapp-hover transition shadow-xs"
                                      : "inline-flex items-center gap-1.5 rounded-full border border-border bg-card px-3.5 py-1.5 text-xs font-bold text-foreground hover:bg-muted transition"
                                  }
                                >
                                  {ql.isWhatsApp && (
                                    <MessageCircle
                                      className="h-3.5 w-3.5 shrink-0"
                                      aria-hidden="true"
                                    />
                                  )}
                                  <span>{ql.label}</span>
                                  <ExternalLink
                                    className="h-3 w-3 shrink-0 opacity-80"
                                    aria-hidden="true"
                                  />
                                </a>
                              ))}
                            </div>
                          )}

                          {sub.actionCard && (
                            <div
                              className={`rounded-2xl border p-4 space-y-2.5 ${
                                sub.actionCard.variant === "warning"
                                  ? "border-rose-300 bg-rose-50/90 text-rose-950"
                                  : sub.actionCard.variant === "muchicard"
                                  ? "border-amber-300 bg-accent-soft/70 text-accent-soft-foreground"
                                  : "border-primary/25 bg-primary-soft/60 text-foreground"
                              }`}
                            >
                              <div className="flex flex-wrap items-center justify-between gap-2">
                                <div className="flex items-center gap-1.5 font-extrabold text-sm">
                                  {sub.actionCard.variant === "warning" && (
                                    <AlertTriangle
                                      className="h-4 w-4 text-rose-700"
                                      aria-hidden="true"
                                    />
                                  )}
                                  <span>{sub.actionCard.title}</span>
                                </div>
                                <Badge
                                  variant={
                                    sub.actionCard.variant === "warning"
                                      ? "danger"
                                      : "accent"
                                  }
                                >
                                  {sub.actionCard.badge}
                                </Badge>
                              </div>

                              <p className="text-xs leading-relaxed opacity-90">
                                {sub.actionCard.description}
                              </p>

                              <div className="flex flex-wrap items-center gap-2 pt-1">
                                {sub.actionCard.couponCode && (
                                  <CouponCopyButton
                                    code={sub.actionCard.couponCode}
                                  />
                                )}

                                {sub.actionCard.href.startsWith("http") ? (
                                  <a
                                    href={sub.actionCard.href}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-extrabold text-white transition ${
                                      sub.actionCard.variant === "warning"
                                        ? "bg-whatsapp hover:bg-whatsapp-hover"
                                        : "bg-primary hover:bg-primary-hover"
                                    }`}
                                  >
                                    <span>{sub.actionCard.ctaLabel}</span>
                                    <ExternalLink
                                      className="h-3.5 w-3.5"
                                      aria-hidden="true"
                                    />
                                  </a>
                                ) : (
                                  <Link
                                    href={sub.actionCard.href}
                                    className="inline-flex items-center gap-1.5 rounded-xl bg-accent px-3.5 py-2 text-xs font-extrabold text-accent-foreground hover:bg-accent-hover transition"
                                  >
                                    <span>{sub.actionCard.ctaLabel}</span>
                                    <ArrowLeft
                                      className="h-3.5 w-3.5"
                                      aria-hidden="true"
                                    />
                                  </Link>
                                )}
                              </div>
                            </div>
                          )}
                        </div>
                      </details>
                    </Card>
                  );
                })}
              </div>
            </section>
          );
        })}
      </div>
    </div>
  );
}
