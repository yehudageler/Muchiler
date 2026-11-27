"use client";

import * as React from "react";
import { Palette } from "lucide-react";
import type { ThemePalette } from "@/types/muchiler";

const THEMES: {
  id: ThemePalette;
  label: string;
  dotClass: string;
  metaColor: string;
}[] = [
  {
    id: "ocean-sunset",
    label: "אבולוציית מוצ׳ילר (כחול ושקיעה)",
    dotClass: "bg-[#135d94] ring-2 ring-[#d97706]",
    metaColor: "#135d94",
  },
  {
    id: "andes-jungle",
    label: "אנדים וג׳ונגל (ירוק וטרקוטה)",
    dotClass: "bg-[#14532d] ring-2 ring-[#c2410c]",
    metaColor: "#14532d",
  },
  {
    id: "classic-blue",
    label: "כחול מוצ׳ילר קלאסי ונקי",
    dotClass: "bg-[#1d84c7] ring-2 ring-sky-300",
    metaColor: "#1d84c7",
  },
];

const THEME_EVENT = "muchiler-theme-change";

function subscribeTheme(callback: () => void) {
  window.addEventListener(THEME_EVENT, callback);
  window.addEventListener("storage", callback);
  return () => {
    window.removeEventListener(THEME_EVENT, callback);
    window.removeEventListener("storage", callback);
  };
}

function getThemeSnapshot(): ThemePalette {
  try {
    const attr = document.documentElement.getAttribute("data-theme");
    if (attr && THEMES.some((t) => t.id === attr)) {
      return attr as ThemePalette;
    }
    const saved = localStorage.getItem("muchiler_theme");
    if (saved && THEMES.some((t) => t.id === saved)) {
      return saved as ThemePalette;
    }
  } catch {
    // Ignore storage access errors in private browsing or strict WebViews
  }
  return "ocean-sunset";
}

function getServerThemeSnapshot(): ThemePalette {
  return "ocean-sunset";
}

interface ThemeSwitcherProps {
  direction?: "up" | "down";
  align?: "start" | "end" | "responsive";
}

export function ThemeSwitcher({
  direction = "up",
  align = "start",
}: ThemeSwitcherProps) {
  const theme = React.useSyncExternalStore(
    subscribeTheme,
    getThemeSnapshot,
    getServerThemeSnapshot
  );
  const [menuOpen, setMenuOpen] = React.useState(false);
  const wrapperRef = React.useRef<HTMLDivElement>(null);

  React.useEffect(() => {
    if (!menuOpen) return;
    const onOutside = (e: MouseEvent) => {
      if (
        wrapperRef.current &&
        !wrapperRef.current.contains(e.target as Node)
      ) {
        setMenuOpen(false);
      }
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMenuOpen(false);
      }
    };
    document.addEventListener("mousedown", onOutside);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("mousedown", onOutside);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [menuOpen]);

  const selectTheme = (next: ThemePalette) => {
    document.documentElement.setAttribute("data-theme", next);
    const meta = document.querySelector('meta[name="theme-color"]');
    const match = THEMES.find((t) => t.id === next);
    if (meta && match) {
      meta.setAttribute("content", match.metaColor);
    }
    try {
      localStorage.setItem("muchiler_theme", next);
    } catch {
      // Ignore storage access errors in private browsing or strict WebViews
    }
    window.dispatchEvent(new Event(THEME_EVENT));
    setMenuOpen(false);
  };

  const verticalClass =
    direction === "up" ? "bottom-full mb-2" : "top-full mt-2";
  const horizontalClass =
    align === "responsive"
      ? "start-0 sm:start-auto sm:end-0"
      : align === "end"
        ? "end-0"
        : "start-0";

  return (
    <div ref={wrapperRef} className="relative">
      <button
        type="button"
        onClick={() => setMenuOpen((prev) => !prev)}
        aria-expanded={menuOpen}
        aria-haspopup="menu"
        aria-label="החלפת ערכת צבעים חיה"
        title="החלפת ערכת צבעים"
        className="inline-flex h-8 items-center gap-1.5 rounded-lg border border-border bg-card px-2.5 text-xs font-medium text-muted-foreground hover:bg-muted hover:text-foreground transition cursor-pointer"
      >
        <Palette className="h-3.5 w-3.5 text-primary" aria-hidden="true" />
        <span>ערכת צבעים</span>
      </button>

      {menuOpen && (
        <div
          role="menu"
          className={`absolute ${horizontalClass} ${verticalClass} z-50 w-64 rounded-2xl border border-border bg-card p-2 shadow-xl`}
        >
          <div className="px-2.5 py-1.5 text-[11px] font-bold text-muted-foreground">
            בחר ערכת צבעים חיה להשוואה:
          </div>
          <div className="space-y-1">
            {THEMES.map((item) => {
              const active = theme === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="menuitemradio"
                  aria-checked={active}
                  onClick={() => selectTheme(item.id)}
                  className={`flex w-full items-center gap-2.5 rounded-xl px-2.5 py-2 text-start text-xs transition cursor-pointer ${
                    active
                      ? "bg-primary-soft font-bold text-primary-soft-foreground"
                      : "text-foreground hover:bg-muted"
                  }`}
                >
                  <span
                    className={`h-3.5 w-3.5 shrink-0 rounded-full ${item.dotClass}`}
                    aria-hidden="true"
                  />
                  <span className="flex-1">{item.label}</span>
                  {active && <span aria-hidden="true">✓</span>}
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
