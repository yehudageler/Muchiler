"use client";

import * as React from "react";
import Link from "next/link";
import {
  AlertTriangle,
  ArrowLeft,
  Bus,
  ExternalLink,
  Map,
  MessageCircle,
  ShieldAlert,
  Sun,
  Users,
  Wallet,
} from "lucide-react";
import type { GuideChapter } from "@/types/muchiler";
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

export function PeruGuideInteractive({ chapters }: PeruGuideInteractiveProps) {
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

  // Sync active pill with URL hash on mount and hashchange
  React.useEffect(() => {
    const syncFromHash = () => {
      const hashId = decodeURIComponent(window.location.hash.slice(1));
      if (!hashId) return;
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
    <div className="space-y-8">
      {/* Clean White Sticky Horizontal Anchor Bar */}
      <div className="sticky top-14 z-30 -mx-4 border-b border-border bg-white/95 px-4 py-2.5 backdrop-blur sm:top-16 sm:mx-0 sm:rounded-xl sm:border">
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
                className={`shrink-0 rounded-lg px-3.5 py-1.5 text-xs transition ${
                  isCurrent
                    ? "bg-primary font-bold text-primary-foreground"
                    : "bg-muted font-medium text-foreground hover:bg-border/60"
                }`}
              >
                {ch.shortLabel}
              </a>
            );
          })}
        </nav>
      </div>

      {/* Open Editorial Article — All 6 Chapters Rendered Continuously */}
      <article className="mx-auto max-w-4xl space-y-12">
        {chapters.map((chapter, chapterIdx) => {
          const ChapterIcon = CHAPTER_ICONS[chapter.iconName] ?? Map;

          return (
            <section
              key={chapter.id}
              id={chapter.id}
              tabIndex={-1}
              className={`scroll-mt-32 space-y-6 focus:outline-none ${
                chapterIdx > 0 ? "border-t border-border pt-10" : ""
              }`}
            >
              {/* Chapter Header */}
              <header className="flex items-start gap-3">
                <span className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary-soft text-primary">
                  <ChapterIcon className="h-5 w-5" aria-hidden="true" />
                </span>
                <div className="space-y-1">
                  <h2 className="text-xl font-bold leading-snug text-foreground sm:text-2xl">
                    {chapter.title}
                  </h2>
                  <p className="text-sm leading-relaxed text-muted-foreground">
                    {chapter.intro}
                  </p>
                </div>
              </header>

              {/* Open Editorial Sub-sections */}
              <div className="space-y-8 ps-0 sm:ps-13">
                {chapter.subSections.map((sub) => {
                  const actionHref = sub.actionCard
                    ? normalizeInternalHref(sub.actionCard.href)
                    : "";

                  return (
                    <div
                      key={sub.id}
                      id={sub.id}
                      className="scroll-mt-32 space-y-3"
                    >
                      <div className="space-y-1">
                        <h3 className="text-base font-bold leading-snug text-foreground sm:text-lg">
                          {sub.originalHeading}
                        </h3>
                        <p className="text-xs text-muted-foreground sm:text-sm">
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
                                  ? "inline-flex items-center gap-1.5 rounded-lg bg-nature px-3.5 py-2 text-xs font-bold text-nature-foreground transition hover:bg-nature-hover"
                                  : "inline-flex items-center gap-1.5 rounded-lg border border-border bg-card px-3.5 py-2 text-xs font-semibold text-foreground transition hover:bg-muted"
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
                            <span
                              className={`rounded-md px-2 py-0.5 text-xs font-semibold ${
                                sub.actionCard.variant === "warning"
                                  ? "bg-danger/10 text-danger-foreground"
                                  : "bg-card text-muted-foreground border border-border"
                              }`}
                            >
                              {sub.actionCard.badge}
                            </span>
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
                                className={`inline-flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-xs font-bold transition ${
                                  sub.actionCard.variant === "warning"
                                    ? "bg-nature text-nature-foreground hover:bg-nature-hover"
                                    : "bg-primary text-primary-foreground hover:bg-primary-hover"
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
                                href={actionHref}
                                className="inline-flex items-center gap-1.5 rounded-lg bg-vip-surface px-3.5 py-2 text-xs font-bold text-vip-gold transition hover:opacity-95"
                              >
                                <span>{sub.actionCard.ctaLabel}</span>
                                <ArrowLeft
                                  className="h-3.5 w-3.5"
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
          );
        })}
      </article>
    </div>
  );
}
