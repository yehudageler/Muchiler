"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import Script from "next/script";

declare global {
  interface Window {
    clarity?: (...args: unknown[]) => void;
  }
}

interface PocAnalyticsProps {
  clarityId: string;
}

export function PocAnalytics({ clarityId }: PocAnalyticsProps) {
  const pathname = usePathname();
  const isAdminRoute =
    pathname === "/admin" || (pathname?.startsWith("/admin/") ?? false);

  useEffect(() => {
    if (
      isAdminRoute &&
      typeof window !== "undefined" &&
      typeof window.clarity === "function"
    ) {
      window.clarity("stop");
    }
  }, [isAdminRoute]);

  if (isAdminRoute || !/^[a-zA-Z0-9]+$/.test(clarityId)) {
    return null;
  }

  return (
    <Script id="microsoft-clarity" strategy="afterInteractive">
      {`(function(c,l,a,r,i,t,y){c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);})(window,document,"clarity","script",${JSON.stringify(clarityId)});`}
    </Script>
  );
}
