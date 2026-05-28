/** Live navbar query synced on any route (no navigation). */
export const SITE_SEARCH_QUERY_PARAM = "sq";

/** Shareable full search page query (SSR). */
export const SEARCH_PAGE_QUERY_PARAM = "q";

export const readSiteSearchQuery = (search: string): string => {
  const value = new URLSearchParams(search).get(SITE_SEARCH_QUERY_PARAM);
  return value?.trim() ?? "";
};

export const buildSiteSearchQueryString = (query: string): string => {
  const trimmed = query.trim();
  if (!trimmed) {
    return "";
  }
  const params = new URLSearchParams();
  params.set(SITE_SEARCH_QUERY_PARAM, trimmed);
  return `?${params.toString()}`;
};

export const mergeSiteSearchIntoUrl = (
  pathname: string,
  currentSearch: string,
  query: string,
): string => {
  const params = new URLSearchParams(currentSearch);
  const trimmed = query.trim();
  if (trimmed) {
    params.set(SITE_SEARCH_QUERY_PARAM, trimmed);
  } else {
    params.delete(SITE_SEARCH_QUERY_PARAM);
  }
  const qs = params.toString();
  return qs ? `${pathname}?${qs}` : pathname;
};

export const buildSearchPagePath = (locale: string, query: string): string => {
  const trimmed = query.trim();
  if (!trimmed) {
    return `/${locale}/search`;
  }
  const params = new URLSearchParams();
  params.set(SEARCH_PAGE_QUERY_PARAM, trimmed);
  return `/${locale}/search?${params.toString()}`;
};
