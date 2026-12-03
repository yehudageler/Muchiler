import { timingSafeEqual } from "node:crypto";
import { NextRequest, NextResponse } from "next/server";
import { revalidateContent } from "@/lib/cache";

const VALID_TAG_RE = /^[a-zA-Z0-9:_-]{1,256}$/;
const MAX_ITEMS_PER_REQUEST = 50;

function extractToken(request: NextRequest): string | null {
  const authHeader = request.headers.get("authorization");
  if (authHeader?.toLowerCase().startsWith("bearer ")) {
    const token = authHeader.slice(7).trim();
    if (token) return token;
  }

  const secretHeader = request.headers.get("x-revalidate-secret")?.trim();
  return secretHeader || null;
}

function isSecretValid(provided: string | null, expected: string): boolean {
  if (!provided) return false;
  const providedBuf = Buffer.from(provided, "utf8");
  const expectedBuf = Buffer.from(expected, "utf8");
  if (providedBuf.length !== expectedBuf.length) return false;
  return timingSafeEqual(providedBuf, expectedBuf);
}

/**
 * Protected on-demand ISR revalidation endpoint for admin saves and Supabase webhooks.
 */
export async function POST(request: NextRequest) {
  const expectedSecret = process.env.REVALIDATE_SECRET?.trim();
  if (!expectedSecret) {
    return NextResponse.json(
      { error: "Revalidation secret is not configured" },
      { status: 503 }
    );
  }

  const providedToken = extractToken(request);
  if (!isSecretValid(providedToken, expectedSecret)) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON body" }, { status: 400 });
  }

  if (!body || typeof body !== "object") {
    return NextResponse.json({ error: "Invalid payload" }, { status: 400 });
  }

  const payload = body as {
    paths?: unknown;
    tags?: unknown;
    immediate?: unknown;
  };

  if (payload.paths !== undefined && !Array.isArray(payload.paths)) {
    return NextResponse.json(
      { error: "paths must be an array of strings" },
      { status: 400 }
    );
  }

  if (payload.tags !== undefined && !Array.isArray(payload.tags)) {
    return NextResponse.json(
      { error: "tags must be an array of strings" },
      { status: 400 }
    );
  }

  if (
    payload.immediate !== undefined &&
    typeof payload.immediate !== "boolean"
  ) {
    return NextResponse.json(
      { error: "immediate must be a boolean" },
      { status: 400 }
    );
  }

  const rawPaths = Array.isArray(payload.paths) ? payload.paths : [];
  const rawTags = Array.isArray(payload.tags) ? payload.tags : [];

  if (
    rawPaths.length > MAX_ITEMS_PER_REQUEST ||
    rawTags.length > MAX_ITEMS_PER_REQUEST
  ) {
    return NextResponse.json(
      { error: `Maximum ${MAX_ITEMS_PER_REQUEST} items allowed per request` },
      { status: 400 }
    );
  }

  const paths = rawPaths.filter(
    (item): item is string =>
      typeof item === "string" && item.trim().startsWith("/")
  );
  const tags = rawTags.filter(
    (item): item is string =>
      typeof item === "string" && VALID_TAG_RE.test(item.trim())
  );

  if (paths.length === 0 && tags.length === 0) {
    return NextResponse.json(
      { error: "Provide at least one valid path or tag" },
      { status: 400 }
    );
  }

  const result = revalidateContent({
    paths,
    tags,
    immediate: payload.immediate === true,
  });

  return NextResponse.json(result, { status: 200 });
}
