#!/usr/bin/env node
/**
 * Automated Pre-Deploy SEO, SSR, Accessibility & Redirect Audit Script
 * Zero dependencies — works with Node.js 18+
 *
 * Usage:
 *   node scripts/audit-site.mjs --url=https://muchiler.vercel.app
 *   node scripts/audit-site.mjs --url=https://www.muchiler.co.il --expect-indexable
 *
 * Add to package.json:
 *   "audit:seo": "node scripts/audit-site.mjs --url=http://localhost:3000"
 *   "audit:prod": "node scripts/audit-site.mjs --url=https://www.muchiler.co.il --expect-indexable"
 */

import fs from "node:fs";
import path from "node:path";

const args = Object.fromEntries(
  process.argv.slice(2).map((a) => {
    const [k, v] = a.replace(/^--/, "").split("=");
    return [k, v ?? true];
  })
);

const BASE_URL = String(args.url || process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000").replace(/\/$/, "");
const EXPECTED_HOST = String(args["expected-host"] || new URL(BASE_URL).host);
const EXPECT_INDEXABLE = Boolean(args["expect-indexable"]);
const BRAND_NAME = String(args.brand || "מוצ׳ילר");
const REDIRECTS_FILE = String(args.redirects || "src/data/redirects.json");

// Edit this list per project
const ROUTES = [
  { path: "/", minMainText: 500, requireH1: true },
  { path: "/countries", minMainText: 400, requireH1: true },
  { path: "/countries/peru", minMainText: 1500, requireH1: true },
  { path: "/countries/brazil", minMainText: 400, requireH1: true },
  { path: "/muchicard", minMainText: 400, requireH1: true },
  { path: "/muchicard/peru", minMainText: 400, requireH1: true },
  { path: "/tools", minMainText: 500, requireH1: true },
  { path: "/community", minMainText: 500, requireH1: true },
  { path: "/accessibility", minMainText: 400, requireH1: true },
  { path: "/privacy", minMainText: 400, requireH1: true },
  { path: "/about", minMainText: 400, requireH1: true },
];

const errors = [];
const warnings = [];

const fail = (route, msg) => errors.push(`[FAIL] ${route} -> ${msg}`);
const warn = (route, msg) => warnings.push(`[WARN] ${route} -> ${msg}`);

function stripTags(html) {
  return html
    .replace(/<(script|style|svg)[^>]*>[\s\S]*?<\/\1>/gi, " ")
    .replace(/<[^>]+>/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

async function auditPage(routeCfg) {
  const url = `${BASE_URL}${routeCfg.path}`;
  let res;
  try {
    res = await fetch(url, { redirect: "manual" });
  } catch (err) {
    fail(routeCfg.path, `Fetch failed: ${err.message}`);
    return;
  }

  if (res.status !== 200) {
    fail(routeCfg.path, `Expected HTTP 200, got ${res.status}`);
    return;
  }

  const html = await res.text();
  const expectedHost = EXPECTED_HOST;

  // 1. RTL & lang check
  const htmlTag = html.match(/<html[^>]*>/i)?.[0] || "";
  if (!/dir=["']rtl["']/i.test(htmlTag) || !/lang=["']he["']/i.test(htmlTag)) {
    fail(routeCfg.path, `Missing lang="he" or dir="rtl" on <html>`);
  }

  // 2. Title & duplicate brand suffix check
  const title = html.match(/<title[^>]*>([\s\S]*?)<\/title>/i)?.[1]?.trim() || "";
  if (!title) {
    fail(routeCfg.path, "Missing <title>");
  } else {
    const escapedBrand = BRAND_NAME.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    const dupRegex = new RegExp(`${escapedBrand}\\s*[|\\-–—]\\s*${escapedBrand}`);
    if (dupRegex.test(title)) {
      fail(routeCfg.path, `Duplicate brand in <title>: "${title}"`);
    }
  }

  // 3. Canonical & og:image domain consistency
  const canonical = html.match(/<link[^>]*rel=["']canonical["'][^>]*href=["']([^"']+)["']/i)?.[1];
  if (canonical) {
    try {
      const cHost = new URL(canonical).host;
      if (cHost !== expectedHost) {
        fail(routeCfg.path, `Canonical domain mismatch: ${canonical} (expected host: ${expectedHost})`);
      }
    } catch {
      fail(routeCfg.path, `Invalid canonical URL: ${canonical}`);
    }
  } else {
    warn(routeCfg.path, "Missing <link rel='canonical'>");
  }

  const ogImg = html.match(/<meta[^>]*property=["']og:image["'][^>]*content=["']([^"']+)["']/i)?.[1];
  if (ogImg) {
    try {
      const ogHost = new URL(ogImg).host;
      if (ogHost !== expectedHost) {
        fail(routeCfg.path, `og:image points to wrong host: ${ogImg} (expected: ${expectedHost})`);
      }
    } catch {
      warn(routeCfg.path, `Non-absolute og:image URL: ${ogImg}`);
    }
  }

  // 4. Indexing / noindex sanity check
  const metaRobots = html.match(/<meta[^>]*name=["']robots["'][^>]*content=["']([^"']+)["']/i)?.[1] || "";
  const xRobots = res.headers.get("x-robots-tag") || "";
  const isNoindex = /noindex/i.test(metaRobots) || /noindex/i.test(xRobots);

  if (EXPECT_INDEXABLE && isNoindex) {
    fail(routeCfg.path, `PRODUCTION BLOCKED: page still has noindex (meta="${metaRobots}", header="${xRobots}")`);
  }
  if (!EXPECT_INDEXABLE && !isNoindex) {
    warn(routeCfg.path, "Staging/POC page is missing noindex protection");
  }

  // 5. SSR H1 & heading order check
  const headings = [...html.matchAll(/<(h[1-6])[^>]*>([\s\S]*?)<\/\1>/gi)].map((m) => ({
    tag: m[1].toLowerCase(),
    text: stripTags(m[2]),
  }));
  const h1s = headings.filter((h) => h.tag === "h1");

  if (routeCfg.requireH1 && h1s.length === 0) {
    fail(routeCfg.path, "Missing <h1> in SSR HTML (check if wrapped in <Suspense> or client-only)");
  } else if (h1s.length > 1) {
    warn(routeCfg.path, `Multiple <h1> tags found (${h1s.length})`);
  }

  const firstH1Idx = headings.findIndex((h) => h.tag === "h1");
  const firstH2Idx = headings.findIndex((h) => h.tag === "h2");
  if (firstH1Idx !== -1 && firstH2Idx !== -1 && firstH2Idx < firstH1Idx) {
    warn(routeCfg.path, `<h2> ("${headings[firstH2Idx].text.slice(0, 40)}") appears before <h1>`);
  }

  // 6. SSR <main> text length check (catches empty Suspense shells)
  const mainHtml = html.match(/<main[^>]*>([\s\S]*?)<\/main>/i)?.[1] || "";
  const mainTextLen = stripTags(mainHtml).length;
  if (mainTextLen < routeCfg.minMainText) {
    fail(routeCfg.path, `SSR <main> text too short (${mainTextLen} chars < ${routeCfg.minMainText}) — possible client-only render`);
  }

  // 7. Image width/height check (CLS protection)
  const imgs = [...html.matchAll(/<img[^>]*>/gi)].map((m) => m[0]);
  const missingDims = imgs.filter(
    (img) =>
      !/data-nimg=(?:["'])?fill(?:["'])?/i.test(img) &&
      !(/width=/i.test(img) && /height=/i.test(img))
  );
  if (missingDims.length > 0) {
    warn(routeCfg.path, `${missingDims.length}/${imgs.length} <img> tags missing explicit width/height`);
  }

  // 8. JSON-LD domain check
  const jsonlds = [...html.matchAll(/<script[^>]*type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi)];
  for (const j of jsonlds) {
    try {
      JSON.parse(j[1]);
      if (j[1].includes("muchiler-poc.vercel.app") && expectedHost !== "muchiler-poc.vercel.app") {
        fail(routeCfg.path, "Stale domain 'muchiler-poc.vercel.app' found inside JSON-LD");
      }
    } catch {
      fail(routeCfg.path, "Invalid JSON syntax inside <script type='application/ld+json'>");
    }
  }
}

async function auditSitemapAndRobots() {
  const expectedHost = EXPECTED_HOST;

  // robots.txt
  const rRes = await fetch(`${BASE_URL}/robots.txt`);
  const rTxt = await rRes.text();
  const blocksAll = /User-Agent:\s*\*[\s\S]*Disallow:\s*\/\s*$/im.test(rTxt);
  if (EXPECT_INDEXABLE && blocksAll) {
    fail("/robots.txt", "PRODUCTION BLOCKED: robots.txt still has 'Disallow: /'");
  }

  // sitemap.xml
  const sRes = await fetch(`${BASE_URL}/sitemap.xml`);
  if (sRes.status !== 200) {
    fail("/sitemap.xml", `Expected HTTP 200, got ${sRes.status}`);
    return;
  }
  const sTxt = await sRes.text();
  const locs = [...sTxt.matchAll(/<loc>(.*?)<\/loc>/gi)].map((m) => m[1]);
  const badLocs = locs.filter((u) => {
    try {
      return new URL(u).host !== expectedHost;
    } catch {
      return true;
    }
  });
  if (badLocs.length > 0) {
    fail("/sitemap.xml", `${badLocs.length}/${locs.length} URLs point to wrong host (e.g. ${badLocs[0]})`);
  }
}

async function auditRedirects() {
  const absPath = path.resolve(process.cwd(), REDIRECTS_FILE);
  if (!fs.existsSync(absPath)) {
    console.log(`(Skipping redirects check — ${REDIRECTS_FILE} not found in current directory)`);
    return;
  }

  const raw = JSON.parse(fs.readFileSync(absPath, "utf-8"));
  const entries = Array.isArray(raw)
    ? raw.map((r) => [r.source || r.from, r.destination || r.to])
    : Object.entries(raw);

  console.log(`Checking ${entries.length} redirects from ${REDIRECTS_FILE}...`);
  for (const [from, expectedTo] of entries) {
    const res = await fetch(`${BASE_URL}${from}`, { redirect: "manual" });
    const loc = res.headers.get("location") || "";
    if (res.status !== 301) {
      fail(from, `Expected HTTP 301, got ${res.status} (Location: ${loc})`);
      continue;
    }
    // Check destination returns 200 (no redirect chains or 404s)
    const destUrl = loc.startsWith("http") ? loc : `${BASE_URL}${loc}`;
    const destRes = await fetch(destUrl, { redirect: "manual" });
    if (destRes.status !== 200) {
      fail(from, `301 -> ${loc} returned HTTP ${destRes.status} (chain or broken destination)`);
    }
    if (expectedTo && loc !== expectedTo && !loc.endsWith(expectedTo)) {
      warn(from, `Redirect location "${loc}" differs from map "${expectedTo}"`);
    }
  }
}

async function main() {
  console.log(`\nRunning SEO & SSR Audit on: ${BASE_URL} (expectedHost=${EXPECTED_HOST}, expectIndexable=${EXPECT_INDEXABLE})\n`);
  for (const routeCfg of ROUTES) {
    await auditPage(routeCfg);
  }
  await auditSitemapAndRobots();
  await auditRedirects();

  if (warnings.length) {
    console.log("\n--- WARNINGS (P1/P2) ---");
    warnings.forEach((w) => console.log(w));
  }
  if (errors.length) {
    console.log("\n--- ERRORS (P0 - FIX BEFORE DEPLOY) ---");
    errors.forEach((e) => console.log(e));
    console.log(`\nAudit finished with ${errors.length} error(s) and ${warnings.length} warning(s).`);
    process.exit(1);
  } else {
    console.log(`\nALL P0 CHECKS PASSED! (${warnings.length} warning(s))`);
  }
}

main().catch((err) => {
  console.error("Audit crashed:", err);
  process.exit(1);
});
