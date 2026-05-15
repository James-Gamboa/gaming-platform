/** Collapses soft line breaks (single newlines) into spaces — common in API HTML/plain text. */
export const collapseSoftLineBreaks = (text: string): string =>
  text.replace(/([^\n])\n(?!\n)([^\n])/g, "$1 $2");

/** Splits long overview copy into readable paragraphs for the game page. */
export const splitOverviewParagraphs = (text: string): string[] => {
  const normalized = collapseSoftLineBreaks(text.replace(/\r\n/g, "\n").trim());
  if (!normalized) {
    return [];
  }

  const byBreak = normalized
    .split(/\n{2,}/)
    .map((p) => p.trim())
    .filter(Boolean);

  if (byBreak.length > 1) {
    return byBreak;
  }

  if (normalized.length < 420) {
    return [normalized];
  }

  const sentences =
    normalized.match(/[^.!?]+[.!?]+(?:\s|$)|[^.!?]+$/g)?.map((s) => s.trim()) ??
    [];

  if (sentences.length <= 1) {
    return [normalized];
  }

  const paragraphs: string[] = [];
  let buffer = "";

  for (const sentence of sentences) {
    const next = buffer ? `${buffer} ${sentence}` : sentence;
    if (next.length > 320 && buffer) {
      paragraphs.push(buffer);
      buffer = sentence;
      continue;
    }
    buffer = next;
  }

  if (buffer) {
    paragraphs.push(buffer);
  }

  return paragraphs.length > 0 ? paragraphs : [normalized];
};

export type GameOverviewSectionLang = "neutral" | "en" | "es";

export type GameOverviewSection = {
  lang: GameOverviewSectionLang;
  paragraphs: string[];
};

/**
 * RAWG often concatenates English + "Español" / "Spanish" + Spanish in one blob.
 * Split into labeled sections for readability and accessibility.
 */
export const buildOverviewSections = (text: string): GameOverviewSection[] => {
  const normalized = collapseSoftLineBreaks(text.replace(/\r\n/g, "\n")).trim();
  if (!normalized) {
    return [];
  }

  const stripLanguageLabel = (chunk: string): string =>
    chunk
      .replace(/^(?:Español|ESPANOL|Espanol|Spanish)\s*[.:]?\s*\n?/im, "")
      .trim();

  let chunks: string[];

  const boundaryA =
    /\n\s*(?:Español|ESPANOL|Espanol|Spanish)\s*\n|\n\s*(?:Español|ESPANOL|Espanol|Spanish)\s{2,}/i;
  if (boundaryA.test(normalized)) {
    chunks = normalized
      .split(boundaryA)
      .map((c) => c.trim())
      .filter(Boolean);
  } else if (
    /\n(?=\s*(?:Español|ESPANOL|Espanol|Spanish)\b)/i.test(normalized)
  ) {
    chunks = normalized
      .split(/\n(?=\s*(?:Español|ESPANOL|Espanol|Spanish)\b)/i)
      .map((c) => c.trim())
      .filter(Boolean);
    chunks = chunks
      .map((c, idx) => (idx > 0 ? stripLanguageLabel(c) : c))
      .filter(Boolean);
  } else {
    chunks = [normalized];
  }

  if (chunks.length === 1) {
    return [
      {
        lang: "neutral",
        paragraphs: splitOverviewParagraphs(chunks[0]),
      },
    ];
  }

  const out: GameOverviewSection[] = [];
  const first = chunks[0]?.trim();
  if (first) {
    out.push({
      lang: "en",
      paragraphs: splitOverviewParagraphs(first),
    });
  }

  for (let i = 1; i < chunks.length; i++) {
    const cleaned = stripLanguageLabel(chunks[i] ?? "");
    if (cleaned) {
      out.push({
        lang: "es",
        paragraphs: splitOverviewParagraphs(cleaned),
      });
    }
  }

  return out.length > 0
    ? out
    : [{ lang: "neutral", paragraphs: splitOverviewParagraphs(normalized) }];
};
