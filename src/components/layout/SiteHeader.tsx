"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence } from "motion/react";
import * as m from "motion/react-m";
import { ChevronDown, CreditCard, Search } from "lucide-react";
import type { QuickSearchItem } from "@/types/muchiler";
import { EASE_OUT } from "@/components/motion/MotionPrimitives";
import { QuickSearchModal } from "@/components/layout/QuickSearchModal";

type DropdownId =
  | "countries"
  | "muchicard"
  | "before-flight"
  | "on-the-road"
  | "community";

interface DropdownGroup {
  heading?: string;
  links: { href: string; label: string }[];
}

interface PillarConfig {
  id: DropdownId;
  label: string;
  href: string;
  matchPrefix: string;
  groups: DropdownGroup[];
  footerLink?: { href: string; label: string };
}

const PILLARS: PillarConfig[] = [
  {
    id: "countries",
    label: "מדינות",
    href: "/countries",
    matchPrefix: "/countries",
    groups: [
      {
        heading: "דרום אמריקה",
        links: [
          { href: "/countries/peru", label: "פרו" },
          { href: "/countries/brazil", label: "ברזיל" },
          { href: "/countries/argentina", label: "ארגנטינה" },
          { href: "/countries/colombia", label: "קולומביה" },
        ],
      },
      {
        heading: "מרכז אמריקה",
        links: [
          { href: "/countries/mexico", label: "מקסיקו" },
          { href: "/countries/nicaragua", label: "ניקרגואה" },
        ],
      },
    ],
    footerLink: { href: "/countries", label: "לכל 27 המדינות" },
  },
  {
    id: "muchicard",
    label: "מוצ׳יקארד",
    href: "/muchicard",
    matchPrefix: "/muchicard",
    groups: [
      {
        links: [
          { href: "/muchicard", label: "כל ההנחות" },
          { href: "/muchicard/peru", label: "פרו" },
          { href: "/muchicard/brazil", label: "ברזיל" },
          { href: "/muchicard/argentina", label: "ארגנטינה" },
          { href: "/muchicard/colombia", label: "קולומביה" },
          { href: "/muchicard?renew=1", label: "הארכת תוקף" },
        ],
      },
    ],
  },
  {
    id: "before-flight",
    label: "לפני הטיסה",
    href: "/tools#before-flight",
    matchPrefix: "/tools#before-flight",
    groups: [
      {
        links: [
          { href: "/tools#travel-insurance", label: "ביטוח נסיעות" },
          { href: "/tools#max-card", label: "Max 1%" },
          { href: "/tools#flyout", label: "FlyOut" },
          { href: "/tools#esim", label: "eSIM" },
          { href: "/tools#magnus", label: "Magnus" },
        ],
      },
    ],
  },
  {
    id: "on-the-road",
    label: "בשטח",
    href: "/tools#on-the-road",
    matchPrefix: "/tools#on-the-road",
    groups: [
      {
        links: [
          { href: "/tools#muchibus", label: "MuchiBus" },
          { href: "/tools#booking", label: "Booking & Entrada" },
          { href: "/tools#doctor-insurance", label: "רופא עד ההוסטל" },
          { href: "/tools#currency-calculator", label: "מחשבון מט״ח" },
        ],
      },
    ],
  },
  {
    id: "community",
    label: "קהילה",
    href: "/tools#community",
    matchPrefix: "/tools#community",
    groups: [
      {
        links: [
          { href: "/tools#whatsapp", label: "קבוצות וואטסאפ ופייסבוק" },
          { href: "/tools#updates", label: "מבזקי שטח" },
          { href: "/tools#contact", label: "אודות וצור קשר" },
        ],
      },
    ],
  },
];

const ON_THE_ROAD_HASHES = new Set([
  "#on-the-road",
  "#muchibus",
  "#booking",
  "#entrada",
  "#doctor-insurance",
  "#currency-calculator",
]);

const COMMUNITY_HASHES = new Set([
  "#community",
  "#whatsapp",
  "#updates",
  "#contact",
]);

function resolveToolsPillar(
  hash: string
): "before-flight" | "on-the-road" | "community" {
  const normalized = hash.toLowerCase();
  if (COMMUNITY_HASHES.has(normalized)) return "community";
  if (ON_THE_ROAD_HASHES.has(normalized)) return "on-the-road";
  return "before-flight";
}

let hashListeners: Array<() => void> = [];
let pendingHashOverride: string | null = null;
let overrideResetTimer: ReturnType<typeof setTimeout> | null = null;

function emitHashChange() {
  for (const listener of hashListeners) {
    listener();
  }
}

function setOptimisticHash(nextHash: string | null) {
  pendingHashOverride = nextHash;
  if (overrideResetTimer) {
    clearTimeout(overrideResetTimer);
    overrideResetTimer = null;
  }
  emitHashChange();
  if (nextHash !== null) {
    overrideResetTimer = setTimeout(() => {
      pendingHashOverride = null;
      overrideResetTimer = null;
      emitHashChange();
    }, 200);
  }
}

