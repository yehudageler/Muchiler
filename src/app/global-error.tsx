"use client";

import * as React from "react";
import { AlertTriangle, RotateCcw } from "lucide-react";
import "./globals.css";

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  React.useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <html lang="he" dir="rtl">
      <body className="font-sans antialiased min-h-dvh bg-background text-foreground flex items-center justify-center px-4 py-12">
        <div className="w-full max-w-md space-y-6 text-center">
          <div className="mx-auto inline-flex h-16 w-16 items-center justify-center rounded-xl bg-danger-soft text-danger">
            <AlertTriangle className="h-8 w-8" aria-hidden="true" />
          </div>

          <div className="space-y-2">
            <h1 className="font-heading text-2xl font-extrabold text-foreground sm:text-3xl text-balance">
              אירעה שגיאה בלתי צפויה
            </h1>
            <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
              לא הצלחנו לטעון את האתר כרגע. אפשר לנסות שוב או לחזור לדף הבית.
            </p>
          </div>

          <div className="flex flex-col gap-2.5 sm:flex-row sm:justify-center">
            <button
              type="button"
              onClick={reset}
              className="inline-flex h-11 w-full sm:w-auto items-center justify-center gap-2 rounded-lg bg-primary px-6 text-sm font-extrabold text-primary-foreground transition-colors hover:bg-primary-hover cursor-pointer"
            >
              <RotateCcw className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>נסו שוב</span>
            </button>
            {/* eslint-disable-next-line @next/next/no-html-link-for-pages -- root layout/router may have failed */}
            <a
              href="/"
              className="inline-flex h-11 w-full sm:w-auto items-center justify-center rounded-lg border border-border bg-card px-6 text-sm font-bold text-foreground transition-colors hover:bg-muted"
            >
              חזרה לדף הבית
            </a>
          </div>
        </div>
      </body>
    </html>
  );
}
