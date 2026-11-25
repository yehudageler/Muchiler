"use client";

import * as React from "react";
import { Palette } from "lucide-react";
import type { ThemePalette } from "@/types/muchiler";

const THEMES: { id: ThemePalette; label: string; dotClass: string }[] = [
  {
    id: "ocean-sunset",
    label: "אבולוציית מוצ׳ילר (כחול ושקיעה)",
    dotClass: "bg-[#135d94] ring-2 ring-[#d97706]",
  },
  {
    id: "andes-jungle",
    label: "אנדים וג׳ונגל (ירוק וטרקוטה)",
    dotClass: "bg-[#14532d] ring-2 ring-[#c2410c]",
  },
  {
    id: "classic-blue",
    label: "כחול מוצ׳ילר קלאסי ונקי",
    dotClass: "bg-[#1d84c7] ring-2 ring-sky-300",
  },
];

export function ThemeSwitcher() {
  const [theme, setTheme] = React.useState<ThemePalette>("ocean-sunset");
  const [menuOpen, setMenuOpen] = React.useState(false);
  const wrapperRef = React.useRef<HTMLDivElement>(null);

  React.useEffect(() => {
    const saved = localStorage.getItem("muchiler_theme") as ThemePalette | null;
    if (saved && THEMES.some((t) => t.id === saved)) {
      setTheme(saved);
      document.documentElement.setAttribute("data-theme", saved);
    }
  }, []);

  React.useEffect(() => {
    const onOutside = (e: MouseEvent) => {
      if (
        wrapperRef.current &&
        !wrapperRef.current.contains(e.target as Node)
      ) {
        setMenuOpen(false);
      }
    };
    if (menuOpen) {
      document.addEventListener("mousedown", onOutside);
    }
    return () => document.removeEventListener("mousedown", onOutside);
  }, [menuOpen]);

  const selectTheme = (next: ThemePalette) => {
    setTheme(next);
    document.documentElement.setAttribute("data-theme", next);
    localStorage.setItem("muchiler_theme", next);
    setMenuOpen(false);
  };

  return (
    <div ref={wrapperRef} className="relative">
      <button
        type="button"
        onClick={() => setMenuOpen((prev) => !prev)}
        aria-expanded={menuOpen}
        aria-label="החלפת ערכת צבעים חיה"
        title="החלפת ערכת צבעים"
        className="inline-flex h-9 items-center gap-1.5 rounded-xl border border-border bg-card px-2.5 text-xs font-semibold text-foreground hover:bg-muted transition cursor-pointer"
      >
        <Palette className="h-4 w-4 text-primary" aria-hidden="true" />
        <span className="hidden sm:inline">צבעים</span>
      </button>

      {menuOpen && (
        <div className="absolute end-0 top-full z-50 mt-2 w-64 rounded-2xl border border-border bg-card p-2 shadow-xl">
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
