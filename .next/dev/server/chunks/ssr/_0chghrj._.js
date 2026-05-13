module.exports = [
  "[project]/lang/getMessages.ts [app-rsc] (ecmascript) <locals>",
  (__turbopack_context__) => {
    "use strict";

    __turbopack_context__.s(["getMessages", () => getMessages]);
    var __TURBOPACK__imported__module__$5b$project$5d2f$lang$2f$locales$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ =
      __turbopack_context__.i(
        "[project]/lang/locales.ts [app-rsc] (ecmascript)",
      );
    const messageLoaders = {
      en: () =>
        __turbopack_context__
          .A(
            "[project]/lang/messages/en.json.[json].cjs [app-rsc] (ecmascript, async loader)",
          )
          .then((mod) => mod.default),
      es: () =>
        __turbopack_context__
          .A(
            "[project]/lang/messages/es.json.[json].cjs [app-rsc] (ecmascript, async loader)",
          )
          .then((mod) => mod.default),
    };
    const getMessages = async (locale) => {
      return messageLoaders[locale]();
    };
  },
  "[project]/app/[locale]/layout.tsx [app-rsc] (ecmascript)",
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
          title: "JamesXP",
        };
      }
      const locale = localeParam;
      const messages = await (0,
      __TURBOPACK__imported__module__$5b$project$5d2f$lang$2f$getMessages$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__[
        "getMessages"
      ])(locale);
      return {
        title: messages.home.meta.title,
        description: messages.home.meta.description,
      };
    };
    const LocaleLayout = async ({ children, params: _params }) => {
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
    const __TURBOPACK__default__export__ = LocaleLayout;
  },
  "[project]/app/[locale]/layout.tsx [app-rsc] (ecmascript, Next.js Server Component)",
  (__turbopack_context__) => {
    __turbopack_context__.n(
      __turbopack_context__.i(
        "[project]/app/[locale]/layout.tsx [app-rsc] (ecmascript)",
      ),
    );
  },
];

//# sourceMappingURL=_0chghrj._.js.map
