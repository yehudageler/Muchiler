"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence } from "motion/react";
import * as m from "motion/react-m";
import { ChevronDown, CreditCard, Menu, Search } from "lucide-react";
import { NAV_PILLARS, type NavPillarId } from "@/data/navigation";
import { EASE_OUT } from "@/components/motion/MotionPrimitives";
import { useSearch } from "@/components/search/SearchProvider";
import { MobileMenuDrawer } from "@/components/layout/MobileMenuDrawer";

export function SiteHeader() {
  const pathname = usePathname();
  const { openSearch, prefetchSearchIndex } = useSearch();
  const [scrolled, setScrolled] = React.useState(false);
  const [heroSearchVisible, setHeroSearchVisible] = React.useState(true);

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
    const target = document.getElementById("hero-search-trigger");
    if (!target || typeof IntersectionObserver === "undefined") {
      const rafId = requestAnimationFrame(() => setHeroSearchVisible(false));
      return () => cancelAnimationFrame(rafId);
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        setHeroSearchVisible(entry.isIntersecting);
      },
      { rootMargin: "-64px 0px 0px 0px", threshold: 0 }
    );

    observer.observe(target);
    return () => observer.disconnect();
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
  const showHeaderSearch = pathname !== "/" || !heroSearchVisible;

  return (
    <>
      <header
        className={
          isHomeTop
            ? "sticky top-0 z-40 border-b border-transparent bg-white/75 backdrop-blur-md transition-[background-color,border-color,box-shadow] duration-200"
            : "sticky top-0 z-40 border-b border-border bg-white/95 backdrop-blur transition-[background-color,border-color,box-shadow] duration-200"
        }
      >
        <div className="mx-auto flex h-14 max-w-6xl items-center justify-between gap-3 px-4 sm:h-16 sm:px-6">
          <Link
            href="/"
            className="inline-flex shrink-0 items-center rounded-lg py-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/images/muchiler-logo.webp"
              alt="מוצ׳ילר"
              width={254}
              height={126}
              fetchPriority="low"
              decoding="async"
              className="h-11 sm:h-[50px] w-auto"
            />
          </Link>

          <nav
            ref={navRef}
            aria-label="ניווט ראשי"
            className="hidden md:flex items-center gap-0.5"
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
                      isActive || isOpen
                        ? "bg-primary-soft font-semibold text-primary-soft-foreground"
                        : "font-medium text-muted-foreground hover:bg-muted hover:text-foreground"
                    }`}
                  >
                    <Link
                      href={pillar.href}
                      onClick={() => setOpenMenu(null)}
                      className="inline-flex min-h-9 items-center rounded-s-lg py-2 ps-3 pe-1 text-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                    >
                      {pillar.label}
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
                        className="absolute start-0 top-full z-50 mt-1.5 min-w-56 rounded-xl border border-border bg-card p-2 shadow-lg"
                      >
                        <div className="space-y-2.5">
                          {pillar.groups.map((group, idx) => (
                            <div
                              key={group.heading ?? idx}
                              className={
                                pillar.groups.length > 1 && idx > 0
                                  ? "border-t border-border pt-2.5"
                                  : undefined
                              }
                            >
                              {group.heading && (
                                <div className="px-2.5 py-1 text-xs font-semibold text-muted-foreground">
                                  {group.heading}
                                </div>
                              )}
                              <ul className="space-y-0.5">
                                {group.links.map((link) => (
                                  <li key={`${link.href}-${link.label}`}>
                                    <Link
                                      href={link.href}
                                      onClick={() => setOpenMenu(null)}
                                      className="block rounded-lg px-2.5 py-1.5 text-sm font-medium text-foreground hover:bg-muted hover:text-primary transition-colors"
                                    >
                                      {link.label}
                                    </Link>
                                  </li>
                                ))}
                              </ul>
                            </div>
                          ))}
                        </div>

                        {pillar.footerLink && (
                          <div className="mt-2 border-t border-border pt-2">
                            <Link
                              href={pillar.footerLink.href}
                              onClick={() => setOpenMenu(null)}
                              className="block rounded-lg bg-primary-soft px-2.5 py-1.5 text-center text-xs font-semibold text-primary-soft-foreground hover:opacity-90 transition-opacity"
                            >
                              {pillar.footerLink.label}
                            </Link>
                          </div>
                        )}
                      </m.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </nav>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={openSearch}
              onMouseEnter={prefetchSearchIndex}
              onPointerDown={prefetchSearchIndex}
              aria-label="חיפוש מהיר באתר"
              aria-hidden={!showHeaderSearch}
              tabIndex={showHeaderSearch ? undefined : -1}
              className={`inline-flex h-11 w-11 justify-center md:h-10 md:w-auto md:px-3 items-center gap-2.5 whitespace-nowrap rounded-lg border border-border bg-muted/70 text-sm font-medium text-muted-foreground hover:bg-muted hover:text-foreground transition-[opacity,transform,background-color,color] duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary ${
                showHeaderSearch
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-1 pointer-events-none"
              }`}
            >
              <Search
                className="h-4 w-4 shrink-0 text-primary"
                aria-hidden="true"
              />
              <span className="hidden xl:inline">חיפוש יעד או הטבה...</span>
              <span className="hidden md:inline xl:hidden">חיפוש...</span>
            </button>

            {!pathname.startsWith("/muchicard") && (
              <Link
                href="/muchicard?join=1"
                className="hidden md:inline-flex h-10 items-center gap-1.5 rounded-lg bg-vip-surface px-4 text-sm font-bold text-vip-gold hover:opacity-95 transition-opacity focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
              >
                <CreditCard className="h-3.5 w-3.5" aria-hidden="true" />
                <span>הצטרפות למוצ׳יקארד</span>
              </Link>
            )}

            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              aria-expanded={mobileMenuOpen}
              aria-haspopup="dialog"
              aria-label="פתיחת תפריט ניווט"
              className="inline-flex md:hidden h-11 w-11 items-center justify-center rounded-lg border border-border bg-muted/70 text-foreground hover:bg-muted transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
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
