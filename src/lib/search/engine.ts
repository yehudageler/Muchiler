import type { QuickSearchItem, QuickSearchKind } from "@/types/muchiler";

export type SearchTab = "all" | "guides" | "muchicard" | "tools";

export interface PreparedSearchItem {
  item: QuickSearchItem;
  normTitle: string;
  normSubtitle: string;
  normKeywords: string;
  normAll: string;
  titleWords: string[];
  allWords: string[];
}

export interface SearchOptions {
  query: string;
  tab?: SearchTab;
  contextCountrySlug?: string | null;
  onlyCurrentCountry?: boolean;
  limit?: number;
}

export interface SearchResult {
  items: QuickSearchItem[];
  countsByTab: Record<SearchTab, number>;
  detectedCorrection: string | null;
}

export interface HighlightSegment {
  text: string;
  highlighted: boolean;
}

const HEBREW_NIQQUD_RE = /[\u0591-\u05C7]/g;
const QUOTE_MARKS_RE = /[׳'"״`’‘]/g;
const PUNCTUATION_RE = /[-–—/•·,.:;!?()[\]{}]/g;
const MULTI_SPACE_RE = /\s+/g;
const LATIN_RE = /[a-zA-Z]/;
const HEBREW_RE = /[\u0590-\u05FF]/;

const HEBREW_PREFIXES = new Set(["ב", "ל", "מ", "ה", "ו", "כ", "ש"]);
const DOUBLE_HEBREW_PREFIXES = new Set([
  "וב",
  "ול",
  "ומ",
  "וה",
  "וכ",
  "וש",
  "שב",
  "של",
  "שמ",
  "שה",
  "כש",
  "לכ",
  "מכ",
  "בכ",
]);

const QWERTY_TO_HEBREW: Record<string, string> = {
  q: "/",
  w: "'",
  e: "ק",
  r: "ר",
  t: "א",
  y: "ט",
  u: "ו",
  i: "ן",
  o: "ם",
  p: "פ",
  a: "ש",
  s: "ד",
  d: "ג",
  f: "כ",
  g: "ע",
  h: "י",
  j: "ח",
  k: "ל",
  l: "ך",
  ";": "ף",
  z: "ז",
  x: "ס",
  c: "ב",
  v: "ה",
  b: "נ",
  n: "מ",
  m: "צ",
  ",": "ת",
  ".": "ץ",
};

const SYNONYM_GROUPS: string[][] = [
  ["סים", "סלולר", "אינטרנט", "גלישה סלולרית", "תקשורת", "חבילת גלישה", "esim"],
  [
    "כסף",
    "עמלה",
    "עמלות",
    "משיכה",
    "כספומט",
    "כספומטים",
    "אשראי",
    "מטח",
    "דולר",
    "max",
    "מקס",
  ],
  ["אוכל", "שבת", "חבד", "כשר", "כשרות", "מסעדה", "מסעדות", "ארוחת שבת"],
  [
    "אוטובוס",
    "אוטובוסים",
    "נסיעה",
    "מעבורת",
    "תחבורה",
    "הסעה",
    "שאטל",
    "muchibus",
    "מוציבאס",
  ],
  [
    "רופא",
    "רפואה",
    "חולה",
    "בית חולים",
    "ביטוח",
    "חילוץ",
    "חירום",
    "magnus",
    "מגנוס",
  ],
  ["ויזה", "גבול", "כרטיס יציאה", "טיסה", "flyout", "פלייאאוט"],
  ["לינה", "הוסטל", "הוסטלים", "מלון", "חדר", "booking", "בוקינג"],
  ["טרק", "טרקים", "סיור", "סיורים", "אטרקציה", "אטרקציות", "entrada", "אנטרדה"],
  ["אזהרה", "אזהרות", "דיס", "דיס המלצה", "בטיחות", "להיזהר", "גניבה"],
  ["מוציקארד", "הנחה", "הנחות", "הטבה", "הטבות", "מועדון", "vip", "muchicard"],
];

/** Common short-typo spellings mapped to the canonical normalized token (safe, no fuzzy matching on short words). */
const TOKEN_ALIASES: Record<string, string[]> = {
  פצו: ["פיצו"],
  מצו: ["מאצו"],
  מאצו: ["מאצו"],
};

const WARNING_INTENT_TOKENS = new Set([
  "אזהרה",
  "אזהרות",
  "דיס",
  "בטיחות",
  "להיזהר",
  "גניבה",
  "מסוכן",
]);

const SYNONYM_LOOKUP: Map<string, string[]> = (() => {
  const map = new Map<string, string[]>();
  for (const group of SYNONYM_GROUPS) {
    const normalizedGroup = group.map((term) => normalizeText(term)).filter(Boolean);
    for (const term of normalizedGroup) {
      const existing = map.get(term) ?? [];
      for (const peer of normalizedGroup) {
        if (peer !== term && !existing.includes(peer)) {
          existing.push(peer);
        }
      }
      map.set(term, existing);
    }
  }
  return map;
})();

/**
 * Normalizes Hebrew and Latin text by removing niqqud, geresh/gershayim,
 * punctuation, and collapsing whitespace.
 */
export function normalizeText(input: string): string {
  return input
    .replace(HEBREW_NIQQUD_RE, "")
    .replace(QUOTE_MARKS_RE, "")
    .replace(PUNCTUATION_RE, " ")
    .replace(MULTI_SPACE_RE, " ")
    .trim()
    .toLowerCase();
}

/**
 * Converts a Latin QWERTY string typed while keyboard layout was stuck on English
 * into its Hebrew equivalent (e.g. "pru" -> "פרו"). Returns null if input already
 * contains Hebrew or has no Latin letters.
 */
export function convertQwertyToHebrew(input: string): string | null {
  const trimmed = input.trim();
  if (!trimmed || HEBREW_RE.test(trimmed) || !LATIN_RE.test(trimmed)) {
    return null;
  }

  let out = "";
  let convertedCount = 0;
  for (const ch of trimmed.toLowerCase()) {
    const mapped = QWERTY_TO_HEBREW[ch];
    if (mapped) {
      out += mapped;
      convertedCount++;
    } else {
      out += ch;
    }
  }

  if (convertedCount === 0) return null;
  const normalized = normalizeText(out);
  return normalized.length > 0 ? normalized : null;
}

interface TokenVariant {
  value: string;
  weight: number;
  allowFuzzy: boolean;
}

/**
 * Expands a single normalized token with optional Hebrew prefix stripping and
 * synonym/intent peers while always preserving the original token at full weight.
 */
function expandQueryToken(token: string): TokenVariant[] {
  const variants: TokenVariant[] = [
    { value: token, weight: 1.0, allowFuzzy: true },
  ];
  const seen = new Set<string>([token]);

  const addVariant = (value: string, weight: number, allowFuzzy: boolean) => {
    if (!value || seen.has(value)) return;
    seen.add(value);
    variants.push({ value, weight, allowFuzzy });
  };

  for (const alias of TOKEN_ALIASES[token] ?? []) {
    addVariant(alias, 0.95, true);
  }

  if (token.length >= 3 && HEBREW_PREFIXES.has(token[0])) {
    const stripped = token.slice(1);
    addVariant(stripped, 0.88, true);

    if (token.length >= 4 && DOUBLE_HEBREW_PREFIXES.has(token.slice(0, 2))) {
      addVariant(token.slice(2), 0.8, true);
    }
  }

  // Add synonym peers for both the original token and its prefix-stripped form
  const synonymSources = Array.from(seen);
  for (const source of synonymSources) {
    const peers = SYNONYM_LOOKUP.get(source);
    if (peers) {
      for (const peer of peers) {
        addVariant(peer, 0.85, false);
      }
    }
  }

  return variants;
}

/**
 * Computes bounded Levenshtein edit distance with early exit above `maxDist`.
 */
export function levenshteinDistance(
  a: string,
  b: string,
  maxDist: number
): number {
  if (a === b) return 0;
  const lenA = a.length;
  const lenB = b.length;
  if (Math.abs(lenA - lenB) > maxDist) return maxDist + 1;

  let prev = new Array<number>(lenB + 1);
  let curr = new Array<number>(lenB + 1);

  for (let j = 0; j <= lenB; j++) {
    prev[j] = j;
  }

  for (let i = 1; i <= lenA; i++) {
    curr[0] = i;
    let rowMin = curr[0];
    const codeA = a.charCodeAt(i - 1);

    for (let j = 1; j <= lenB; j++) {
      const cost = codeA === b.charCodeAt(j - 1) ? 0 : 1;
      const val = Math.min(
        prev[j] + 1,
        curr[j - 1] + 1,
        prev[j - 1] + cost
      );
      curr[j] = val;
      if (val < rowMin) rowMin = val;
    }

    if (rowMin > maxDist) {
      return maxDist + 1;
    }
    const tmp = prev;
    prev = curr;
    curr = tmp;
  }

  return prev[lenB];
}

function getKindTab(kind: QuickSearchKind): Exclude<SearchTab, "all"> {
  switch (kind) {
    case "country":
    case "guide":
      return "guides";
    case "benefit":
    case "warning":
      return "muchicard";
    case "tool":
      return "tools";
  }
}

export function matchesSearchTab(
  kind: QuickSearchKind,
  tab: SearchTab
): boolean {
  if (tab === "all") return true;
  return getKindTab(kind) === tab;
}

/**
 * Pre-normalizes search items once so client-side filtering runs in <1ms.
 */
export function prepareSearchItems(
  items: QuickSearchItem[]
): PreparedSearchItem[] {
  return items.map((item) => {
    const normTitle = normalizeText(item.title);
    const normSubtitle = normalizeText(item.subtitle);
    const normKeywords = normalizeText(item.keywords);
    const normAll = `${normTitle} ${normSubtitle} ${normKeywords}`.trim();
    const titleWords = normTitle ? normTitle.split(" ") : [];
    const rawAllWords = normAll ? normAll.split(" ") : [];
    const expandedAllWords = new Set<string>();
    for (const w of rawAllWords) {
      if (!w) continue;
      expandedAllWords.add(w);
      if (w.length >= 4 && HEBREW_PREFIXES.has(w[0])) {
        expandedAllWords.add(w.slice(1));
      }
    }
    const allWords = Array.from(expandedAllWords);

    return {
      item,
      normTitle,
      normSubtitle,
      normKeywords,
      normAll,
      titleWords,
      allWords,
    };
  });
}

function scoreVariantAgainstItem(
  variant: TokenVariant,
  entry: PreparedSearchItem
): number {
  const { value, weight, allowFuzzy } = variant;
  const allowMidWordSubstring = value.length >= 4;
  let best = 0;

  // Title matches (whole-word and word-prefix outrank mid-word substrings)
  if (entry.normTitle === value) {
    best = Math.max(best, 120);
  } else if (entry.normTitle.startsWith(value)) {
    best = Math.max(best, 95);
  } else if (entry.titleWords.some((w) => w === value)) {
    best = Math.max(best, 90);
  } else if (entry.titleWords.some((w) => w.startsWith(value))) {
    best = Math.max(best, 76);
  } else if (allowMidWordSubstring && entry.normTitle.includes(value)) {
    best = Math.max(best, 32);
  }

  // Subtitle matches (avoid mid-word matches like "סים" inside "אוטובוסים")
  const subtitleWords = entry.normSubtitle ? entry.normSubtitle.split(" ") : [];
  if (best < 32) {
    if (subtitleWords.some((w) => w === value || w.startsWith(value))) {
      best = Math.max(best, 30);
    } else if (allowMidWordSubstring && entry.normSubtitle.includes(value)) {
      best = Math.max(best, 26);
    }
  }

  // Keywords matches
  if (best < 30) {
    if (entry.allWords.some((w) => w === value)) {
      best = Math.max(best, 30);
    } else if (entry.allWords.some((w) => w.startsWith(value))) {
      best = Math.max(best, 25);
    } else if (allowMidWordSubstring && entry.normKeywords.includes(value)) {
      best = Math.max(best, 18);
    }
  }

  // Fuzzy match ONLY for tokens >= 5 chars against words >= 5 chars (prevents 4-char false positives like קוקו/קוסקו)
  if (best === 0 && allowFuzzy && value.length >= 5) {
    const maxDist = value.length >= 7 ? 2 : 1;
    let bestFuzzy = 0;
    for (const word of entry.allWords) {
      if (word.length < 5) continue;
      const dist = levenshteinDistance(value, word, maxDist);
      if (dist <= maxDist) {
        const candidate = dist === 1 ? 20 : 14;
        if (candidate > bestFuzzy) bestFuzzy = candidate;
      }
    }
    best = bestFuzzy;
  }

  return best * weight;
}

function getKindHierarchyBonus(
  item: QuickSearchItem,
  hasWarningIntent: boolean
): number {
  switch (item.kind) {
    case "country":
      return item.isFullGuideReady ? 165 : 145;
    case "guide":
      return 125;
    case "tool":
      return 45;
    case "benefit":
      return 12;
    case "warning":
      return hasWarningIntent ? 60 : 6;
  }
}

function scoreNormalizedQuery(
  normQuery: string,
  entries: PreparedSearchItem[],
  contextCountrySlug?: string | null
): Array<{ item: QuickSearchItem; score: number }> {
  const rawTokens = normQuery.split(" ").filter(Boolean);
  if (rawTokens.length === 0) return [];

  const phraseSynonyms = SYNONYM_LOOKUP.get(normQuery) ?? [];
  const hasWarningIntent = rawTokens.some((t) => WARNING_INTENT_TOKENS.has(t));
  const tokenExpansions = rawTokens.map((t) => expandQueryToken(t));

  // Attach multi-word phrase synonyms to the first token expansion so phrase queries like "בית חולים" work
  if (rawTokens.length > 1 && phraseSynonyms.length > 0) {
    for (const peer of phraseSynonyms) {
      tokenExpansions[0].push({ value: peer, weight: 0.72, allowFuzzy: false });
    }
  }

  const scored: Array<{ item: QuickSearchItem; score: number }> = [];

  for (const entry of entries) {
    let totalScore = 0;
    let allTokensMatched = true;
    let titleMatchCount = 0;
    let allTokensDirect = true;

    for (const variants of tokenExpansions) {
      let tokenBest = 0;
      let tokenDirect = 0;
      for (const variant of variants) {
        const s = scoreVariantAgainstItem(variant, entry);
        if (s > tokenBest) tokenBest = s;
        // Non-synonym variants (original token, prefix-stripped, aliases) are "direct" matches
        if (variant.allowFuzzy && s > tokenDirect) tokenDirect = s;
      }
      if (tokenDirect <= 0) allTokensDirect = false;

      if (tokenBest <= 0) {
        // Fallback: if whole multi-word query matched a phrase synonym, allow single match on phrase
        if (rawTokens.length > 1 && phraseSynonyms.length > 0) {
          let phraseBest = 0;
          for (const peer of phraseSynonyms) {
            phraseBest = Math.max(
              phraseBest,
              scoreVariantAgainstItem(
                { value: peer, weight: 0.72, allowFuzzy: false },
                entry
              )
            );
          }
          if (phraseBest > 0) {
            tokenBest = phraseBest;
          }
        }
      }

      if (tokenBest <= 0) {
        allTokensMatched = false;
        break;
      }

      if (tokenBest >= 55) {
        titleMatchCount++;
      }
      totalScore += tokenBest;
    }

    if (!allTokensMatched) continue;

    if (entry.normTitle === normQuery) {
      totalScore += 60;
    } else if (entry.normTitle.includes(normQuery)) {
      totalScore += 28;
    }

    if (titleMatchCount === tokenExpansions.length && tokenExpansions.length > 1) {
      totalScore += 20;
    }

    // Direct (non-synonym) matches always outrank synonym-only matches regardless of kind bonus
    if (allTokensDirect) {
      totalScore += 200;
    }

    totalScore += getKindHierarchyBonus(entry.item, hasWarningIntent);

    if (
      contextCountrySlug &&
      entry.item.countrySlug === contextCountrySlug
    ) {
      totalScore *= 1.25;
    }

    scored.push({ item: entry.item, score: totalScore });
  }

  scored.sort((a, b) => b.score - a.score);
  return scored;
}

/**
 * Executes a full Hebrew-aware hierarchical search over prepared items.
 */
export function searchCatalog(
  entries: PreparedSearchItem[],
  options: SearchOptions
): SearchResult {
  const {
    query,
    tab = "all",
    contextCountrySlug = null,
    onlyCurrentCountry = false,
    limit = 24,
  } = options;

  const scopedEntries =
    onlyCurrentCountry && contextCountrySlug
      ? entries.filter((e) => e.item.countrySlug === contextCountrySlug)
      : entries;

  const normQuery = normalizeText(query);
  if (!normQuery) {
    const emptyCounts: Record<SearchTab, number> = {
      all: scopedEntries.length,
      guides: 0,
      muchicard: 0,
      tools: 0,
    };
    for (const entry of scopedEntries) {
      emptyCounts[getKindTab(entry.item.kind)]++;
    }
    const filtered = scopedEntries
      .filter((e) => matchesSearchTab(e.item.kind, tab))
      .slice(0, limit)
      .map((e) => e.item);
    return {
      items: filtered,
      countsByTab: emptyCounts,
      detectedCorrection: null,
    };
  }

  const directHits = scoreNormalizedQuery(
    normQuery,
    scopedEntries,
    contextCountrySlug
  );
  const qwertyCandidate = convertQwertyToHebrew(query);
  let qwertyHits: Array<{ item: QuickSearchItem; score: number }> = [];
  if (qwertyCandidate && qwertyCandidate !== normQuery) {
    qwertyHits = scoreNormalizedQuery(
      qwertyCandidate,
      scopedEntries,
      contextCountrySlug
    );
  }

  let finalHits = directHits;
  let detectedCorrection: string | null = null;

  if (
    qwertyHits.length > 0 &&
    (directHits.length === 0 ||
      qwertyHits[0].score > directHits[0].score * 1.15)
  ) {
    // Merge QWERTY hits first, followed by any non-duplicate direct hits
    const seenIds = new Set(qwertyHits.map((h) => h.item.id));
    finalHits = [
      ...qwertyHits,
      ...directHits.filter((h) => !seenIds.has(h.item.id)),
    ];
    detectedCorrection = qwertyCandidate;
  }

  const countsByTab: Record<SearchTab, number> = {
    all: finalHits.length,
    guides: 0,
    muchicard: 0,
    tools: 0,
  };

  for (const hit of finalHits) {
    countsByTab[getKindTab(hit.item.kind)]++;
  }

  const tabbedItems = finalHits
    .filter((hit) => matchesSearchTab(hit.item.kind, tab))
    .slice(0, limit)
    .map((hit) => hit.item);

  return {
    items: tabbedItems,
    countsByTab,
    detectedCorrection,
  };
}

/**
 * Safely splits original display text into highlighted and non-highlighted segments
 * while ignoring geresh/gershayim and Hebrew niqqud during matching.
 */
export function getHighlightSegments(
  text: string,
  query: string
): HighlightSegment[] {
  const normQuery = normalizeText(query);
  if (!normQuery || !text) {
    return [{ text, highlighted: false }];
  }

  // Build normalized string alongside a map from each normalized index back to original string index
  let normText = "";
  const normToOrigIndex: number[] = [];

  for (let i = 0; i < text.length; i++) {
    const ch = text[i];
    if (HEBREW_NIQQUD_RE.test(ch) || QUOTE_MARKS_RE.test(ch)) {
      HEBREW_NIQQUD_RE.lastIndex = 0;
      QUOTE_MARKS_RE.lastIndex = 0;
      continue;
    }
    HEBREW_NIQQUD_RE.lastIndex = 0;
    QUOTE_MARKS_RE.lastIndex = 0;

    if (PUNCTUATION_RE.test(ch) || MULTI_SPACE_RE.test(ch)) {
      PUNCTUATION_RE.lastIndex = 0;
      MULTI_SPACE_RE.lastIndex = 0;
      if (normText.length > 0 && normText[normText.length - 1] !== " ") {
        normText += " ";
        normToOrigIndex.push(i);
      }
      continue;
    }
    PUNCTUATION_RE.lastIndex = 0;
    MULTI_SPACE_RE.lastIndex = 0;

    normText += ch.toLowerCase();
    normToOrigIndex.push(i);
  }

  if (!normText) return [{ text, highlighted: false }];

  const rawTokens = normQuery.split(" ").filter(Boolean);
  const qwerty = convertQwertyToHebrew(query);
  if (qwerty) {
    rawTokens.push(...qwerty.split(" ").filter(Boolean));
  }

  const candidateNeedles = new Set<string>();
  for (const token of rawTokens) {
    candidateNeedles.add(token);
    if (token.length >= 3 && HEBREW_PREFIXES.has(token[0])) {
      candidateNeedles.add(token.slice(1));
    }
  }

  const origMask = new Array<boolean>(text.length).fill(false);

  for (const needle of candidateNeedles) {
    if (needle.length < 2) continue;
    let fromIdx = 0;
    while (fromIdx < normText.length) {
      const matchIdx = normText.indexOf(needle, fromIdx);
      if (matchIdx === -1) break;
      const startOrig = normToOrigIndex[matchIdx];
      const endOrig = normToOrigIndex[matchIdx + needle.length - 1];
      if (startOrig !== undefined && endOrig !== undefined) {
        for (let k = startOrig; k <= endOrig; k++) {
          origMask[k] = true;
        }
      }
      fromIdx = matchIdx + needle.length;
    }
  }

  const segments: HighlightSegment[] = [];
  let currentText = "";
  let currentFlag = origMask[0] ?? false;

  for (let i = 0; i < text.length; i++) {
    const flag = origMask[i];
    if (flag === currentFlag) {
      currentText += text[i];
    } else {
      if (currentText) {
        segments.push({ text: currentText, highlighted: currentFlag });
      }
      currentText = text[i];
      currentFlag = flag;
    }
  }
  if (currentText) {
    segments.push({ text: currentText, highlighted: currentFlag });
  }

  return segments;
}
