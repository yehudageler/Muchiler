"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Compass, CreditCard, Globe2, Home, Wrench } from "lucide-react";

const TABS = [
  { href: "/", label: "ראשי", icon: Home },
  { href: "/countries", label: "מדינות", icon: Globe2 },
  { href: "/muchicard", label: "מוצ׳יקארד", icon: CreditCard },
  { href: "/tools", label: "כלים", icon: Wrench },
  { href: "/countries/peru", label: "מדריך פרו", icon: Compass },
];

export function BottomNav() {
  const pathname = usePathname();

  return (
    <nav
      aria-label="ניווט מובייל תחתון"
      className="fixed inset-x-0 bottom-0 z-40 border-t border-border bg-card/95 backdrop-blur md:hidden"
    >
      <ul className="mx-auto grid max-w-lg grid-cols-5 px-1 py-1.5">
        {TABS.map((tab) => {
          const Icon = tab.icon;
          const isActive =
            tab.href === "/"
              ? pathname === "/"
              : tab.href === "/countries"
              ? pathname === "/countries"
              : pathname.startsWith(tab.href);

          return (
            <li key={tab.href} className="flex justify-center">
              <Link
                href={tab.href}
                aria-current={isActive ? "page" : undefined}
                className={`relative flex w-full flex-col items-center justify-center gap-0.5 rounded-xl py-1 text-[11px] transition ${
                  isActive
                    ? "bg-primary-soft font-extrabold text-primary-soft-foreground"
                    : "font-medium text-muted-foreground hover:text-foreground"
                }`}
              >
                {isActive && (
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-4 top-0 h-0.5 rounded-full bg-primary"
                  />
                )}
                <Icon className="h-4 w-4" aria-hidden="true" />
                <span>{tab.label}</span>
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
