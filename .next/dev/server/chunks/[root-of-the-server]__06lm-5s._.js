module.exports = [
  "[externals]/next/dist/build/adapter/setup-node-env.external.js [external] (next/dist/build/adapter/setup-node-env.external.js, cjs)",
  (__turbopack_context__, module, exports) => {
    const mod = __turbopack_context__.x(
      "next/dist/build/adapter/setup-node-env.external.js",
      () => require("next/dist/build/adapter/setup-node-env.external.js"),
    );

    module.exports = mod;
  },
  "[externals]/next/dist/server/app-render/work-async-storage.external.js [external] (next/dist/server/app-render/work-async-storage.external.js, cjs)",
  (__turbopack_context__, module, exports) => {
    const mod = __turbopack_context__.x(
      "next/dist/server/app-render/work-async-storage.external.js",
      () =>
        require("next/dist/server/app-render/work-async-storage.external.js"),
    );

    module.exports = mod;
  },
  "[externals]/next/dist/compiled/@opentelemetry/api [external] (next/dist/compiled/@opentelemetry/api, cjs)",
  (__turbopack_context__, module, exports) => {
    const mod = __turbopack_context__.x(
      "next/dist/compiled/@opentelemetry/api",
      () => require("next/dist/compiled/@opentelemetry/api"),
    );

    module.exports = mod;
  },
  "[externals]/next/dist/server/app-render/work-unit-async-storage.external.js [external] (next/dist/server/app-render/work-unit-async-storage.external.js, cjs)",
  (__turbopack_context__, module, exports) => {
    const mod = __turbopack_context__.x(
      "next/dist/server/app-render/work-unit-async-storage.external.js",
      () =>
        require("next/dist/server/app-render/work-unit-async-storage.external.js"),
    );

    module.exports = mod;
  },
  "[externals]/next/dist/server/lib/incremental-cache/tags-manifest.external.js [external] (next/dist/server/lib/incremental-cache/tags-manifest.external.js, cjs)",
  (__turbopack_context__, module, exports) => {
    const mod = __turbopack_context__.x(
      "next/dist/server/lib/incremental-cache/tags-manifest.external.js",
      () =>
        require("next/dist/server/lib/incremental-cache/tags-manifest.external.js"),
    );

    module.exports = mod;
  },
  "[externals]/next/dist/server/app-render/after-task-async-storage.external.js [external] (next/dist/server/app-render/after-task-async-storage.external.js, cjs)",
  (__turbopack_context__, module, exports) => {
    const mod = __turbopack_context__.x(
      "next/dist/server/app-render/after-task-async-storage.external.js",
      () =>
        require("next/dist/server/app-render/after-task-async-storage.external.js"),
    );

    module.exports = mod;
  },
  "[externals]/node:async_hooks [external] (node:async_hooks, cjs)",
  (__turbopack_context__, module, exports) => {
    const mod = __turbopack_context__.x("node:async_hooks", () =>
      require("node:async_hooks"),
    );

    module.exports = mod;
  },
  "[externals]/path [external] (path, cjs)",
  (__turbopack_context__, module, exports) => {
    const mod = __turbopack_context__.x("path", () => require("path"));

    module.exports = mod;
  },
  "[externals]/next/dist/server/lib/incremental-cache/memory-cache.external.js [external] (next/dist/server/lib/incremental-cache/memory-cache.external.js, cjs)",
  (__turbopack_context__, module, exports) => {
    const mod = __turbopack_context__.x(
      "next/dist/server/lib/incremental-cache/memory-cache.external.js",
      () =>
        require("next/dist/server/lib/incremental-cache/memory-cache.external.js"),
    );

    module.exports = mod;
  },
  "[externals]/next/dist/server/lib/incremental-cache/shared-cache-controls.external.js [external] (next/dist/server/lib/incremental-cache/shared-cache-controls.external.js, cjs)",
  (__turbopack_context__, module, exports) => {
    const mod = __turbopack_context__.x(
      "next/dist/server/lib/incremental-cache/shared-cache-controls.external.js",
      () =>
        require("next/dist/server/lib/incremental-cache/shared-cache-controls.external.js"),
    );

    module.exports = mod;
  },
  "[externals]/crypto [external] (crypto, cjs)",
  (__turbopack_context__, module, exports) => {
    const mod = __turbopack_context__.x("crypto", () => require("crypto"));

    module.exports = mod;
  },
  "[externals]/next/dist/compiled/next-server/app-page-turbo.runtime.dev.js [external] (next/dist/compiled/next-server/app-page-turbo.runtime.dev.js, cjs)",
  (__turbopack_context__, module, exports) => {
    const mod = __turbopack_context__.x(
      "next/dist/compiled/next-server/app-page-turbo.runtime.dev.js",
      () =>
        require("next/dist/compiled/next-server/app-page-turbo.runtime.dev.js"),
    );

    module.exports = mod;
  },
  "[project]/lang/locales.ts [middleware] (ecmascript)",
  (__turbopack_context__) => {
    "use strict";

    __turbopack_context__.s([
      "LOCALE_REQUEST_HEADER",
      () => LOCALE_REQUEST_HEADER,
      "defaultLocale",
      () => defaultLocale,
      "locales",
      () => locales,
    ]);
    const locales = ["en", "es"];
    const defaultLocale = "en";
    const LOCALE_REQUEST_HEADER = "x-next-locale";
  },
  "[project]/lang/matchLocale.ts [middleware] (ecmascript)",
  (__turbopack_context__) => {
    "use strict";

    __turbopack_context__.s([
      "getLocaleFromAcceptLanguage",
      () => getLocaleFromAcceptLanguage,
    ]);
    var __TURBOPACK__imported__module__$5b$project$5d2f$lang$2f$locales$2e$ts__$5b$middleware$5d$__$28$ecmascript$29$__ =
      __turbopack_context__.i(
        "[project]/lang/locales.ts [middleware] (ecmascript)",
      );
    const getLocaleFromAcceptLanguage = (acceptLanguage) => {
      if (!acceptLanguage) {
        return __TURBOPACK__imported__module__$5b$project$5d2f$lang$2f$locales$2e$ts__$5b$middleware$5d$__$28$ecmascript$29$__[
          "defaultLocale"
        ];
      }
      const candidates = acceptLanguage.split(",").map((part) => {
        const [tag] = part.trim().split(";");
        return tag.trim().toLowerCase();
      });
      for (const tag of candidates) {
        if (
          __TURBOPACK__imported__module__$5b$project$5d2f$lang$2f$locales$2e$ts__$5b$middleware$5d$__$28$ecmascript$29$__[
            "locales"
          ].includes(tag)
        ) {
          return tag;
        }
        const short = tag.split("-")[0];
        if (
          __TURBOPACK__imported__module__$5b$project$5d2f$lang$2f$locales$2e$ts__$5b$middleware$5d$__$28$ecmascript$29$__[
            "locales"
          ].includes(short)
        ) {
          return short;
        }
      }
      return __TURBOPACK__imported__module__$5b$project$5d2f$lang$2f$locales$2e$ts__$5b$middleware$5d$__$28$ecmascript$29$__[
        "defaultLocale"
      ];
    };
  },
  "[project]/proxy.ts [middleware] (ecmascript)",
  (__turbopack_context__) => {
    "use strict";

    __turbopack_context__.s(["config", () => config, "proxy", () => proxy]);
    var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$2$2e$6_$40$babel$2b$core$40$7$2e$2_b2b5bf9f887181a2984b81848e41da58$2f$node_modules$2f$next$2f$server$2e$js__$5b$middleware$5d$__$28$ecmascript$29$__ =
      __turbopack_context__.i(
        "[project]/node_modules/.pnpm/next@16.2.6_@babel+core@7.2_b2b5bf9f887181a2984b81848e41da58/node_modules/next/server.js [middleware] (ecmascript)",
      );
    var __TURBOPACK__imported__module__$5b$project$5d2f$lang$2f$matchLocale$2e$ts__$5b$middleware$5d$__$28$ecmascript$29$__ =
      __turbopack_context__.i(
        "[project]/lang/matchLocale.ts [middleware] (ecmascript)",
      );
    var __TURBOPACK__imported__module__$5b$project$5d2f$lang$2f$locales$2e$ts__$5b$middleware$5d$__$28$ecmascript$29$__ =
      __turbopack_context__.i(
        "[project]/lang/locales.ts [middleware] (ecmascript)",
      );
    const PUBLIC_FILE = /\.(.*)$/;
    const proxy = (request) => {
      const { pathname } = request.nextUrl;
      if (PUBLIC_FILE.test(pathname)) {
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$2$2e$6_$40$babel$2b$core$40$7$2e$2_b2b5bf9f887181a2984b81848e41da58$2f$node_modules$2f$next$2f$server$2e$js__$5b$middleware$5d$__$28$ecmascript$29$__[
          "NextResponse"
        ].next();
      }
      const segments = pathname.split("/").filter(Boolean);
      const firstSegment = segments[0];
      if (
        firstSegment &&
        __TURBOPACK__imported__module__$5b$project$5d2f$lang$2f$locales$2e$ts__$5b$middleware$5d$__$28$ecmascript$29$__[
          "locales"
        ].includes(firstSegment)
      ) {
        const requestHeaders = new Headers(request.headers);
        requestHeaders.set(
          __TURBOPACK__imported__module__$5b$project$5d2f$lang$2f$locales$2e$ts__$5b$middleware$5d$__$28$ecmascript$29$__[
            "LOCALE_REQUEST_HEADER"
          ],
          firstSegment,
        );
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$2$2e$6_$40$babel$2b$core$40$7$2e$2_b2b5bf9f887181a2984b81848e41da58$2f$node_modules$2f$next$2f$server$2e$js__$5b$middleware$5d$__$28$ecmascript$29$__[
          "NextResponse"
        ].next({
          request: {
            headers: requestHeaders,
          },
        });
      }
      const preferred = (0,
      __TURBOPACK__imported__module__$5b$project$5d2f$lang$2f$matchLocale$2e$ts__$5b$middleware$5d$__$28$ecmascript$29$__[
        "getLocaleFromAcceptLanguage"
      ])(request.headers.get("accept-language"));
      const url = request.nextUrl.clone();
      const rest = pathname === "/" ? "" : pathname;
      url.pathname = `/${preferred}${rest}`;
      return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$2$2e$6_$40$babel$2b$core$40$7$2e$2_b2b5bf9f887181a2984b81848e41da58$2f$node_modules$2f$next$2f$server$2e$js__$5b$middleware$5d$__$28$ecmascript$29$__[
        "NextResponse"
      ].redirect(url);
    };
    const config = {
      matcher: ["/((?!_next|favicon.ico).*)"],
    };
  },
];

//# sourceMappingURL=%5Broot-of-the-server%5D__06lm-5s._.js.map
