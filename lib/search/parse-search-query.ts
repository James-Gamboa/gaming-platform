import { sanitizeSearchQueryInput } from "@/lib/search/normalize-search-query";

export const parseSearchQueryParam = (
  value: string | string[] | undefined,
): string => {
  const raw = Array.isArray(value) ? value[0] : value;
  if (!raw) {
    return "";
  }
  return sanitizeSearchQueryInput(raw);
};
