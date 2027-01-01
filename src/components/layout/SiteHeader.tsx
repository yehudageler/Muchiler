"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence } from "motion/react";
import * as m from "motion/react-m";
import { ChevronDown, ChevronLeft, CreditCard, Menu, Search } from "lucide-react";
import { ABOUT_NAV_ITEM, NAV_PILLARS, type NavPillarId } from "@/data/navigation";
import { EASE_OUT } from "@/components/motion/MotionPrimitives";
import { useSearch } from "@/components/search/SearchProvider";
import { MobileMenuDrawer } from "@/components/layout/MobileMenuDrawer";

export function SiteHeader() {
  const pathname = usePathname();
  const { openSearch, prefetchSearchIndex } = useSearch();
  const [scrolled, setScrolled] = React.useState(false);
  const [heroVisibility, setHeroVisibility] = React.useState<{
    path: string;
    visible: boolean;
  }>({ path: pathname, visible: pathname === "/" });
  const isHomeHeroVisible =
    heroVisibility.path === pathname ? heroVisibility.visible : pathname === "/";

  const [openState, setOpenState] = React.useState<{
    menu: NavPillarId;
    path: string;
  } | null>(null);
  const openMenu = openState?.path === pathname ? openState.menu : null;
  const setOpenMenu = React.useCallback(
    (
      next:
        | NavPillarId
        | null
        | ((prev: NavPillarId | null) => NavPillarId | null)
    ) => {
      setOpenState((prevState) => {
        const prevMenu =
          prevState?.path === pathname ? prevState.menu : null;
        const resolved = typeof next === "function" ? next(prevMenu) : next;
        return resolved ? { menu: resolved, path: pathname } : null;
      });
    },
    [pathname]
  );

  const [mobileMenuState, setMobileMenuState] = React.useState<{
    open: boolean;
    path: string;
  }>({ open: false, path: pathname });
  const mobileMenuOpen =
    mobileMenuState.open && mobileMenuState.path === pathname;
  const setMobileMenuOpen = React.useCallback(
    (open: boolean) => {
      setMobileMenuState({ open, path: pathname });
    },
    [pathname]
  );

  const navRef = React.useRef<HTMLElement>(null);
  const closeTimeoutRef = React.useRef<ReturnType<typeof setTimeout> | null>(
    null
  );
  const triggerRefs = React.useRef<
    Partial<Record<NavPillarId, HTMLButtonElement | null>>
  >({});

  React.useEffect(() => {
    if (pathname !== "/") return;
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [pathname]);

  React.useEffect(() => {
    if (pathname !== "/") return;
    const target =
      document.getElementById("home-hero") ??
      document.getElementById("hero-search-trigger");
    if (!target || typeof IntersectionObserver === "undefined") {
      const rafId = requestAnimationFrame(() =>
        setHeroVisibility({ path: pathname, visible: false })
      );
      return () => cancelAnimationFrame(rafId);
    }

    const initialRaf = requestAnimationFrame(() => {
      const rect = target.getBoundingClientRect();
      setHeroVisibility({ path: pathname, visible: rect.bottom > 64 });
    });

    const observer = new IntersectionObserver(
      ([entry]) => {
        setHeroVisibility({ path: pathname, visible: entry.isIntersecting });
      },
      { rootMargin: "-64px 0px 0px 0px", threshold: 0 }
    );

    observer.observe(target);
    return () => {
      cancelAnimationFrame(initialRaf);
      observer.disconnect();
    };
  }, [pathname]);

  React.useEffect(() => {
    return () => {
      if (closeTimeoutRef.current) {
        clearTimeout(closeTimeoutRef.current);
      }
    };
  }, []);

  React.useEffect(() => {
    if (!openMenu) return;

    const onOutsideClick = (e: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setOpenMenu(null);
      }
    };

    const onEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        const current = openMenu;
        setOpenMenu(null);
        triggerRefs.current[current]?.focus();
      }
    };

    document.addEventListener("mousedown", onOutsideClick);
    document.addEventListener("keydown", onEscape);
    return () => {
      document.removeEventListener("mousedown", onOutsideClick);
      document.removeEventListener("keydown", onEscape);
    };
  }, [openMenu, setOpenMenu]);

  const clearHoverTimeout = () => {
    if (closeTimeoutRef.current) {
      clearTimeout(closeTimeoutRef.current);
      closeTimeoutRef.current = null;
    }
  };

  const handleMouseEnter = (id: NavPillarId) => {
    clearHoverTimeout();
    setOpenMenu(id);
  };

  const handleMouseLeave = () => {
    clearHoverTimeout();
    closeTimeoutRef.current = setTimeout(() => {
      setOpenMenu(null);
    }, 120);
  };

  const isHomeTop = pathname === "/" && !scrolled;
  const isMuchicardRoute =
    pathname === "/muchicard" || pathname.startsWith("/muchicard/");
  const isMuchicardCountryRoute = pathname.startsWith("/muchicard/");
  const hideMobileHeaderSearch =
    isMuchicardRoute || pathname === "/countries";
  const showHeaderSearch = pathname !== "/" || !isHomeHeroVisible;

  return (
    <>
      <header
        className={
          isHomeTop
            ? "sticky top-0 z-40 border-b border-transparent bg-white/75 backdrop-blur-md transition-[background-color,border-color,box-shadow] duration-200"
            : isMuchicardCountryRoute
              ? "relative lg:sticky lg:top-0 z-40 border-b border-card-edge bg-background/[0.98] backdrop-blur-md transition-[background-color,border-color,box-shadow] duration-200"
              : "sticky top-0 z-40 border-b border-card-edge bg-background/[0.98] backdrop-blur-md transition-[background-color,border-color,box-shadow] duration-200"
        }
      >
        <div className="mx-auto flex h-14 max-w-6xl items-center justify-between gap-3 px-4 sm:h-16 sm:px-6">
          <Link
            href="/"
            className="inline-flex shrink-0 items-center rounded-lg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/images/muchiler-logo.webp"
              alt="מוצ׳ילר"
              width={254}
              height={126}
              fetchPriority="low"
              decoding="async"
              className="h-12 sm:h-[58px] w-auto"
            />
          </Link>

          <nav
            ref={navRef}
            aria-label="ניווט ראשי"
            className="hidden lg:flex items-center gap-1"
          >
            {NAV_PILLARS.map((pillar) => {
              const isOpen = openMenu === pillar.id;
              const isActive =
                pathname === pillar.href ||
                pathname.startsWith(`${pillar.matchPrefix}/`);

              return (
                <div
                  key={pillar.id}
                  className="relative"
                  onMouseEnter={() => handleMouseEnter(pillar.id)}
                  onMouseLeave={handleMouseLeave}
                >
                  <div
                    className={`inline-flex items-center whitespace-nowrap rounded-lg transition-colors ${
                      isActive
                        ? "relative bg-primary-soft font-bold text-primary ring-1 ring-primary/25 after:pointer-events-none after:absolute after:inset-x-2.5 after:bottom-0 after:h-[2.5px] after:rounded-full after:bg-primary"
                        : isOpen
                          ? "bg-surface font-semibold text-heading"
                          : "font-medium text-muted-foreground hover:bg-surface hover:text-heading"
                    }`}
                  >
                    <Link
                      href={pillar.href}
                      aria-current={isActive ? "page" : undefined}
                      onClick={() => setOpenMenu(null)}
                      className="inline-flex min-h-9 items-center rounded-s-lg py-2 ps-3 pe-1 text-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                    >
                      {pillar.label ? (
                        <span className="grid">
                          <span
                            className="col-start-1 row-start-1 invisible font-bold select-none"
                            aria-hidden="true"
                          >
                            {pillar.label}
                          </span>
                          <span className="col-start-1 row-start-1">
                            {pillar.label}
                          </span>
                        </span>
                      ) : null}
                    </Link>
                    <button
                      ref={(el) => {
                        triggerRefs.current[pillar.id] = el;
                      }}
                      type="button"
                      aria-expanded={isOpen}
                      aria-haspopup="true"
                      aria-label={`תפריט ${pillar.label}`}
                      onClick={() =>
                        setOpenMenu((prev) =>
                          prev === pillar.id ? null : pillar.id
                        )
                      }
                      className="inline-flex min-h-9 min-w-7 items-center justify-center rounded-e-lg py-2 ps-1 pe-2.5 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                    >
                      <ChevronDown
                        className={`h-3.5 w-3.5 transition-transform duration-150 ${
                          isOpen ? "rotate-180" : ""
                        }`}
                        aria-hidden="true"
                      />
                    </button>
                  </div>

                  <AnimatePresence>
                    {isOpen && (
                      <m.div
                        initial={{ opacity: 0, y: -6 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -6 }}
                        transition={{ duration: 0.15, ease: EASE_OUT }}
                        className={`absolute start-0 top-full z-50 mt-2 overflow-hidden rounded-xl border border-card-edge bg-card shadow-[0_12px_32px_-8px_rgba(14,36,54,0.14)] ${
                          pillar.id === "countries"
                            ? "min-w-[440px] lg:min-w-[500px]"
                            : "min-w-64"
                        }`}
                      >
                        <div
                          className={
                            pillar.id === "countries"
                              ? "p-4 grid grid-cols-2 gap-4 text-start"
                              : "p-3 space-y-3 text-start"
                          }
                        >
                          {pillar.groups.map((group, idx) => {
                            const useTwoColGrid =
                              pillar.id === "tools" && idx === 0;
                            const isPrepGuides =
                              pillar.id === "countries" && idx === 2;

                            return (
                              <div
                                key={group.heading ?? idx}
                                className={
                                  pillar.id === "countries"
                                    ? isPrepGuides
                                      ? "col-span-2 border-t border-card-edge pt-3"
                                      : undefined
                                    : pillar.groups.length > 1 && idx > 0
                                      ? "border-t border-card-edge pt-2.5"
                                      : undefined
                                }
                              >
                                {group.heading && (
                                  <div className="px-2 mb-1.5 text-sm font-bold text-muted-foreground">
                                    {group.heading}
                                  </div>
                                )}
                                <ul
                                  className={
                                    isPrepGuides || useTwoColGrid
                                      ? "grid grid-cols-2 gap-1"
                                      : "space-y-0.5"
                                  }
                                >
                                  {group.links.map((link) => (
                                    <li key={`${link.href}-${link.label}`}>
                                      <Link
                                        href={link.href}
                                        onClick={() => setOpenMenu(null)}
                                        className="flex items-center justify-between gap-2 rounded-lg px-2.5 py-1.5 text-sm font-medium text-heading hover:bg-primary-soft hover:text-primary transition-colors"
                                      >
                                        <span>{link.label}</span>
                                        {link.badgeText && (
                                          <span className="text-sm font-semibold text-nature shrink-0">
                                            {link.badgeText}
                                          </span>
                                        )}
                                      </Link>
                                    </li>
                                  ))}
                                </ul>
                              </div>
                            );
                          })}
                        </div>

                        {pillar.footerLink && (
                          <div className="border-t border-card-edge bg-primary-soft p-2">
                            <Link
                              href={pillar.footerLink.href}
                              onClick={() => setOpenMenu(null)}
                              className="flex w-full items-center justify-between rounded-lg px-3 py-1.5 text-sm font-bold text-primary hover:bg-primary/10 transition-colors"
                            >
                              <span>{pillar.footerLink.label}</span>
                              <ChevronLeft className="h-4 w-4 shrink-0" aria-hidden="true" />
                            </Link>
                          </div>
                        )}
                      </m.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}

            <Link
              href={ABOUT_NAV_ITEM.href}
              aria-current={pathname === ABOUT_NAV_ITEM.href ? "page" : undefined}
              onClick={() => setOpenMenu(null)}
              className={`hidden xl:inline-flex min-h-9 items-center whitespace-nowrap rounded-lg px-3 py-2 text-sm transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary ${
                pathname === ABOUT_NAV_ITEM.href
                  ? "relative bg-primary-soft font-bold text-primary ring-1 ring-primary/25 after:pointer-events-none after:absolute after:inset-x-2.5 after:bottom-0 after:h-[2.5px] after:rounded-full after:bg-primary"
                  : "font-medium text-muted-foreground hover:bg-surface hover:text-heading"
              }`}
            >
              {ABOUT_NAV_ITEM.label}
            </Link>
          </nav>

          <div className="flex items-center gap-2">
            {/* Search button: not rendered on homepage while hero is visible, and hidden on mobile inside /muchicard* and /countries */}
            {showHeaderSearch && (
              <button
                type="button"
                onClick={openSearch}
                onMouseEnter={prefetchSearchIndex}
                onPointerDown={prefetchSearchIndex}
                aria-label="חיפוש מהיר באתר"
                className={`h-11 lg:h-10 items-center justify-center gap-2 whitespace-nowrap rounded-lg border border-card-edge bg-muted/70 text-sm font-medium text-muted-foreground hover:bg-surface hover:text-heading transition-[opacity,transform,background-color,color] duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary ${
                  hideMobileHeaderSearch
                    ? "hidden lg:inline-flex lg:w-10 xl:w-auto xl:px-3"
                    : "inline-flex w-11 lg:w-10 xl:w-auto xl:px-3"
                }`}
              >
                <Search
                  className="h-4 w-4 shrink-0 text-primary"
                  aria-hidden="true"
                />
                <span className="hidden xl:inline">חיפוש...</span>
              </button>
            )}

            <Link
              href="/muchicard?join=1"
              scroll={pathname !== "/muchicard"}
              className="hidden lg:inline-flex h-10 shrink-0 whitespace-nowrap items-center gap-1.5 rounded-lg bg-vip-surface px-4 text-sm font-bold text-vip-gold hover:opacity-95 transition-opacity focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
            >
              <CreditCard className="h-3.5 w-3.5" aria-hidden="true" />
              <span>הצטרפות למוצ׳יקארד</span>
            </Link>

            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              aria-expanded={mobileMenuOpen}
              aria-haspopup="dialog"
              aria-label="פתיחת תפריט ניווט"
              className="inline-flex lg:hidden h-11 w-11 items-center justify-center rounded-lg border border-card-edge bg-muted/60 text-heading hover:bg-surface transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
            >
              <Menu className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>

      <MobileMenuDrawer
        open={mobileMenuOpen}
        onClose={() => setMobileMenuOpen(false)}
      />
    </>
  );
}
