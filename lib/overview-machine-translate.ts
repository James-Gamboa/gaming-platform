import "server-only";

/**
 * Spanish overview translation when IGDB text is English-only.
 * Tries providers in order until one succeeds (all optional):
 *
 * 1. **DeepL** — `DEEPL_AUTH_KEY` (free tier exists; keys often end with `:fx`).
 *    Optional `DEEPL_API_URL` for endpoint override.
 *
 * 2. **LibreTranslate** — self-hosted or public instance (gratis si lo levantas tú).
 *    `LIBRETRANSLATE_URL` = base URL, e.g. `https://libretranslate.com` (uso moderado).
 *    Optional `LIBRETRANSLATE_API_KEY` if your instance requires it.
 *
 * 3. **MyMemory** — opt-in only, very small free quota (~5k chars/day sin email).
 *    `OVERVIEW_TRANSLATE_MYMEMORY=1`
 */

const MYMEMORY_CHUNK = 420;
const MYMEMORY_DELAY_MS = 150;

const tryDeepL = async (trimmed: string): Promise<{ text: string } | null> => {
  const key = process.env.DEEPL_AUTH_KEY?.trim();
  if (!key) {
    return null;
  }

  const endpoint =
    process.env.DEEPL_API_URL?.trim() ??
    (key.endsWith(":fx")
      ? "https://api-free.deepl.com/v2/translate"
      : "https://api.deepl.com/v2/translate");

  const params = new URLSearchParams();
  params.append("auth_key", key);
  params.append("text", trimmed);
  params.append("target_lang", "ES");
  params.append("preserve_formatting", "1");

  try {
    const res = await fetch(endpoint, {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: params.toString(),
    });

    if (!res.ok) {
      return null;
    }

    const data = (await res.json()) as {
      translations?: Array<{
        text?: string;
        detected_source_language?: string;
      }>;
    };

    const row = data.translations?.[0];
    const detected = row?.detected_source_language?.toUpperCase();
    if (detected === "ES") {
      return null;
    }

    const text = row?.text?.trim();
    return text ? { text } : null;
  } catch {
    return null;
  }
};

const tryLibreTranslate = async (
  trimmed: string,
): Promise<{ text: string } | null> => {
  const base = process.env.LIBRETRANSLATE_URL?.trim().replace(/\/$/, "");
  if (!base) {
    return null;
  }

  const apiKey = process.env.LIBRETRANSLATE_API_KEY?.trim();
  const payload: Record<string, string> = {
    q: trimmed,
    source: "auto",
    target: "es",
    format: "text",
  };
  if (apiKey) {
    payload.api_key = apiKey;
  }

  try {
    let res = await fetch(`${base}/translate`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });

    if (!res.ok && payload.source === "auto") {
      res = await fetch(`${base}/translate`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...payload,
          source: "en",
        }),
      });
    }

    if (!res.ok) {
      return null;
    }

    const data = (await res.json()) as { translatedText?: string };
    const text = data.translatedText?.trim();
    return text ? { text } : null;
  } catch {
    return null;
  }
};

const sleep = (ms: number): Promise<void> =>
  new Promise((resolve) => {
    setTimeout(resolve, ms);
  });

/** Splits long copy so each MyMemory request stays under typical URL limits. */
const chunkForMyMemory = (text: string): string[] => {
  if (text.length <= MYMEMORY_CHUNK) {
    return [text];
  }

  const blocks = text.split(/\n{2,}/);
  const chunks: string[] = [];
  let buffer = "";

  const pushBuffer = (): void => {
    if (buffer.trim()) {
      chunks.push(buffer.trim());
    }
    buffer = "";
  };

  const hardSlice = (long: string): void => {
    for (let i = 0; i < long.length; i += MYMEMORY_CHUNK) {
      chunks.push(long.slice(i, i + MYMEMORY_CHUNK).trim());
    }
  };

  for (const block of blocks) {
    const piece = buffer ? `${buffer}\n\n${block}` : block;
    if (piece.length <= MYMEMORY_CHUNK) {
      buffer = piece;
      continue;
    }

    pushBuffer();

    if (block.length <= MYMEMORY_CHUNK) {
      buffer = block;
    } else {
      hardSlice(block);
    }
  }

  pushBuffer();
  return chunks.filter(Boolean);
};

const translateMyMemoryChunk = async (
  chunk: string,
): Promise<string | null> => {
  const url = new URL("https://api.mymemory.translated.net/get");
  url.searchParams.set("q", chunk);
  url.searchParams.set("langpair", "en|es");

  try {
    const res = await fetch(url.toString(), {
      headers: { Accept: "application/json" },
    });
    if (!res.ok) {
      return null;
    }
    const data = (await res.json()) as {
      responseStatus?: number;
      responseData?: { translatedText?: string };
    };
    if (data.responseStatus !== 200 || !data.responseData?.translatedText) {
      return null;
    }
    return data.responseData.translatedText.trim();
  } catch {
    return null;
  }
};

const tryMyMemory = async (
  trimmed: string,
): Promise<{ text: string } | null> => {
  if (process.env.OVERVIEW_TRANSLATE_MYMEMORY?.trim() !== "1") {
    return null;
  }

  const parts = chunkForMyMemory(trimmed);
  const out: string[] = [];

  for (let i = 0; i < parts.length; i++) {
    if (i > 0) {
      await sleep(MYMEMORY_DELAY_MS);
    }
    const segment = parts[i];
    if (!segment) {
      continue;
    }
    const translated = await translateMyMemoryChunk(segment);
    if (!translated) {
      return null;
    }
    out.push(translated);
  }

  const joined = out.join("\n\n").trim();
  return joined ? { text: joined } : null;
};

export const translateOverviewToSpanishIfConfigured = async (
  sourceText: string,
): Promise<{ text: string } | null> => {
  const trimmed = sourceText.trim();
  if (!trimmed) {
    return null;
  }

  const fromDeepL = await tryDeepL(trimmed);
  if (fromDeepL) {
    return fromDeepL;
  }

  const fromLibre = await tryLibreTranslate(trimmed);
  if (fromLibre) {
    return fromLibre;
  }

  return tryMyMemory(trimmed);
};
