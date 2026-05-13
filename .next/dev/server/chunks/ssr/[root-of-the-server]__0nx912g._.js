module.exports = [
  "[externals]/next/dist/shared/lib/no-fallback-error.external.js [external] (next/dist/shared/lib/no-fallback-error.external.js, cjs)",
  (__turbopack_context__, module, exports) => {
    const mod = __turbopack_context__.x(
      "next/dist/shared/lib/no-fallback-error.external.js",
      () => require("next/dist/shared/lib/no-fallback-error.external.js"),
    );

    module.exports = mod;
  },
  "[project]/constants/home-media.ts [app-rsc] (ecmascript)",
  (__turbopack_context__) => {
    "use strict";

    /**
     * Static media paths for the Home page (exported from Figma via PNG).
     * PNG is used here because the design pipeline exports raster assets as PNG.
     */ __turbopack_context__.s(["HOME_MEDIA", () => HOME_MEDIA]);
    const HOME_MEDIA = {
      hero: {
        joystick: "/images/home/hero-joystick.png",
        servicesBackdrop: "/images/home/services-hero-bg.png",
        /** Wide featured art (Figma Rectangle 4) — placed after story, before services. */ featuredSpotlight:
          "/images/home/featured-spotlight.png",
      },
      trending: [
        "/images/home/trending-1.png",
        "/images/home/trending-2.png",
        "/images/home/trending-3.png",
        "/images/home/trending-4.png",
      ],
      projects: [
        "/images/home/project-1.png",
        "/images/home/project-2.png",
        "/images/home/project-3.png",
        "/images/home/project-4.png",
        "/images/home/project-5.png",
        "/images/home/project-6.png",
      ],
      engines: {
        unreal: "/images/home/logo-unreal.png",
        unity: "/images/home/logo-unity.png",
        cryengine: "/images/home/logo-cryengine.png",
      },
    };
  },
  "[project]/components/organisms/home/HomeFeaturedSpotlight.tsx [app-rsc] (ecmascript)",
  (__turbopack_context__) => {
    "use strict";

    __turbopack_context__.s([
      "HomeFeaturedSpotlight",
      () => HomeFeaturedSpotlight,
    ]);
    var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$2$2e$6_$40$babel$2b$core$40$7$2e$2_b2b5bf9f887181a2984b81848e41da58$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ =
      __turbopack_context__.i(
        "[project]/node_modules/.pnpm/next@16.2.6_@babel+core@7.2_b2b5bf9f887181a2984b81848e41da58/node_modules/next/dist/server/route-modules/app-page/vendored/rsc/react-jsx-dev-runtime.js [app-rsc] (ecmascript)",
      );
    var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$2$2e$6_$40$babel$2b$core$40$7$2e$2_b2b5bf9f887181a2984b81848e41da58$2f$node_modules$2f$next$2f$image$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ =
      __turbopack_context__.i(
        "[project]/node_modules/.pnpm/next@16.2.6_@babel+core@7.2_b2b5bf9f887181a2984b81848e41da58/node_modules/next/image.js [app-rsc] (ecmascript)",
      );
    var __TURBOPACK__imported__module__$5b$project$5d2f$constants$2f$home$2d$media$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ =
      __turbopack_context__.i(
        "[project]/constants/home-media.ts [app-rsc] (ecmascript)",
      );
    var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$utils$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ =
      __turbopack_context__.i("[project]/lib/utils.ts [app-rsc] (ecmascript)");
    const HomeFeaturedSpotlight = ({ imageAlt, className }) => {
      return /*#__PURE__*/ (0,
      __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$2$2e$6_$40$babel$2b$core$40$7$2e$2_b2b5bf9f887181a2984b81848e41da58$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__[
        "jsxDEV"
      ])(
        "section",
        {
          "aria-label": imageAlt,
          className: (0,
          __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$utils$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__[
            "cn"
          ])("relative w-full py-10 sm:py-12 lg:py-14", className),
          children: /*#__PURE__*/ (0,
          __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$2$2e$6_$40$babel$2b$core$40$7$2e$2_b2b5bf9f887181a2984b81848e41da58$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__[
            "jsxDEV"
          ])(
            "div",
            {
              className:
                "relative left-1/2 w-screen max-w-[100vw] -translate-x-1/2 px-[clamp(1rem,10.25vw,9.1875rem)]",
              children: /*#__PURE__*/ (0,
              __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$2$2e$6_$40$babel$2b$core$40$7$2e$2_b2b5bf9f887181a2984b81848e41da58$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__[
                "jsxDEV"
              ])(
                "div",
                {
                  className:
                    "relative w-full overflow-hidden rounded-[20px] shadow-[var(--shadow-card)] ring-1 ring-inset ring-white/10",
                  children: /*#__PURE__*/ (0,
                  __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$2$2e$6_$40$babel$2b$core$40$7$2e$2_b2b5bf9f887181a2984b81848e41da58$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__[
                    "jsxDEV"
                  ])(
                    "div",
                    {
                      className: "relative aspect-[1146/462] w-full max-w-none",
                      children: [
                        /*#__PURE__*/ (0,
                        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$2$2e$6_$40$babel$2b$core$40$7$2e$2_b2b5bf9f887181a2984b81848e41da58$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__[
                          "jsxDEV"
                        ])(
                          __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$2$2e$6_$40$babel$2b$core$40$7$2e$2_b2b5bf9f887181a2984b81848e41da58$2f$node_modules$2f$next$2f$image$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__[
                            "default"
                          ],
                          {
                            src: __TURBOPACK__imported__module__$5b$project$5d2f$constants$2f$home$2d$media$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__[
                              "HOME_MEDIA"
                            ].hero.featuredSpotlight,
                            alt: imageAlt,
                            fill: true,
                            sizes: "100vw",
                            className: "object-cover object-center",
                            priority: false,
                          },
                          void 0,
                          false,
                          {
                            fileName:
                              "[project]/components/organisms/home/HomeFeaturedSpotlight.tsx",
                            lineNumber: 23,
                            columnNumber: 13,
                          },
                          ("TURBOPACK compile-time value", void 0),
                        ),
                        /*#__PURE__*/ (0,
                        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$2$2e$6_$40$babel$2b$core$40$7$2e$2_b2b5bf9f887181a2984b81848e41da58$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__[
                          "jsxDEV"
                        ])(
                          "div",
                          {
                            className:
                              "pointer-events-none absolute inset-0 bg-gradient-to-r from-black/70 via-black/25 to-black/55",
                            "aria-hidden": true,
                          },
                          void 0,
                          false,
                          {
                            fileName:
                              "[project]/components/organisms/home/HomeFeaturedSpotlight.tsx",
                            lineNumber: 31,
                            columnNumber: 13,
                          },
                          ("TURBOPACK compile-time value", void 0),
                        ),
                        /*#__PURE__*/ (0,
                        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$2$2e$6_$40$babel$2b$core$40$7$2e$2_b2b5bf9f887181a2984b81848e41da58$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__[
                          "jsxDEV"
                        ])(
                          "div",
                          {
                            className:
                              "pointer-events-none absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-black/80 to-transparent",
                            "aria-hidden": true,
                          },
                          void 0,
                          false,
                          {
                            fileName:
                              "[project]/components/organisms/home/HomeFeaturedSpotlight.tsx",
                            lineNumber: 35,
                            columnNumber: 13,
                          },
                          ("TURBOPACK compile-time value", void 0),
                        ),
                      ],
                    },
                    void 0,
                    true,
                    {
                      fileName:
                        "[project]/components/organisms/home/HomeFeaturedSpotlight.tsx",
                      lineNumber: 22,
                      columnNumber: 11,
                    },
                    ("TURBOPACK compile-time value", void 0),
                  ),
                },
                void 0,
                false,
                {
                  fileName:
                    "[project]/components/organisms/home/HomeFeaturedSpotlight.tsx",
                  lineNumber: 21,
                  columnNumber: 9,
                },
                ("TURBOPACK compile-time value", void 0),
              ),
            },
            void 0,
            false,
            {
              fileName:
                "[project]/components/organisms/home/HomeFeaturedSpotlight.tsx",
              lineNumber: 20,
              columnNumber: 7,
            },
            ("TURBOPACK compile-time value", void 0),
          ),
        },
        void 0,
        false,
        {
          fileName:
            "[project]/components/organisms/home/HomeFeaturedSpotlight.tsx",
          lineNumber: 16,
          columnNumber: 5,
        },
        ("TURBOPACK compile-time value", void 0),
      );
    };
  },
  "[project]/components/atoms/svg/SocialIconFacebook.tsx [app-rsc] (ecmascript)",
  (__turbopack_context__) => {
    "use strict";

    __turbopack_context__.s(["SocialIconFacebook", () => SocialIconFacebook]);
    var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$2$2e$6_$40$babel$2b$core$40$7$2e$2_b2b5bf9f887181a2984b81848e41da58$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ =
      __turbopack_context__.i(
        "[project]/node_modules/.pnpm/next@16.2.6_@babel+core@7.2_b2b5bf9f887181a2984b81848e41da58/node_modules/next/dist/server/route-modules/app-page/vendored/rsc/react-jsx-dev-runtime.js [app-rsc] (ecmascript)",
      );
    const SocialIconFacebook = (props) =>
      /*#__PURE__*/ (0,
      __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$2$2e$6_$40$babel$2b$core$40$7$2e$2_b2b5bf9f887181a2984b81848e41da58$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__[
        "jsxDEV"
      ])(
        "svg",
        {
          viewBox: "0 0 24 24",
          fill: "currentColor",
          "aria-hidden": true,
          ...props,
          children: /*#__PURE__*/ (0,
          __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$2$2e$6_$40$babel$2b$core$40$7$2e$2_b2b5bf9f887181a2984b81848e41da58$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__[
            "jsxDEV"
          ])(
            "path",
            {
              d: "M13.5 22v-8h2.7l.4-3.1H13.5V9.1c0-.9.25-1.5 1.6-1.5h1.7V4.7c-.3 0-1.3-.1-2.4-.1-2.4 0-4 1.5-4 4.1v2.3H7v3.1h2.4V22h4.1Z",
            },
            void 0,
            false,
            {
              fileName: "[project]/components/atoms/svg/SocialIconFacebook.tsx",
              lineNumber: 5,
              columnNumber: 5,
            },
            ("TURBOPACK compile-time value", void 0),
          ),
        },
        void 0,
        false,
        {
          fileName: "[project]/components/atoms/svg/SocialIconFacebook.tsx",
          lineNumber: 4,
          columnNumber: 3,
        },
        ("TURBOPACK compile-time value", void 0),
      );
  },
  "[project]/components/atoms/svg/SocialIconInstagram.tsx [app-rsc] (ecmascript)",
  (__turbopack_context__) => {
    "use strict";

    __turbopack_context__.s(["SocialIconInstagram", () => SocialIconInstagram]);
    var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$2$2e$6_$40$babel$2b$core$40$7$2e$2_b2b5bf9f887181a2984b81848e41da58$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ =
      __turbopack_context__.i(
        "[project]/node_modules/.pnpm/next@16.2.6_@babel+core@7.2_b2b5bf9f887181a2984b81848e41da58/node_modules/next/dist/server/route-modules/app-page/vendored/rsc/react-jsx-dev-runtime.js [app-rsc] (ecmascript)",
      );
    const SocialIconInstagram = (props) =>
      /*#__PURE__*/ (0,
      __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$2$2e$6_$40$babel$2b$core$40$7$2e$2_b2b5bf9f887181a2984b81848e41da58$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__[
        "jsxDEV"
      ])(
        "svg",
        {
          viewBox: "0 0 24 24",
          fill: "none",
          stroke: "currentColor",
          strokeWidth: "2",
          "aria-hidden": true,
          ...props,
          children: [
            /*#__PURE__*/ (0,
            __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$2$2e$6_$40$babel$2b$core$40$7$2e$2_b2b5bf9f887181a2984b81848e41da58$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__[
              "jsxDEV"
            ])(
              "rect",
              {
                x: "3",
                y: "3",
                width: "18",
                height: "18",
                rx: "5",
                ry: "5",
              },
              void 0,
              false,
              {
                fileName:
                  "[project]/components/atoms/svg/SocialIconInstagram.tsx",
                lineNumber: 5,
                columnNumber: 5,
              },
              ("TURBOPACK compile-time value", void 0),
            ),
            /*#__PURE__*/ (0,
            __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$2$2e$6_$40$babel$2b$core$40$7$2e$2_b2b5bf9f887181a2984b81848e41da58$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__[
              "jsxDEV"
            ])(
              "circle",
              {
                cx: "12",
                cy: "12",
                r: "4",
              },
              void 0,
              false,
              {
                fileName:
                  "[project]/components/atoms/svg/SocialIconInstagram.tsx",
                lineNumber: 6,
                columnNumber: 5,
              },
              ("TURBOPACK compile-time value", void 0),
            ),
            /*#__PURE__*/ (0,
            __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$2$2e$6_$40$babel$2b$core$40$7$2e$2_b2b5bf9f887181a2984b81848e41da58$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__[
              "jsxDEV"
            ])(
              "circle",
              {
                cx: "17.5",
                cy: "6.5",
                r: "1.5",
                fill: "currentColor",
                stroke: "none",
              },
              void 0,
              false,
              {
                fileName:
                  "[project]/components/atoms/svg/SocialIconInstagram.tsx",
                lineNumber: 7,
                columnNumber: 5,
              },
              ("TURBOPACK compile-time value", void 0),
            ),
          ],
        },
        void 0,
        true,
        {
          fileName: "[project]/components/atoms/svg/SocialIconInstagram.tsx",
          lineNumber: 4,
          columnNumber: 3,
        },
        ("TURBOPACK compile-time value", void 0),
      );
  },
  "[project]/components/atoms/svg/SocialIconLinkedin.tsx [app-rsc] (ecmascript)",
  (__turbopack_context__) => {
    "use strict";

    __turbopack_context__.s(["SocialIconLinkedin", () => SocialIconLinkedin]);
    var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$2$2e$6_$40$babel$2b$core$40$7$2e$2_b2b5bf9f887181a2984b81848e41da58$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ =
      __turbopack_context__.i(
        "[project]/node_modules/.pnpm/next@16.2.6_@babel+core@7.2_b2b5bf9f887181a2984b81848e41da58/node_modules/next/dist/server/route-modules/app-page/vendored/rsc/react-jsx-dev-runtime.js [app-rsc] (ecmascript)",
      );
    const SocialIconLinkedin = (props) =>
      /*#__PURE__*/ (0,
      __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$2$2e$6_$40$babel$2b$core$40$7$2e$2_b2b5bf9f887181a2984b81848e41da58$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__[
        "jsxDEV"
      ])(
        "svg",
        {
          viewBox: "0 0 24 24",
          fill: "currentColor",
          "aria-hidden": true,
          ...props,
          children: /*#__PURE__*/ (0,
          __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$2$2e$6_$40$babel$2b$core$40$7$2e$2_b2b5bf9f887181a2984b81848e41da58$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__[
            "jsxDEV"
          ])(
            "path",
            {
              d: "M6.5 6.5a2 2 0 1 1 0-4 2 2 0 0 1 0 4ZM4 22V8h5v14H4Zm7 0V8h4.8v1.9h.1c.7-1.3 2.4-2.7 4.9-2.7 5.2 0 6.2 3.4 6.2 7.8V22h-5v-6.1c0-1.5 0-3.4-2.1-3.4-2.1 0-2.4 1.6-2.4 3.2V22H11Z",
            },
            void 0,
            false,
            {
              fileName: "[project]/components/atoms/svg/SocialIconLinkedin.tsx",
              lineNumber: 5,
              columnNumber: 5,
            },
            ("TURBOPACK compile-time value", void 0),
          ),
        },
        void 0,
        false,
        {
          fileName: "[project]/components/atoms/svg/SocialIconLinkedin.tsx",
          lineNumber: 4,
          columnNumber: 3,
        },
        ("TURBOPACK compile-time value", void 0),
      );
  },
  "[project]/components/atoms/svg/SocialIconTwitter.tsx [app-rsc] (ecmascript)",
  (__turbopack_context__) => {
    "use strict";

    __turbopack_context__.s(["SocialIconTwitter", () => SocialIconTwitter]);
    var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$2$2e$6_$40$babel$2b$core$40$7$2e$2_b2b5bf9f887181a2984b81848e41da58$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ =
      __turbopack_context__.i(
        "[project]/node_modules/.pnpm/next@16.2.6_@babel+core@7.2_b2b5bf9f887181a2984b81848e41da58/node_modules/next/dist/server/route-modules/app-page/vendored/rsc/react-jsx-dev-runtime.js [app-rsc] (ecmascript)",
      );
    const SocialIconTwitter = (props) =>
      /*#__PURE__*/ (0,
      __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$2$2e$6_$40$babel$2b$core$40$7$2e$2_b2b5bf9f887181a2984b81848e41da58$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__[
        "jsxDEV"
      ])(
        "svg",
        {
          viewBox: "0 0 24 24",
          fill: "currentColor",
          "aria-hidden": true,
          ...props,
          children: /*#__PURE__*/ (0,
          __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$2$2e$6_$40$babel$2b$core$40$7$2e$2_b2b5bf9f887181a2984b81848e41da58$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__[
            "jsxDEV"
          ])(
            "path",
            {
              d: "M18.244 3H21l-6.5 7.4L22 21h-6.9l-4.4-5.8L5.45 21H2.8l7-8L2 3h7l4 5.3L18.244 3Zm-2.5 16h1.7L8.5 5H6.7l8.044 14Z",
            },
            void 0,
            false,
            {
              fileName: "[project]/components/atoms/svg/SocialIconTwitter.tsx",
              lineNumber: 5,
              columnNumber: 5,
            },
            ("TURBOPACK compile-time value", void 0),
          ),
        },
        void 0,
        false,
        {
          fileName: "[project]/components/atoms/svg/SocialIconTwitter.tsx",
          lineNumber: 4,
          columnNumber: 3,
        },
        ("TURBOPACK compile-time value", void 0),
      );
  },
  "[project]/constants/home-layout.ts [app-rsc] (ecmascript)",
  (__turbopack_context__) => {
    "use strict";

    /**
     * Layout tokens derived from the Figma home frame (1440px reference).
     * Horizontal inset ≈147px; hero column ratio 527:806; services content width 1045px.
     */ __turbopack_context__.s([
      "HOME_GUTTER_REM",
      () => HOME_GUTTER_REM,
      "HOME_INTRO_MAX_REM",
      () => HOME_INTRO_MAX_REM,
      "HOME_NEWSLETTER_CARD_MAX_REM",
      () => HOME_NEWSLETTER_CARD_MAX_REM,
      "HOME_SERVICES_PANEL_MAX_REM",
      () => HOME_SERVICES_PANEL_MAX_REM,
      "HOME_STORY_TEXT_MAX_REM",
      () => HOME_STORY_TEXT_MAX_REM,
      "homeStageClassName",
      () => homeStageClassName,
    ]);
    const HOME_GUTTER_REM = "9.1875rem"; // 147px @ 16px root
    const homeStageClassName = `w-full max-w-none px-[clamp(1rem,10.25vw,${HOME_GUTTER_REM})]`;
    const HOME_INTRO_MAX_REM = "51.625rem"; // 826px
    const HOME_STORY_TEXT_MAX_REM = "34.0625rem"; // 545px
    const HOME_SERVICES_PANEL_MAX_REM = "65.3125rem"; // 1045px
    const HOME_NEWSLETTER_CARD_MAX_REM = "73.125rem"; // 1170px
  },
  "[project]/components/atoms/home/HomeStage.tsx [app-rsc] (ecmascript)",
  (__turbopack_context__) => {
    "use strict";

    __turbopack_context__.s(["HomeStage", () => HomeStage]);
    var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$2$2e$6_$40$babel$2b$core$40$7$2e$2_b2b5bf9f887181a2984b81848e41da58$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ =
      __turbopack_context__.i(
        "[project]/node_modules/.pnpm/next@16.2.6_@babel+core@7.2_b2b5bf9f887181a2984b81848e41da58/node_modules/next/dist/server/route-modules/app-page/vendored/rsc/react-jsx-dev-runtime.js [app-rsc] (ecmascript)",
      );
    var __TURBOPACK__imported__module__$5b$project$5d2f$constants$2f$home$2d$layout$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ =
      __turbopack_context__.i(
        "[project]/constants/home-layout.ts [app-rsc] (ecmascript)",
      );
    var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$utils$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ =
      __turbopack_context__.i("[project]/lib/utils.ts [app-rsc] (ecmascript)");
    const HomeStage = ({ children, className }) => {
      return /*#__PURE__*/ (0,
      __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$2$2e$6_$40$babel$2b$core$40$7$2e$2_b2b5bf9f887181a2984b81848e41da58$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__[
        "jsxDEV"
      ])(
        "div",
        {
          className: (0,
          __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$utils$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__[
            "cn"
          ])(
            __TURBOPACK__imported__module__$5b$project$5d2f$constants$2f$home$2d$layout$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__[
              "homeStageClassName"
            ],
            className,
          ),
          children: children,
        },
        void 0,
        false,
        {
          fileName: "[project]/components/atoms/home/HomeStage.tsx",
          lineNumber: 15,
          columnNumber: 10,
        },
        ("TURBOPACK compile-time value", void 0),
      );
    };
  },
  "[project]/components/organisms/home/HomeFooter.tsx [app-rsc] (ecmascript)",
  (__turbopack_context__) => {
    "use strict";

    __turbopack_context__.s(["HomeFooter", () => HomeFooter]);
    var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$2$2e$6_$40$babel$2b$core$40$7$2e$2_b2b5bf9f887181a2984b81848e41da58$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ =
      __turbopack_context__.i(
        "[project]/node_modules/.pnpm/next@16.2.6_@babel+core@7.2_b2b5bf9f887181a2984b81848e41da58/node_modules/next/dist/server/route-modules/app-page/vendored/rsc/react-jsx-dev-runtime.js [app-rsc] (ecmascript)",
      );
    var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$2$2e$6_$40$babel$2b$core$40$7$2e$2_b2b5bf9f887181a2984b81848e41da58$2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$react$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ =
      __turbopack_context__.i(
        "[project]/node_modules/.pnpm/next@16.2.6_@babel+core@7.2_b2b5bf9f887181a2984b81848e41da58/node_modules/next/dist/client/app-dir/link.react-server.js [app-rsc] (ecmascript)",
      );
    var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$atoms$2f$svg$2f$SocialIconFacebook$2e$tsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ =
      __turbopack_context__.i(
        "[project]/components/atoms/svg/SocialIconFacebook.tsx [app-rsc] (ecmascript)",
      );
    var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$atoms$2f$svg$2f$SocialIconInstagram$2e$tsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ =
      __turbopack_context__.i(
        "[project]/components/atoms/svg/SocialIconInstagram.tsx [app-rsc] (ecmascript)",
      );
    var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$atoms$2f$svg$2f$SocialIconLinkedin$2e$tsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ =
      __turbopack_context__.i(
        "[project]/components/atoms/svg/SocialIconLinkedin.tsx [app-rsc] (ecmascript)",
      );
    var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$atoms$2f$svg$2f$SocialIconTwitter$2e$tsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ =
      __turbopack_context__.i(
        "[project]/components/atoms/svg/SocialIconTwitter.tsx [app-rsc] (ecmascript)",
      );
    var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$atoms$2f$home$2f$HomeStage$2e$tsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ =
      __turbopack_context__.i(
        "[project]/components/atoms/home/HomeStage.tsx [app-rsc] (ecmascript)",
      );
    var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$utils$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ =
      __turbopack_context__.i("[project]/lib/utils.ts [app-rsc] (ecmascript)");
    const resolveFooterHref = (locale, href) => {
      if (href.startsWith("#")) {
        return `/${locale}${href}`;
      }
      return href;
    };
    const HomeFooter = ({ locale, brandName, copy, brandMark, className }) => {
      const social = [
        {
          Icon: __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$atoms$2f$svg$2f$SocialIconFacebook$2e$tsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__[
            "SocialIconFacebook"
          ],
          label: copy.a11y.socialFacebook,
          href: "https://www.facebook.com/",
        },
        {
          Icon: __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$atoms$2f$svg$2f$SocialIconInstagram$2e$tsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__[
            "SocialIconInstagram"
          ],
          label: copy.a11y.socialInstagram,
          href: "https://www.instagram.com/",
        },
        {
          Icon: __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$atoms$2f$svg$2f$SocialIconTwitter$2e$tsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__[
            "SocialIconTwitter"
          ],
          label: copy.a11y.socialTwitter,
          href: "https://twitter.com/",
        },
        {
          Icon: __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$atoms$2f$svg$2f$SocialIconLinkedin$2e$tsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__[
            "SocialIconLinkedin"
          ],
          label: copy.a11y.socialLinkedin,
          href: "https://www.linkedin.com/",
        },
      ];
      return /*#__PURE__*/ (0,
      __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$2$2e$6_$40$babel$2b$core$40$7$2e$2_b2b5bf9f887181a2984b81848e41da58$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__[
        "jsxDEV"
      ])(
        "footer",
        {
          className: (0,
          __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$utils$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__[
            "cn"
          ])(
            "w-full bg-[var(--color-surface-footer)] text-[var(--color-text-primary)]",
            className,
          ),
          children: /*#__PURE__*/ (0,
          __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$2$2e$6_$40$babel$2b$core$40$7$2e$2_b2b5bf9f887181a2984b81848e41da58$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__[
            "jsxDEV"
          ])(
            __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$atoms$2f$home$2f$HomeStage$2e$tsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__[
              "HomeStage"
            ],
            {
              children: /*#__PURE__*/ (0,
              __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$2$2e$6_$40$babel$2b$core$40$7$2e$2_b2b5bf9f887181a2984b81848e41da58$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__[
                "jsxDEV"
              ])(
                "div",
                {
                  className: "space-y-12 py-16 sm:py-20",
                  children: [
                    /*#__PURE__*/ (0,
                    __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$2$2e$6_$40$babel$2b$core$40$7$2e$2_b2b5bf9f887181a2984b81848e41da58$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__[
                      "jsxDEV"
                    ])(
                      "div",
                      {
                        className:
                          "grid w-full gap-12 lg:grid-cols-4 lg:gap-8 xl:gap-12",
                        children: [
                          /*#__PURE__*/ (0,
                          __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$2$2e$6_$40$babel$2b$core$40$7$2e$2_b2b5bf9f887181a2984b81848e41da58$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__[
                            "jsxDEV"
                          ])(
                            "div",
                            {
                              className: "space-y-4",
                              children: [
                                /*#__PURE__*/ (0,
                                __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$2$2e$6_$40$babel$2b$core$40$7$2e$2_b2b5bf9f887181a2984b81848e41da58$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__[
                                  "jsxDEV"
                                ])(
                                  "div",
                                  {
                                    className: "flex items-center gap-2.5",
                                    children: [
                                      brandMark
                                        ? /*#__PURE__*/ (0,
                                          __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$2$2e$6_$40$babel$2b$core$40$7$2e$2_b2b5bf9f887181a2984b81848e41da58$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__[
                                            "jsxDEV"
                                          ])(
                                            "span",
                                            {
                                              className:
                                                "flex shrink-0 items-center text-[var(--color-brand-primary)]",
                                              children: brandMark,
                                            },
                                            void 0,
                                            false,
                                            {
                                              fileName:
                                                "[project]/components/organisms/home/HomeFooter.tsx",
                                              lineNumber: 66,
                                              columnNumber: 30,
                                            },
                                            ("TURBOPACK compile-time value",
                                            void 0),
                                          )
                                        : null,
                                      /*#__PURE__*/ (0,
                                      __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$2$2e$6_$40$babel$2b$core$40$7$2e$2_b2b5bf9f887181a2984b81848e41da58$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__[
                                        "jsxDEV"
                                      ])(
                                        "p",
                                        {
                                          className:
                                            "text-2xl font-extrabold tracking-tight text-[var(--color-text-primary)]",
                                          children: brandName,
                                        },
                                        void 0,
                                        false,
                                        {
                                          fileName:
                                            "[project]/components/organisms/home/HomeFooter.tsx",
                                          lineNumber: 67,
                                          columnNumber: 17,
                                        },
                                        ("TURBOPACK compile-time value",
                                        void 0),
                                      ),
                                    ],
                                  },
                                  void 0,
                                  true,
                                  {
                                    fileName:
                                      "[project]/components/organisms/home/HomeFooter.tsx",
                                    lineNumber: 65,
                                    columnNumber: 15,
                                  },
                                  ("TURBOPACK compile-time value", void 0),
                                ),
                                /*#__PURE__*/ (0,
                                __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$2$2e$6_$40$babel$2b$core$40$7$2e$2_b2b5bf9f887181a2984b81848e41da58$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__[
                                  "jsxDEV"
                                ])(
                                  "p",
                                  {
                                    className:
                                      "text-base leading-relaxed text-[var(--color-text-primary)]",
                                    children: copy.aboutBody,
                                  },
                                  void 0,
                                  false,
                                  {
                                    fileName:
                                      "[project]/components/organisms/home/HomeFooter.tsx",
                                    lineNumber: 69,
                                    columnNumber: 15,
                                  },
                                  ("TURBOPACK compile-time value", void 0),
                                ),
                                /*#__PURE__*/ (0,
                                __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$2$2e$6_$40$babel$2b$core$40$7$2e$2_b2b5bf9f887181a2984b81848e41da58$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__[
                                  "jsxDEV"
                                ])(
                                  "p",
                                  {
                                    className:
                                      "text-base text-[var(--color-text-primary)]",
                                    children: copy.brandHandle,
                                  },
                                  void 0,
                                  false,
                                  {
                                    fileName:
                                      "[project]/components/organisms/home/HomeFooter.tsx",
                                    lineNumber: 70,
                                    columnNumber: 15,
                                  },
                                  ("TURBOPACK compile-time value", void 0),
                                ),
                              ],
                            },
                            void 0,
                            true,
                            {
                              fileName:
                                "[project]/components/organisms/home/HomeFooter.tsx",
                              lineNumber: 64,
                              columnNumber: 13,
                            },
                            ("TURBOPACK compile-time value", void 0),
                          ),
                          /*#__PURE__*/ (0,
                          __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$2$2e$6_$40$babel$2b$core$40$7$2e$2_b2b5bf9f887181a2984b81848e41da58$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__[
                            "jsxDEV"
                          ])(
                            "div",
                            {
                              className: "space-y-4",
                              children: [
                                /*#__PURE__*/ (0,
                                __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$2$2e$6_$40$babel$2b$core$40$7$2e$2_b2b5bf9f887181a2984b81848e41da58$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__[
                                  "jsxDEV"
                                ])(
                                  "h2",
                                  {
                                    className:
                                      "text-[1.0625rem] font-medium text-[var(--color-text-primary)]",
                                    children: copy.aboutTitle,
                                  },
                                  void 0,
                                  false,
                                  {
                                    fileName:
                                      "[project]/components/organisms/home/HomeFooter.tsx",
                                    lineNumber: 73,
                                    columnNumber: 15,
                                  },
                                  ("TURBOPACK compile-time value", void 0),
                                ),
                                /*#__PURE__*/ (0,
                                __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$2$2e$6_$40$babel$2b$core$40$7$2e$2_b2b5bf9f887181a2984b81848e41da58$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__[
                                  "jsxDEV"
                                ])(
                                  "ul",
                                  {
                                    className:
                                      "flex flex-col gap-2 text-base leading-relaxed",
                                    children: copy.links.map((item) =>
                                      /*#__PURE__*/ (0,
                                      __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$2$2e$6_$40$babel$2b$core$40$7$2e$2_b2b5bf9f887181a2984b81848e41da58$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__[
                                        "jsxDEV"
                                      ])(
                                        "li",
                                        {
                                          children: /*#__PURE__*/ (0,
                                          __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$2$2e$6_$40$babel$2b$core$40$7$2e$2_b2b5bf9f887181a2984b81848e41da58$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__[
                                            "jsxDEV"
                                          ])(
                                            __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$2$2e$6_$40$babel$2b$core$40$7$2e$2_b2b5bf9f887181a2984b81848e41da58$2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$react$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__[
                                              "default"
                                            ],
                                            {
                                              href: resolveFooterHref(
                                                locale,
                                                item.href,
                                              ),
                                              className:
                                                "text-[var(--color-text-primary)] underline-offset-4 transition-colors hover:text-[var(--color-text-accent)] hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-brand-primary)]",
                                              children: item.label,
                                            },
                                            void 0,
                                            false,
                                            {
                                              fileName:
                                                "[project]/components/organisms/home/HomeFooter.tsx",
                                              lineNumber: 77,
                                              columnNumber: 21,
                                            },
                                            ("TURBOPACK compile-time value",
                                            void 0),
                                          ),
                                        },
                                        item.label,
                                        false,
                                        {
                                          fileName:
                                            "[project]/components/organisms/home/HomeFooter.tsx",
                                          lineNumber: 76,
                                          columnNumber: 19,
                                        },
                                        ("TURBOPACK compile-time value",
                                        void 0),
                                      ),
                                    ),
                                  },
                                  void 0,
                                  false,
                                  {
                                    fileName:
                                      "[project]/components/organisms/home/HomeFooter.tsx",
                                    lineNumber: 74,
                                    columnNumber: 15,
                                  },
                                  ("TURBOPACK compile-time value", void 0),
                                ),
                              ],
                            },
                            void 0,
                            true,
                            {
                              fileName:
                                "[project]/components/organisms/home/HomeFooter.tsx",
                              lineNumber: 72,
                              columnNumber: 13,
                            },
                            ("TURBOPACK compile-time value", void 0),
                          ),
                          /*#__PURE__*/ (0,
                          __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$2$2e$6_$40$babel$2b$core$40$7$2e$2_b2b5bf9f887181a2984b81848e41da58$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__[
                            "jsxDEV"
                          ])(
                            "div",
                            {
                              id: "contact",
                              className: "space-y-4",
                              children: [
                                /*#__PURE__*/ (0,
                                __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$2$2e$6_$40$babel$2b$core$40$7$2e$2_b2b5bf9f887181a2984b81848e41da58$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__[
                                  "jsxDEV"
                                ])(
                                  "h2",
                                  {
                                    className:
                                      "text-[1.0625rem] font-medium text-[var(--color-text-primary)]",
                                    children: copy.contactTitle,
                                  },
                                  void 0,
                                  false,
                                  {
                                    fileName:
                                      "[project]/components/organisms/home/HomeFooter.tsx",
                                    lineNumber: 88,
                                    columnNumber: 15,
                                  },
                                  ("TURBOPACK compile-time value", void 0),
                                ),
                                /*#__PURE__*/ (0,
                                __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$2$2e$6_$40$babel$2b$core$40$7$2e$2_b2b5bf9f887181a2984b81848e41da58$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__[
                                  "jsxDEV"
                                ])(
                                  "p",
                                  {
                                    className:
                                      "text-base leading-relaxed text-[var(--color-text-primary)]",
                                    children: copy.contactBody,
                                  },
                                  void 0,
                                  false,
                                  {
                                    fileName:
                                      "[project]/components/organisms/home/HomeFooter.tsx",
                                    lineNumber: 89,
                                    columnNumber: 15,
                                  },
                                  ("TURBOPACK compile-time value", void 0),
                                ),
                                /*#__PURE__*/ (0,
                                __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$2$2e$6_$40$babel$2b$core$40$7$2e$2_b2b5bf9f887181a2984b81848e41da58$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__[
                                  "jsxDEV"
                                ])(
                                  "p",
                                  {
                                    className:
                                      "text-base leading-relaxed text-[var(--color-text-primary)]",
                                    children: copy.midBody,
                                  },
                                  void 0,
                                  false,
                                  {
                                    fileName:
                                      "[project]/components/organisms/home/HomeFooter.tsx",
                                    lineNumber: 90,
                                    columnNumber: 15,
                                  },
                                  ("TURBOPACK compile-time value", void 0),
                                ),
                                /*#__PURE__*/ (0,
                                __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$2$2e$6_$40$babel$2b$core$40$7$2e$2_b2b5bf9f887181a2984b81848e41da58$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__[
                                  "jsxDEV"
                                ])(
                                  "p",
                                  {
                                    className: "text-base",
                                    children: /*#__PURE__*/ (0,
                                    __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$2$2e$6_$40$babel$2b$core$40$7$2e$2_b2b5bf9f887181a2984b81848e41da58$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__[
                                      "jsxDEV"
                                    ])(
                                      "a",
                                      {
                                        href: `tel:${copy.phone.replace(/\s+/g, "")}`,
                                        "aria-label": copy.a11y.phone,
                                        className:
                                          "text-[var(--color-text-primary)] underline-offset-4 transition-colors hover:text-[var(--color-text-accent)] hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-brand-primary)]",
                                        children: copy.phone,
                                      },
                                      void 0,
                                      false,
                                      {
                                        fileName:
                                          "[project]/components/organisms/home/HomeFooter.tsx",
                                        lineNumber: 92,
                                        columnNumber: 17,
                                      },
                                      ("TURBOPACK compile-time value", void 0),
                                    ),
                                  },
                                  void 0,
                                  false,
                                  {
                                    fileName:
                                      "[project]/components/organisms/home/HomeFooter.tsx",
                                    lineNumber: 91,
                                    columnNumber: 15,
                                  },
                                  ("TURBOPACK compile-time value", void 0),
                                ),
                              ],
                            },
                            void 0,
                            true,
                            {
                              fileName:
                                "[project]/components/organisms/home/HomeFooter.tsx",
                              lineNumber: 87,
                              columnNumber: 13,
                            },
                            ("TURBOPACK compile-time value", void 0),
                          ),
                          /*#__PURE__*/ (0,
                          __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$2$2e$6_$40$babel$2b$core$40$7$2e$2_b2b5bf9f887181a2984b81848e41da58$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__[
                            "jsxDEV"
                          ])(
                            "nav",
                            {
                              "aria-label": copy.a11y.socialNav,
                              className:
                                "flex flex-row flex-wrap items-center gap-3 lg:flex-col lg:items-end lg:justify-start",
                              children: social.map(({ Icon, label, href }) =>
                                /*#__PURE__*/ (0,
                                __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$2$2e$6_$40$babel$2b$core$40$7$2e$2_b2b5bf9f887181a2984b81848e41da58$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__[
                                  "jsxDEV"
                                ])(
                                  "a",
                                  {
                                    href: href,
                                    "aria-label": label,
                                    target: "_blank",
                                    rel: "noreferrer",
                                    className:
                                      "flex size-10 items-center justify-center rounded-full bg-[var(--color-text-primary)] text-[var(--color-text-inverse)] shadow-[var(--shadow-card)] transition-transform hover:-translate-y-0.5 hover:bg-[var(--color-brand-primary)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-text-primary)]",
                                    children: /*#__PURE__*/ (0,
                                    __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$2$2e$6_$40$babel$2b$core$40$7$2e$2_b2b5bf9f887181a2984b81848e41da58$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__[
                                      "jsxDEV"
                                    ])(
                                      Icon,
                                      {
                                        className: "size-4",
                                      },
                                      void 0,
                                      false,
                                      {
                                        fileName:
                                          "[project]/components/organisms/home/HomeFooter.tsx",
                                        lineNumber: 114,
                                        columnNumber: 19,
                                      },
                                      ("TURBOPACK compile-time value", void 0),
                                    ),
                                  },
                                  label,
                                  false,
                                  {
                                    fileName:
                                      "[project]/components/organisms/home/HomeFooter.tsx",
                                    lineNumber: 106,
                                    columnNumber: 17,
                                  },
                                  ("TURBOPACK compile-time value", void 0),
                                ),
                              ),
                            },
                            void 0,
                            false,
                            {
                              fileName:
                                "[project]/components/organisms/home/HomeFooter.tsx",
                              lineNumber: 101,
                              columnNumber: 13,
                            },
                            ("TURBOPACK compile-time value", void 0),
                          ),
                        ],
                      },
                      void 0,
                      true,
                      {
                        fileName:
                          "[project]/components/organisms/home/HomeFooter.tsx",
                        lineNumber: 63,
                        columnNumber: 11,
                      },
                      ("TURBOPACK compile-time value", void 0),
                    ),
                    /*#__PURE__*/ (0,
                    __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$2$2e$6_$40$babel$2b$core$40$7$2e$2_b2b5bf9f887181a2984b81848e41da58$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__[
                      "jsxDEV"
                    ])(
                      "div",
                      {
                        className:
                          "border-t border-[var(--color-border)] pt-8 text-center",
                        children: /*#__PURE__*/ (0,
                        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$2$2e$6_$40$babel$2b$core$40$7$2e$2_b2b5bf9f887181a2984b81848e41da58$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__[
                          "jsxDEV"
                        ])(
                          "p",
                          {
                            className:
                              "text-[0.8125rem] leading-[190.6%] text-[var(--color-text-primary)]",
                            children: copy.copyright,
                          },
                          void 0,
                          false,
                          {
                            fileName:
                              "[project]/components/organisms/home/HomeFooter.tsx",
                            lineNumber: 120,
                            columnNumber: 13,
                          },
                          ("TURBOPACK compile-time value", void 0),
                        ),
                      },
                      void 0,
                      false,
                      {
                        fileName:
                          "[project]/components/organisms/home/HomeFooter.tsx",
                        lineNumber: 119,
                        columnNumber: 11,
                      },
                      ("TURBOPACK compile-time value", void 0),
                    ),
                  ],
                },
                void 0,
                true,
                {
                  fileName:
                    "[project]/components/organisms/home/HomeFooter.tsx",
                  lineNumber: 62,
                  columnNumber: 9,
                },
                ("TURBOPACK compile-time value", void 0),
              ),
            },
            void 0,
            false,
            {
              fileName: "[project]/components/organisms/home/HomeFooter.tsx",
              lineNumber: 61,
              columnNumber: 7,
            },
            ("TURBOPACK compile-time value", void 0),
          ),
        },
        void 0,
        false,
        {
          fileName: "[project]/components/organisms/home/HomeFooter.tsx",
          lineNumber: 60,
          columnNumber: 5,
        },
        ("TURBOPACK compile-time value", void 0),
      );
    };
  },
  "[project]/lib/steam-app-news.ts [app-rsc] (ecmascript)",
  (__turbopack_context__) => {
    "use strict";

    __turbopack_context__.s([
      "fetchSteamAppNewsArticles",
      () => fetchSteamAppNewsArticles,
    ]);
    /**
     * Steam Web API — public app news (no API key for this interface in typical usage).
     * @see https://partner.steamgames.com/doc/webapi/ISteamNews
     *
     * Alternatives for richer feeds: GameHypes API, APITube gaming news, Steam partner APIs with keys.
     */ const STEAM_NEWS_ENDPOINT =
      "https://api.steampowered.com/ISteamNews/GetNewsForApp/v2/";
    const stripHtml = (value) =>
      value
        .replace(/<[^>]+>/g, " ")
        .replace(/\s+/g, " ")
        .trim();
    const fetchSteamAppNewsArticles = async (params) => {
      const { appId, count = 6 } = params;
      if (!Number.isFinite(appId) || appId <= 0) {
        return [];
      }
      const url = new URL(STEAM_NEWS_ENDPOINT);
      url.searchParams.set("appid", String(appId));
      url.searchParams.set("count", String(count));
      url.searchParams.set("maxlength", "320");
      url.searchParams.set("format", "json");
      try {
        const response = await fetch(url.toString(), {
          headers: {
            Accept: "application/json",
          },
          next: {
            revalidate: 1800,
          },
        });
        if (!response.ok) {
          return [];
        }
        const data = await response.json();
        const items = data.appnews?.newsitems ?? [];
        return items.map((item) => ({
          id: item.gid,
          title: item.title,
          excerpt: stripHtml(item.contents).slice(0, 240),
          sourceLabel: item.feedlabel || item.feedname || "Steam",
          publishedAt: new Date(item.date * 1000).toISOString(),
          href: item.url,
        }));
      } catch {
        return [];
      }
    };
  },
  "[project]/components/organisms/home/HomeGamingNewsSection.tsx [app-rsc] (ecmascript)",
  (__turbopack_context__) => {
    "use strict";

    __turbopack_context__.s([
      "HomeGamingNewsSection",
      () => HomeGamingNewsSection,
    ]);
    var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$2$2e$6_$40$babel$2b$core$40$7$2e$2_b2b5bf9f887181a2984b81848e41da58$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ =
      __turbopack_context__.i(
        "[project]/node_modules/.pnpm/next@16.2.6_@babel+core@7.2_b2b5bf9f887181a2984b81848e41da58/node_modules/next/dist/server/route-modules/app-page/vendored/rsc/react-jsx-dev-runtime.js [app-rsc] (ecmascript)",
      );
    var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$2$2e$6_$40$babel$2b$core$40$7$2e$2_b2b5bf9f887181a2984b81848e41da58$2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$react$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ =
      __turbopack_context__.i(
        "[project]/node_modules/.pnpm/next@16.2.6_@babel+core@7.2_b2b5bf9f887181a2984b81848e41da58/node_modules/next/dist/client/app-dir/link.react-server.js [app-rsc] (ecmascript)",
      );
    var __TURBOPACK__imported__module__$5b$project$5d2f$constants$2f$home$2d$layout$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ =
      __turbopack_context__.i(
        "[project]/constants/home-layout.ts [app-rsc] (ecmascript)",
      );
    var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$utils$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ =
      __turbopack_context__.i("[project]/lib/utils.ts [app-rsc] (ecmascript)");
    const formatDate = (iso, locale) => {
      const date = new Date(iso);
      if (Number.isNaN(date.getTime())) {
        return "";
      }
      return new Intl.DateTimeFormat(locale === "es" ? "es" : "en", {
        dateStyle: "medium",
      }).format(date);
    };
    const HomeGamingNewsSection = ({ locale, articles, copy, className }) => {
      return /*#__PURE__*/ (0,
      __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$2$2e$6_$40$babel$2b$core$40$7$2e$2_b2b5bf9f887181a2984b81848e41da58$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__[
        "jsxDEV"
      ])(
        "section",
        {
          id: "news",
          "aria-label": copy.a11y.section,
          className: (0,
          __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$utils$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__[
            "cn"
          ])(
            "w-full border-y border-[var(--color-border)]/25 bg-[var(--color-background-surface)]/80 py-16 sm:py-20 lg:py-24",
            className,
          ),
          children: /*#__PURE__*/ (0,
          __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$2$2e$6_$40$babel$2b$core$40$7$2e$2_b2b5bf9f887181a2984b81848e41da58$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__[
            "jsxDEV"
          ])(
            "div",
            {
              className:
                __TURBOPACK__imported__module__$5b$project$5d2f$constants$2f$home$2d$layout$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__[
                  "homeStageClassName"
                ],
              children: [
                /*#__PURE__*/ (0,
                __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$2$2e$6_$40$babel$2b$core$40$7$2e$2_b2b5bf9f887181a2984b81848e41da58$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__[
                  "jsxDEV"
                ])(
                  "div",
                  {
                    className: "mb-10 max-w-[51.625rem] space-y-2",
                    children: [
                      /*#__PURE__*/ (0,
                      __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$2$2e$6_$40$babel$2b$core$40$7$2e$2_b2b5bf9f887181a2984b81848e41da58$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__[
                        "jsxDEV"
                      ])(
                        "h2",
                        {
                          className:
                            "font-[family-name:var(--font-family-alt)] text-[1.75rem] font-bold leading-tight text-[var(--color-text-primary)] sm:text-[1.9375rem]",
                          children: copy.title,
                        },
                        void 0,
                        false,
                        {
                          fileName:
                            "[project]/components/organisms/home/HomeGamingNewsSection.tsx",
                          lineNumber: 53,
                          columnNumber: 11,
                        },
                        ("TURBOPACK compile-time value", void 0),
                      ),
                      /*#__PURE__*/ (0,
                      __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$2$2e$6_$40$babel$2b$core$40$7$2e$2_b2b5bf9f887181a2984b81848e41da58$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__[
                        "jsxDEV"
                      ])(
                        "p",
                        {
                          className:
                            "text-base leading-relaxed text-[var(--color-text-primary)]/90",
                          children: copy.subtitle,
                        },
                        void 0,
                        false,
                        {
                          fileName:
                            "[project]/components/organisms/home/HomeGamingNewsSection.tsx",
                          lineNumber: 56,
                          columnNumber: 11,
                        },
                        ("TURBOPACK compile-time value", void 0),
                      ),
                    ],
                  },
                  void 0,
                  true,
                  {
                    fileName:
                      "[project]/components/organisms/home/HomeGamingNewsSection.tsx",
                    lineNumber: 52,
                    columnNumber: 9,
                  },
                  ("TURBOPACK compile-time value", void 0),
                ),
                articles.length === 0
                  ? /*#__PURE__*/ (0,
                    __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$2$2e$6_$40$babel$2b$core$40$7$2e$2_b2b5bf9f887181a2984b81848e41da58$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__[
                      "jsxDEV"
                    ])(
                      "div",
                      {
                        className:
                          "rounded-[20px] border border-dashed border-[var(--color-border)] bg-[var(--color-surface-glass)] px-6 py-14 text-center backdrop-blur-sm",
                        children: [
                          /*#__PURE__*/ (0,
                          __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$2$2e$6_$40$babel$2b$core$40$7$2e$2_b2b5bf9f887181a2984b81848e41da58$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__[
                            "jsxDEV"
                          ])(
                            "p",
                            {
                              className:
                                "text-lg font-semibold text-[var(--color-text-primary)]",
                              children: copy.emptyTitle,
                            },
                            void 0,
                            false,
                            {
                              fileName:
                                "[project]/components/organisms/home/HomeGamingNewsSection.tsx",
                              lineNumber: 61,
                              columnNumber: 13,
                            },
                            ("TURBOPACK compile-time value", void 0),
                          ),
                          /*#__PURE__*/ (0,
                          __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$2$2e$6_$40$babel$2b$core$40$7$2e$2_b2b5bf9f887181a2984b81848e41da58$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__[
                            "jsxDEV"
                          ])(
                            "p",
                            {
                              className:
                                "mt-2 text-sm text-[var(--color-text-muted)]",
                              children: copy.emptyBody,
                            },
                            void 0,
                            false,
                            {
                              fileName:
                                "[project]/components/organisms/home/HomeGamingNewsSection.tsx",
                              lineNumber: 62,
                              columnNumber: 13,
                            },
                            ("TURBOPACK compile-time value", void 0),
                          ),
                        ],
                      },
                      void 0,
                      true,
                      {
                        fileName:
                          "[project]/components/organisms/home/HomeGamingNewsSection.tsx",
                        lineNumber: 60,
                        columnNumber: 11,
                      },
                      ("TURBOPACK compile-time value", void 0),
                    )
                  : /*#__PURE__*/ (0,
                    __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$2$2e$6_$40$babel$2b$core$40$7$2e$2_b2b5bf9f887181a2984b81848e41da58$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__[
                      "jsxDEV"
                    ])(
                      "ul",
                      {
                        "aria-label": copy.a11y.list,
                        className:
                          "grid gap-4 sm:grid-cols-2 xl:grid-cols-3 xl:gap-6",
                        children: articles.map((article) =>
                          /*#__PURE__*/ (0,
                          __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$2$2e$6_$40$babel$2b$core$40$7$2e$2_b2b5bf9f887181a2984b81848e41da58$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__[
                            "jsxDEV"
                          ])(
                            "li",
                            {
                              children: /*#__PURE__*/ (0,
                              __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$2$2e$6_$40$babel$2b$core$40$7$2e$2_b2b5bf9f887181a2984b81848e41da58$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__[
                                "jsxDEV"
                              ])(
                                "article",
                                {
                                  className:
                                    "flex h-full flex-col rounded-[20px] border border-[var(--color-border)]/40 bg-[var(--color-surface-elevated)]/90 p-5 shadow-[var(--shadow-card)] transition-transform duration-200 hover:-translate-y-0.5",
                                  children: [
                                    /*#__PURE__*/ (0,
                                    __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$2$2e$6_$40$babel$2b$core$40$7$2e$2_b2b5bf9f887181a2984b81848e41da58$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__[
                                      "jsxDEV"
                                    ])(
                                      "p",
                                      {
                                        className:
                                          "text-xs font-medium uppercase tracking-wide text-[var(--color-text-accent)]",
                                        children: article.sourceLabel,
                                      },
                                      void 0,
                                      false,
                                      {
                                        fileName:
                                          "[project]/components/organisms/home/HomeGamingNewsSection.tsx",
                                        lineNumber: 72,
                                        columnNumber: 19,
                                      },
                                      ("TURBOPACK compile-time value", void 0),
                                    ),
                                    /*#__PURE__*/ (0,
                                    __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$2$2e$6_$40$babel$2b$core$40$7$2e$2_b2b5bf9f887181a2984b81848e41da58$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__[
                                      "jsxDEV"
                                    ])(
                                      "h3",
                                      {
                                        className:
                                          "mt-2 line-clamp-2 text-lg font-semibold leading-snug text-[var(--color-text-primary)]",
                                        children: article.title,
                                      },
                                      void 0,
                                      false,
                                      {
                                        fileName:
                                          "[project]/components/organisms/home/HomeGamingNewsSection.tsx",
                                        lineNumber: 75,
                                        columnNumber: 19,
                                      },
                                      ("TURBOPACK compile-time value", void 0),
                                    ),
                                    /*#__PURE__*/ (0,
                                    __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$2$2e$6_$40$babel$2b$core$40$7$2e$2_b2b5bf9f887181a2984b81848e41da58$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__[
                                      "jsxDEV"
                                    ])(
                                      "p",
                                      {
                                        className:
                                          "mt-2 line-clamp-3 flex-1 text-sm leading-relaxed text-[var(--color-text-primary)]/85",
                                        children: article.excerpt,
                                      },
                                      void 0,
                                      false,
                                      {
                                        fileName:
                                          "[project]/components/organisms/home/HomeGamingNewsSection.tsx",
                                        lineNumber: 78,
                                        columnNumber: 19,
                                      },
                                      ("TURBOPACK compile-time value", void 0),
                                    ),
                                    /*#__PURE__*/ (0,
                                    __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$2$2e$6_$40$babel$2b$core$40$7$2e$2_b2b5bf9f887181a2984b81848e41da58$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__[
                                      "jsxDEV"
                                    ])(
                                      "p",
                                      {
                                        className:
                                          "mt-3 text-xs text-[var(--color-text-muted)]",
                                        children: formatDate(
                                          article.publishedAt,
                                          locale,
                                        ),
                                      },
                                      void 0,
                                      false,
                                      {
                                        fileName:
                                          "[project]/components/organisms/home/HomeGamingNewsSection.tsx",
                                        lineNumber: 81,
                                        columnNumber: 19,
                                      },
                                      ("TURBOPACK compile-time value", void 0),
                                    ),
                                    /*#__PURE__*/ (0,
                                    __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$2$2e$6_$40$babel$2b$core$40$7$2e$2_b2b5bf9f887181a2984b81848e41da58$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__[
                                      "jsxDEV"
                                    ])(
                                      __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$2$2e$6_$40$babel$2b$core$40$7$2e$2_b2b5bf9f887181a2984b81848e41da58$2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$react$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__[
                                        "default"
                                      ],
                                      {
                                        href: article.href,
                                        target: "_blank",
                                        rel: "noopener noreferrer",
                                        "aria-label": `${copy.a11y.external}: ${article.title}`,
                                        className:
                                          "mt-4 inline-flex items-center gap-2 text-sm font-medium text-[var(--color-text-accent)] underline-offset-4 hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-brand-primary)]",
                                        children: copy.readMore,
                                      },
                                      void 0,
                                      false,
                                      {
                                        fileName:
                                          "[project]/components/organisms/home/HomeGamingNewsSection.tsx",
                                        lineNumber: 82,
                                        columnNumber: 19,
                                      },
                                      ("TURBOPACK compile-time value", void 0),
                                    ),
                                  ],
                                },
                                void 0,
                                true,
                                {
                                  fileName:
                                    "[project]/components/organisms/home/HomeGamingNewsSection.tsx",
                                  lineNumber: 71,
                                  columnNumber: 17,
                                },
                                ("TURBOPACK compile-time value", void 0),
                              ),
                            },
                            article.id,
                            false,
                            {
                              fileName:
                                "[project]/components/organisms/home/HomeGamingNewsSection.tsx",
                              lineNumber: 70,
                              columnNumber: 15,
                            },
                            ("TURBOPACK compile-time value", void 0),
                          ),
                        ),
                      },
                      void 0,
                      false,
                      {
                        fileName:
                          "[project]/components/organisms/home/HomeGamingNewsSection.tsx",
                        lineNumber: 65,
                        columnNumber: 11,
                      },
                      ("TURBOPACK compile-time value", void 0),
                    ),
              ],
            },
            void 0,
            true,
            {
              fileName:
                "[project]/components/organisms/home/HomeGamingNewsSection.tsx",
              lineNumber: 51,
              columnNumber: 7,
            },
            ("TURBOPACK compile-time value", void 0),
          ),
        },
        void 0,
        false,
        {
          fileName:
            "[project]/components/organisms/home/HomeGamingNewsSection.tsx",
          lineNumber: 46,
          columnNumber: 5,
        },
        ("TURBOPACK compile-time value", void 0),
      );
    };
  },
  "[project]/components/organisms/home/HomeGamingNewsPortal.tsx [app-rsc] (ecmascript)",
  (__turbopack_context__) => {
    "use strict";

    __turbopack_context__.s([
      "HomeGamingNewsPortal",
      () => HomeGamingNewsPortal,
    ]);
    var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$2$2e$6_$40$babel$2b$core$40$7$2e$2_b2b5bf9f887181a2984b81848e41da58$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ =
      __turbopack_context__.i(
        "[project]/node_modules/.pnpm/next@16.2.6_@babel+core@7.2_b2b5bf9f887181a2984b81848e41da58/node_modules/next/dist/server/route-modules/app-page/vendored/rsc/react-jsx-dev-runtime.js [app-rsc] (ecmascript)",
      );
    var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$steam$2d$app$2d$news$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ =
      __turbopack_context__.i(
        "[project]/lib/steam-app-news.ts [app-rsc] (ecmascript)",
      );
    var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$organisms$2f$home$2f$HomeGamingNewsSection$2e$tsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ =
      __turbopack_context__.i(
        "[project]/components/organisms/home/HomeGamingNewsSection.tsx [app-rsc] (ecmascript)",
      );
    const resolveAppId = () => {
      const raw = process.env.STEAM_NEWS_APP_ID;
      const parsed = raw ? Number.parseInt(raw, 10) : Number.NaN;
      if (Number.isFinite(parsed) && parsed > 0) {
        return parsed;
      }
      return 730;
    };
    const HomeGamingNewsPortal = async ({ locale, messages }) => {
      const appId = resolveAppId();
      const articles = await (0,
      __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$steam$2d$app$2d$news$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__[
        "fetchSteamAppNewsArticles"
      ])({
        appId,
        count: 6,
      });
      return /*#__PURE__*/ (0,
      __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$2$2e$6_$40$babel$2b$core$40$7$2e$2_b2b5bf9f887181a2984b81848e41da58$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__[
        "jsxDEV"
      ])(
        __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$organisms$2f$home$2f$HomeGamingNewsSection$2e$tsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__[
          "HomeGamingNewsSection"
        ],
        {
          locale: locale,
          articles: articles,
          copy: messages.home.gamingNews,
        },
        void 0,
        false,
        {
          fileName:
            "[project]/components/organisms/home/HomeGamingNewsPortal.tsx",
          lineNumber: 26,
          columnNumber: 10,
        },
        ("TURBOPACK compile-time value", void 0),
      );
    };
  },
  "[project]/components/molecules/home/SiteHeaderNav.tsx [app-rsc] (client reference proxy) <module evaluation>",
  (__turbopack_context__) => {
    "use strict";

    __turbopack_context__.s(["SiteHeaderNav", () => SiteHeaderNav]);
    // This file is generated by next-core EcmascriptClientReferenceModule.
    var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$2$2e$6_$40$babel$2b$core$40$7$2e$2_b2b5bf9f887181a2984b81848e41da58$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$server$2d$dom$2d$turbopack$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ =
      __turbopack_context__.i(
        "[project]/node_modules/.pnpm/next@16.2.6_@babel+core@7.2_b2b5bf9f887181a2984b81848e41da58/node_modules/next/dist/server/route-modules/app-page/vendored/rsc/react-server-dom-turbopack-server.js [app-rsc] (ecmascript)",
      );
    const SiteHeaderNav = (0,
    __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$2$2e$6_$40$babel$2b$core$40$7$2e$2_b2b5bf9f887181a2984b81848e41da58$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$server$2d$dom$2d$turbopack$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__[
      "registerClientReference"
    ])(
      function () {
        throw new Error(
          "Attempted to call SiteHeaderNav() from the server but SiteHeaderNav is on the client. It's not possible to invoke a client function from the server, it can only be rendered as a Component or passed to props of a Client Component.",
        );
      },
      "[project]/components/molecules/home/SiteHeaderNav.tsx <module evaluation>",
      "SiteHeaderNav",
    );
  },
  "[project]/components/molecules/home/SiteHeaderNav.tsx [app-rsc] (client reference proxy)",
  (__turbopack_context__) => {
    "use strict";

    __turbopack_context__.s(["SiteHeaderNav", () => SiteHeaderNav]);
    // This file is generated by next-core EcmascriptClientReferenceModule.
    var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$2$2e$6_$40$babel$2b$core$40$7$2e$2_b2b5bf9f887181a2984b81848e41da58$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$server$2d$dom$2d$turbopack$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ =
      __turbopack_context__.i(
        "[project]/node_modules/.pnpm/next@16.2.6_@babel+core@7.2_b2b5bf9f887181a2984b81848e41da58/node_modules/next/dist/server/route-modules/app-page/vendored/rsc/react-server-dom-turbopack-server.js [app-rsc] (ecmascript)",
      );
    const SiteHeaderNav = (0,
    __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$2$2e$6_$40$babel$2b$core$40$7$2e$2_b2b5bf9f887181a2984b81848e41da58$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$server$2d$dom$2d$turbopack$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__[
      "registerClientReference"
    ])(
      function () {
        throw new Error(
          "Attempted to call SiteHeaderNav() from the server but SiteHeaderNav is on the client. It's not possible to invoke a client function from the server, it can only be rendered as a Component or passed to props of a Client Component.",
        );
      },
      "[project]/components/molecules/home/SiteHeaderNav.tsx",
      "SiteHeaderNav",
    );
  },
  "[project]/components/molecules/home/SiteHeaderNav.tsx [app-rsc] (ecmascript)",
  (__turbopack_context__) => {
    "use strict";

    var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$molecules$2f$home$2f$SiteHeaderNav$2e$tsx__$5b$app$2d$rsc$5d$__$28$client__reference__proxy$29$__$3c$module__evaluation$3e$__ =
      __turbopack_context__.i(
        "[project]/components/molecules/home/SiteHeaderNav.tsx [app-rsc] (client reference proxy) <module evaluation>",
      );
    var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$molecules$2f$home$2f$SiteHeaderNav$2e$tsx__$5b$app$2d$rsc$5d$__$28$client__reference__proxy$29$__ =
      __turbopack_context__.i(
        "[project]/components/molecules/home/SiteHeaderNav.tsx [app-rsc] (client reference proxy)",
      );
    __turbopack_context__.n(
      __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$molecules$2f$home$2f$SiteHeaderNav$2e$tsx__$5b$app$2d$rsc$5d$__$28$client__reference__proxy$29$__,
    );
  },
  "[project]/constants/home-nav-cable.ts [app-rsc] (ecmascript)",
  (__turbopack_context__) => {
    "use strict";

    /** Desktop nav link id for measuring the Portfolio → hero cable (unique; do not duplicate in mobile menu). */ __turbopack_context__.s(
      [
        "HOME_HERO_CABLE_ANCHOR_ID",
        () => HOME_HERO_CABLE_ANCHOR_ID,
        "HOME_NAV_PORTFOLIO_LINK_ID",
        () => HOME_NAV_PORTFOLIO_LINK_ID,
      ],
    );
    const HOME_NAV_PORTFOLIO_LINK_ID = "home-nav-portfolio";
    const HOME_HERO_CABLE_ANCHOR_ID = "home-hero-cable-anchor";
  },
  "[project]/lib/home-nav.ts [app-rsc] (ecmascript)",
  (__turbopack_context__) => {
    "use strict";

    __turbopack_context__.s(["buildHomeNavHref", () => buildHomeNavHref]);
    const buildHomeNavHref = (locale, hash) => {
      if (hash === "top") {
        return `/${locale}`;
      }
      return `/${locale}#${hash}`;
    };
  },
  "[project]/components/organisms/home/HomeHeader.tsx [app-rsc] (ecmascript)",
  (__turbopack_context__) => {
    "use strict";

    __turbopack_context__.s(["HomeHeader", () => HomeHeader]);
    var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$2$2e$6_$40$babel$2b$core$40$7$2e$2_b2b5bf9f887181a2984b81848e41da58$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ =
      __turbopack_context__.i(
        "[project]/node_modules/.pnpm/next@16.2.6_@babel+core@7.2_b2b5bf9f887181a2984b81848e41da58/node_modules/next/dist/server/route-modules/app-page/vendored/rsc/react-jsx-dev-runtime.js [app-rsc] (ecmascript)",
      );
    var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$molecules$2f$home$2f$SiteHeaderNav$2e$tsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ =
      __turbopack_context__.i(
        "[project]/components/molecules/home/SiteHeaderNav.tsx [app-rsc] (ecmascript)",
      );
    var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$atoms$2f$home$2f$HomeStage$2e$tsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ =
      __turbopack_context__.i(
        "[project]/components/atoms/home/HomeStage.tsx [app-rsc] (ecmascript)",
      );
    var __TURBOPACK__imported__module__$5b$project$5d2f$constants$2f$home$2d$nav$2d$cable$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ =
      __turbopack_context__.i(
        "[project]/constants/home-nav-cable.ts [app-rsc] (ecmascript)",
      );
    var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$home$2d$nav$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ =
      __turbopack_context__.i(
        "[project]/lib/home-nav.ts [app-rsc] (ecmascript)",
      );
    const HomeHeader = ({ locale, messages, brandMark }) => {
      const { home, common } = messages;
      const links = [
        {
          href: (0,
          __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$home$2d$nav$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__[
            "buildHomeNavHref"
          ])(locale, "top"),
          label: home.nav.home,
        },
        {
          href: (0,
          __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$home$2d$nav$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__[
            "buildHomeNavHref"
          ])(locale, "about"),
          label: home.nav.about,
        },
        {
          href: (0,
          __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$home$2d$nav$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__[
            "buildHomeNavHref"
          ])(locale, "portfolio"),
          label: home.nav.portfolio,
          domId:
            __TURBOPACK__imported__module__$5b$project$5d2f$constants$2f$home$2d$nav$2d$cable$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__[
              "HOME_NAV_PORTFOLIO_LINK_ID"
            ],
        },
        {
          href: (0,
          __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$home$2d$nav$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__[
            "buildHomeNavHref"
          ])(locale, "discover"),
          label: home.nav.discover,
        },
      ];
      return /*#__PURE__*/ (0,
      __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$2$2e$6_$40$babel$2b$core$40$7$2e$2_b2b5bf9f887181a2984b81848e41da58$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__[
        "jsxDEV"
      ])(
        "header",
        {
          className:
            "sticky top-0 z-50 w-full bg-[var(--color-overlay-dark-medium)] backdrop-blur-[var(--blur-backdrop-strong)]",
          children: /*#__PURE__*/ (0,
          __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$2$2e$6_$40$babel$2b$core$40$7$2e$2_b2b5bf9f887181a2984b81848e41da58$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__[
            "jsxDEV"
          ])(
            __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$atoms$2f$home$2f$HomeStage$2e$tsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__[
              "HomeStage"
            ],
            {
              children: /*#__PURE__*/ (0,
              __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$2$2e$6_$40$babel$2b$core$40$7$2e$2_b2b5bf9f887181a2984b81848e41da58$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__[
                "jsxDEV"
              ])(
                "div",
                {
                  className:
                    "flex w-full min-h-16 items-center py-3 sm:min-h-[72px] sm:py-4",
                  children: /*#__PURE__*/ (0,
                  __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$2$2e$6_$40$babel$2b$core$40$7$2e$2_b2b5bf9f887181a2984b81848e41da58$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__[
                    "jsxDEV"
                  ])(
                    __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$molecules$2f$home$2f$SiteHeaderNav$2e$tsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__[
                      "SiteHeaderNav"
                    ],
                    {
                      locale: locale,
                      brandLabel: common.appName,
                      brandMark: brandMark,
                      links: links,
                      contactHref: (0,
                      __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$home$2d$nav$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__[
                        "buildHomeNavHref"
                      ])(locale, "contact"),
                      contactLabel: home.nav.contactCta,
                      a11y: {
                        brandLink: home.nav.a11y.brandLink,
                        contactCta: home.nav.a11y.contactCta,
                        openMenu: home.nav.a11y.openMenu,
                        closeMenu: home.nav.a11y.closeMenu,
                        primaryNav: home.nav.a11y.primary,
                      },
                      language: {
                        navAriaLabel: common.a11y.languageSwitcherNav,
                        currentLanguagePrefix: common.a11y.languageCurrent,
                        switchLanguagePrefix: common.a11y.languageSwitchTo,
                      },
                    },
                    void 0,
                    false,
                    {
                      fileName:
                        "[project]/components/organisms/home/HomeHeader.tsx",
                      lineNumber: 36,
                      columnNumber: 11,
                    },
                    ("TURBOPACK compile-time value", void 0),
                  ),
                },
                void 0,
                false,
                {
                  fileName:
                    "[project]/components/organisms/home/HomeHeader.tsx",
                  lineNumber: 35,
                  columnNumber: 9,
                },
                ("TURBOPACK compile-time value", void 0),
              ),
            },
            void 0,
            false,
            {
              fileName: "[project]/components/organisms/home/HomeHeader.tsx",
              lineNumber: 34,
              columnNumber: 7,
            },
            ("TURBOPACK compile-time value", void 0),
          ),
        },
        void 0,
        false,
        {
          fileName: "[project]/components/organisms/home/HomeHeader.tsx",
          lineNumber: 33,
          columnNumber: 5,
        },
        ("TURBOPACK compile-time value", void 0),
      );
    };
  },
  "[project]/components/organisms/home/HomeHero.tsx [app-rsc] (ecmascript)",
  (__turbopack_context__) => {
    "use strict";

    __turbopack_context__.s(["HomeHero", () => HomeHero]);
    var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$2$2e$6_$40$babel$2b$core$40$7$2e$2_b2b5bf9f887181a2984b81848e41da58$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ =
      __turbopack_context__.i(
        "[project]/node_modules/.pnpm/next@16.2.6_@babel+core@7.2_b2b5bf9f887181a2984b81848e41da58/node_modules/next/dist/server/route-modules/app-page/vendored/rsc/react-jsx-dev-runtime.js [app-rsc] (ecmascript)",
      );
    var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$2$2e$6_$40$babel$2b$core$40$7$2e$2_b2b5bf9f887181a2984b81848e41da58$2f$node_modules$2f$next$2f$image$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ =
      __turbopack_context__.i(
        "[project]/node_modules/.pnpm/next@16.2.6_@babel+core@7.2_b2b5bf9f887181a2984b81848e41da58/node_modules/next/image.js [app-rsc] (ecmascript)",
      );
    var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$2$2e$6_$40$babel$2b$core$40$7$2e$2_b2b5bf9f887181a2984b81848e41da58$2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$react$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ =
      __turbopack_context__.i(
        "[project]/node_modules/.pnpm/next@16.2.6_@babel+core@7.2_b2b5bf9f887181a2984b81848e41da58/node_modules/next/dist/client/app-dir/link.react-server.js [app-rsc] (ecmascript)",
      );
    var __TURBOPACK__imported__module__$5b$project$5d2f$constants$2f$home$2d$nav$2d$cable$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ =
      __turbopack_context__.i(
        "[project]/constants/home-nav-cable.ts [app-rsc] (ecmascript)",
      );
    var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$atoms$2f$home$2f$HomeStage$2e$tsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ =
      __turbopack_context__.i(
        "[project]/components/atoms/home/HomeStage.tsx [app-rsc] (ecmascript)",
      );
    var __TURBOPACK__imported__module__$5b$project$5d2f$constants$2f$home$2d$media$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ =
      __turbopack_context__.i(
        "[project]/constants/home-media.ts [app-rsc] (ecmascript)",
      );
    var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$home$2d$nav$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ =
      __turbopack_context__.i(
        "[project]/lib/home-nav.ts [app-rsc] (ecmascript)",
      );
    var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$utils$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ =
      __turbopack_context__.i("[project]/lib/utils.ts [app-rsc] (ecmascript)");
    const engineLogoClass =
      "h-auto w-auto max-h-[52px] object-contain drop-shadow-[0_6px_18px_rgba(0,0,0,0.45)] brightness-0 invert sm:max-h-[64px] lg:max-h-[72px]";
    const HomeHero = ({ locale, copy, engineA11y, className }) => {
      return /*#__PURE__*/ (0,
      __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$2$2e$6_$40$babel$2b$core$40$7$2e$2_b2b5bf9f887181a2984b81848e41da58$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__[
        "jsxDEV"
      ])(
        "section",
        {
          "aria-labelledby": "home-hero-title",
          className: (0,
          __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$utils$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__[
            "cn"
          ])(
            "relative w-full overflow-x-clip pb-16 pt-6 sm:pb-20 sm:pt-10 lg:-mt-[4.5rem] lg:pb-28 lg:pt-20",
            className,
          ),
          children: [
            /*#__PURE__*/ (0,
            __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$2$2e$6_$40$babel$2b$core$40$7$2e$2_b2b5bf9f887181a2984b81848e41da58$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__[
              "jsxDEV"
            ])(
              __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$atoms$2f$home$2f$HomeStage$2e$tsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__[
                "HomeStage"
              ],
              {
                children: /*#__PURE__*/ (0,
                __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$2$2e$6_$40$babel$2b$core$40$7$2e$2_b2b5bf9f887181a2984b81848e41da58$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__[
                  "jsxDEV"
                ])(
                  "div",
                  {
                    className:
                      "relative grid w-full items-end gap-10 lg:min-h-[min(761px,85vh)] lg:grid-cols-[527fr_806fr] lg:items-center lg:gap-8 xl:gap-12",
                    children: [
                      /*#__PURE__*/ (0,
                      __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$2$2e$6_$40$babel$2b$core$40$7$2e$2_b2b5bf9f887181a2984b81848e41da58$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__[
                        "jsxDEV"
                      ])(
                        "div",
                        {
                          className:
                            "relative z-20 w-full space-y-5 lg:space-y-6 lg:pb-8",
                          children: [
                            /*#__PURE__*/ (0,
                            __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$2$2e$6_$40$babel$2b$core$40$7$2e$2_b2b5bf9f887181a2984b81848e41da58$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__[
                              "jsxDEV"
                            ])(
                              "p",
                              {
                                className:
                                  "text-[20px] font-bold leading-[155.2%] text-[var(--color-text-accent)]",
                                children: copy.kicker,
                              },
                              void 0,
                              false,
                              {
                                fileName:
                                  "[project]/components/organisms/home/HomeHero.tsx",
                                lineNumber: 46,
                                columnNumber: 13,
                              },
                              ("TURBOPACK compile-time value", void 0),
                            ),
                            /*#__PURE__*/ (0,
                            __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$2$2e$6_$40$babel$2b$core$40$7$2e$2_b2b5bf9f887181a2984b81848e41da58$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__[
                              "jsxDEV"
                            ])(
                              "h1",
                              {
                                id: "home-hero-title",
                                className:
                                  "max-w-[32.9375rem] font-[family-name:var(--font-family-sans)] text-[2.125rem] font-bold leading-[1.552] text-[var(--color-text-primary)] sm:text-[2.5rem] lg:text-[50px] lg:leading-[155.2%]",
                                children: copy.title,
                              },
                              void 0,
                              false,
                              {
                                fileName:
                                  "[project]/components/organisms/home/HomeHero.tsx",
                                lineNumber: 47,
                                columnNumber: 13,
                              },
                              ("TURBOPACK compile-time value", void 0),
                            ),
                            /*#__PURE__*/ (0,
                            __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$2$2e$6_$40$babel$2b$core$40$7$2e$2_b2b5bf9f887181a2984b81848e41da58$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__[
                              "jsxDEV"
                            ])(
                              "p",
                              {
                                className:
                                  "max-w-[32.9375rem] text-base font-medium leading-[200%] text-[var(--color-text-primary)]",
                                children: copy.description,
                              },
                              void 0,
                              false,
                              {
                                fileName:
                                  "[project]/components/organisms/home/HomeHero.tsx",
                                lineNumber: 53,
                                columnNumber: 13,
                              },
                              ("TURBOPACK compile-time value", void 0),
                            ),
                            /*#__PURE__*/ (0,
                            __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$2$2e$6_$40$babel$2b$core$40$7$2e$2_b2b5bf9f887181a2984b81848e41da58$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__[
                              "jsxDEV"
                            ])(
                              "div",
                              {
                                className: "pt-1",
                                children: /*#__PURE__*/ (0,
                                __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$2$2e$6_$40$babel$2b$core$40$7$2e$2_b2b5bf9f887181a2984b81848e41da58$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__[
                                  "jsxDEV"
                                ])(
                                  __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$2$2e$6_$40$babel$2b$core$40$7$2e$2_b2b5bf9f887181a2984b81848e41da58$2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$react$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__[
                                    "default"
                                  ],
                                  {
                                    href: (0,
                                    __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$home$2d$nav$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__[
                                      "buildHomeNavHref"
                                    ])(locale, "services"),
                                    "aria-label": copy.a11y.ctaDetails,
                                    className:
                                      "inline-flex min-h-[53px] min-w-[195px] items-center justify-center rounded-[40px] bg-[var(--gradient-cta)] px-8 text-base font-medium text-[var(--color-text-primary)] shadow-[var(--shadow-card)] transition-transform duration-200 hover:-translate-y-0.5 hover:brightness-105 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-text-primary)]",
                                    children: copy.ctaDetails,
                                  },
                                  void 0,
                                  false,
                                  {
                                    fileName:
                                      "[project]/components/organisms/home/HomeHero.tsx",
                                    lineNumber: 57,
                                    columnNumber: 15,
                                  },
                                  ("TURBOPACK compile-time value", void 0),
                                ),
                              },
                              void 0,
                              false,
                              {
                                fileName:
                                  "[project]/components/organisms/home/HomeHero.tsx",
                                lineNumber: 56,
                                columnNumber: 13,
                              },
                              ("TURBOPACK compile-time value", void 0),
                            ),
                          ],
                        },
                        void 0,
                        true,
                        {
                          fileName:
                            "[project]/components/organisms/home/HomeHero.tsx",
                          lineNumber: 45,
                          columnNumber: 11,
                        },
                        ("TURBOPACK compile-time value", void 0),
                      ),
                      /*#__PURE__*/ (0,
                      __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$2$2e$6_$40$babel$2b$core$40$7$2e$2_b2b5bf9f887181a2984b81848e41da58$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__[
                        "jsxDEV"
                      ])(
                        "div",
                        {
                          className:
                            "relative z-10 flex min-h-[280px] w-full justify-center lg:min-h-0 lg:justify-end",
                          children: /*#__PURE__*/ (0,
                          __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$2$2e$6_$40$babel$2b$core$40$7$2e$2_b2b5bf9f887181a2984b81848e41da58$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__[
                            "jsxDEV"
                          ])(
                            "div",
                            {
                              className:
                                "relative z-[40] w-full max-w-[min(100%,806px)] lg:max-w-none",
                              children: [
                                /*#__PURE__*/ (0,
                                __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$2$2e$6_$40$babel$2b$core$40$7$2e$2_b2b5bf9f887181a2984b81848e41da58$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__[
                                  "jsxDEV"
                                ])(
                                  "span",
                                  {
                                    id: __TURBOPACK__imported__module__$5b$project$5d2f$constants$2f$home$2d$nav$2d$cable$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__[
                                      "HOME_HERO_CABLE_ANCHOR_ID"
                                    ],
                                    className:
                                      "pointer-events-none absolute left-[50%] top-[10%] z-[41] hidden size-0 -translate-x-1/2 lg:block",
                                    "aria-hidden": true,
                                  },
                                  void 0,
                                  false,
                                  {
                                    fileName:
                                      "[project]/components/organisms/home/HomeHero.tsx",
                                    lineNumber: 69,
                                    columnNumber: 15,
                                  },
                                  ("TURBOPACK compile-time value", void 0),
                                ),
                                /*#__PURE__*/ (0,
                                __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$2$2e$6_$40$babel$2b$core$40$7$2e$2_b2b5bf9f887181a2984b81848e41da58$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__[
                                  "jsxDEV"
                                ])(
                                  "div",
                                  {
                                    className:
                                      "pointer-events-none absolute inset-0 z-20 hidden lg:block",
                                    "aria-hidden": true,
                                    children: [
                                      /*#__PURE__*/ (0,
                                      __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$2$2e$6_$40$babel$2b$core$40$7$2e$2_b2b5bf9f887181a2984b81848e41da58$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__[
                                        "jsxDEV"
                                      ])(
                                        "div",
                                        {
                                          className:
                                            "absolute left-[2%] top-[38%] w-[28%] max-w-[220px]",
                                          children: /*#__PURE__*/ (0,
                                          __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$2$2e$6_$40$babel$2b$core$40$7$2e$2_b2b5bf9f887181a2984b81848e41da58$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__[
                                            "jsxDEV"
                                          ])(
                                            __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$2$2e$6_$40$babel$2b$core$40$7$2e$2_b2b5bf9f887181a2984b81848e41da58$2f$node_modules$2f$next$2f$image$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__[
                                              "default"
                                            ],
                                            {
                                              src: __TURBOPACK__imported__module__$5b$project$5d2f$constants$2f$home$2d$media$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__[
                                                "HOME_MEDIA"
                                              ].engines.unity,
                                              alt: "",
                                              width: 160,
                                              height: 48,
                                              className: (0,
                                              __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$utils$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__[
                                                "cn"
                                              ])(
                                                engineLogoClass,
                                                "max-h-[36px] lg:max-h-[44px]",
                                              ),
                                            },
                                            void 0,
                                            false,
                                            {
                                              fileName:
                                                "[project]/components/organisms/home/HomeHero.tsx",
                                              lineNumber: 76,
                                              columnNumber: 19,
                                            },
                                            ("TURBOPACK compile-time value",
                                            void 0),
                                          ),
                                        },
                                        void 0,
                                        false,
                                        {
                                          fileName:
                                            "[project]/components/organisms/home/HomeHero.tsx",
                                          lineNumber: 75,
                                          columnNumber: 17,
                                        },
                                        ("TURBOPACK compile-time value",
                                        void 0),
                                      ),
                                      /*#__PURE__*/ (0,
                                      __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$2$2e$6_$40$babel$2b$core$40$7$2e$2_b2b5bf9f887181a2984b81848e41da58$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__[
                                        "jsxDEV"
                                      ])(
                                        "div",
                                        {
                                          className:
                                            "absolute left-[18%] top-[22%] w-[32%] max-w-[240px]",
                                          children: /*#__PURE__*/ (0,
                                          __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$2$2e$6_$40$babel$2b$core$40$7$2e$2_b2b5bf9f887181a2984b81848e41da58$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__[
                                            "jsxDEV"
                                          ])(
                                            __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$2$2e$6_$40$babel$2b$core$40$7$2e$2_b2b5bf9f887181a2984b81848e41da58$2f$node_modules$2f$next$2f$image$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__[
                                              "default"
                                            ],
                                            {
                                              src: __TURBOPACK__imported__module__$5b$project$5d2f$constants$2f$home$2d$media$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__[
                                                "HOME_MEDIA"
                                              ].engines.unreal,
                                              alt: "",
                                              width: 180,
                                              height: 56,
                                              className: engineLogoClass,
                                            },
                                            void 0,
                                            false,
                                            {
                                              fileName:
                                                "[project]/components/organisms/home/HomeHero.tsx",
                                              lineNumber: 85,
                                              columnNumber: 19,
                                            },
                                            ("TURBOPACK compile-time value",
                                            void 0),
                                          ),
                                        },
                                        void 0,
                                        false,
                                        {
                                          fileName:
                                            "[project]/components/organisms/home/HomeHero.tsx",
                                          lineNumber: 84,
                                          columnNumber: 17,
                                        },
                                        ("TURBOPACK compile-time value",
                                        void 0),
                                      ),
                                      /*#__PURE__*/ (0,
                                      __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$2$2e$6_$40$babel$2b$core$40$7$2e$2_b2b5bf9f887181a2984b81848e41da58$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__[
                                        "jsxDEV"
                                      ])(
                                        "div",
                                        {
                                          className:
                                            "absolute right-[2%] top-[10%] w-[30%] max-w-[220px]",
                                          children: /*#__PURE__*/ (0,
                                          __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$2$2e$6_$40$babel$2b$core$40$7$2e$2_b2b5bf9f887181a2984b81848e41da58$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__[
                                            "jsxDEV"
                                          ])(
                                            __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$2$2e$6_$40$babel$2b$core$40$7$2e$2_b2b5bf9f887181a2984b81848e41da58$2f$node_modules$2f$next$2f$image$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__[
                                              "default"
                                            ],
                                            {
                                              src: __TURBOPACK__imported__module__$5b$project$5d2f$constants$2f$home$2d$media$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__[
                                                "HOME_MEDIA"
                                              ].engines.cryengine,
                                              alt: "",
                                              width: 200,
                                              height: 72,
                                              className: engineLogoClass,
                                            },
                                            void 0,
                                            false,
                                            {
                                              fileName:
                                                "[project]/components/organisms/home/HomeHero.tsx",
                                              lineNumber: 94,
                                              columnNumber: 19,
                                            },
                                            ("TURBOPACK compile-time value",
                                            void 0),
                                          ),
                                        },
                                        void 0,
                                        false,
                                        {
                                          fileName:
                                            "[project]/components/organisms/home/HomeHero.tsx",
                                          lineNumber: 93,
                                          columnNumber: 17,
                                        },
                                        ("TURBOPACK compile-time value",
                                        void 0),
                                      ),
                                    ],
                                  },
                                  void 0,
                                  true,
                                  {
                                    fileName:
                                      "[project]/components/organisms/home/HomeHero.tsx",
                                    lineNumber: 74,
                                    columnNumber: 15,
                                  },
                                  ("TURBOPACK compile-time value", void 0),
                                ),
                                /*#__PURE__*/ (0,
                                __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$2$2e$6_$40$babel$2b$core$40$7$2e$2_b2b5bf9f887181a2984b81848e41da58$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__[
                                  "jsxDEV"
                                ])(
                                  "div",
                                  {
                                    className:
                                      "relative z-[42] mx-auto aspect-[806/761] w-full max-w-[90vw] lg:mx-0 lg:max-w-none",
                                    children: /*#__PURE__*/ (0,
                                    __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$2$2e$6_$40$babel$2b$core$40$7$2e$2_b2b5bf9f887181a2984b81848e41da58$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__[
                                      "jsxDEV"
                                    ])(
                                      __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$2$2e$6_$40$babel$2b$core$40$7$2e$2_b2b5bf9f887181a2984b81848e41da58$2f$node_modules$2f$next$2f$image$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__[
                                        "default"
                                      ],
                                      {
                                        src: __TURBOPACK__imported__module__$5b$project$5d2f$constants$2f$home$2d$media$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__[
                                          "HOME_MEDIA"
                                        ].hero.joystick,
                                        alt: copy.a11y.heroImage,
                                        fill: true,
                                        priority: true,
                                        sizes: "(max-width: 1024px) 90vw, 45vw",
                                        className:
                                          "object-contain object-bottom drop-shadow-[0_28px_56px_rgba(0,0,0,0.5)]",
                                      },
                                      void 0,
                                      false,
                                      {
                                        fileName:
                                          "[project]/components/organisms/home/HomeHero.tsx",
                                        lineNumber: 105,
                                        columnNumber: 17,
                                      },
                                      ("TURBOPACK compile-time value", void 0),
                                    ),
                                  },
                                  void 0,
                                  false,
                                  {
                                    fileName:
                                      "[project]/components/organisms/home/HomeHero.tsx",
                                    lineNumber: 104,
                                    columnNumber: 15,
                                  },
                                  ("TURBOPACK compile-time value", void 0),
                                ),
                              ],
                            },
                            void 0,
                            true,
                            {
                              fileName:
                                "[project]/components/organisms/home/HomeHero.tsx",
                              lineNumber: 68,
                              columnNumber: 13,
                            },
                            ("TURBOPACK compile-time value", void 0),
                          ),
                        },
                        void 0,
                        false,
                        {
                          fileName:
                            "[project]/components/organisms/home/HomeHero.tsx",
                          lineNumber: 67,
                          columnNumber: 11,
                        },
                        ("TURBOPACK compile-time value", void 0),
                      ),
                    ],
                  },
                  void 0,
                  true,
                  {
                    fileName:
                      "[project]/components/organisms/home/HomeHero.tsx",
                    lineNumber: 44,
                    columnNumber: 9,
                  },
                  ("TURBOPACK compile-time value", void 0),
                ),
              },
              void 0,
              false,
              {
                fileName: "[project]/components/organisms/home/HomeHero.tsx",
                lineNumber: 43,
                columnNumber: 7,
              },
              ("TURBOPACK compile-time value", void 0),
            ),
            /*#__PURE__*/ (0,
            __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$2$2e$6_$40$babel$2b$core$40$7$2e$2_b2b5bf9f887181a2984b81848e41da58$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__[
              "jsxDEV"
            ])(
              "div",
              {
                className:
                  "mt-8 flex w-full justify-center gap-8 px-4 lg:hidden",
                children: [
                  /*#__PURE__*/ (0,
                  __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$2$2e$6_$40$babel$2b$core$40$7$2e$2_b2b5bf9f887181a2984b81848e41da58$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__[
                    "jsxDEV"
                  ])(
                    __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$2$2e$6_$40$babel$2b$core$40$7$2e$2_b2b5bf9f887181a2984b81848e41da58$2f$node_modules$2f$next$2f$image$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__[
                      "default"
                    ],
                    {
                      src: __TURBOPACK__imported__module__$5b$project$5d2f$constants$2f$home$2d$media$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__[
                        "HOME_MEDIA"
                      ].engines.unreal,
                      alt: engineA11y.unreal,
                      width: 100,
                      height: 56,
                      className: engineLogoClass,
                    },
                    void 0,
                    false,
                    {
                      fileName:
                        "[project]/components/organisms/home/HomeHero.tsx",
                      lineNumber: 120,
                      columnNumber: 9,
                    },
                    ("TURBOPACK compile-time value", void 0),
                  ),
                  /*#__PURE__*/ (0,
                  __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$2$2e$6_$40$babel$2b$core$40$7$2e$2_b2b5bf9f887181a2984b81848e41da58$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__[
                    "jsxDEV"
                  ])(
                    __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$2$2e$6_$40$babel$2b$core$40$7$2e$2_b2b5bf9f887181a2984b81848e41da58$2f$node_modules$2f$next$2f$image$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__[
                      "default"
                    ],
                    {
                      src: __TURBOPACK__imported__module__$5b$project$5d2f$constants$2f$home$2d$media$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__[
                        "HOME_MEDIA"
                      ].engines.unity,
                      alt: engineA11y.unity,
                      width: 120,
                      height: 40,
                      className: engineLogoClass,
                    },
                    void 0,
                    false,
                    {
                      fileName:
                        "[project]/components/organisms/home/HomeHero.tsx",
                      lineNumber: 121,
                      columnNumber: 9,
                    },
                    ("TURBOPACK compile-time value", void 0),
                  ),
                  /*#__PURE__*/ (0,
                  __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$2$2e$6_$40$babel$2b$core$40$7$2e$2_b2b5bf9f887181a2984b81848e41da58$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__[
                    "jsxDEV"
                  ])(
                    __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$2$2e$6_$40$babel$2b$core$40$7$2e$2_b2b5bf9f887181a2984b81848e41da58$2f$node_modules$2f$next$2f$image$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__[
                      "default"
                    ],
                    {
                      src: __TURBOPACK__imported__module__$5b$project$5d2f$constants$2f$home$2d$media$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__[
                        "HOME_MEDIA"
                      ].engines.cryengine,
                      alt: engineA11y.cryengine,
                      width: 100,
                      height: 72,
                      className: engineLogoClass,
                    },
                    void 0,
                    false,
                    {
                      fileName:
                        "[project]/components/organisms/home/HomeHero.tsx",
                      lineNumber: 122,
                      columnNumber: 9,
                    },
                    ("TURBOPACK compile-time value", void 0),
                  ),
                ],
              },
              void 0,
              true,
              {
                fileName: "[project]/components/organisms/home/HomeHero.tsx",
                lineNumber: 119,
                columnNumber: 7,
              },
              ("TURBOPACK compile-time value", void 0),
            ),
          ],
        },
        void 0,
        true,
        {
          fileName: "[project]/components/organisms/home/HomeHero.tsx",
          lineNumber: 36,
          columnNumber: 5,
        },
        ("TURBOPACK compile-time value", void 0),
      );
    };
  },
  "[project]/components/organisms/home/HomeIntroStatement.tsx [app-rsc] (ecmascript)",
  (__turbopack_context__) => {
    "use strict";

    __turbopack_context__.s(["HomeIntroStatement", () => HomeIntroStatement]);
    var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$2$2e$6_$40$babel$2b$core$40$7$2e$2_b2b5bf9f887181a2984b81848e41da58$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ =
      __turbopack_context__.i(
        "[project]/node_modules/.pnpm/next@16.2.6_@babel+core@7.2_b2b5bf9f887181a2984b81848e41da58/node_modules/next/dist/server/route-modules/app-page/vendored/rsc/react-jsx-dev-runtime.js [app-rsc] (ecmascript)",
      );
    var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$atoms$2f$home$2f$HomeStage$2e$tsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ =
      __turbopack_context__.i(
        "[project]/components/atoms/home/HomeStage.tsx [app-rsc] (ecmascript)",
      );
    var __TURBOPACK__imported__module__$5b$project$5d2f$constants$2f$home$2d$layout$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ =
      __turbopack_context__.i(
        "[project]/constants/home-layout.ts [app-rsc] (ecmascript)",
      );
    var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$utils$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ =
      __turbopack_context__.i("[project]/lib/utils.ts [app-rsc] (ecmascript)");
    const HomeIntroStatement = ({ statement, className }) => {
      return /*#__PURE__*/ (0,
      __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$2$2e$6_$40$babel$2b$core$40$7$2e$2_b2b5bf9f887181a2984b81848e41da58$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__[
        "jsxDEV"
      ])(
        "section",
        {
          className: (0,
          __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$utils$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__[
            "cn"
          ])("w-full py-12 sm:py-16 lg:py-20", className),
          children: /*#__PURE__*/ (0,
          __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$2$2e$6_$40$babel$2b$core$40$7$2e$2_b2b5bf9f887181a2984b81848e41da58$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__[
            "jsxDEV"
          ])(
            __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$atoms$2f$home$2f$HomeStage$2e$tsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__[
              "HomeStage"
            ],
            {
              children: /*#__PURE__*/ (0,
              __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$2$2e$6_$40$babel$2b$core$40$7$2e$2_b2b5bf9f887181a2984b81848e41da58$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__[
                "jsxDEV"
              ])(
                "p",
                {
                  className:
                    "mx-auto w-full text-center font-[family-name:var(--font-family-sans)] text-[1.75rem] font-semibold leading-[187.5%] text-[var(--color-text-primary)] sm:text-[35px] sm:leading-[187.5%]",
                  style: {
                    maxWidth:
                      __TURBOPACK__imported__module__$5b$project$5d2f$constants$2f$home$2d$layout$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__[
                        "HOME_INTRO_MAX_REM"
                      ],
                  },
                  children: statement,
                },
                void 0,
                false,
                {
                  fileName:
                    "[project]/components/organisms/home/HomeIntroStatement.tsx",
                  lineNumber: 14,
                  columnNumber: 9,
                },
                ("TURBOPACK compile-time value", void 0),
              ),
            },
            void 0,
            false,
            {
              fileName:
                "[project]/components/organisms/home/HomeIntroStatement.tsx",
              lineNumber: 13,
              columnNumber: 7,
            },
            ("TURBOPACK compile-time value", void 0),
          ),
        },
        void 0,
        false,
        {
          fileName:
            "[project]/components/organisms/home/HomeIntroStatement.tsx",
          lineNumber: 12,
          columnNumber: 5,
        },
        ("TURBOPACK compile-time value", void 0),
      );
    };
  },
  "[project]/components/molecules/home/HomeNewsletterForm.tsx [app-rsc] (client reference proxy) <module evaluation>",
  (__turbopack_context__) => {
    "use strict";

    __turbopack_context__.s(["HomeNewsletterForm", () => HomeNewsletterForm]);
    // This file is generated by next-core EcmascriptClientReferenceModule.
    var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$2$2e$6_$40$babel$2b$core$40$7$2e$2_b2b5bf9f887181a2984b81848e41da58$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$server$2d$dom$2d$turbopack$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ =
      __turbopack_context__.i(
        "[project]/node_modules/.pnpm/next@16.2.6_@babel+core@7.2_b2b5bf9f887181a2984b81848e41da58/node_modules/next/dist/server/route-modules/app-page/vendored/rsc/react-server-dom-turbopack-server.js [app-rsc] (ecmascript)",
      );
    const HomeNewsletterForm = (0,
    __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$2$2e$6_$40$babel$2b$core$40$7$2e$2_b2b5bf9f887181a2984b81848e41da58$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$server$2d$dom$2d$turbopack$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__[
      "registerClientReference"
    ])(
      function () {
        throw new Error(
          "Attempted to call HomeNewsletterForm() from the server but HomeNewsletterForm is on the client. It's not possible to invoke a client function from the server, it can only be rendered as a Component or passed to props of a Client Component.",
        );
      },
      "[project]/components/molecules/home/HomeNewsletterForm.tsx <module evaluation>",
      "HomeNewsletterForm",
    );
  },
  "[project]/components/molecules/home/HomeNewsletterForm.tsx [app-rsc] (client reference proxy)",
  (__turbopack_context__) => {
    "use strict";

    __turbopack_context__.s(["HomeNewsletterForm", () => HomeNewsletterForm]);
    // This file is generated by next-core EcmascriptClientReferenceModule.
    var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$2$2e$6_$40$babel$2b$core$40$7$2e$2_b2b5bf9f887181a2984b81848e41da58$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$server$2d$dom$2d$turbopack$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ =
      __turbopack_context__.i(
        "[project]/node_modules/.pnpm/next@16.2.6_@babel+core@7.2_b2b5bf9f887181a2984b81848e41da58/node_modules/next/dist/server/route-modules/app-page/vendored/rsc/react-server-dom-turbopack-server.js [app-rsc] (ecmascript)",
      );
    const HomeNewsletterForm = (0,
    __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$2$2e$6_$40$babel$2b$core$40$7$2e$2_b2b5bf9f887181a2984b81848e41da58$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$server$2d$dom$2d$turbopack$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__[
      "registerClientReference"
    ])(
      function () {
        throw new Error(
          "Attempted to call HomeNewsletterForm() from the server but HomeNewsletterForm is on the client. It's not possible to invoke a client function from the server, it can only be rendered as a Component or passed to props of a Client Component.",
        );
      },
      "[project]/components/molecules/home/HomeNewsletterForm.tsx",
      "HomeNewsletterForm",
    );
  },
  "[project]/components/molecules/home/HomeNewsletterForm.tsx [app-rsc] (ecmascript)",
  (__turbopack_context__) => {
    "use strict";

    var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$molecules$2f$home$2f$HomeNewsletterForm$2e$tsx__$5b$app$2d$rsc$5d$__$28$client__reference__proxy$29$__$3c$module__evaluation$3e$__ =
      __turbopack_context__.i(
        "[project]/components/molecules/home/HomeNewsletterForm.tsx [app-rsc] (client reference proxy) <module evaluation>",
      );
    var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$molecules$2f$home$2f$HomeNewsletterForm$2e$tsx__$5b$app$2d$rsc$5d$__$28$client__reference__proxy$29$__ =
      __turbopack_context__.i(
        "[project]/components/molecules/home/HomeNewsletterForm.tsx [app-rsc] (client reference proxy)",
      );
    __turbopack_context__.n(
      __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$molecules$2f$home$2f$HomeNewsletterForm$2e$tsx__$5b$app$2d$rsc$5d$__$28$client__reference__proxy$29$__,
    );
  },
  "[project]/components/organisms/home/HomeNewsletterSection.tsx [app-rsc] (ecmascript)",
  (__turbopack_context__) => {
    "use strict";

    __turbopack_context__.s([
      "HomeNewsletterSection",
      () => HomeNewsletterSection,
    ]);
    var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$2$2e$6_$40$babel$2b$core$40$7$2e$2_b2b5bf9f887181a2984b81848e41da58$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ =
      __turbopack_context__.i(
        "[project]/node_modules/.pnpm/next@16.2.6_@babel+core@7.2_b2b5bf9f887181a2984b81848e41da58/node_modules/next/dist/server/route-modules/app-page/vendored/rsc/react-jsx-dev-runtime.js [app-rsc] (ecmascript)",
      );
    var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$molecules$2f$home$2f$HomeNewsletterForm$2e$tsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ =
      __turbopack_context__.i(
        "[project]/components/molecules/home/HomeNewsletterForm.tsx [app-rsc] (ecmascript)",
      );
    var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$atoms$2f$home$2f$HomeStage$2e$tsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ =
      __turbopack_context__.i(
        "[project]/components/atoms/home/HomeStage.tsx [app-rsc] (ecmascript)",
      );
    var __TURBOPACK__imported__module__$5b$project$5d2f$constants$2f$home$2d$layout$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ =
      __turbopack_context__.i(
        "[project]/constants/home-layout.ts [app-rsc] (ecmascript)",
      );
    var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$utils$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ =
      __turbopack_context__.i("[project]/lib/utils.ts [app-rsc] (ecmascript)");
    const HomeNewsletterSection = ({ copy, className }) => {
      return /*#__PURE__*/ (0,
      __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$2$2e$6_$40$babel$2b$core$40$7$2e$2_b2b5bf9f887181a2984b81848e41da58$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__[
        "jsxDEV"
      ])(
        "section",
        {
          id: "newsletter",
          "aria-label": copy.a11y.section,
          className: (0,
          __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$utils$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__[
            "cn"
          ])("w-full pb-20 pt-4 sm:pb-24 lg:pb-28", className),
          children: /*#__PURE__*/ (0,
          __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$2$2e$6_$40$babel$2b$core$40$7$2e$2_b2b5bf9f887181a2984b81848e41da58$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__[
            "jsxDEV"
          ])(
            __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$atoms$2f$home$2f$HomeStage$2e$tsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__[
              "HomeStage"
            ],
            {
              children: /*#__PURE__*/ (0,
              __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$2$2e$6_$40$babel$2b$core$40$7$2e$2_b2b5bf9f887181a2984b81848e41da58$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__[
                "jsxDEV"
              ])(
                "div",
                {
                  className:
                    "mx-auto w-full rounded-[15px] bg-[var(--color-surface-elevated)] px-6 py-10 shadow-[var(--shadow-card)] sm:px-10 sm:py-12 lg:px-14 lg:py-14",
                  style: {
                    maxWidth:
                      __TURBOPACK__imported__module__$5b$project$5d2f$constants$2f$home$2d$layout$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__[
                        "HOME_NEWSLETTER_CARD_MAX_REM"
                      ],
                  },
                  children: /*#__PURE__*/ (0,
                  __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$2$2e$6_$40$babel$2b$core$40$7$2e$2_b2b5bf9f887181a2984b81848e41da58$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__[
                    "jsxDEV"
                  ])(
                    "div",
                    {
                      className:
                        "flex w-full flex-col gap-10 lg:flex-row lg:items-center lg:justify-between lg:gap-14",
                      children: [
                        /*#__PURE__*/ (0,
                        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$2$2e$6_$40$babel$2b$core$40$7$2e$2_b2b5bf9f887181a2984b81848e41da58$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__[
                          "jsxDEV"
                        ])(
                          "div",
                          {
                            className: "w-full min-w-0 max-w-[40rem] space-y-4",
                            children: [
                              /*#__PURE__*/ (0,
                              __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$2$2e$6_$40$babel$2b$core$40$7$2e$2_b2b5bf9f887181a2984b81848e41da58$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__[
                                "jsxDEV"
                              ])(
                                "h2",
                                {
                                  className:
                                    "font-[family-name:var(--font-family-sans)] text-[1.75rem] font-medium leading-tight text-[var(--color-text-primary)] sm:text-[1.875rem]",
                                  children: copy.title,
                                },
                                void 0,
                                false,
                                {
                                  fileName:
                                    "[project]/components/organisms/home/HomeNewsletterSection.tsx",
                                  lineNumber: 32,
                                  columnNumber: 15,
                                },
                                ("TURBOPACK compile-time value", void 0),
                              ),
                              /*#__PURE__*/ (0,
                              __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$2$2e$6_$40$babel$2b$core$40$7$2e$2_b2b5bf9f887181a2984b81848e41da58$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__[
                                "jsxDEV"
                              ])(
                                "p",
                                {
                                  className:
                                    "text-[1.0625rem] leading-relaxed text-[var(--color-text-primary)]",
                                  children: copy.description,
                                },
                                void 0,
                                false,
                                {
                                  fileName:
                                    "[project]/components/organisms/home/HomeNewsletterSection.tsx",
                                  lineNumber: 35,
                                  columnNumber: 15,
                                },
                                ("TURBOPACK compile-time value", void 0),
                              ),
                            ],
                          },
                          void 0,
                          true,
                          {
                            fileName:
                              "[project]/components/organisms/home/HomeNewsletterSection.tsx",
                            lineNumber: 31,
                            columnNumber: 13,
                          },
                          ("TURBOPACK compile-time value", void 0),
                        ),
                        /*#__PURE__*/ (0,
                        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$2$2e$6_$40$babel$2b$core$40$7$2e$2_b2b5bf9f887181a2984b81848e41da58$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__[
                          "jsxDEV"
                        ])(
                          __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$molecules$2f$home$2f$HomeNewsletterForm$2e$tsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__[
                            "HomeNewsletterForm"
                          ],
                          {
                            copy: {
                              emailPlaceholder: copy.emailPlaceholder,
                              submit: copy.submit,
                              a11yForm: copy.a11y.form,
                              a11yEmail: copy.a11y.email,
                              a11ySubmit: copy.a11y.submit,
                            },
                            className: "w-full lg:ml-auto lg:max-w-none",
                          },
                          void 0,
                          false,
                          {
                            fileName:
                              "[project]/components/organisms/home/HomeNewsletterSection.tsx",
                            lineNumber: 37,
                            columnNumber: 13,
                          },
                          ("TURBOPACK compile-time value", void 0),
                        ),
                      ],
                    },
                    void 0,
                    true,
                    {
                      fileName:
                        "[project]/components/organisms/home/HomeNewsletterSection.tsx",
                      lineNumber: 30,
                      columnNumber: 11,
                    },
                    ("TURBOPACK compile-time value", void 0),
                  ),
                },
                void 0,
                false,
                {
                  fileName:
                    "[project]/components/organisms/home/HomeNewsletterSection.tsx",
                  lineNumber: 26,
                  columnNumber: 9,
                },
                ("TURBOPACK compile-time value", void 0),
              ),
            },
            void 0,
            false,
            {
              fileName:
                "[project]/components/organisms/home/HomeNewsletterSection.tsx",
              lineNumber: 25,
              columnNumber: 7,
            },
            ("TURBOPACK compile-time value", void 0),
          ),
        },
        void 0,
        false,
        {
          fileName:
            "[project]/components/organisms/home/HomeNewsletterSection.tsx",
          lineNumber: 24,
          columnNumber: 5,
        },
        ("TURBOPACK compile-time value", void 0),
      );
    };
  },
  "[project]/components/ui/skeleton.tsx [app-rsc] (ecmascript)",
  (__turbopack_context__) => {
    "use strict";

    __turbopack_context__.s(["Skeleton", () => Skeleton]);
    var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$2$2e$6_$40$babel$2b$core$40$7$2e$2_b2b5bf9f887181a2984b81848e41da58$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ =
      __turbopack_context__.i(
        "[project]/node_modules/.pnpm/next@16.2.6_@babel+core@7.2_b2b5bf9f887181a2984b81848e41da58/node_modules/next/dist/server/route-modules/app-page/vendored/rsc/react-jsx-dev-runtime.js [app-rsc] (ecmascript)",
      );
    var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$utils$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ =
      __turbopack_context__.i("[project]/lib/utils.ts [app-rsc] (ecmascript)");
    function Skeleton({ className, ...props }) {
      return /*#__PURE__*/ (0,
      __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$2$2e$6_$40$babel$2b$core$40$7$2e$2_b2b5bf9f887181a2984b81848e41da58$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__[
        "jsxDEV"
      ])(
        "div",
        {
          "data-slot": "skeleton",
          className: (0,
          __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$utils$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__[
            "cn"
          ])("animate-pulse rounded-md bg-muted", className),
          ...props,
        },
        void 0,
        false,
        {
          fileName: "[project]/components/ui/skeleton.tsx",
          lineNumber: 5,
          columnNumber: 5,
        },
        this,
      );
    }
  },
  "[project]/components/organisms/home/HomeNewsSectionSkeleton.tsx [app-rsc] (ecmascript)",
  (__turbopack_context__) => {
    "use strict";

    __turbopack_context__.s([
      "HomeNewsSectionSkeleton",
      () => HomeNewsSectionSkeleton,
    ]);
    var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$2$2e$6_$40$babel$2b$core$40$7$2e$2_b2b5bf9f887181a2984b81848e41da58$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ =
      __turbopack_context__.i(
        "[project]/node_modules/.pnpm/next@16.2.6_@babel+core@7.2_b2b5bf9f887181a2984b81848e41da58/node_modules/next/dist/server/route-modules/app-page/vendored/rsc/react-jsx-dev-runtime.js [app-rsc] (ecmascript)",
      );
    var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$atoms$2f$home$2f$HomeStage$2e$tsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ =
      __turbopack_context__.i(
        "[project]/components/atoms/home/HomeStage.tsx [app-rsc] (ecmascript)",
      );
    var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$skeleton$2e$tsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ =
      __turbopack_context__.i(
        "[project]/components/ui/skeleton.tsx [app-rsc] (ecmascript)",
      );
    var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$utils$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ =
      __turbopack_context__.i("[project]/lib/utils.ts [app-rsc] (ecmascript)");
    const HomeNewsSectionSkeleton = ({ ariaLabel, className }) => {
      return /*#__PURE__*/ (0,
      __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$2$2e$6_$40$babel$2b$core$40$7$2e$2_b2b5bf9f887181a2984b81848e41da58$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__[
        "jsxDEV"
      ])(
        "section",
        {
          "aria-busy": true,
          "aria-label": ariaLabel,
          className: (0,
          __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$utils$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__[
            "cn"
          ])(
            "w-full border-y border-[var(--color-border)]/25 py-16 sm:py-20 lg:py-24",
            className,
          ),
          children: /*#__PURE__*/ (0,
          __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$2$2e$6_$40$babel$2b$core$40$7$2e$2_b2b5bf9f887181a2984b81848e41da58$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__[
            "jsxDEV"
          ])(
            __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$atoms$2f$home$2f$HomeStage$2e$tsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__[
              "HomeStage"
            ],
            {
              className: "space-y-8",
              children: [
                /*#__PURE__*/ (0,
                __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$2$2e$6_$40$babel$2b$core$40$7$2e$2_b2b5bf9f887181a2984b81848e41da58$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__[
                  "jsxDEV"
                ])(
                  "div",
                  {
                    className: "max-w-[51.625rem] space-y-3",
                    children: [
                      /*#__PURE__*/ (0,
                      __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$2$2e$6_$40$babel$2b$core$40$7$2e$2_b2b5bf9f887181a2984b81848e41da58$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__[
                        "jsxDEV"
                      ])(
                        __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$skeleton$2e$tsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__[
                          "Skeleton"
                        ],
                        {
                          className:
                            "h-9 w-2/3 max-w-md rounded-md bg-[var(--color-surface-glass)]",
                        },
                        void 0,
                        false,
                        {
                          fileName:
                            "[project]/components/organisms/home/HomeNewsSectionSkeleton.tsx",
                          lineNumber: 15,
                          columnNumber: 11,
                        },
                        ("TURBOPACK compile-time value", void 0),
                      ),
                      /*#__PURE__*/ (0,
                      __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$2$2e$6_$40$babel$2b$core$40$7$2e$2_b2b5bf9f887181a2984b81848e41da58$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__[
                        "jsxDEV"
                      ])(
                        __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$skeleton$2e$tsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__[
                          "Skeleton"
                        ],
                        {
                          className:
                            "h-4 w-full max-w-xl rounded-md bg-[var(--color-surface-glass)]",
                        },
                        void 0,
                        false,
                        {
                          fileName:
                            "[project]/components/organisms/home/HomeNewsSectionSkeleton.tsx",
                          lineNumber: 16,
                          columnNumber: 11,
                        },
                        ("TURBOPACK compile-time value", void 0),
                      ),
                    ],
                  },
                  void 0,
                  true,
                  {
                    fileName:
                      "[project]/components/organisms/home/HomeNewsSectionSkeleton.tsx",
                    lineNumber: 14,
                    columnNumber: 9,
                  },
                  ("TURBOPACK compile-time value", void 0),
                ),
                /*#__PURE__*/ (0,
                __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$2$2e$6_$40$babel$2b$core$40$7$2e$2_b2b5bf9f887181a2984b81848e41da58$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__[
                  "jsxDEV"
                ])(
                  "div",
                  {
                    className:
                      "grid gap-4 sm:grid-cols-2 xl:grid-cols-3 xl:gap-6",
                    children: Array.from({
                      length: 6,
                    }).map((_, index) =>
                      /*#__PURE__*/ (0,
                      __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$2$2e$6_$40$babel$2b$core$40$7$2e$2_b2b5bf9f887181a2984b81848e41da58$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__[
                        "jsxDEV"
                      ])(
                        "div",
                        {
                          className:
                            "flex min-h-[220px] flex-col gap-3 rounded-[20px] border border-[var(--color-border)]/30 bg-[var(--color-surface-elevated)]/60 p-5",
                          children: [
                            /*#__PURE__*/ (0,
                            __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$2$2e$6_$40$babel$2b$core$40$7$2e$2_b2b5bf9f887181a2984b81848e41da58$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__[
                              "jsxDEV"
                            ])(
                              __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$skeleton$2e$tsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__[
                                "Skeleton"
                              ],
                              {
                                className:
                                  "h-3 w-24 rounded-md bg-[var(--color-surface-glass)]",
                              },
                              void 0,
                              false,
                              {
                                fileName:
                                  "[project]/components/organisms/home/HomeNewsSectionSkeleton.tsx",
                                lineNumber: 24,
                                columnNumber: 15,
                              },
                              ("TURBOPACK compile-time value", void 0),
                            ),
                            /*#__PURE__*/ (0,
                            __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$2$2e$6_$40$babel$2b$core$40$7$2e$2_b2b5bf9f887181a2984b81848e41da58$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__[
                              "jsxDEV"
                            ])(
                              __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$skeleton$2e$tsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__[
                                "Skeleton"
                              ],
                              {
                                className:
                                  "h-6 w-full rounded-md bg-[var(--color-surface-glass)]",
                              },
                              void 0,
                              false,
                              {
                                fileName:
                                  "[project]/components/organisms/home/HomeNewsSectionSkeleton.tsx",
                                lineNumber: 25,
                                columnNumber: 15,
                              },
                              ("TURBOPACK compile-time value", void 0),
                            ),
                            /*#__PURE__*/ (0,
                            __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$2$2e$6_$40$babel$2b$core$40$7$2e$2_b2b5bf9f887181a2984b81848e41da58$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__[
                              "jsxDEV"
                            ])(
                              __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$skeleton$2e$tsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__[
                                "Skeleton"
                              ],
                              {
                                className:
                                  "h-4 w-full rounded-md bg-[var(--color-surface-glass)]",
                              },
                              void 0,
                              false,
                              {
                                fileName:
                                  "[project]/components/organisms/home/HomeNewsSectionSkeleton.tsx",
                                lineNumber: 26,
                                columnNumber: 15,
                              },
                              ("TURBOPACK compile-time value", void 0),
                            ),
                            /*#__PURE__*/ (0,
                            __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$2$2e$6_$40$babel$2b$core$40$7$2e$2_b2b5bf9f887181a2984b81848e41da58$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__[
                              "jsxDEV"
                            ])(
                              __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$skeleton$2e$tsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__[
                                "Skeleton"
                              ],
                              {
                                className:
                                  "h-4 w-5/6 rounded-md bg-[var(--color-surface-glass)]",
                              },
                              void 0,
                              false,
                              {
                                fileName:
                                  "[project]/components/organisms/home/HomeNewsSectionSkeleton.tsx",
                                lineNumber: 27,
                                columnNumber: 15,
                              },
                              ("TURBOPACK compile-time value", void 0),
                            ),
                            /*#__PURE__*/ (0,
                            __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$2$2e$6_$40$babel$2b$core$40$7$2e$2_b2b5bf9f887181a2984b81848e41da58$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__[
                              "jsxDEV"
                            ])(
                              __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$skeleton$2e$tsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__[
                                "Skeleton"
                              ],
                              {
                                className:
                                  "mt-auto h-3 w-28 rounded-md bg-[var(--color-surface-glass)]",
                              },
                              void 0,
                              false,
                              {
                                fileName:
                                  "[project]/components/organisms/home/HomeNewsSectionSkeleton.tsx",
                                lineNumber: 28,
                                columnNumber: 15,
                              },
                              ("TURBOPACK compile-time value", void 0),
                            ),
                          ],
                        },
                        index,
                        true,
                        {
                          fileName:
                            "[project]/components/organisms/home/HomeNewsSectionSkeleton.tsx",
                          lineNumber: 20,
                          columnNumber: 13,
                        },
                        ("TURBOPACK compile-time value", void 0),
                      ),
                    ),
                  },
                  void 0,
                  false,
                  {
                    fileName:
                      "[project]/components/organisms/home/HomeNewsSectionSkeleton.tsx",
                    lineNumber: 18,
                    columnNumber: 9,
                  },
                  ("TURBOPACK compile-time value", void 0),
                ),
              ],
            },
            void 0,
            true,
            {
              fileName:
                "[project]/components/organisms/home/HomeNewsSectionSkeleton.tsx",
              lineNumber: 13,
              columnNumber: 7,
            },
            ("TURBOPACK compile-time value", void 0),
          ),
        },
        void 0,
        false,
        {
          fileName:
            "[project]/components/organisms/home/HomeNewsSectionSkeleton.tsx",
          lineNumber: 12,
          columnNumber: 5,
        },
        ("TURBOPACK compile-time value", void 0),
      );
    };
  },
  "[project]/components/molecules/home/HomeSeeAllLink.tsx [app-rsc] (ecmascript)",
  (__turbopack_context__) => {
    "use strict";

    __turbopack_context__.s(["HomeSeeAllLink", () => HomeSeeAllLink]);
    var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$2$2e$6_$40$babel$2b$core$40$7$2e$2_b2b5bf9f887181a2984b81848e41da58$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ =
      __turbopack_context__.i(
        "[project]/node_modules/.pnpm/next@16.2.6_@babel+core@7.2_b2b5bf9f887181a2984b81848e41da58/node_modules/next/dist/server/route-modules/app-page/vendored/rsc/react-jsx-dev-runtime.js [app-rsc] (ecmascript)",
      );
    var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$2$2e$6_$40$babel$2b$core$40$7$2e$2_b2b5bf9f887181a2984b81848e41da58$2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$react$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ =
      __turbopack_context__.i(
        "[project]/node_modules/.pnpm/next@16.2.6_@babel+core@7.2_b2b5bf9f887181a2984b81848e41da58/node_modules/next/dist/client/app-dir/link.react-server.js [app-rsc] (ecmascript)",
      );
    var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$utils$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ =
      __turbopack_context__.i("[project]/lib/utils.ts [app-rsc] (ecmascript)");
    const HomeSeeAllLink = ({ href, label, ariaLabel, className }) => {
      return /*#__PURE__*/ (0,
      __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$2$2e$6_$40$babel$2b$core$40$7$2e$2_b2b5bf9f887181a2984b81848e41da58$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__[
        "jsxDEV"
      ])(
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$2$2e$6_$40$babel$2b$core$40$7$2e$2_b2b5bf9f887181a2984b81848e41da58$2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$react$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__[
          "default"
        ],
        {
          href: href,
          "aria-label": ariaLabel,
          className: (0,
          __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$utils$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__[
            "cn"
          ])(
            "inline-flex min-h-11 items-center justify-center rounded-[10px] px-6 py-2 font-[family-name:var(--font-family-alt)] text-xl font-medium text-[var(--color-text-primary)] transition-colors duration-200 hover:bg-[var(--color-text-primary)]/15 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-brand-primary)]",
            "bg-[var(--color-surface-glass)] backdrop-blur-[var(--blur-backdrop-soft)]",
            className,
          ),
          children: label,
        },
        void 0,
        false,
        {
          fileName: "[project]/components/molecules/home/HomeSeeAllLink.tsx",
          lineNumber: 14,
          columnNumber: 5,
        },
        ("TURBOPACK compile-time value", void 0),
      );
    };
  },
  "[project]/components/organisms/home/HomeProjectsSection.tsx [app-rsc] (ecmascript)",
  (__turbopack_context__) => {
    "use strict";

    __turbopack_context__.s(["HomeProjectsSection", () => HomeProjectsSection]);
    var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$2$2e$6_$40$babel$2b$core$40$7$2e$2_b2b5bf9f887181a2984b81848e41da58$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ =
      __turbopack_context__.i(
        "[project]/node_modules/.pnpm/next@16.2.6_@babel+core@7.2_b2b5bf9f887181a2984b81848e41da58/node_modules/next/dist/server/route-modules/app-page/vendored/rsc/react-jsx-dev-runtime.js [app-rsc] (ecmascript)",
      );
    var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$2$2e$6_$40$babel$2b$core$40$7$2e$2_b2b5bf9f887181a2984b81848e41da58$2f$node_modules$2f$next$2f$image$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ =
      __turbopack_context__.i(
        "[project]/node_modules/.pnpm/next@16.2.6_@babel+core@7.2_b2b5bf9f887181a2984b81848e41da58/node_modules/next/image.js [app-rsc] (ecmascript)",
      );
    var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$atoms$2f$home$2f$HomeStage$2e$tsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ =
      __turbopack_context__.i(
        "[project]/components/atoms/home/HomeStage.tsx [app-rsc] (ecmascript)",
      );
    var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$molecules$2f$home$2f$HomeSeeAllLink$2e$tsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ =
      __turbopack_context__.i(
        "[project]/components/molecules/home/HomeSeeAllLink.tsx [app-rsc] (ecmascript)",
      );
    var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$home$2d$nav$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ =
      __turbopack_context__.i(
        "[project]/lib/home-nav.ts [app-rsc] (ecmascript)",
      );
    var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$utils$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ =
      __turbopack_context__.i("[project]/lib/utils.ts [app-rsc] (ecmascript)");
    const ROW1_COLS =
      "minmax(0,calc((100% - 54px) * 382 / 1116)) minmax(0,calc((100% - 54px) * 382 / 1116)) minmax(0,calc((100% - 54px) * 352 / 1116))";
    const ROW2_COLS =
      "minmax(0,calc((100% - 54px) * 246 / 1116)) minmax(0,calc((100% - 54px) * 401 / 1116)) minmax(0,calc((100% - 54px) * 469 / 1116))";
    const HomeProjectsSection = ({ locale, projectTiles, copy, className }) => {
      const rowOne = projectTiles.slice(0, 3);
      const rowTwo = projectTiles.slice(3, 6);
      return /*#__PURE__*/ (0,
      __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$2$2e$6_$40$babel$2b$core$40$7$2e$2_b2b5bf9f887181a2984b81848e41da58$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__[
        "jsxDEV"
      ])(
        "section",
        {
          id: "portfolio",
          "aria-label": copy.a11y.section,
          className: (0,
          __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$utils$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__[
            "cn"
          ])("w-full py-16 sm:py-20 lg:py-24", className),
          children: /*#__PURE__*/ (0,
          __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$2$2e$6_$40$babel$2b$core$40$7$2e$2_b2b5bf9f887181a2984b81848e41da58$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__[
            "jsxDEV"
          ])(
            __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$atoms$2f$home$2f$HomeStage$2e$tsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__[
              "HomeStage"
            ],
            {
              children: [
                /*#__PURE__*/ (0,
                __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$2$2e$6_$40$babel$2b$core$40$7$2e$2_b2b5bf9f887181a2984b81848e41da58$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__[
                  "jsxDEV"
                ])(
                  "div",
                  {
                    className:
                      "flex w-full flex-col items-center gap-8 text-center",
                    children: /*#__PURE__*/ (0,
                    __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$2$2e$6_$40$babel$2b$core$40$7$2e$2_b2b5bf9f887181a2984b81848e41da58$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__[
                      "jsxDEV"
                    ])(
                      "div",
                      {
                        className: "w-full max-w-none space-y-4 text-balance",
                        children: [
                          /*#__PURE__*/ (0,
                          __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$2$2e$6_$40$babel$2b$core$40$7$2e$2_b2b5bf9f887181a2984b81848e41da58$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__[
                            "jsxDEV"
                          ])(
                            "h2",
                            {
                              className:
                                "font-[family-name:var(--font-family-sans)] text-[1.75rem] font-bold leading-[187.5%] text-[var(--color-text-primary)] sm:text-[1.875rem]",
                              children: copy.title,
                            },
                            void 0,
                            false,
                            {
                              fileName:
                                "[project]/components/organisms/home/HomeProjectsSection.tsx",
                              lineNumber: 41,
                              columnNumber: 13,
                            },
                            ("TURBOPACK compile-time value", void 0),
                          ),
                          /*#__PURE__*/ (0,
                          __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$2$2e$6_$40$babel$2b$core$40$7$2e$2_b2b5bf9f887181a2984b81848e41da58$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__[
                            "jsxDEV"
                          ])(
                            "p",
                            {
                              className:
                                "text-base leading-relaxed text-[var(--color-text-primary)]",
                              children: copy.subtitle,
                            },
                            void 0,
                            false,
                            {
                              fileName:
                                "[project]/components/organisms/home/HomeProjectsSection.tsx",
                              lineNumber: 44,
                              columnNumber: 13,
                            },
                            ("TURBOPACK compile-time value", void 0),
                          ),
                        ],
                      },
                      void 0,
                      true,
                      {
                        fileName:
                          "[project]/components/organisms/home/HomeProjectsSection.tsx",
                        lineNumber: 40,
                        columnNumber: 11,
                      },
                      ("TURBOPACK compile-time value", void 0),
                    ),
                  },
                  void 0,
                  false,
                  {
                    fileName:
                      "[project]/components/organisms/home/HomeProjectsSection.tsx",
                    lineNumber: 39,
                    columnNumber: 9,
                  },
                  ("TURBOPACK compile-time value", void 0),
                ),
                /*#__PURE__*/ (0,
                __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$2$2e$6_$40$babel$2b$core$40$7$2e$2_b2b5bf9f887181a2984b81848e41da58$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__[
                  "jsxDEV"
                ])(
                  "div",
                  {
                    className:
                      "mx-auto mt-12 flex w-full max-w-none flex-col gap-y-6 md:gap-y-[33px] lg:max-w-[1170px]",
                    children: [
                      /*#__PURE__*/ (0,
                      __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$2$2e$6_$40$babel$2b$core$40$7$2e$2_b2b5bf9f887181a2984b81848e41da58$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__[
                        "jsxDEV"
                      ])(
                        "div",
                        {
                          className:
                            "flex flex-col gap-4 md:grid md:gap-x-[27px]",
                          style: {
                            gridTemplateColumns: ROW1_COLS,
                          },
                          children: rowOne.map((tile, index) =>
                            /*#__PURE__*/ (0,
                            __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$2$2e$6_$40$babel$2b$core$40$7$2e$2_b2b5bf9f887181a2984b81848e41da58$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__[
                              "jsxDEV"
                            ])(
                              "div",
                              {
                                className:
                                  "relative aspect-video w-full overflow-hidden rounded-[20px] shadow-[var(--shadow-card)] transition-transform duration-300 hover:-translate-y-1 md:aspect-[382/223]",
                                children: /*#__PURE__*/ (0,
                                __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$2$2e$6_$40$babel$2b$core$40$7$2e$2_b2b5bf9f887181a2984b81848e41da58$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__[
                                  "jsxDEV"
                                ])(
                                  __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$2$2e$6_$40$babel$2b$core$40$7$2e$2_b2b5bf9f887181a2984b81848e41da58$2f$node_modules$2f$next$2f$image$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__[
                                    "default"
                                  ],
                                  {
                                    src: tile.imageSrc,
                                    alt: `${copy.a11y.tile} ${index + 1}`,
                                    fill: true,
                                    sizes: "(max-width: 768px) 100vw, 380px",
                                    className: "object-cover",
                                  },
                                  void 0,
                                  false,
                                  {
                                    fileName:
                                      "[project]/components/organisms/home/HomeProjectsSection.tsx",
                                    lineNumber: 55,
                                    columnNumber: 17,
                                  },
                                  ("TURBOPACK compile-time value", void 0),
                                ),
                              },
                              tile.id,
                              false,
                              {
                                fileName:
                                  "[project]/components/organisms/home/HomeProjectsSection.tsx",
                                lineNumber: 51,
                                columnNumber: 15,
                              },
                              ("TURBOPACK compile-time value", void 0),
                            ),
                          ),
                        },
                        void 0,
                        false,
                        {
                          fileName:
                            "[project]/components/organisms/home/HomeProjectsSection.tsx",
                          lineNumber: 49,
                          columnNumber: 11,
                        },
                        ("TURBOPACK compile-time value", void 0),
                      ),
                      /*#__PURE__*/ (0,
                      __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$2$2e$6_$40$babel$2b$core$40$7$2e$2_b2b5bf9f887181a2984b81848e41da58$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__[
                        "jsxDEV"
                      ])(
                        "div",
                        {
                          className:
                            "flex flex-col gap-4 md:grid md:gap-x-[27px]",
                          style: {
                            gridTemplateColumns: ROW2_COLS,
                          },
                          children: rowTwo.map((tile, index) => {
                            const aspectClass =
                              index === 0
                                ? "md:aspect-[246/223]"
                                : index === 1
                                  ? "md:aspect-[401/223]"
                                  : "md:aspect-[469/223]";
                            return /*#__PURE__*/ (0,
                            __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$2$2e$6_$40$babel$2b$core$40$7$2e$2_b2b5bf9f887181a2984b81848e41da58$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__[
                              "jsxDEV"
                            ])(
                              "div",
                              {
                                className: (0,
                                __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$utils$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__[
                                  "cn"
                                ])(
                                  "relative aspect-video w-full overflow-hidden rounded-[20px] shadow-[var(--shadow-card)] transition-transform duration-300 hover:-translate-y-1",
                                  aspectClass,
                                ),
                                children: /*#__PURE__*/ (0,
                                __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$2$2e$6_$40$babel$2b$core$40$7$2e$2_b2b5bf9f887181a2984b81848e41da58$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__[
                                  "jsxDEV"
                                ])(
                                  __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$2$2e$6_$40$babel$2b$core$40$7$2e$2_b2b5bf9f887181a2984b81848e41da58$2f$node_modules$2f$next$2f$image$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__[
                                    "default"
                                  ],
                                  {
                                    src: tile.imageSrc,
                                    alt: `${copy.a11y.tile} ${index + 4}`,
                                    fill: true,
                                    sizes: "(max-width: 768px) 100vw, 420px",
                                    className: "object-cover",
                                  },
                                  void 0,
                                  false,
                                  {
                                    fileName:
                                      "[project]/components/organisms/home/HomeProjectsSection.tsx",
                                    lineNumber: 77,
                                    columnNumber: 19,
                                  },
                                  ("TURBOPACK compile-time value", void 0),
                                ),
                              },
                              tile.id,
                              false,
                              {
                                fileName:
                                  "[project]/components/organisms/home/HomeProjectsSection.tsx",
                                lineNumber: 70,
                                columnNumber: 17,
                              },
                              ("TURBOPACK compile-time value", void 0),
                            );
                          }),
                        },
                        void 0,
                        false,
                        {
                          fileName:
                            "[project]/components/organisms/home/HomeProjectsSection.tsx",
                          lineNumber: 65,
                          columnNumber: 11,
                        },
                        ("TURBOPACK compile-time value", void 0),
                      ),
                    ],
                  },
                  void 0,
                  true,
                  {
                    fileName:
                      "[project]/components/organisms/home/HomeProjectsSection.tsx",
                    lineNumber: 48,
                    columnNumber: 9,
                  },
                  ("TURBOPACK compile-time value", void 0),
                ),
                /*#__PURE__*/ (0,
                __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$2$2e$6_$40$babel$2b$core$40$7$2e$2_b2b5bf9f887181a2984b81848e41da58$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__[
                  "jsxDEV"
                ])(
                  "div",
                  {
                    className: "mt-10 flex w-full justify-center",
                    children: /*#__PURE__*/ (0,
                    __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$2$2e$6_$40$babel$2b$core$40$7$2e$2_b2b5bf9f887181a2984b81848e41da58$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__[
                      "jsxDEV"
                    ])(
                      __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$molecules$2f$home$2f$HomeSeeAllLink$2e$tsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__[
                        "HomeSeeAllLink"
                      ],
                      {
                        href: (0,
                        __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$home$2d$nav$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__[
                          "buildHomeNavHref"
                        ])(locale, "portfolio"),
                        label: copy.seeAll,
                        ariaLabel: copy.a11y.seeAllProjects,
                      },
                      void 0,
                      false,
                      {
                        fileName:
                          "[project]/components/organisms/home/HomeProjectsSection.tsx",
                        lineNumber: 91,
                        columnNumber: 11,
                      },
                      ("TURBOPACK compile-time value", void 0),
                    ),
                  },
                  void 0,
                  false,
                  {
                    fileName:
                      "[project]/components/organisms/home/HomeProjectsSection.tsx",
                    lineNumber: 90,
                    columnNumber: 9,
                  },
                  ("TURBOPACK compile-time value", void 0),
                ),
              ],
            },
            void 0,
            true,
            {
              fileName:
                "[project]/components/organisms/home/HomeProjectsSection.tsx",
              lineNumber: 38,
              columnNumber: 7,
            },
            ("TURBOPACK compile-time value", void 0),
          ),
        },
        void 0,
        false,
        {
          fileName:
            "[project]/components/organisms/home/HomeProjectsSection.tsx",
          lineNumber: 37,
          columnNumber: 5,
        },
        ("TURBOPACK compile-time value", void 0),
      );
    };
  },
  "[project]/components/molecules/home/HomeServiceTile.tsx [app-rsc] (ecmascript)",
  (__turbopack_context__) => {
    "use strict";

    __turbopack_context__.s(["HomeServiceTile", () => HomeServiceTile]);
    var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$2$2e$6_$40$babel$2b$core$40$7$2e$2_b2b5bf9f887181a2984b81848e41da58$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ =
      __turbopack_context__.i(
        "[project]/node_modules/.pnpm/next@16.2.6_@babel+core@7.2_b2b5bf9f887181a2984b81848e41da58/node_modules/next/dist/server/route-modules/app-page/vendored/rsc/react-jsx-dev-runtime.js [app-rsc] (ecmascript)",
      );
    var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$2$2e$6_$40$babel$2b$core$40$7$2e$2_b2b5bf9f887181a2984b81848e41da58$2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$react$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ =
      __turbopack_context__.i(
        "[project]/node_modules/.pnpm/next@16.2.6_@babel+core@7.2_b2b5bf9f887181a2984b81848e41da58/node_modules/next/dist/client/app-dir/link.react-server.js [app-rsc] (ecmascript)",
      );
    var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$1$2e$14$2e$0_react$40$19$2e$2$2e$6$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$right$2e$mjs__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowRight$3e$__ =
      __turbopack_context__.i(
        "[project]/node_modules/.pnpm/lucide-react@1.14.0_react@19.2.6/node_modules/lucide-react/dist/esm/icons/arrow-right.mjs [app-rsc] (ecmascript) <export default as ArrowRight>",
      );
    var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$utils$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ =
      __turbopack_context__.i("[project]/lib/utils.ts [app-rsc] (ecmascript)");
    const HomeServiceTile = ({ title, href, ariaLabel, icon, className }) => {
      return /*#__PURE__*/ (0,
      __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$2$2e$6_$40$babel$2b$core$40$7$2e$2_b2b5bf9f887181a2984b81848e41da58$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__[
        "jsxDEV"
      ])(
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$2$2e$6_$40$babel$2b$core$40$7$2e$2_b2b5bf9f887181a2984b81848e41da58$2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$react$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__[
          "default"
        ],
        {
          href: href,
          "aria-label": ariaLabel,
          className: (0,
          __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$utils$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__[
            "cn"
          ])(
            "group flex min-h-[170px] w-full max-w-[13.75rem] flex-col items-center gap-3 text-center transition-transform duration-200 hover:-translate-y-0.5 sm:max-w-[220px]",
            className,
          ),
          children: [
            /*#__PURE__*/ (0,
            __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$2$2e$6_$40$babel$2b$core$40$7$2e$2_b2b5bf9f887181a2984b81848e41da58$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__[
              "jsxDEV"
            ])(
              "span",
              {
                className:
                  "flex size-[65px] shrink-0 items-center justify-center rounded-full bg-[var(--color-palette-white)] text-[var(--color-palette-black)] shadow-[var(--shadow-card)] ring-1 ring-white/40 transition-transform group-hover:scale-[1.04]",
                children: icon,
              },
              void 0,
              false,
              {
                fileName:
                  "[project]/components/molecules/home/HomeServiceTile.tsx",
                lineNumber: 25,
                columnNumber: 7,
              },
              ("TURBOPACK compile-time value", void 0),
            ),
            /*#__PURE__*/ (0,
            __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$2$2e$6_$40$babel$2b$core$40$7$2e$2_b2b5bf9f887181a2984b81848e41da58$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__[
              "jsxDEV"
            ])(
              "span",
              {
                className:
                  "max-w-[220px] px-1 text-base font-medium leading-[187.5%] text-[var(--color-text-primary)]",
                children: title,
              },
              void 0,
              false,
              {
                fileName:
                  "[project]/components/molecules/home/HomeServiceTile.tsx",
                lineNumber: 28,
                columnNumber: 7,
              },
              ("TURBOPACK compile-time value", void 0),
            ),
            /*#__PURE__*/ (0,
            __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$2$2e$6_$40$babel$2b$core$40$7$2e$2_b2b5bf9f887181a2984b81848e41da58$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__[
              "jsxDEV"
            ])(
              __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$1$2e$14$2e$0_react$40$19$2e$2$2e$6$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$right$2e$mjs__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowRight$3e$__[
                "ArrowRight"
              ],
              {
                "aria-hidden": true,
                className:
                  "size-[21px] text-[var(--color-brand-deep)] transition-transform duration-200 group-hover:translate-x-0.5",
              },
              void 0,
              false,
              {
                fileName:
                  "[project]/components/molecules/home/HomeServiceTile.tsx",
                lineNumber: 29,
                columnNumber: 7,
              },
              ("TURBOPACK compile-time value", void 0),
            ),
          ],
        },
        void 0,
        true,
        {
          fileName: "[project]/components/molecules/home/HomeServiceTile.tsx",
          lineNumber: 17,
          columnNumber: 5,
        },
        ("TURBOPACK compile-time value", void 0),
      );
    };
  },
  "[project]/components/organisms/home/HomeServicesSection.tsx [app-rsc] (ecmascript)",
  (__turbopack_context__) => {
    "use strict";

    __turbopack_context__.s(["HomeServicesSection", () => HomeServicesSection]);
    var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$2$2e$6_$40$babel$2b$core$40$7$2e$2_b2b5bf9f887181a2984b81848e41da58$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ =
      __turbopack_context__.i(
        "[project]/node_modules/.pnpm/next@16.2.6_@babel+core@7.2_b2b5bf9f887181a2984b81848e41da58/node_modules/next/dist/server/route-modules/app-page/vendored/rsc/react-jsx-dev-runtime.js [app-rsc] (ecmascript)",
      );
    var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$2$2e$6_$40$babel$2b$core$40$7$2e$2_b2b5bf9f887181a2984b81848e41da58$2f$node_modules$2f$next$2f$image$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ =
      __turbopack_context__.i(
        "[project]/node_modules/.pnpm/next@16.2.6_@babel+core@7.2_b2b5bf9f887181a2984b81848e41da58/node_modules/next/image.js [app-rsc] (ecmascript)",
      );
    var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$1$2e$14$2e$0_react$40$19$2e$2$2e$6$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$cpu$2e$mjs__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__default__as__Cpu$3e$__ =
      __turbopack_context__.i(
        "[project]/node_modules/.pnpm/lucide-react@1.14.0_react@19.2.6/node_modules/lucide-react/dist/esm/icons/cpu.mjs [app-rsc] (ecmascript) <export default as Cpu>",
      );
    var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$1$2e$14$2e$0_react$40$19$2e$2$2e$6$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$gamepad$2d$2$2e$mjs__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__default__as__Gamepad2$3e$__ =
      __turbopack_context__.i(
        "[project]/node_modules/.pnpm/lucide-react@1.14.0_react@19.2.6/node_modules/lucide-react/dist/esm/icons/gamepad-2.mjs [app-rsc] (ecmascript) <export default as Gamepad2>",
      );
    var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$1$2e$14$2e$0_react$40$19$2e$2$2e$6$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$headset$2e$mjs__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__default__as__Headset$3e$__ =
      __turbopack_context__.i(
        "[project]/node_modules/.pnpm/lucide-react@1.14.0_react@19.2.6/node_modules/lucide-react/dist/esm/icons/headset.mjs [app-rsc] (ecmascript) <export default as Headset>",
      );
    var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$1$2e$14$2e$0_react$40$19$2e$2$2e$6$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$monitor$2e$mjs__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__default__as__Monitor$3e$__ =
      __turbopack_context__.i(
        "[project]/node_modules/.pnpm/lucide-react@1.14.0_react@19.2.6/node_modules/lucide-react/dist/esm/icons/monitor.mjs [app-rsc] (ecmascript) <export default as Monitor>",
      );
    var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$1$2e$14$2e$0_react$40$19$2e$2$2e$6$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$sparkles$2e$mjs__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__default__as__Sparkles$3e$__ =
      __turbopack_context__.i(
        "[project]/node_modules/.pnpm/lucide-react@1.14.0_react@19.2.6/node_modules/lucide-react/dist/esm/icons/sparkles.mjs [app-rsc] (ecmascript) <export default as Sparkles>",
      );
    var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$1$2e$14$2e$0_react$40$19$2e$2$2e$6$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$trophy$2e$mjs__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__default__as__Trophy$3e$__ =
      __turbopack_context__.i(
        "[project]/node_modules/.pnpm/lucide-react@1.14.0_react@19.2.6/node_modules/lucide-react/dist/esm/icons/trophy.mjs [app-rsc] (ecmascript) <export default as Trophy>",
      );
    var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$atoms$2f$home$2f$HomeStage$2e$tsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ =
      __turbopack_context__.i(
        "[project]/components/atoms/home/HomeStage.tsx [app-rsc] (ecmascript)",
      );
    var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$molecules$2f$home$2f$HomeServiceTile$2e$tsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ =
      __turbopack_context__.i(
        "[project]/components/molecules/home/HomeServiceTile.tsx [app-rsc] (ecmascript)",
      );
    var __TURBOPACK__imported__module__$5b$project$5d2f$constants$2f$home$2d$media$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ =
      __turbopack_context__.i(
        "[project]/constants/home-media.ts [app-rsc] (ecmascript)",
      );
    var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$home$2d$nav$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ =
      __turbopack_context__.i(
        "[project]/lib/home-nav.ts [app-rsc] (ecmascript)",
      );
    var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$utils$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ =
      __turbopack_context__.i("[project]/lib/utils.ts [app-rsc] (ecmascript)");
    const serviceIcons = [
      __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$1$2e$14$2e$0_react$40$19$2e$2$2e$6$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$gamepad$2d$2$2e$mjs__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__default__as__Gamepad2$3e$__[
        "Gamepad2"
      ],
      __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$1$2e$14$2e$0_react$40$19$2e$2$2e$6$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$monitor$2e$mjs__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__default__as__Monitor$3e$__[
        "Monitor"
      ],
      __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$1$2e$14$2e$0_react$40$19$2e$2$2e$6$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$cpu$2e$mjs__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__default__as__Cpu$3e$__[
        "Cpu"
      ],
      __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$1$2e$14$2e$0_react$40$19$2e$2$2e$6$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$headset$2e$mjs__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__default__as__Headset$3e$__[
        "Headset"
      ],
      __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$1$2e$14$2e$0_react$40$19$2e$2$2e$6$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$trophy$2e$mjs__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__default__as__Trophy$3e$__[
        "Trophy"
      ],
      __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$1$2e$14$2e$0_react$40$19$2e$2$2e$6$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$sparkles$2e$mjs__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__default__as__Sparkles$3e$__[
        "Sparkles"
      ],
    ];
    const HomeServicesSection = ({ locale, copy, className }) => {
      const rowOne = copy.items.slice(0, 4);
      const rowTwo = copy.items.slice(4, 6);
      return /*#__PURE__*/ (0,
      __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$2$2e$6_$40$babel$2b$core$40$7$2e$2_b2b5bf9f887181a2984b81848e41da58$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__[
        "jsxDEV"
      ])(
        "section",
        {
          id: "services",
          "aria-labelledby": "services-panel-title",
          className: (0,
          __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$utils$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__[
            "cn"
          ])("relative w-full py-20 sm:py-24 lg:py-32", className),
          children: [
            /*#__PURE__*/ (0,
            __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$2$2e$6_$40$babel$2b$core$40$7$2e$2_b2b5bf9f887181a2984b81848e41da58$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__[
              "jsxDEV"
            ])(
              "div",
              {
                className: "absolute inset-0 -z-10 w-full",
                children: [
                  /*#__PURE__*/ (0,
                  __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$2$2e$6_$40$babel$2b$core$40$7$2e$2_b2b5bf9f887181a2984b81848e41da58$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__[
                    "jsxDEV"
                  ])(
                    __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$2$2e$6_$40$babel$2b$core$40$7$2e$2_b2b5bf9f887181a2984b81848e41da58$2f$node_modules$2f$next$2f$image$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__[
                      "default"
                    ],
                    {
                      src: __TURBOPACK__imported__module__$5b$project$5d2f$constants$2f$home$2d$media$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__[
                        "HOME_MEDIA"
                      ].hero.servicesBackdrop,
                      alt: copy.a11y.backdrop,
                      fill: true,
                      className: "object-cover object-center",
                      sizes: "100vw",
                    },
                    void 0,
                    false,
                    {
                      fileName:
                        "[project]/components/organisms/home/HomeServicesSection.tsx",
                      lineNumber: 37,
                      columnNumber: 9,
                    },
                    ("TURBOPACK compile-time value", void 0),
                  ),
                  /*#__PURE__*/ (0,
                  __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$2$2e$6_$40$babel$2b$core$40$7$2e$2_b2b5bf9f887181a2984b81848e41da58$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__[
                    "jsxDEV"
                  ])(
                    "div",
                    {
                      className:
                        "absolute inset-0 bg-[var(--color-overlay-dark-strong)]/90",
                      "aria-hidden": true,
                    },
                    void 0,
                    false,
                    {
                      fileName:
                        "[project]/components/organisms/home/HomeServicesSection.tsx",
                      lineNumber: 44,
                      columnNumber: 9,
                    },
                    ("TURBOPACK compile-time value", void 0),
                  ),
                  /*#__PURE__*/ (0,
                  __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$2$2e$6_$40$babel$2b$core$40$7$2e$2_b2b5bf9f887181a2984b81848e41da58$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__[
                    "jsxDEV"
                  ])(
                    "div",
                    {
                      className:
                        "absolute inset-0 bg-gradient-to-b from-black/55 via-black/45 to-black/70",
                      "aria-hidden": true,
                    },
                    void 0,
                    false,
                    {
                      fileName:
                        "[project]/components/organisms/home/HomeServicesSection.tsx",
                      lineNumber: 45,
                      columnNumber: 9,
                    },
                    ("TURBOPACK compile-time value", void 0),
                  ),
                  /*#__PURE__*/ (0,
                  __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$2$2e$6_$40$babel$2b$core$40$7$2e$2_b2b5bf9f887181a2984b81848e41da58$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__[
                    "jsxDEV"
                  ])(
                    "div",
                    {
                      className: "absolute inset-0 backdrop-blur-[2px]",
                      "aria-hidden": true,
                    },
                    void 0,
                    false,
                    {
                      fileName:
                        "[project]/components/organisms/home/HomeServicesSection.tsx",
                      lineNumber: 46,
                      columnNumber: 9,
                    },
                    ("TURBOPACK compile-time value", void 0),
                  ),
                ],
              },
              void 0,
              true,
              {
                fileName:
                  "[project]/components/organisms/home/HomeServicesSection.tsx",
                lineNumber: 36,
                columnNumber: 7,
              },
              ("TURBOPACK compile-time value", void 0),
            ),
            /*#__PURE__*/ (0,
            __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$2$2e$6_$40$babel$2b$core$40$7$2e$2_b2b5bf9f887181a2984b81848e41da58$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__[
              "jsxDEV"
            ])(
              __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$atoms$2f$home$2f$HomeStage$2e$tsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__[
                "HomeStage"
              ],
              {
                children: /*#__PURE__*/ (0,
                __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$2$2e$6_$40$babel$2b$core$40$7$2e$2_b2b5bf9f887181a2984b81848e41da58$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__[
                  "jsxDEV"
                ])(
                  "div",
                  {
                    className:
                      "mx-auto w-full max-w-[65.3125rem] rounded-[20px] border border-white/10 bg-black/35 p-6 shadow-[var(--shadow-card)] backdrop-blur-md sm:p-10 lg:p-14",
                    children: [
                      /*#__PURE__*/ (0,
                      __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$2$2e$6_$40$babel$2b$core$40$7$2e$2_b2b5bf9f887181a2984b81848e41da58$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__[
                        "jsxDEV"
                      ])(
                        "div",
                        {
                          className:
                            "mx-auto w-full max-w-[51.625rem] space-y-4 text-center",
                          children: [
                            /*#__PURE__*/ (0,
                            __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$2$2e$6_$40$babel$2b$core$40$7$2e$2_b2b5bf9f887181a2984b81848e41da58$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__[
                              "jsxDEV"
                            ])(
                              "p",
                              {
                                className:
                                  "text-base font-bold leading-[187.5%] text-[var(--color-text-primary)]",
                                children: copy.panelEyebrow,
                              },
                              void 0,
                              false,
                              {
                                fileName:
                                  "[project]/components/organisms/home/HomeServicesSection.tsx",
                                lineNumber: 52,
                                columnNumber: 13,
                              },
                              ("TURBOPACK compile-time value", void 0),
                            ),
                            /*#__PURE__*/ (0,
                            __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$2$2e$6_$40$babel$2b$core$40$7$2e$2_b2b5bf9f887181a2984b81848e41da58$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__[
                              "jsxDEV"
                            ])(
                              "h2",
                              {
                                id: "services-panel-title",
                                className:
                                  "text-balance font-[family-name:var(--font-family-sans)] text-[1.75rem] font-bold leading-[187.5%] text-[var(--color-text-primary)] sm:text-[1.875rem]",
                                children: copy.panelTitle,
                              },
                              void 0,
                              false,
                              {
                                fileName:
                                  "[project]/components/organisms/home/HomeServicesSection.tsx",
                                lineNumber: 53,
                                columnNumber: 13,
                              },
                              ("TURBOPACK compile-time value", void 0),
                            ),
                          ],
                        },
                        void 0,
                        true,
                        {
                          fileName:
                            "[project]/components/organisms/home/HomeServicesSection.tsx",
                          lineNumber: 51,
                          columnNumber: 11,
                        },
                        ("TURBOPACK compile-time value", void 0),
                      ),
                      /*#__PURE__*/ (0,
                      __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$2$2e$6_$40$babel$2b$core$40$7$2e$2_b2b5bf9f887181a2984b81848e41da58$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__[
                        "jsxDEV"
                      ])(
                        "div",
                        {
                          className:
                            "mt-14 flex w-full flex-col items-center gap-14",
                          children: [
                            /*#__PURE__*/ (0,
                            __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$2$2e$6_$40$babel$2b$core$40$7$2e$2_b2b5bf9f887181a2984b81848e41da58$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__[
                              "jsxDEV"
                            ])(
                              "div",
                              {
                                className:
                                  "grid w-full max-w-[1045px] grid-cols-2 justify-items-center gap-x-[min(100px,6vw)] gap-y-12 sm:grid-cols-4",
                                children: rowOne.map((item, index) => {
                                  const Icon =
                                    serviceIcons[index] ??
                                    __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$1$2e$14$2e$0_react$40$19$2e$2$2e$6$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$sparkles$2e$mjs__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__default__as__Sparkles$3e$__[
                                      "Sparkles"
                                    ];
                                  return /*#__PURE__*/ (0,
                                  __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$2$2e$6_$40$babel$2b$core$40$7$2e$2_b2b5bf9f887181a2984b81848e41da58$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__[
                                    "jsxDEV"
                                  ])(
                                    __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$molecules$2f$home$2f$HomeServiceTile$2e$tsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__[
                                      "HomeServiceTile"
                                    ],
                                    {
                                      title: item.title,
                                      href: (0,
                                      __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$home$2d$nav$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__[
                                        "buildHomeNavHref"
                                      ])(locale, "contact"),
                                      ariaLabel: item.a11y,
                                      icon: /*#__PURE__*/ (0,
                                      __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$2$2e$6_$40$babel$2b$core$40$7$2e$2_b2b5bf9f887181a2984b81848e41da58$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__[
                                        "jsxDEV"
                                      ])(
                                        Icon,
                                        {
                                          className: "size-7 text-neutral-900",
                                          strokeWidth: 1.75,
                                          "aria-hidden": true,
                                        },
                                        void 0,
                                        false,
                                        {
                                          fileName:
                                            "[project]/components/organisms/home/HomeServicesSection.tsx",
                                          lineNumber: 71,
                                          columnNumber: 27,
                                        },
                                        ("TURBOPACK compile-time value",
                                        void 0),
                                      ),
                                    },
                                    item.title,
                                    false,
                                    {
                                      fileName:
                                        "[project]/components/organisms/home/HomeServicesSection.tsx",
                                      lineNumber: 66,
                                      columnNumber: 19,
                                    },
                                    ("TURBOPACK compile-time value", void 0),
                                  );
                                }),
                              },
                              void 0,
                              false,
                              {
                                fileName:
                                  "[project]/components/organisms/home/HomeServicesSection.tsx",
                                lineNumber: 62,
                                columnNumber: 13,
                              },
                              ("TURBOPACK compile-time value", void 0),
                            ),
                            /*#__PURE__*/ (0,
                            __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$2$2e$6_$40$babel$2b$core$40$7$2e$2_b2b5bf9f887181a2984b81848e41da58$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__[
                              "jsxDEV"
                            ])(
                              "div",
                              {
                                className:
                                  "flex w-full max-w-[1045px] flex-wrap justify-center gap-x-[min(100px,8vw)] gap-y-12",
                                children: rowTwo.map((item, index) => {
                                  const Icon =
                                    serviceIcons[4 + index] ??
                                    __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$1$2e$14$2e$0_react$40$19$2e$2$2e$6$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$sparkles$2e$mjs__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__default__as__Sparkles$3e$__[
                                      "Sparkles"
                                    ];
                                  return /*#__PURE__*/ (0,
                                  __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$2$2e$6_$40$babel$2b$core$40$7$2e$2_b2b5bf9f887181a2984b81848e41da58$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__[
                                    "jsxDEV"
                                  ])(
                                    __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$molecules$2f$home$2f$HomeServiceTile$2e$tsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__[
                                      "HomeServiceTile"
                                    ],
                                    {
                                      title: item.title,
                                      href: (0,
                                      __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$home$2d$nav$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__[
                                        "buildHomeNavHref"
                                      ])(locale, "contact"),
                                      ariaLabel: item.a11y,
                                      icon: /*#__PURE__*/ (0,
                                      __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$2$2e$6_$40$babel$2b$core$40$7$2e$2_b2b5bf9f887181a2984b81848e41da58$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__[
                                        "jsxDEV"
                                      ])(
                                        Icon,
                                        {
                                          className: "size-7 text-neutral-900",
                                          strokeWidth: 1.75,
                                          "aria-hidden": true,
                                        },
                                        void 0,
                                        false,
                                        {
                                          fileName:
                                            "[project]/components/organisms/home/HomeServicesSection.tsx",
                                          lineNumber: 85,
                                          columnNumber: 27,
                                        },
                                        ("TURBOPACK compile-time value",
                                        void 0),
                                      ),
                                    },
                                    item.title,
                                    false,
                                    {
                                      fileName:
                                        "[project]/components/organisms/home/HomeServicesSection.tsx",
                                      lineNumber: 80,
                                      columnNumber: 19,
                                    },
                                    ("TURBOPACK compile-time value", void 0),
                                  );
                                }),
                              },
                              void 0,
                              false,
                              {
                                fileName:
                                  "[project]/components/organisms/home/HomeServicesSection.tsx",
                                lineNumber: 76,
                                columnNumber: 13,
                              },
                              ("TURBOPACK compile-time value", void 0),
                            ),
                          ],
                        },
                        void 0,
                        true,
                        {
                          fileName:
                            "[project]/components/organisms/home/HomeServicesSection.tsx",
                          lineNumber: 61,
                          columnNumber: 11,
                        },
                        ("TURBOPACK compile-time value", void 0),
                      ),
                    ],
                  },
                  void 0,
                  true,
                  {
                    fileName:
                      "[project]/components/organisms/home/HomeServicesSection.tsx",
                    lineNumber: 50,
                    columnNumber: 9,
                  },
                  ("TURBOPACK compile-time value", void 0),
                ),
              },
              void 0,
              false,
              {
                fileName:
                  "[project]/components/organisms/home/HomeServicesSection.tsx",
                lineNumber: 49,
                columnNumber: 7,
              },
              ("TURBOPACK compile-time value", void 0),
            ),
          ],
        },
        void 0,
        true,
        {
          fileName:
            "[project]/components/organisms/home/HomeServicesSection.tsx",
          lineNumber: 31,
          columnNumber: 5,
        },
        ("TURBOPACK compile-time value", void 0),
      );
    };
  },
  "[project]/components/atoms/home/HomeDecorDots.tsx [app-rsc] (ecmascript)",
  (__turbopack_context__) => {
    "use strict";

    __turbopack_context__.s(["HomeDecorDots", () => HomeDecorDots]);
    var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$2$2e$6_$40$babel$2b$core$40$7$2e$2_b2b5bf9f887181a2984b81848e41da58$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ =
      __turbopack_context__.i(
        "[project]/node_modules/.pnpm/next@16.2.6_@babel+core@7.2_b2b5bf9f887181a2984b81848e41da58/node_modules/next/dist/server/route-modules/app-page/vendored/rsc/react-jsx-dev-runtime.js [app-rsc] (ecmascript)",
      );
    var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$utils$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ =
      __turbopack_context__.i("[project]/lib/utils.ts [app-rsc] (ecmascript)");
    const HomeDecorDots = ({ className, "aria-label": ariaLabel }) => {
      return /*#__PURE__*/ (0,
      __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$2$2e$6_$40$babel$2b$core$40$7$2e$2_b2b5bf9f887181a2984b81848e41da58$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__[
        "jsxDEV"
      ])(
        "div",
        {
          "aria-hidden": ariaLabel ? undefined : true,
          "aria-label": ariaLabel,
          className: (0,
          __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$utils$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__[
            "cn"
          ])(
            "grid w-[196px] max-w-full grid-cols-7 gap-x-3 gap-y-3",
            className,
          ),
          children: Array.from({
            length: 28,
          }).map((_, index) =>
            /*#__PURE__*/ (0,
            __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$2$2e$6_$40$babel$2b$core$40$7$2e$2_b2b5bf9f887181a2984b81848e41da58$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__[
              "jsxDEV"
            ])(
              "span",
              {
                className:
                  "size-[7px] rounded-full bg-[var(--color-brand-soft)]",
              },
              index,
              false,
              {
                fileName: "[project]/components/atoms/home/HomeDecorDots.tsx",
                lineNumber: 16,
                columnNumber: 9,
              },
              ("TURBOPACK compile-time value", void 0),
            ),
          ),
        },
        void 0,
        false,
        {
          fileName: "[project]/components/atoms/home/HomeDecorDots.tsx",
          lineNumber: 10,
          columnNumber: 5,
        },
        ("TURBOPACK compile-time value", void 0),
      );
    };
  },
  "[project]/components/organisms/home/HomeStorySection.tsx [app-rsc] (ecmascript)",
  (__turbopack_context__) => {
    "use strict";

    __turbopack_context__.s(["HomeStorySection", () => HomeStorySection]);
    var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$2$2e$6_$40$babel$2b$core$40$7$2e$2_b2b5bf9f887181a2984b81848e41da58$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ =
      __turbopack_context__.i(
        "[project]/node_modules/.pnpm/next@16.2.6_@babel+core@7.2_b2b5bf9f887181a2984b81848e41da58/node_modules/next/dist/server/route-modules/app-page/vendored/rsc/react-jsx-dev-runtime.js [app-rsc] (ecmascript)",
      );
    var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$atoms$2f$home$2f$HomeDecorDots$2e$tsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ =
      __turbopack_context__.i(
        "[project]/components/atoms/home/HomeDecorDots.tsx [app-rsc] (ecmascript)",
      );
    var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$atoms$2f$home$2f$HomeStage$2e$tsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ =
      __turbopack_context__.i(
        "[project]/components/atoms/home/HomeStage.tsx [app-rsc] (ecmascript)",
      );
    var __TURBOPACK__imported__module__$5b$project$5d2f$constants$2f$home$2d$layout$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ =
      __turbopack_context__.i(
        "[project]/constants/home-layout.ts [app-rsc] (ecmascript)",
      );
    var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$utils$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ =
      __turbopack_context__.i("[project]/lib/utils.ts [app-rsc] (ecmascript)");
    const HomeStorySection = ({ title, body, decorAriaLabel, className }) => {
      return /*#__PURE__*/ (0,
      __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$2$2e$6_$40$babel$2b$core$40$7$2e$2_b2b5bf9f887181a2984b81848e41da58$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__[
        "jsxDEV"
      ])(
        "section",
        {
          id: "about",
          className: (0,
          __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$utils$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__[
            "cn"
          ])("w-full pb-12 sm:pb-16 lg:pb-20", className),
          children: /*#__PURE__*/ (0,
          __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$2$2e$6_$40$babel$2b$core$40$7$2e$2_b2b5bf9f887181a2984b81848e41da58$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__[
            "jsxDEV"
          ])(
            __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$atoms$2f$home$2f$HomeStage$2e$tsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__[
              "HomeStage"
            ],
            {
              children: /*#__PURE__*/ (0,
              __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$2$2e$6_$40$babel$2b$core$40$7$2e$2_b2b5bf9f887181a2984b81848e41da58$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__[
                "jsxDEV"
              ])(
                "div",
                {
                  className:
                    "flex w-full flex-col gap-10 lg:flex-row lg:items-start lg:justify-between lg:gap-16",
                  children: [
                    /*#__PURE__*/ (0,
                    __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$2$2e$6_$40$babel$2b$core$40$7$2e$2_b2b5bf9f887181a2984b81848e41da58$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__[
                      "jsxDEV"
                    ])(
                      "div",
                      {
                        className: "w-full space-y-6",
                        style: {
                          maxWidth:
                            __TURBOPACK__imported__module__$5b$project$5d2f$constants$2f$home$2d$layout$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__[
                              "HOME_STORY_TEXT_MAX_REM"
                            ],
                        },
                        children: [
                          /*#__PURE__*/ (0,
                          __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$2$2e$6_$40$babel$2b$core$40$7$2e$2_b2b5bf9f887181a2984b81848e41da58$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__[
                            "jsxDEV"
                          ])(
                            "h2",
                            {
                              className:
                                "font-[family-name:var(--font-family-sans)] text-[1.875rem] font-semibold leading-[187.5%] text-[var(--color-text-primary)]",
                              children: title,
                            },
                            void 0,
                            false,
                            {
                              fileName:
                                "[project]/components/organisms/home/HomeStorySection.tsx",
                              lineNumber: 19,
                              columnNumber: 13,
                            },
                            ("TURBOPACK compile-time value", void 0),
                          ),
                          /*#__PURE__*/ (0,
                          __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$2$2e$6_$40$babel$2b$core$40$7$2e$2_b2b5bf9f887181a2984b81848e41da58$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__[
                            "jsxDEV"
                          ])(
                            "p",
                            {
                              className:
                                "text-base leading-[187.5%] text-[var(--color-text-primary)]",
                              children: body,
                            },
                            void 0,
                            false,
                            {
                              fileName:
                                "[project]/components/organisms/home/HomeStorySection.tsx",
                              lineNumber: 22,
                              columnNumber: 13,
                            },
                            ("TURBOPACK compile-time value", void 0),
                          ),
                        ],
                      },
                      void 0,
                      true,
                      {
                        fileName:
                          "[project]/components/organisms/home/HomeStorySection.tsx",
                        lineNumber: 18,
                        columnNumber: 11,
                      },
                      ("TURBOPACK compile-time value", void 0),
                    ),
                    /*#__PURE__*/ (0,
                    __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$2$2e$6_$40$babel$2b$core$40$7$2e$2_b2b5bf9f887181a2984b81848e41da58$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__[
                      "jsxDEV"
                    ])(
                      "div",
                      {
                        className:
                          "flex w-full justify-start lg:max-w-none lg:flex-1 lg:justify-end",
                        children: /*#__PURE__*/ (0,
                        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$2$2e$6_$40$babel$2b$core$40$7$2e$2_b2b5bf9f887181a2984b81848e41da58$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__[
                          "jsxDEV"
                        ])(
                          __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$atoms$2f$home$2f$HomeDecorDots$2e$tsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__[
                            "HomeDecorDots"
                          ],
                          {
                            "aria-label": decorAriaLabel,
                          },
                          void 0,
                          false,
                          {
                            fileName:
                              "[project]/components/organisms/home/HomeStorySection.tsx",
                            lineNumber: 25,
                            columnNumber: 13,
                          },
                          ("TURBOPACK compile-time value", void 0),
                        ),
                      },
                      void 0,
                      false,
                      {
                        fileName:
                          "[project]/components/organisms/home/HomeStorySection.tsx",
                        lineNumber: 24,
                        columnNumber: 11,
                      },
                      ("TURBOPACK compile-time value", void 0),
                    ),
                  ],
                },
                void 0,
                true,
                {
                  fileName:
                    "[project]/components/organisms/home/HomeStorySection.tsx",
                  lineNumber: 17,
                  columnNumber: 9,
                },
                ("TURBOPACK compile-time value", void 0),
              ),
            },
            void 0,
            false,
            {
              fileName:
                "[project]/components/organisms/home/HomeStorySection.tsx",
              lineNumber: 16,
              columnNumber: 7,
            },
            ("TURBOPACK compile-time value", void 0),
          ),
        },
        void 0,
        false,
        {
          fileName: "[project]/components/organisms/home/HomeStorySection.tsx",
          lineNumber: 15,
          columnNumber: 5,
        },
        ("TURBOPACK compile-time value", void 0),
      );
    };
  },
  "[project]/components/molecules/home/HomeTrendingCard.tsx [app-rsc] (ecmascript)",
  (__turbopack_context__) => {
    "use strict";

    __turbopack_context__.s(["HomeTrendingCard", () => HomeTrendingCard]);
    var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$2$2e$6_$40$babel$2b$core$40$7$2e$2_b2b5bf9f887181a2984b81848e41da58$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ =
      __turbopack_context__.i(
        "[project]/node_modules/.pnpm/next@16.2.6_@babel+core@7.2_b2b5bf9f887181a2984b81848e41da58/node_modules/next/dist/server/route-modules/app-page/vendored/rsc/react-jsx-dev-runtime.js [app-rsc] (ecmascript)",
      );
    var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$2$2e$6_$40$babel$2b$core$40$7$2e$2_b2b5bf9f887181a2984b81848e41da58$2f$node_modules$2f$next$2f$image$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ =
      __turbopack_context__.i(
        "[project]/node_modules/.pnpm/next@16.2.6_@babel+core@7.2_b2b5bf9f887181a2984b81848e41da58/node_modules/next/image.js [app-rsc] (ecmascript)",
      );
    var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$1$2e$14$2e$0_react$40$19$2e$2$2e$6$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$flame$2e$mjs__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__default__as__Flame$3e$__ =
      __turbopack_context__.i(
        "[project]/node_modules/.pnpm/lucide-react@1.14.0_react@19.2.6/node_modules/lucide-react/dist/esm/icons/flame.mjs [app-rsc] (ecmascript) <export default as Flame>",
      );
    var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$utils$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ =
      __turbopack_context__.i("[project]/lib/utils.ts [app-rsc] (ecmascript)");
    const HomeTrendingCard = ({
      imageSrc,
      title,
      metricLabel,
      imageAlt,
      metricAriaLabel,
      className,
    }) => {
      return /*#__PURE__*/ (0,
      __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$2$2e$6_$40$babel$2b$core$40$7$2e$2_b2b5bf9f887181a2984b81848e41da58$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__[
        "jsxDEV"
      ])(
        "article",
        {
          className: (0,
          __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$utils$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__[
            "cn"
          ])(
            "group flex w-full flex-col gap-3 transition-transform duration-300 will-change-transform hover:-translate-y-1",
            className,
          ),
          children: [
            /*#__PURE__*/ (0,
            __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$2$2e$6_$40$babel$2b$core$40$7$2e$2_b2b5bf9f887181a2984b81848e41da58$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__[
              "jsxDEV"
            ])(
              "div",
              {
                className:
                  "relative aspect-[251/277] w-full overflow-hidden rounded-[20px] shadow-[var(--shadow-card)]",
                children: /*#__PURE__*/ (0,
                __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$2$2e$6_$40$babel$2b$core$40$7$2e$2_b2b5bf9f887181a2984b81848e41da58$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__[
                  "jsxDEV"
                ])(
                  __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$2$2e$6_$40$babel$2b$core$40$7$2e$2_b2b5bf9f887181a2984b81848e41da58$2f$node_modules$2f$next$2f$image$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__[
                    "default"
                  ],
                  {
                    src: imageSrc,
                    alt: imageAlt,
                    fill: true,
                    sizes:
                      "(max-width: 768px) 100vw, (max-width: 1200px) 33vw, 280px",
                    className:
                      "object-cover transition-transform duration-500 group-hover:scale-[1.03]",
                  },
                  void 0,
                  false,
                  {
                    fileName:
                      "[project]/components/molecules/home/HomeTrendingCard.tsx",
                    lineNumber: 31,
                    columnNumber: 9,
                  },
                  ("TURBOPACK compile-time value", void 0),
                ),
              },
              void 0,
              false,
              {
                fileName:
                  "[project]/components/molecules/home/HomeTrendingCard.tsx",
                lineNumber: 30,
                columnNumber: 7,
              },
              ("TURBOPACK compile-time value", void 0),
            ),
            /*#__PURE__*/ (0,
            __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$2$2e$6_$40$babel$2b$core$40$7$2e$2_b2b5bf9f887181a2984b81848e41da58$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__[
              "jsxDEV"
            ])(
              "div",
              {
                className: "space-y-1 px-0.5",
                children: [
                  /*#__PURE__*/ (0,
                  __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$2$2e$6_$40$babel$2b$core$40$7$2e$2_b2b5bf9f887181a2984b81848e41da58$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__[
                    "jsxDEV"
                  ])(
                    "h3",
                    {
                      className:
                        "line-clamp-2 font-[family-name:var(--font-family-alt)] text-lg font-semibold leading-snug text-[var(--color-text-primary)]",
                      children: title,
                    },
                    void 0,
                    false,
                    {
                      fileName:
                        "[project]/components/molecules/home/HomeTrendingCard.tsx",
                      lineNumber: 40,
                      columnNumber: 9,
                    },
                    ("TURBOPACK compile-time value", void 0),
                  ),
                  /*#__PURE__*/ (0,
                  __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$2$2e$6_$40$babel$2b$core$40$7$2e$2_b2b5bf9f887181a2984b81848e41da58$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__[
                    "jsxDEV"
                  ])(
                    "div",
                    {
                      className:
                        "flex items-center gap-2 text-[var(--color-text-primary)]",
                      "aria-label": metricAriaLabel,
                      children: [
                        /*#__PURE__*/ (0,
                        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$2$2e$6_$40$babel$2b$core$40$7$2e$2_b2b5bf9f887181a2984b81848e41da58$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__[
                          "jsxDEV"
                        ])(
                          __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$1$2e$14$2e$0_react$40$19$2e$2$2e$6$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$flame$2e$mjs__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__default__as__Flame$3e$__[
                            "Flame"
                          ],
                          {
                            className:
                              "size-6 shrink-0 text-[var(--color-brand-primary)]",
                            "aria-hidden": true,
                          },
                          void 0,
                          false,
                          {
                            fileName:
                              "[project]/components/molecules/home/HomeTrendingCard.tsx",
                            lineNumber: 47,
                            columnNumber: 11,
                          },
                          ("TURBOPACK compile-time value", void 0),
                        ),
                        /*#__PURE__*/ (0,
                        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$2$2e$6_$40$babel$2b$core$40$7$2e$2_b2b5bf9f887181a2984b81848e41da58$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__[
                          "jsxDEV"
                        ])(
                          "span",
                          {
                            className:
                              "font-[family-name:var(--font-family-alt)] text-[18px] font-medium leading-[187.5%] sm:text-[22px]",
                            children: metricLabel,
                          },
                          void 0,
                          false,
                          {
                            fileName:
                              "[project]/components/molecules/home/HomeTrendingCard.tsx",
                            lineNumber: 48,
                            columnNumber: 11,
                          },
                          ("TURBOPACK compile-time value", void 0),
                        ),
                      ],
                    },
                    void 0,
                    true,
                    {
                      fileName:
                        "[project]/components/molecules/home/HomeTrendingCard.tsx",
                      lineNumber: 43,
                      columnNumber: 9,
                    },
                    ("TURBOPACK compile-time value", void 0),
                  ),
                ],
              },
              void 0,
              true,
              {
                fileName:
                  "[project]/components/molecules/home/HomeTrendingCard.tsx",
                lineNumber: 39,
                columnNumber: 7,
              },
              ("TURBOPACK compile-time value", void 0),
            ),
          ],
        },
        void 0,
        true,
        {
          fileName: "[project]/components/molecules/home/HomeTrendingCard.tsx",
          lineNumber: 24,
          columnNumber: 5,
        },
        ("TURBOPACK compile-time value", void 0),
      );
    };
  },
  "[project]/components/organisms/home/HomeTrendingSection.tsx [app-rsc] (ecmascript)",
  (__turbopack_context__) => {
    "use strict";

    __turbopack_context__.s(["HomeTrendingSection", () => HomeTrendingSection]);
    var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$2$2e$6_$40$babel$2b$core$40$7$2e$2_b2b5bf9f887181a2984b81848e41da58$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ =
      __turbopack_context__.i(
        "[project]/node_modules/.pnpm/next@16.2.6_@babel+core@7.2_b2b5bf9f887181a2984b81848e41da58/node_modules/next/dist/server/route-modules/app-page/vendored/rsc/react-jsx-dev-runtime.js [app-rsc] (ecmascript)",
      );
    var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$atoms$2f$home$2f$HomeStage$2e$tsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ =
      __turbopack_context__.i(
        "[project]/components/atoms/home/HomeStage.tsx [app-rsc] (ecmascript)",
      );
    var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$molecules$2f$home$2f$HomeSeeAllLink$2e$tsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ =
      __turbopack_context__.i(
        "[project]/components/molecules/home/HomeSeeAllLink.tsx [app-rsc] (ecmascript)",
      );
    var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$molecules$2f$home$2f$HomeTrendingCard$2e$tsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ =
      __turbopack_context__.i(
        "[project]/components/molecules/home/HomeTrendingCard.tsx [app-rsc] (ecmascript)",
      );
    var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$home$2d$nav$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ =
      __turbopack_context__.i(
        "[project]/lib/home-nav.ts [app-rsc] (ecmascript)",
      );
    var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$utils$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ =
      __turbopack_context__.i("[project]/lib/utils.ts [app-rsc] (ecmascript)");
    const HomeTrendingSection = ({ locale, games, copy, className }) => {
      return /*#__PURE__*/ (0,
      __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$2$2e$6_$40$babel$2b$core$40$7$2e$2_b2b5bf9f887181a2984b81848e41da58$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__[
        "jsxDEV"
      ])(
        "section",
        {
          id: "trending",
          "aria-label": copy.a11y.section,
          className: (0,
          __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$utils$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__[
            "cn"
          ])("w-full py-16 sm:py-20 lg:py-24", className),
          children: /*#__PURE__*/ (0,
          __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$2$2e$6_$40$babel$2b$core$40$7$2e$2_b2b5bf9f887181a2984b81848e41da58$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__[
            "jsxDEV"
          ])(
            __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$atoms$2f$home$2f$HomeStage$2e$tsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__[
              "HomeStage"
            ],
            {
              children: [
                /*#__PURE__*/ (0,
                __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$2$2e$6_$40$babel$2b$core$40$7$2e$2_b2b5bf9f887181a2984b81848e41da58$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__[
                  "jsxDEV"
                ])(
                  "div",
                  {
                    className:
                      "flex w-full flex-col gap-5 sm:flex-row sm:items-center sm:justify-between sm:gap-6",
                    children: [
                      /*#__PURE__*/ (0,
                      __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$2$2e$6_$40$babel$2b$core$40$7$2e$2_b2b5bf9f887181a2984b81848e41da58$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__[
                        "jsxDEV"
                      ])(
                        "h2",
                        {
                          className:
                            "w-full max-w-[25.25rem] font-[family-name:var(--font-family-alt)] text-[1.75rem] font-bold leading-[187.5%] text-[var(--color-text-primary)] sm:text-[31px] sm:leading-[187.5%]",
                          children: copy.title,
                        },
                        void 0,
                        false,
                        {
                          fileName:
                            "[project]/components/organisms/home/HomeTrendingSection.tsx",
                          lineNumber: 30,
                          columnNumber: 11,
                        },
                        ("TURBOPACK compile-time value", void 0),
                      ),
                      /*#__PURE__*/ (0,
                      __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$2$2e$6_$40$babel$2b$core$40$7$2e$2_b2b5bf9f887181a2984b81848e41da58$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__[
                        "jsxDEV"
                      ])(
                        __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$molecules$2f$home$2f$HomeSeeAllLink$2e$tsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__[
                          "HomeSeeAllLink"
                        ],
                        {
                          href: (0,
                          __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$home$2d$nav$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__[
                            "buildHomeNavHref"
                          ])(locale, "portfolio"),
                          label: copy.seeAll,
                          ariaLabel: copy.a11y.seeAllTrending,
                          className: "shrink-0 self-start sm:self-center",
                        },
                        void 0,
                        false,
                        {
                          fileName:
                            "[project]/components/organisms/home/HomeTrendingSection.tsx",
                          lineNumber: 33,
                          columnNumber: 11,
                        },
                        ("TURBOPACK compile-time value", void 0),
                      ),
                    ],
                  },
                  void 0,
                  true,
                  {
                    fileName:
                      "[project]/components/organisms/home/HomeTrendingSection.tsx",
                    lineNumber: 29,
                    columnNumber: 9,
                  },
                  ("TURBOPACK compile-time value", void 0),
                ),
                /*#__PURE__*/ (0,
                __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$2$2e$6_$40$babel$2b$core$40$7$2e$2_b2b5bf9f887181a2984b81848e41da58$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__[
                  "jsxDEV"
                ])(
                  "div",
                  {
                    className:
                      "mt-8 grid w-full grid-cols-1 gap-x-[47px] gap-y-6 sm:grid-cols-2 lg:mt-10 lg:grid-cols-4",
                    children: games.map((game) =>
                      /*#__PURE__*/ (0,
                      __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$2$2e$6_$40$babel$2b$core$40$7$2e$2_b2b5bf9f887181a2984b81848e41da58$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__[
                        "jsxDEV"
                      ])(
                        __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$molecules$2f$home$2f$HomeTrendingCard$2e$tsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__[
                          "HomeTrendingCard"
                        ],
                        {
                          imageSrc: game.coverSrc,
                          title: game.title,
                          metricLabel: game.metricLabel,
                          imageAlt: game.coverAlt,
                          metricAriaLabel: copy.a11y.metric,
                        },
                        game.id,
                        false,
                        {
                          fileName:
                            "[project]/components/organisms/home/HomeTrendingSection.tsx",
                          lineNumber: 42,
                          columnNumber: 13,
                        },
                        ("TURBOPACK compile-time value", void 0),
                      ),
                    ),
                  },
                  void 0,
                  false,
                  {
                    fileName:
                      "[project]/components/organisms/home/HomeTrendingSection.tsx",
                    lineNumber: 40,
                    columnNumber: 9,
                  },
                  ("TURBOPACK compile-time value", void 0),
                ),
              ],
            },
            void 0,
            true,
            {
              fileName:
                "[project]/components/organisms/home/HomeTrendingSection.tsx",
              lineNumber: 28,
              columnNumber: 7,
            },
            ("TURBOPACK compile-time value", void 0),
          ),
        },
        void 0,
        false,
        {
          fileName:
            "[project]/components/organisms/home/HomeTrendingSection.tsx",
          lineNumber: 27,
          columnNumber: 5,
        },
        ("TURBOPACK compile-time value", void 0),
      );
    };
  },
  "[project]/constants/default-project-tiles.ts [app-rsc] (ecmascript)",
  (__turbopack_context__) => {
    "use strict";

    __turbopack_context__.s([
      "getDefaultProjectTiles",
      () => getDefaultProjectTiles,
    ]);
    var __TURBOPACK__imported__module__$5b$project$5d2f$constants$2f$home$2d$media$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ =
      __turbopack_context__.i(
        "[project]/constants/home-media.ts [app-rsc] (ecmascript)",
      );
    const getDefaultProjectTiles = (altPrefix) => {
      return __TURBOPACK__imported__module__$5b$project$5d2f$constants$2f$home$2d$media$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__[
        "HOME_MEDIA"
      ].projects.map((src, index) => ({
        id: `default-project-${index}`,
        imageSrc: src,
        imageAlt: `${altPrefix} ${index + 1}`,
      }));
    };
  },
  "[project]/constants/default-trending-games.ts [app-rsc] (ecmascript)",
  (__turbopack_context__) => {
    "use strict";

    __turbopack_context__.s([
      "getDefaultTrendingGames",
      () => getDefaultTrendingGames,
    ]);
    var __TURBOPACK__imported__module__$5b$project$5d2f$constants$2f$home$2d$media$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ =
      __turbopack_context__.i(
        "[project]/constants/home-media.ts [app-rsc] (ecmascript)",
      );
    const DEFAULT_TITLES_EN = [
      "Aurora Protocol",
      "Neon Siege",
      "Void Runners",
      "Legends of Kael",
    ];
    const DEFAULT_TITLES_ES = [
      "Protocolo Aurora",
      "Asedio Neón",
      "Corredores del Vacío",
      "Leyendas de Kael",
    ];
    const DEFAULT_METRICS_EN = [
      "4.8 ★ · studio pick",
      "4.7 ★ · studio pick",
      "4.9 ★ · studio pick",
      "4.6 ★ · studio pick",
    ];
    const DEFAULT_METRICS_ES = [
      "4.8 ★ · selección",
      "4.7 ★ · selección",
      "4.9 ★ · selección",
      "4.6 ★ · selección",
    ];
    const getDefaultTrendingGames = (cardImagePrefix, locale) => {
      const titles = locale === "es" ? DEFAULT_TITLES_ES : DEFAULT_TITLES_EN;
      const metrics = locale === "es" ? DEFAULT_METRICS_ES : DEFAULT_METRICS_EN;
      return __TURBOPACK__imported__module__$5b$project$5d2f$constants$2f$home$2d$media$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__[
        "HOME_MEDIA"
      ].trending.map((src, index) => ({
        id: `default-trending-${index}`,
        title: titles[index] ?? titles[0],
        coverSrc: src,
        coverAlt: `${cardImagePrefix} ${index + 1}`,
        metricLabel: metrics[index] ?? metrics[0],
      }));
    };
  },
  "[project]/components/templates/HomePageTemplate.tsx [app-rsc] (ecmascript)",
  (__turbopack_context__) => {
    "use strict";

    __turbopack_context__.s(["HomePageTemplate", () => HomePageTemplate]);
    var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$2$2e$6_$40$babel$2b$core$40$7$2e$2_b2b5bf9f887181a2984b81848e41da58$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ =
      __turbopack_context__.i(
        "[project]/node_modules/.pnpm/next@16.2.6_@babel+core@7.2_b2b5bf9f887181a2984b81848e41da58/node_modules/next/dist/server/route-modules/app-page/vendored/rsc/react-jsx-dev-runtime.js [app-rsc] (ecmascript)",
      );
    var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$2$2e$6_$40$babel$2b$core$40$7$2e$2_b2b5bf9f887181a2984b81848e41da58$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ =
      __turbopack_context__.i(
        "[project]/node_modules/.pnpm/next@16.2.6_@babel+core@7.2_b2b5bf9f887181a2984b81848e41da58/node_modules/next/dist/server/route-modules/app-page/vendored/rsc/react.js [app-rsc] (ecmascript)",
      );
    var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$organisms$2f$home$2f$HomeFeaturedSpotlight$2e$tsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ =
      __turbopack_context__.i(
        "[project]/components/organisms/home/HomeFeaturedSpotlight.tsx [app-rsc] (ecmascript)",
      );
    var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$organisms$2f$home$2f$HomeFooter$2e$tsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ =
      __turbopack_context__.i(
        "[project]/components/organisms/home/HomeFooter.tsx [app-rsc] (ecmascript)",
      );
    var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$organisms$2f$home$2f$HomeGamingNewsPortal$2e$tsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ =
      __turbopack_context__.i(
        "[project]/components/organisms/home/HomeGamingNewsPortal.tsx [app-rsc] (ecmascript)",
      );
    var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$organisms$2f$home$2f$HomeHeader$2e$tsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ =
      __turbopack_context__.i(
        "[project]/components/organisms/home/HomeHeader.tsx [app-rsc] (ecmascript)",
      );
    var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$organisms$2f$home$2f$HomeHero$2e$tsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ =
      __turbopack_context__.i(
        "[project]/components/organisms/home/HomeHero.tsx [app-rsc] (ecmascript)",
      );
    var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$organisms$2f$home$2f$HomeIntroStatement$2e$tsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ =
      __turbopack_context__.i(
        "[project]/components/organisms/home/HomeIntroStatement.tsx [app-rsc] (ecmascript)",
      );
    var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$organisms$2f$home$2f$HomeNewsletterSection$2e$tsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ =
      __turbopack_context__.i(
        "[project]/components/organisms/home/HomeNewsletterSection.tsx [app-rsc] (ecmascript)",
      );
    var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$organisms$2f$home$2f$HomeNewsSectionSkeleton$2e$tsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ =
      __turbopack_context__.i(
        "[project]/components/organisms/home/HomeNewsSectionSkeleton.tsx [app-rsc] (ecmascript)",
      );
    var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$organisms$2f$home$2f$HomeProjectsSection$2e$tsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ =
      __turbopack_context__.i(
        "[project]/components/organisms/home/HomeProjectsSection.tsx [app-rsc] (ecmascript)",
      );
    var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$organisms$2f$home$2f$HomeServicesSection$2e$tsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ =
      __turbopack_context__.i(
        "[project]/components/organisms/home/HomeServicesSection.tsx [app-rsc] (ecmascript)",
      );
    var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$organisms$2f$home$2f$HomeStorySection$2e$tsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ =
      __turbopack_context__.i(
        "[project]/components/organisms/home/HomeStorySection.tsx [app-rsc] (ecmascript)",
      );
    var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$organisms$2f$home$2f$HomeTrendingSection$2e$tsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ =
      __turbopack_context__.i(
        "[project]/components/organisms/home/HomeTrendingSection.tsx [app-rsc] (ecmascript)",
      );
    var __TURBOPACK__imported__module__$5b$project$5d2f$constants$2f$default$2d$project$2d$tiles$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ =
      __turbopack_context__.i(
        "[project]/constants/default-project-tiles.ts [app-rsc] (ecmascript)",
      );
    var __TURBOPACK__imported__module__$5b$project$5d2f$constants$2f$default$2d$trending$2d$games$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ =
      __turbopack_context__.i(
        "[project]/constants/default-trending-games.ts [app-rsc] (ecmascript)",
      );
    const HomePageTemplate = ({
      locale,
      messages,
      trendingGames: trendingGamesProp,
      projectTiles: projectTilesProp,
    }) => {
      const { home, common } = messages;
      const trendingGames =
        trendingGamesProp ??
        (0,
        __TURBOPACK__imported__module__$5b$project$5d2f$constants$2f$default$2d$trending$2d$games$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__[
          "getDefaultTrendingGames"
        ])(home.trending.a11y.cardImage);
      const projectTiles =
        projectTilesProp ??
        (0,
        __TURBOPACK__imported__module__$5b$project$5d2f$constants$2f$default$2d$project$2d$tiles$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__[
          "getDefaultProjectTiles"
        ])(home.projects.a11y.tile);
      return /*#__PURE__*/ (0,
      __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$2$2e$6_$40$babel$2b$core$40$7$2e$2_b2b5bf9f887181a2984b81848e41da58$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__[
        "jsxDEV"
      ])(
        "div",
        {
          className:
            "min-h-screen w-full overflow-x-clip bg-[var(--color-background-surface)] text-[var(--color-text-primary)]",
          children: [
            /*#__PURE__*/ (0,
            __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$2$2e$6_$40$babel$2b$core$40$7$2e$2_b2b5bf9f887181a2984b81848e41da58$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__[
              "jsxDEV"
            ])(
              __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$organisms$2f$home$2f$HomeHeader$2e$tsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__[
                "HomeHeader"
              ],
              {
                locale: locale,
                messages: messages,
              },
              void 0,
              false,
              {
                fileName: "[project]/components/templates/HomePageTemplate.tsx",
                lineNumber: 43,
                columnNumber: 7,
              },
              ("TURBOPACK compile-time value", void 0),
            ),
            /*#__PURE__*/ (0,
            __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$2$2e$6_$40$babel$2b$core$40$7$2e$2_b2b5bf9f887181a2984b81848e41da58$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__[
              "jsxDEV"
            ])(
              "main",
              {
                className: "w-full",
                children: [
                  /*#__PURE__*/ (0,
                  __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$2$2e$6_$40$babel$2b$core$40$7$2e$2_b2b5bf9f887181a2984b81848e41da58$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__[
                    "jsxDEV"
                  ])(
                    __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$organisms$2f$home$2f$HomeHero$2e$tsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__[
                      "HomeHero"
                    ],
                    {
                      locale: locale,
                      copy: home.hero,
                      engineA11y: home.engines.a11y,
                    },
                    void 0,
                    false,
                    {
                      fileName:
                        "[project]/components/templates/HomePageTemplate.tsx",
                      lineNumber: 45,
                      columnNumber: 9,
                    },
                    ("TURBOPACK compile-time value", void 0),
                  ),
                  /*#__PURE__*/ (0,
                  __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$2$2e$6_$40$babel$2b$core$40$7$2e$2_b2b5bf9f887181a2984b81848e41da58$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__[
                    "jsxDEV"
                  ])(
                    __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$organisms$2f$home$2f$HomeIntroStatement$2e$tsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__[
                      "HomeIntroStatement"
                    ],
                    {
                      statement: home.intro.statement,
                    },
                    void 0,
                    false,
                    {
                      fileName:
                        "[project]/components/templates/HomePageTemplate.tsx",
                      lineNumber: 46,
                      columnNumber: 9,
                    },
                    ("TURBOPACK compile-time value", void 0),
                  ),
                  /*#__PURE__*/ (0,
                  __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$2$2e$6_$40$babel$2b$core$40$7$2e$2_b2b5bf9f887181a2984b81848e41da58$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__[
                    "jsxDEV"
                  ])(
                    __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$organisms$2f$home$2f$HomeStorySection$2e$tsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__[
                      "HomeStorySection"
                    ],
                    {
                      title: home.story.title,
                      body: home.story.body,
                      decorAriaLabel: home.services.a11y.decorativeGrid,
                    },
                    void 0,
                    false,
                    {
                      fileName:
                        "[project]/components/templates/HomePageTemplate.tsx",
                      lineNumber: 47,
                      columnNumber: 9,
                    },
                    ("TURBOPACK compile-time value", void 0),
                  ),
                  /*#__PURE__*/ (0,
                  __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$2$2e$6_$40$babel$2b$core$40$7$2e$2_b2b5bf9f887181a2984b81848e41da58$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__[
                    "jsxDEV"
                  ])(
                    __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$organisms$2f$home$2f$HomeFeaturedSpotlight$2e$tsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__[
                      "HomeFeaturedSpotlight"
                    ],
                    {
                      imageAlt: home.featured.imageAlt,
                    },
                    void 0,
                    false,
                    {
                      fileName:
                        "[project]/components/templates/HomePageTemplate.tsx",
                      lineNumber: 52,
                      columnNumber: 9,
                    },
                    ("TURBOPACK compile-time value", void 0),
                  ),
                  /*#__PURE__*/ (0,
                  __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$2$2e$6_$40$babel$2b$core$40$7$2e$2_b2b5bf9f887181a2984b81848e41da58$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__[
                    "jsxDEV"
                  ])(
                    __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$organisms$2f$home$2f$HomeServicesSection$2e$tsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__[
                      "HomeServicesSection"
                    ],
                    {
                      locale: locale,
                      copy: {
                        panelEyebrow: home.services.panelEyebrow,
                        panelTitle: home.services.panelTitle,
                        items: home.services.items,
                        a11y: {
                          backdrop: home.services.a11y.backdrop,
                        },
                      },
                    },
                    void 0,
                    false,
                    {
                      fileName:
                        "[project]/components/templates/HomePageTemplate.tsx",
                      lineNumber: 53,
                      columnNumber: 9,
                    },
                    ("TURBOPACK compile-time value", void 0),
                  ),
                  /*#__PURE__*/ (0,
                  __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$2$2e$6_$40$babel$2b$core$40$7$2e$2_b2b5bf9f887181a2984b81848e41da58$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__[
                    "jsxDEV"
                  ])(
                    __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$organisms$2f$home$2f$HomeTrendingSection$2e$tsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__[
                      "HomeTrendingSection"
                    ],
                    {
                      locale: locale,
                      games: trendingGames,
                      copy: home.trending,
                    },
                    void 0,
                    false,
                    {
                      fileName:
                        "[project]/components/templates/HomePageTemplate.tsx",
                      lineNumber: 64,
                      columnNumber: 9,
                    },
                    ("TURBOPACK compile-time value", void 0),
                  ),
                  /*#__PURE__*/ (0,
                  __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$2$2e$6_$40$babel$2b$core$40$7$2e$2_b2b5bf9f887181a2984b81848e41da58$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__[
                    "jsxDEV"
                  ])(
                    __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$2$2e$6_$40$babel$2b$core$40$7$2e$2_b2b5bf9f887181a2984b81848e41da58$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__[
                      "Suspense"
                    ],
                    {
                      fallback: /*#__PURE__*/ (0,
                      __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$2$2e$6_$40$babel$2b$core$40$7$2e$2_b2b5bf9f887181a2984b81848e41da58$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__[
                        "jsxDEV"
                      ])(
                        __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$organisms$2f$home$2f$HomeNewsSectionSkeleton$2e$tsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__[
                          "HomeNewsSectionSkeleton"
                        ],
                        {
                          ariaLabel: home.gamingNews.a11y.loading,
                        },
                        void 0,
                        false,
                        {
                          fileName:
                            "[project]/components/templates/HomePageTemplate.tsx",
                          lineNumber: 65,
                          columnNumber: 29,
                        },
                        ("TURBOPACK compile-time value", void 0),
                      ),
                      children: /*#__PURE__*/ (0,
                      __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$2$2e$6_$40$babel$2b$core$40$7$2e$2_b2b5bf9f887181a2984b81848e41da58$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__[
                        "jsxDEV"
                      ])(
                        __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$organisms$2f$home$2f$HomeGamingNewsPortal$2e$tsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__[
                          "HomeGamingNewsPortal"
                        ],
                        {
                          locale: locale,
                          messages: messages,
                        },
                        void 0,
                        false,
                        {
                          fileName:
                            "[project]/components/templates/HomePageTemplate.tsx",
                          lineNumber: 66,
                          columnNumber: 11,
                        },
                        ("TURBOPACK compile-time value", void 0),
                      ),
                    },
                    void 0,
                    false,
                    {
                      fileName:
                        "[project]/components/templates/HomePageTemplate.tsx",
                      lineNumber: 65,
                      columnNumber: 9,
                    },
                    ("TURBOPACK compile-time value", void 0),
                  ),
                  /*#__PURE__*/ (0,
                  __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$2$2e$6_$40$babel$2b$core$40$7$2e$2_b2b5bf9f887181a2984b81848e41da58$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__[
                    "jsxDEV"
                  ])(
                    __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$organisms$2f$home$2f$HomeProjectsSection$2e$tsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__[
                      "HomeProjectsSection"
                    ],
                    {
                      locale: locale,
                      projectTiles: projectTiles,
                      copy: home.projects,
                    },
                    void 0,
                    false,
                    {
                      fileName:
                        "[project]/components/templates/HomePageTemplate.tsx",
                      lineNumber: 68,
                      columnNumber: 9,
                    },
                    ("TURBOPACK compile-time value", void 0),
                  ),
                  /*#__PURE__*/ (0,
                  __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$2$2e$6_$40$babel$2b$core$40$7$2e$2_b2b5bf9f887181a2984b81848e41da58$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__[
                    "jsxDEV"
                  ])(
                    __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$organisms$2f$home$2f$HomeNewsletterSection$2e$tsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__[
                      "HomeNewsletterSection"
                    ],
                    {
                      copy: home.newsletter,
                    },
                    void 0,
                    false,
                    {
                      fileName:
                        "[project]/components/templates/HomePageTemplate.tsx",
                      lineNumber: 69,
                      columnNumber: 9,
                    },
                    ("TURBOPACK compile-time value", void 0),
                  ),
                ],
              },
              void 0,
              true,
              {
                fileName: "[project]/components/templates/HomePageTemplate.tsx",
                lineNumber: 44,
                columnNumber: 7,
              },
              ("TURBOPACK compile-time value", void 0),
            ),
            /*#__PURE__*/ (0,
            __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$2$2e$6_$40$babel$2b$core$40$7$2e$2_b2b5bf9f887181a2984b81848e41da58$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__[
              "jsxDEV"
            ])(
              __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$organisms$2f$home$2f$HomeFooter$2e$tsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__[
                "HomeFooter"
              ],
              {
                locale: locale,
                brandName: common.appName,
                copy: {
                  aboutTitle: home.footer.aboutTitle,
                  aboutBody: home.footer.aboutBody,
                  midBody: home.footer.midBody,
                  contactTitle: home.footer.contactTitle,
                  contactBody: home.footer.contactBody,
                  phone: home.footer.phone,
                  brandHandle: home.footer.brandHandle,
                  links: home.footer.links,
                  copyright: home.footer.copyright,
                  a11y: home.footer.a11y,
                },
              },
              void 0,
              false,
              {
                fileName: "[project]/components/templates/HomePageTemplate.tsx",
                lineNumber: 71,
                columnNumber: 7,
              },
              ("TURBOPACK compile-time value", void 0),
            ),
          ],
        },
        void 0,
        true,
        {
          fileName: "[project]/components/templates/HomePageTemplate.tsx",
          lineNumber: 42,
          columnNumber: 5,
        },
        ("TURBOPACK compile-time value", void 0),
      );
    };
  },
  "[project]/app/[locale]/page.tsx [app-rsc] (ecmascript)",
  (__turbopack_context__) => {
    "use strict";

    __turbopack_context__.s(["default", () => __TURBOPACK__default__export__]);
    var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$2$2e$6_$40$babel$2b$core$40$7$2e$2_b2b5bf9f887181a2984b81848e41da58$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ =
      __turbopack_context__.i(
        "[project]/node_modules/.pnpm/next@16.2.6_@babel+core@7.2_b2b5bf9f887181a2984b81848e41da58/node_modules/next/dist/server/route-modules/app-page/vendored/rsc/react-jsx-dev-runtime.js [app-rsc] (ecmascript)",
      );
    var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$2$2e$6_$40$babel$2b$core$40$7$2e$2_b2b5bf9f887181a2984b81848e41da58$2f$node_modules$2f$next$2f$dist$2f$api$2f$navigation$2e$react$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__ =
      __turbopack_context__.i(
        "[project]/node_modules/.pnpm/next@16.2.6_@babel+core@7.2_b2b5bf9f887181a2984b81848e41da58/node_modules/next/dist/api/navigation.react-server.js [app-rsc] (ecmascript) <locals>",
      );
    var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$2$2e$6_$40$babel$2b$core$40$7$2e$2_b2b5bf9f887181a2984b81848e41da58$2f$node_modules$2f$next$2f$dist$2f$client$2f$components$2f$navigation$2e$react$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ =
      __turbopack_context__.i(
        "[project]/node_modules/.pnpm/next@16.2.6_@babel+core@7.2_b2b5bf9f887181a2984b81848e41da58/node_modules/next/dist/client/components/navigation.react-server.js [app-rsc] (ecmascript)",
      );
    var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$templates$2f$HomePageTemplate$2e$tsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ =
      __turbopack_context__.i(
        "[project]/components/templates/HomePageTemplate.tsx [app-rsc] (ecmascript)",
      );
    var __TURBOPACK__imported__module__$5b$project$5d2f$lang$2f$getMessages$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__ =
      __turbopack_context__.i(
        "[project]/lang/getMessages.ts [app-rsc] (ecmascript) <locals>",
      );
    var __TURBOPACK__imported__module__$5b$project$5d2f$lang$2f$locales$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ =
      __turbopack_context__.i(
        "[project]/lang/locales.ts [app-rsc] (ecmascript)",
      );
    const LocalePage = async ({ params }) => {
      const { locale: localeCandidate } = await params;
      if (
        !__TURBOPACK__imported__module__$5b$project$5d2f$lang$2f$locales$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__[
          "locales"
        ].includes(localeCandidate)
      ) {
        (0,
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$2$2e$6_$40$babel$2b$core$40$7$2e$2_b2b5bf9f887181a2984b81848e41da58$2f$node_modules$2f$next$2f$dist$2f$client$2f$components$2f$navigation$2e$react$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__[
          "notFound"
        ])();
      }
      const locale = localeCandidate;
      const messages = await (0,
      __TURBOPACK__imported__module__$5b$project$5d2f$lang$2f$getMessages$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__[
        "getMessages"
      ])(locale);
      return /*#__PURE__*/ (0,
      __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$2$2e$6_$40$babel$2b$core$40$7$2e$2_b2b5bf9f887181a2984b81848e41da58$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__[
        "jsxDEV"
      ])(
        __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$templates$2f$HomePageTemplate$2e$tsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__[
          "HomePageTemplate"
        ],
        {
          locale: locale,
          messages: messages,
        },
        void 0,
        false,
        {
          fileName: "[project]/app/[locale]/page.tsx",
          lineNumber: 22,
          columnNumber: 10,
        },
        ("TURBOPACK compile-time value", void 0),
      );
    };
    const __TURBOPACK__default__export__ = LocalePage;
  },
  "[project]/app/[locale]/page.tsx [app-rsc] (ecmascript, Next.js Server Component)",
  (__turbopack_context__) => {
    __turbopack_context__.n(
      __turbopack_context__.i(
        "[project]/app/[locale]/page.tsx [app-rsc] (ecmascript)",
      ),
    );
  },
];

//# sourceMappingURL=%5Broot-of-the-server%5D__0nx912g._.js.map
