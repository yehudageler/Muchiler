import { NextResponse, type NextRequest } from "next/server";
import { getCountries, getMuchicardBenefits } from "@/lib/data";

const MAX_QUERY_LENGTH = 100;
const CACHE_HEADERS = {
  "Cache-Control": "public, s-maxage=3600, stale-while-revalidate=86400",
};

export async function GET(request: NextRequest) {
  const q = (request.nextUrl.searchParams.get("q") ?? "")
    .trim()
    .slice(0, MAX_QUERY_LENGTH)
    .toLowerCase();
  if (!q) {
    return NextResponse.json({ benefits: [] }, { headers: CACHE_HEADERS });
  }

  const [countries, benefits] = await Promise.all([
    getCountries(),
    getMuchicardBenefits(),
  ]);
  const liveSlugs = new Set(
    countries.filter((c) => c.isMuchiCardLive).map((c) => c.slug)
  );

  const matches = benefits.filter((b) => {
    if (!liveSlugs.has(b.countrySlug)) return false;
    const kosherMatch =
      b.isKosherFriendly && (q.includes("כשר") || q.includes("שבת"));
    return (
      kosherMatch ||
      b.nameHe.toLowerCase().includes(q) ||
      b.nameEn.toLowerCase().includes(q) ||
      b.city.toLowerCase().includes(q) ||
      b.countryNameHe.toLowerCase().includes(q) ||
      b.categoryLabel.toLowerCase().includes(q) ||
      b.description.toLowerCase().includes(q)
    );
  });

  return NextResponse.json(
    { benefits: matches.slice(0, 40) },
    { headers: CACHE_HEADERS }
  );
}
