module.exports = [
  "[project]/app/[locale]/news/layout.tsx [app-rsc] (ecmascript)",
  (__turbopack_context__) => {
    "use strict";

    __turbopack_context__.s([
      "default",
      () => __TURBOPACK__default__export__,
      "generateMetadata",
      () => generateMetadata,
    ]);
    var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$2$2e$6_$40$babel$2b$core$40$7$2e$2_b2b5bf9f887181a2984b81848e41da58$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ =
      __turbopack_context__.i(
        "[project]/node_modules/.pnpm/next@16.2.6_@babel+core@7.2_b2b5bf9f887181a2984b81848e41da58/node_modules/next/dist/server/route-modules/app-page/vendored/rsc/react-jsx-dev-runtime.js [app-rsc] (ecmascript)",
      );
    var __TURBOPACK__imported__module__$5b$project$5d2f$lang$2f$getMessages$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__ =
      __turbopack_context__.i(
        "[project]/lang/getMessages.ts [app-rsc] (ecmascript) <locals>",
      );
    var __TURBOPACK__imported__module__$5b$project$5d2f$lang$2f$locales$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ =
      __turbopack_context__.i(
        "[project]/lang/locales.ts [app-rsc] (ecmascript)",
      );
    const generateMetadata = async ({ params }) => {
      const { locale: localeParam } = await params;
      if (
        !__TURBOPACK__imported__module__$5b$project$5d2f$lang$2f$locales$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__[
          "locales"
        ].includes(localeParam)
      ) {
        return {
          title: "News",
        };
      }
      const locale = localeParam;
      const messages = await (0,
      __TURBOPACK__imported__module__$5b$project$5d2f$lang$2f$getMessages$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__[
        "getMessages"
      ])(locale);
      return {
        title: messages.news.meta.title,
        description: messages.news.meta.description,
      };
    };
    const NewsLayout = async ({ children }) => {
      return /*#__PURE__*/ (0,
      __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$2$2e$6_$40$babel$2b$core$40$7$2e$2_b2b5bf9f887181a2984b81848e41da58$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__[
        "jsxDEV"
      ])(
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$2$2e$6_$40$babel$2b$core$40$7$2e$2_b2b5bf9f887181a2984b81848e41da58$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__[
          "Fragment"
        ],
        {
          children: children,
        },
        void 0,
        false,
      );
    };
    const __TURBOPACK__default__export__ = NewsLayout;
  },
  "[project]/app/[locale]/news/layout.tsx [app-rsc] (ecmascript, Next.js Server Component)",
  (__turbopack_context__) => {
    __turbopack_context__.n(
      __turbopack_context__.i(
        "[project]/app/[locale]/news/layout.tsx [app-rsc] (ecmascript)",
      ),
    );
  },
];

//# sourceMappingURL=app_%5Blocale%5D_news_layout_tsx_0tw-jip._.js.map
