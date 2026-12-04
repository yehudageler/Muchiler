import { NextResponse } from "next/server";
import { getQuickSearchIndex } from "@/lib/data";

export async function GET() {
  try {
    const items = await getQuickSearchIndex();
    return NextResponse.json(
      { items },
      {
        headers: {
          "Cache-Control":
            "public, s-maxage=3600, stale-while-revalidate=86400",
        },
      }
    );
  } catch {
    return NextResponse.json(
      { error: "Search index unavailable" },
      { status: 500 }
    );
  }
}
