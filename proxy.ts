import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

import { getLocaleFromAcceptLanguage } from "@/lang/matchLocale";
import { locales, LOCALE_REQUEST_HEADER, type Locale } from "@/lang/locales";

const PUBLIC_FILE = /\.(.*)$/;

export const proxy = (request: NextRequest) => {
  const { pathname } = request.nextUrl;

  if (PUBLIC_FILE.test(pathname)) {
    return NextResponse.next();
  }

  const segments = pathname.split("/").filter(Boolean);
  const firstSegment = segments[0];

  if (firstSegment && locales.includes(firstSegment as Locale)) {
    const requestHeaders = new Headers(request.headers);
    requestHeaders.set(LOCALE_REQUEST_HEADER, firstSegment);

    return NextResponse.next({
      request: { headers: requestHeaders },
    });
  }

  const preferred = getLocaleFromAcceptLanguage(
    request.headers.get("accept-language"),
  );

  const url = request.nextUrl.clone();
  const rest = pathname === "/" ? "" : pathname;
  url.pathname = `/${preferred}${rest}`;
  return NextResponse.redirect(url);
};

export const config = {
  matcher: ["/((?!_next|favicon.ico).*)"],
};
