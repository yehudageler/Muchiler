import { NextResponse, type NextRequest } from "next/server";
import redirectsData from "@/data/redirects.json";

const REDIRECT_MAP: Record<string, string> = redirectsData;
const ALLOW_INDEXING = process.env.ALLOW_INDEXING === "true";

function nextResponseWithRobotsHeader(forceNoIndex = false) {
  const response = NextResponse.next();
  if (!ALLOW_INDEXING || forceNoIndex) {
    response.headers.set("X-Robots-Tag", "noindex, nofollow");
  }
  return response;
}

const COUNTRY_SLUG_ALIASES: Record<string, string> = {
  costarica: "costa-rica",
  dominicanrepublic: "dominican-republic",
  elsalvador: "el-salvador",
  puertorico: "puerto-rico",
};

const LIVE_MUCHICARD_COUNTRIES = new Set([
  "peru",
  "colombia",
  "argentina",
  "brazil",
  "mexico",
  "nicaragua",
  "chile",
]);

/** Normalize pathname to lowercase with a single leading slash and no trailing slash (preserving "/"). */
function normalizePathname(pathname: string): string {
  const collapsed = pathname.replace(/^\/+/, "/");
  if (collapsed === "/") return "/";
  return collapsed.toLowerCase().replace(/\/+$/, "") || "/";
}

function resolveCountrySlug(rawSlug: string): string {
  return COUNTRY_SLUG_ALIASES[rawSlug] ?? rawSlug;
}

/** Match legacy Joomla multi-segment and wildcard patterns migrated from next.config.ts. */
function resolvePatternRedirect(normalizedPath: string): string | null {
  const muchicardRegionalMatch = normalizedPath.match(
    /^\/muchicard-(?:sa|ca)\/([^/]+)\.html$/,
  );
  if (muchicardRegionalMatch) {
    const countrySlug = resolveCountrySlug(muchicardRegionalMatch[1]);
    return LIVE_MUCHICARD_COUNTRIES.has(countrySlug)
      ? `/muchicard/${countrySlug}`
      : "/muchicard";
  }

  if (/^\/muchicard-il\/[^/]+\.html$/.test(normalizedPath)) {
    return "/tools";
  }

  const extraMatch = normalizedPath.match(/^\/extra\/([^/]+)\.html$/);
  if (extraMatch) {
    return `/countries/${resolveCountrySlug(extraMatch[1])}`;
  }

  if (/^\/brazil\/carnival(?:\/.*)?$/.test(normalizedPath)) {
    return "/countries/brazil#carnival";
  }

  if (/^\/peru\/[^/]+(?:\/[^/]+)?$/.test(normalizedPath)) {
    return "/countries/peru";
  }

  if (/^\/general\/[^/]+$/.test(normalizedPath)) {
    return "/community";
  }

  return null;
}

export function proxy(request: NextRequest) {
  const normalizedPath = normalizePathname(request.nextUrl.pathname);

  // Exclude /admin from Joomla redirect lookups; keep admin strictly noindex.
  if (normalizedPath === "/admin" || normalizedPath.startsWith("/admin/")) {
    return nextResponseWithRobotsHeader(true);
  }

  const destination = Object.hasOwn(REDIRECT_MAP, normalizedPath)
    ? REDIRECT_MAP[normalizedPath]
    : resolvePatternRedirect(normalizedPath);

  if (!destination) {
    if (request.nextUrl.pathname.length > 1 && request.nextUrl.pathname.endsWith("/")) {
      const cleanPathname =
        request.nextUrl.pathname.replace(/^\/+/, "/").replace(/\/+$/, "") || "/";
      const canonicalUrl = new URL(cleanPathname, request.nextUrl.origin);
      canonicalUrl.search = request.nextUrl.search;
      if (canonicalUrl.origin !== request.nextUrl.origin) {
        return nextResponseWithRobotsHeader();
      }
      return NextResponse.redirect(canonicalUrl, 301);
    }
    return nextResponseWithRobotsHeader();
  }

  const targetUrl = new URL(destination, request.nextUrl.origin);
  if (targetUrl.origin !== request.nextUrl.origin) {
    return nextResponseWithRobotsHeader();
  }

  // Preserve incoming tracking/query parameters without overwriting destination defaults.
  for (const [key, value] of request.nextUrl.searchParams.entries()) {
    if (!targetUrl.searchParams.has(key)) {
      targetUrl.searchParams.append(key, value);
    }
  }

  if (
    targetUrl.pathname === request.nextUrl.pathname &&
    targetUrl.search === request.nextUrl.search
  ) {
    return nextResponseWithRobotsHeader();
  }

  return NextResponse.redirect(targetUrl, 301);
}

export const config = {
  matcher: [
    "/((?!api|_next/static|_next/image|favicon\\.ico|sitemap\\.xml|robots\\.txt|.*\\.(?:png|jpg|jpeg|webp|avif|svg|ico|css|js|woff|woff2|ttf|map)$).*)",
  ],
};
