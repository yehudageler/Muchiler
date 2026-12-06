"use client";

import * as React from "react";
import Link from "next/link";
import { useScroll, useSpring } from "motion/react";
import * as m from "motion/react-m";
import {
  AlertTriangle,
  ArrowRight,
  CreditCard,
  MessageCircle,
} from "lucide-react";
import type { GuideChapter } from "@/types/muchiler";
import { CouponCopyButton } from "@/components/home/CouponCopyButton";
import { Bdi } from "@/components/motion/MotionPrimitives";

interface PeruGuideInteractiveProps {
  chapters: GuideChapter[];
  countryNameHe?: string;
  muchicardHref?: string;
  benefitsCount?: number;
  whatsappGroupUrl?: string;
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
        <strong className="font-bold text-foreground">{lead}</strong>
        {rest}
      </>
    );
  }
  return text;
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

export function PeruGuideInteractive({
  chapters,
  countryNameHe = "פרו",
  muchicardHref = "/muchicard/peru",
  benefitsCount = 85,
  whatsappGroupUrl = "https://whatsapp.com/channel/0029VaJj0X7Fi8xk9SazhZ04",
}: PeruGuideInteractiveProps) {
  const firstChapterId = chapters[0]?.id ?? "";
  const [activeChapterId, setActiveChapterId] =
    React.useState<string>(firstChapterId);

  const navRef = React.useRef<HTMLElement>(null);
  const pillRefs = React.useRef<Record<string, HTMLAnchorElement | null>>({});
  const hasMountedRef = React.useRef(false);

  // Smooth 2px reading progress bar (RTL right-to-left)
  const { scrollYProgress } = useScroll();
  const progressScaleX = useSpring(scrollYProgress, {
    stiffness: 240,
    damping: 32,
    restDelta: 0.001,
  });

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
      const matched = chapters.find((ch) => ch.id === hashId);
      if (matched) {
        setActiveChapterId(matched.id);
      }
    };

    const rafId = requestAnimationFrame(syncFromHash);
    window.addEventListener("hashchange", syncFromHash);
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("hashchange", syncFromHash);
    };
  }, [chapters, firstChapterId]);

  // Initial scrollspy lock at top of page + IntersectionObserver for chapters
  React.useEffect(() => {
    const sections = chapters
      .map((ch) => document.getElementById(ch.id))
      .filter((el): el is HTMLElement => Boolean(el));

    if (sections.length === 0) return;

    const onScrollTopGuard = () => {
      if (window.scrollY < 100 && firstChapterId) {
        setActiveChapterId(firstChapterId);
      }
    };

    const observer = new IntersectionObserver(
      (entries) => {
        if (window.scrollY < 100 && firstChapterId) {
          setActiveChapterId(firstChapterId);
          return;
        }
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

    window.addEventListener("scroll", onScrollTopGuard, { passive: true });
    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", onScrollTopGuard);
    };
  }, [chapters, firstChapterId]);

  const handleAnchorJump = (
    e: React.MouseEvent<HTMLAnchorElement>,
    chapter: GuideChapter
  ) => {
    e.preventDefault();
    setActiveChapterId(chapter.id);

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
    <div className="space-y-6 lg:space-y-0">
      {/* Desktop 2px Reading Progress Bar pinned cleanly under the sticky SiteHeader */}
      <m.div
        aria-hidden="true"
        style={{ scaleX: progressScaleX, transformOrigin: "right center" }}
        className="pointer-events-none fixed inset-x-0 top-16 z-30 hidden h-0.5 origin-right bg-primary lg:block"
      />

      {/* Mobile Sticky Horizontal Anchor Bar (<lg) with Trailing-Edge RTL Fade & 2px Progress Bar */}
      <div className="sticky top-14 z-30 -mx-4 border-b border-border bg-background/95 px-4 py-2.5 backdrop-blur sm:top-16 sm:mx-0 sm:rounded-xl sm:border lg:hidden">
        <nav
          ref={navRef}
          aria-label={`ניווט מהיר בפרקי מדריך ${countryNameHe}`}
          className="scroll-fade-end flex items-center gap-1.5 overflow-x-auto no-scrollbar py-0.5 pe-6"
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
                className={`relative inline-flex min-h-10 shrink-0 items-center whitespace-nowrap rounded-lg px-3.5 py-2 text-sm transition-colors ${
                  isCurrent
                    ? "bg-primary font-bold text-primary-foreground shadow-xs"
                    : "bg-muted font-medium text-foreground hover:bg-border/60"
                }`}
              >
                <span>{ch.shortLabel}</span>
              </a>
            );
          })}
        </nav>

        {/* Mobile 2px Reading Progress Bar along bottom edge of sticky anchor bar */}
        <m.div
          aria-hidden="true"
          style={{ scaleX: progressScaleX, transformOrigin: "right center" }}
          className="pointer-events-none absolute inset-x-0 bottom-0 h-0.5 origin-right bg-primary"
        />
      </div>

      {/* 2-Column Editorial Desktop Layout: 8-col Reading Article + 4-col Sticky TOC & Field Actions */}
      <div className="lg:grid lg:grid-cols-12 lg:gap-10">
        {/* Main Continuous Editorial Article */}
        <article className="w-full min-w-0 max-w-[68ch] space-y-12 lg:col-span-8">
          {chapters.map((chapter, chapterIdx) => (
            <section
              key={chapter.id}
              id={chapter.id}
              tabIndex={-1}
              className={`scroll-mt-36 space-y-6 focus:outline-none lg:scroll-mt-28 ${
                chapterIdx > 0 ? "border-t border-border pt-10" : ""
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
                  <h2 className="text-xl font-bold leading-snug text-foreground sm:text-2xl">
                    {chapter.title}
                  </h2>
                  <p className="text-sm leading-relaxed text-muted-foreground sm:text-base">
                    {chapter.intro}
                  </p>
                </div>
              </header>

              {/* Open Editorial Sub-sections (ps-0 clean alignment) */}
              <div className="space-y-8 ps-0">
                {chapter.subSections.map((sub) => {
                  const actionHref = sub.actionCard
                    ? normalizeInternalHref(sub.actionCard.href)
                    : "";

                  return (
                    <div
                      key={sub.id}
                      id={sub.id}
                      className="scroll-mt-36 space-y-3 lg:scroll-mt-28"
                    >
                      <div className="space-y-1">
                        <h3 className="text-base font-bold leading-snug text-foreground sm:text-lg">
                          {sub.originalHeading}
                        </h3>
                        <p className="text-xs leading-relaxed text-muted-foreground sm:text-sm">
                          {sub.summary}
                        </p>
                      </div>

                      <ul className="space-y-2.5">
                        {sub.bullets.map((bullet, idx) => (
                          <li
                            key={idx}
                            className="flex items-start gap-2.5 text-sm leading-relaxed text-foreground sm:text-base"
                          >
                            <span
                              className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-primary"
                              aria-hidden="true"
                            />
                            <span>{renderFormattedBullet(bullet)}</span>
                          </li>
                        ))}
                      </ul>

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
                                  ? "inline-flex min-h-10 items-center gap-1.5 rounded-lg bg-nature px-3.5 py-2 text-sm font-bold text-nature-foreground transition hover:bg-nature-hover"
                                  : "inline-flex min-h-10 items-center gap-1.5 rounded-lg border border-border bg-card px-3.5 py-2 text-sm font-semibold text-foreground transition hover:bg-muted"
                              }
                            >
                              {ql.isWhatsApp && (
                                <MessageCircle
                                  className="h-3.5 w-3.5 shrink-0"
                                  aria-hidden="true"
                                />
                              )}
                              <span>{ql.label}</span>
                              {!ql.isWhatsApp && (
                                <ArrowRight
                                  className="h-3.5 w-3.5 shrink-0 opacity-80 rtl:rotate-180"
                                  aria-hidden="true"
                                />
                              )}
                              <span className="sr-only"> (נפתח בחלון חדש)</span>
                            </a>
                          ))}
                        </div>
                      )}

                      {sub.actionCard && (
                        <aside
                          className={`mt-3 space-y-2 rounded-e-xl border-s-4 px-4 py-3.5 ${
                            sub.actionCard.variant === "warning"
                              ? "border-danger bg-danger-soft text-danger-foreground"
                              : sub.actionCard.variant === "muchicard"
                              ? "border-vip-gold bg-muted text-foreground"
                              : "border-primary bg-muted text-foreground"
                          }`}
                        >
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <div className="flex items-center gap-1.5 text-sm font-bold">
                              {sub.actionCard.variant === "warning" && (
                                <AlertTriangle
                                  className="h-4 w-4 shrink-0 text-danger"
                                  aria-hidden="true"
                                />
                              )}
                              <span>{sub.actionCard.title}</span>
                            </div>
                            {sub.actionCard.variant === "warning" ? (
                              <span className="rounded-md bg-danger/10 px-2 py-0.5 text-xs font-semibold text-danger-foreground">
                                {sub.actionCard.badge}
                              </span>
                            ) : (
                              <span className="text-sm font-medium text-muted-foreground">
                                {sub.actionCard.badge}
                              </span>
                            )}
                          </div>

                          <p
                            className={`text-xs leading-relaxed sm:text-sm ${
                              sub.actionCard.variant === "warning"
                                ? "text-danger-foreground/90"
                                : "text-muted-foreground"
                            }`}
                          >
                            {sub.actionCard.description}
                          </p>

                          <div className="flex flex-wrap items-center gap-2 pt-1">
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
                                className={`inline-flex min-h-10 w-full items-center justify-center gap-1.5 rounded-lg px-3.5 py-2 text-sm font-bold transition sm:w-auto ${
                                  sub.actionCard.variant === "warning"
                                    ? "bg-nature text-nature-foreground hover:bg-nature-hover"
                                    : "bg-primary text-primary-foreground hover:bg-primary-hover"
                                }`}
                              >
                                <span>{sub.actionCard.ctaLabel}</span>
                                <ArrowRight
                                  className="h-3.5 w-3.5 rtl:rotate-180"
                                  aria-hidden="true"
                                />
                                <span className="sr-only"> (נפתח בחלון חדש)</span>
                              </a>
                            ) : (
                              <Link
                                href={actionHref}
                                className="inline-flex min-h-10 w-full items-center justify-center gap-1.5 rounded-lg bg-vip-surface px-3.5 py-2 text-sm font-bold text-vip-gold transition hover:opacity-95 sm:w-auto"
                              >
                                <span>{sub.actionCard.ctaLabel}</span>
                                <ArrowRight
                                  className="h-3.5 w-3.5 rtl:rotate-180"
                                  aria-hidden="true"
                                />
                              </Link>
                            )}
                          </div>
                        </aside>
                      )}
                    </div>
                  );
                })}
              </div>
            </section>
          ))}
        </article>

        {/* Desktop Sticky TOC & Field-Action Sidebar */}
        <aside
          aria-label={`תוכן עניינים ופעולות מהירות למדריך ${countryNameHe}`}
          className="hidden lg:col-span-4 lg:block"
        >
          <div className="sticky top-24 max-h-[calc(100dvh-7rem)] overflow-y-auto space-y-5 pe-1">
            {/* Numbered Table of Contents (01–06) */}
            <nav
              aria-label="פרקי המדריך"
              className="space-y-3 rounded-xl border border-border bg-card p-5"
            >
              <div className="flex items-center justify-between border-b border-border pb-3">
                <h2 className="text-sm font-bold text-foreground">
                  תוכן המדריך
                </h2>
                <span className="text-xs font-medium text-muted-foreground">
                  <Bdi>{chapters.length}</Bdi> פרקים
                </span>
              </div>

              <ol className="space-y-1">
                {chapters.map((ch, idx) => {
                  const isCurrent = activeChapterId === ch.id;
                  return (
                    <li key={ch.id}>
                      <a
                        href={`#${ch.id}`}
                        aria-current={isCurrent ? "true" : undefined}
                        onClick={(e) => handleAnchorJump(e, ch)}
                        className={`relative flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm transition-colors ${
                          isCurrent
                            ? "font-bold text-primary-soft-foreground"
                            : "font-medium text-muted-foreground hover:bg-muted hover:text-foreground"
                        }`}
                      >
                        {isCurrent && (
                          <span
                            className="absolute inset-0 rounded-lg border-s-2 border-primary bg-primary-soft"
                            aria-hidden="true"
                          />
                        )}
                        <span
                          dir="ltr"
                          className={`relative z-10 font-heading text-xs font-extrabold tabular-nums ${
                            isCurrent
                              ? "text-primary"
                              : "text-muted-foreground"
                          }`}
                        >
                          {formatChapterNum(idx)}
                        </span>
                        <span className="relative z-10 truncate">
                          {ch.shortLabel}
                        </span>
                      </a>
                    </li>
                  );
                })}
              </ol>
            </nav>

            {/* Compact Field-Action Card */}
            <div className="space-y-3 rounded-xl border border-border bg-muted p-5">
              <div className="space-y-1">
                <h3 className="text-sm font-bold text-foreground">
                  {`כלים חיוניים לשטח ב${countryNameHe}`}
                </h3>
                <p className="text-xs leading-relaxed text-muted-foreground">
                  {`עדכונים חיים ממטיילים ב${countryNameHe} והנחות בלעדיות לחברי המועדון.`}
                </p>
              </div>

              <div className="space-y-2">
                <a
                  href={whatsappGroupUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex h-10 w-full items-center justify-between gap-2 rounded-lg bg-nature px-3.5 text-xs font-bold text-nature-foreground transition hover:bg-nature-hover"
                >
                  <span className="inline-flex items-center gap-2">
                    <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>{`קבוצות וואטסאפ ${countryNameHe}`}</span>
                  </span>
                  <ArrowRight
                    className="h-3.5 w-3.5 shrink-0 opacity-90 rtl:rotate-180"
                    aria-hidden="true"
                  />
                  <span className="sr-only"> (נפתח בחלון חדש)</span>
                </a>

                <Link
                  href={muchicardHref}
                  className="flex h-10 w-full items-center justify-between gap-2 rounded-lg bg-vip-surface px-3.5 text-xs font-bold text-vip-gold transition hover:opacity-95"
                >
                  <span className="inline-flex items-center gap-2">
                    <CreditCard className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>
                      מעל <Bdi>{benefitsCount}</Bdi> {`הנחות מוצ׳יקארד ב${countryNameHe}`}
                    </span>
                  </span>
                  <ArrowRight
                    className="h-3.5 w-3.5 shrink-0 rtl:rotate-180"
                    aria-hidden="true"
                  />
                </Link>
              </div>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