function subscribeHash(callback: () => void) {
  hashListeners.push(callback);
  const onNativeHashChange = () => {
    pendingHashOverride = null;
    callback();
  };
  window.addEventListener("hashchange", onNativeHashChange);
  window.addEventListener("popstate", onNativeHashChange);
  return () => {
    hashListeners = hashListeners.filter((listener) => listener !== callback);
    window.removeEventListener("hashchange", onNativeHashChange);
    window.removeEventListener("popstate", onNativeHashChange);
  };
}

function getHashSnapshot() {
  if (pendingHashOverride !== null) return pendingHashOverride;
  return typeof window !== "undefined" ? window.location.hash : "";
}

function getHashServerSnapshot() {
  return "";
}

interface SiteHeaderProps {
  searchItems: QuickSearchItem[];
}

export function SiteHeader({ searchItems }: SiteHeaderProps) {
  const pathname = usePathname();
  const currentHash = React.useSyncExternalStore(
    subscribeHash,
    getHashSnapshot,
    getHashServerSnapshot
  );
  const [searchOpen, setSearchOpen] = React.useState(false);
  const [scrolled, setScrolled] = React.useState(false);
  const [openState, setOpenState] = React.useState<{
    menu: DropdownId;
    path: string;
  } | null>(null);
  const openMenu = openState?.path === pathname ? openState.menu : null;
  const setOpenMenu = React.useCallback(
    (
      next:
        | DropdownId
        | null
        | ((prev: DropdownId | null) => DropdownId | null)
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

  const navRef = React.useRef<HTMLElement>(null);
  const closeTimeoutRef = React.useRef<ReturnType<typeof setTimeout> | null>(
    null
  );
  const triggerRefs = React.useRef<
    Partial<Record<DropdownId, HTMLButtonElement | null>>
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
    return () => {
      if (closeTimeoutRef.current) {
        clearTimeout(closeTimeoutRef.current);
      }
    };
  }, []);

  React.useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setSearchOpen((prev) => !prev);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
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

  const handleMouseEnter = (id: DropdownId) => {
    clearHoverTimeout();
    setOpenMenu(id);
  };

  const handleMouseLeave = () => {
    clearHoverTimeout();
    closeTimeoutRef.current = setTimeout(() => {
      setOpenMenu(null);
    }, 120);
  };

  const handleDropdownLinkClick = (href: string) => {
    setOpenMenu(null);
    const hashIndex = href.indexOf("#");
    setOptimisticHash(hashIndex !== -1 ? href.slice(hashIndex) : null);
  };

  const activeToolsPillar = pathname.startsWith("/tools")
    ? resolveToolsPillar(currentHash)
    : null;

  const isHomeTop = pathname === "/" && !scrolled;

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
              className="h-9 sm:h-10.5 w-auto"
            />
          </Link>

          <nav
            ref={navRef}
            aria-label="ניווט ראשי"
            className="hidden md:flex items-center gap-0.5"
          >
            {PILLARS.map((pillar) => {
              const isOpen = openMenu === pillar.id;
              const isActive = pillar.matchPrefix.startsWith("/tools")
                ? activeToolsPillar === pillar.id
                : pathname.startsWith(pillar.matchPrefix);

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
                      onClick={() => handleDropdownLinkClick(pillar.href)}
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
                            <div key={group.heading ?? idx}>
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
                                      onClick={() =>
                                        handleDropdownLinkClick(link.href)
                                      }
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
                              onClick={() =>
                                handleDropdownLinkClick(pillar.footerLink!.href)
                              }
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
              onClick={() => setSearchOpen(true)}
              aria-label="חיפוש מהיר באתר"
              className="inline-flex h-11 w-11 justify-center md:h-10 md:w-auto md:px-3 items-center gap-2.5 rounded-lg border border-border bg-muted/70 text-sm font-medium text-muted-foreground hover:bg-muted hover:text-foreground transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
            >
              <Search
                className="h-4 w-4 shrink-0 text-primary"
                aria-hidden="true"
              />
              <span className="hidden md:inline">חיפוש יעד או הטבה...</span>
              <kbd
                dir="ltr"
                className="hidden lg:inline-flex ms-1 rounded border border-border bg-card px-1.5 py-0.5 text-xs font-sans font-semibold tabular-nums text-muted-foreground"
              >
                ⌘K
              </kbd>
            </button>

            <Link
              href="/muchicard?join=1"
              className="hidden md:inline-flex h-10 items-center gap-1.5 rounded-lg bg-vip-surface px-4 text-sm font-bold text-vip-gold hover:opacity-95 transition-opacity focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
            >
              <CreditCard className="h-3.5 w-3.5" aria-hidden="true" />
              <span>הצטרפות למועדון</span>
            </Link>
          </div>
        </div>
      </header>

      {searchOpen && (
        <QuickSearchModal
          open={searchOpen}
          onClose={() => setSearchOpen(false)}
          items={searchItems}
        />
      )}
    </>
  );
}
