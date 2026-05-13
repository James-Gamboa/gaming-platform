(globalThis["TURBOPACK"] || (globalThis["TURBOPACK"] = [])).push([
  typeof document === "object" ? document.currentScript : undefined,
  "[project]/lang/locales.ts [app-client] (ecmascript)",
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
    if (
      typeof globalThis.$RefreshHelpers$ === "object" &&
      globalThis.$RefreshHelpers !== null
    ) {
      __turbopack_context__.k.registerExports(
        __turbopack_context__.m,
        globalThis.$RefreshHelpers$,
      );
    }
  },
  "[project]/lib/cn.ts [app-client] (ecmascript)",
  (__turbopack_context__) => {
    "use strict";

    __turbopack_context__.s(["cn", () => cn]);
    const cn = (...classes) => {
      return classes.filter(Boolean).join(" ");
    };
    if (
      typeof globalThis.$RefreshHelpers$ === "object" &&
      globalThis.$RefreshHelpers !== null
    ) {
      __turbopack_context__.k.registerExports(
        __turbopack_context__.m,
        globalThis.$RefreshHelpers$,
      );
    }
  },
  "[project]/components/molecules/LanguageSwitcher.tsx [app-client] (ecmascript)",
  (__turbopack_context__) => {
    "use strict";

    __turbopack_context__.s(["LanguageSwitcher", () => LanguageSwitcher]);
    var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$2$2e$6_$40$babel$2b$core$40$7$2e$2_b2b5bf9f887181a2984b81848e41da58$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ =
      __turbopack_context__.i(
        "[project]/node_modules/.pnpm/next@16.2.6_@babel+core@7.2_b2b5bf9f887181a2984b81848e41da58/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)",
      );
    var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$2$2e$6_$40$babel$2b$core$40$7$2e$2_b2b5bf9f887181a2984b81848e41da58$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ =
      __turbopack_context__.i(
        "[project]/node_modules/.pnpm/next@16.2.6_@babel+core@7.2_b2b5bf9f887181a2984b81848e41da58/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)",
      );
    var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$2$2e$6_$40$babel$2b$core$40$7$2e$2_b2b5bf9f887181a2984b81848e41da58$2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ =
      __turbopack_context__.i(
        "[project]/node_modules/.pnpm/next@16.2.6_@babel+core@7.2_b2b5bf9f887181a2984b81848e41da58/node_modules/next/dist/client/app-dir/link.js [app-client] (ecmascript)",
      );
    var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$2$2e$6_$40$babel$2b$core$40$7$2e$2_b2b5bf9f887181a2984b81848e41da58$2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ =
      __turbopack_context__.i(
        "[project]/node_modules/.pnpm/next@16.2.6_@babel+core@7.2_b2b5bf9f887181a2984b81848e41da58/node_modules/next/navigation.js [app-client] (ecmascript)",
      );
    var __TURBOPACK__imported__module__$5b$project$5d2f$lang$2f$locales$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ =
      __turbopack_context__.i(
        "[project]/lang/locales.ts [app-client] (ecmascript)",
      );
    var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$cn$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ =
      __turbopack_context__.i("[project]/lib/cn.ts [app-client] (ecmascript)");
    var _s = __turbopack_context__.k.signature();
    ("use client");
    const linkBaseClassName =
      "rounded-md px-3 py-1 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-offset-2";
    const buildLocaleHref = (pathname, targetLocale) => {
      if (!pathname || pathname === "/") {
        return `/${targetLocale}`;
      }
      const segments = pathname.split("/").filter(Boolean);
      if (
        segments.length > 0 &&
        __TURBOPACK__imported__module__$5b$project$5d2f$lang$2f$locales$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__[
          "locales"
        ].includes(segments[0])
      ) {
        segments[0] = targetLocale;
        return `/${segments.join("/")}`;
      }
      return `/${targetLocale}${pathname}`;
    };
    const defaultLabels = {
      navAriaLabel: "Language switcher",
      currentLanguagePrefix: "Current language",
      switchLanguagePrefix: "Switch language to",
    };
    const LanguageSwitcher = ({
      currentLocale,
      className,
      tone = "surface",
      labels: labelsProp,
    }) => {
      _s();
      const pathname = (0,
      __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$2$2e$6_$40$babel$2b$core$40$7$2e$2_b2b5bf9f887181a2984b81848e41da58$2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__[
        "usePathname"
      ])();
      const labels = labelsProp ?? defaultLabels;
      const hrefByLocale = (0,
      __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$2$2e$6_$40$babel$2b$core$40$7$2e$2_b2b5bf9f887181a2984b81848e41da58$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__[
        "useMemo"
      ])(
        {
          "LanguageSwitcher.useMemo[hrefByLocale]": () => {
            const map = {};
            for (const locale of __TURBOPACK__imported__module__$5b$project$5d2f$lang$2f$locales$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__[
              "locales"
            ]) {
              map[locale] = buildLocaleHref(pathname, locale);
            }
            return map;
          },
        }["LanguageSwitcher.useMemo[hrefByLocale]"],
        [pathname],
      );
      const inverseLinkClass = (isActive) =>
        (0,
        __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$cn$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__[
          "cn"
        ])(
          linkBaseClassName,
          isActive
            ? "bg-[var(--color-brand-primary)] text-[var(--color-text-primary)] focus:ring-[var(--color-brand-primary)]"
            : "bg-transparent text-[var(--color-text-primary)] hover:bg-[var(--color-surface-glass)] focus:ring-[var(--color-text-primary)]",
        );
      const surfaceLinkClass = (isActive) =>
        (0,
        __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$cn$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__[
          "cn"
        ])(
          linkBaseClassName,
          isActive
            ? "bg-blue-600 text-white focus:ring-blue-500"
            : "bg-transparent text-zinc-900 hover:bg-zinc-100 focus:ring-zinc-300",
        );
      return /*#__PURE__*/ (0,
      __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$2$2e$6_$40$babel$2b$core$40$7$2e$2_b2b5bf9f887181a2984b81848e41da58$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__[
        "jsxDEV"
      ])(
        "nav",
        {
          "aria-label": labels.navAriaLabel,
          className: (0,
          __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$cn$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__[
            "cn"
          ])("flex gap-2", className),
          children:
            __TURBOPACK__imported__module__$5b$project$5d2f$lang$2f$locales$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__[
              "locales"
            ].map((locale) => {
              const isActive = locale === currentLocale;
              const linkClass =
                tone === "inverse"
                  ? inverseLinkClass(isActive)
                  : surfaceLinkClass(isActive);
              return /*#__PURE__*/ (0,
              __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$2$2e$6_$40$babel$2b$core$40$7$2e$2_b2b5bf9f887181a2984b81848e41da58$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__[
                "jsxDEV"
              ])(
                __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$2$2e$6_$40$babel$2b$core$40$7$2e$2_b2b5bf9f887181a2984b81848e41da58$2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__[
                  "default"
                ],
                {
                  href: hrefByLocale[locale],
                  "aria-current": isActive ? "true" : undefined,
                  "aria-label": isActive
                    ? `${labels.currentLanguagePrefix}: ${locale}`
                    : `${labels.switchLanguagePrefix}: ${locale}`,
                  className: linkClass,
                  children: locale.toUpperCase(),
                },
                locale,
                false,
                {
                  fileName:
                    "[project]/components/molecules/LanguageSwitcher.tsx",
                  lineNumber: 91,
                  columnNumber: 11,
                },
                ("TURBOPACK compile-time value", void 0),
              );
            }),
        },
        void 0,
        false,
        {
          fileName: "[project]/components/molecules/LanguageSwitcher.tsx",
          lineNumber: 85,
          columnNumber: 5,
        },
        ("TURBOPACK compile-time value", void 0),
      );
    };
    _s(LanguageSwitcher, "bItYbpsAMjR9twpTqQd+p/IK4hI=", false, function () {
      return [
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$2$2e$6_$40$babel$2b$core$40$7$2e$2_b2b5bf9f887181a2984b81848e41da58$2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__[
          "usePathname"
        ],
      ];
    });
    _c = LanguageSwitcher;
    var _c;
    __turbopack_context__.k.register(_c, "LanguageSwitcher");
    if (
      typeof globalThis.$RefreshHelpers$ === "object" &&
      globalThis.$RefreshHelpers !== null
    ) {
      __turbopack_context__.k.registerExports(
        __turbopack_context__.m,
        globalThis.$RefreshHelpers$,
      );
    }
  },
  "[project]/components/ui/button.tsx [app-client] (ecmascript)",
  (__turbopack_context__) => {
    "use strict";

    __turbopack_context__.s([
      "Button",
      () => Button,
      "buttonVariants",
      () => buttonVariants,
    ]);
    var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$2$2e$6_$40$babel$2b$core$40$7$2e$2_b2b5bf9f887181a2984b81848e41da58$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ =
      __turbopack_context__.i(
        "[project]/node_modules/.pnpm/next@16.2.6_@babel+core@7.2_b2b5bf9f887181a2984b81848e41da58/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)",
      );
    var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$base$2d$ui$2b$react$40$1$2e$4$2e$1_$40$date$2d$_0a9496cc21ff104412e30a340f719083$2f$node_modules$2f40$base$2d$ui$2f$react$2f$esm$2f$button$2f$Button$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ =
      __turbopack_context__.i(
        "[project]/node_modules/.pnpm/@base-ui+react@1.4.1_@date-_0a9496cc21ff104412e30a340f719083/node_modules/@base-ui/react/esm/button/Button.js [app-client] (ecmascript)",
      );
    var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$class$2d$variance$2d$authority$40$0$2e$7$2e$1$2f$node_modules$2f$class$2d$variance$2d$authority$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ =
      __turbopack_context__.i(
        "[project]/node_modules/.pnpm/class-variance-authority@0.7.1/node_modules/class-variance-authority/dist/index.mjs [app-client] (ecmascript)",
      );
    var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ =
      __turbopack_context__.i(
        "[project]/lib/utils.ts [app-client] (ecmascript)",
      );
    ("use client");
    const buttonVariants = (0,
    __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$class$2d$variance$2d$authority$40$0$2e$7$2e$1$2f$node_modules$2f$class$2d$variance$2d$authority$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__[
      "cva"
    ])(
      "group/button inline-flex shrink-0 items-center justify-center rounded-lg border border-transparent bg-clip-padding text-sm font-medium whitespace-nowrap transition-all outline-none select-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 active:not-aria-[haspopup]:translate-y-px disabled:pointer-events-none disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-3 aria-invalid:ring-destructive/20 dark:aria-invalid:border-destructive/50 dark:aria-invalid:ring-destructive/40 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
      {
        variants: {
          variant: {
            default:
              "bg-primary text-primary-foreground [a]:hover:bg-primary/80",
            outline:
              "border-border bg-background hover:bg-muted hover:text-foreground aria-expanded:bg-muted aria-expanded:text-foreground dark:border-input dark:bg-input/30 dark:hover:bg-input/50",
            secondary:
              "bg-secondary text-secondary-foreground hover:bg-secondary/80 aria-expanded:bg-secondary aria-expanded:text-secondary-foreground",
            ghost:
              "hover:bg-muted hover:text-foreground aria-expanded:bg-muted aria-expanded:text-foreground dark:hover:bg-muted/50",
            destructive:
              "bg-destructive/10 text-destructive hover:bg-destructive/20 focus-visible:border-destructive/40 focus-visible:ring-destructive/20 dark:bg-destructive/20 dark:hover:bg-destructive/30 dark:focus-visible:ring-destructive/40",
            link: "text-primary underline-offset-4 hover:underline",
          },
          size: {
            default:
              "h-8 gap-1.5 px-2.5 has-data-[icon=inline-end]:pr-2 has-data-[icon=inline-start]:pl-2",
            xs: "h-6 gap-1 rounded-[min(var(--radius-md),10px)] px-2 text-xs in-data-[slot=button-group]:rounded-lg has-data-[icon=inline-end]:pr-1.5 has-data-[icon=inline-start]:pl-1.5 [&_svg:not([class*='size-'])]:size-3",
            sm: "h-7 gap-1 rounded-[min(var(--radius-md),12px)] px-2.5 text-[0.8rem] in-data-[slot=button-group]:rounded-lg has-data-[icon=inline-end]:pr-1.5 has-data-[icon=inline-start]:pl-1.5 [&_svg:not([class*='size-'])]:size-3.5",
            lg: "h-9 gap-1.5 px-2.5 has-data-[icon=inline-end]:pr-3 has-data-[icon=inline-start]:pl-3",
            icon: "size-8",
            "icon-xs":
              "size-6 rounded-[min(var(--radius-md),10px)] in-data-[slot=button-group]:rounded-lg [&_svg:not([class*='size-'])]:size-3",
            "icon-sm":
              "size-7 rounded-[min(var(--radius-md),12px)] in-data-[slot=button-group]:rounded-lg",
            "icon-lg": "size-9",
          },
        },
        defaultVariants: {
          variant: "default",
          size: "default",
        },
      },
    );
    function Button({
      className,
      variant = "default",
      size = "default",
      ...props
    }) {
      return /*#__PURE__*/ (0,
      __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$2$2e$6_$40$babel$2b$core$40$7$2e$2_b2b5bf9f887181a2984b81848e41da58$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__[
        "jsxDEV"
      ])(
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$base$2d$ui$2b$react$40$1$2e$4$2e$1_$40$date$2d$_0a9496cc21ff104412e30a340f719083$2f$node_modules$2f40$base$2d$ui$2f$react$2f$esm$2f$button$2f$Button$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__[
          "Button"
        ],
        {
          "data-slot": "button",
          className: (0,
          __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__[
            "cn"
          ])(
            buttonVariants({
              variant,
              size,
              className,
            }),
          ),
          ...props,
        },
        void 0,
        false,
        {
          fileName: "[project]/components/ui/button.tsx",
          lineNumber: 52,
          columnNumber: 5,
        },
        this,
      );
    }
    _c = Button;
    var _c;
    __turbopack_context__.k.register(_c, "Button");
    if (
      typeof globalThis.$RefreshHelpers$ === "object" &&
      globalThis.$RefreshHelpers !== null
    ) {
      __turbopack_context__.k.registerExports(
        __turbopack_context__.m,
        globalThis.$RefreshHelpers$,
      );
    }
  },
  "[project]/components/ui/popover.tsx [app-client] (ecmascript)",
  (__turbopack_context__) => {
    "use strict";

    __turbopack_context__.s([
      "Popover",
      () => Popover,
      "PopoverContent",
      () => PopoverContent,
      "PopoverDescription",
      () => PopoverDescription,
      "PopoverHeader",
      () => PopoverHeader,
      "PopoverTitle",
      () => PopoverTitle,
      "PopoverTrigger",
      () => PopoverTrigger,
    ]);
    var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$2$2e$6_$40$babel$2b$core$40$7$2e$2_b2b5bf9f887181a2984b81848e41da58$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ =
      __turbopack_context__.i(
        "[project]/node_modules/.pnpm/next@16.2.6_@babel+core@7.2_b2b5bf9f887181a2984b81848e41da58/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)",
      );
    var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$base$2d$ui$2b$react$40$1$2e$4$2e$1_$40$date$2d$_0a9496cc21ff104412e30a340f719083$2f$node_modules$2f40$base$2d$ui$2f$react$2f$esm$2f$popover$2f$index$2e$parts$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__Popover$3e$__ =
      __turbopack_context__.i(
        "[project]/node_modules/.pnpm/@base-ui+react@1.4.1_@date-_0a9496cc21ff104412e30a340f719083/node_modules/@base-ui/react/esm/popover/index.parts.js [app-client] (ecmascript) <export * as Popover>",
      );
    var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ =
      __turbopack_context__.i(
        "[project]/lib/utils.ts [app-client] (ecmascript)",
      );
    ("use client");
    function Popover({ ...props }) {
      return /*#__PURE__*/ (0,
      __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$2$2e$6_$40$babel$2b$core$40$7$2e$2_b2b5bf9f887181a2984b81848e41da58$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__[
        "jsxDEV"
      ])(
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$base$2d$ui$2b$react$40$1$2e$4$2e$1_$40$date$2d$_0a9496cc21ff104412e30a340f719083$2f$node_modules$2f40$base$2d$ui$2f$react$2f$esm$2f$popover$2f$index$2e$parts$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__Popover$3e$__[
          "Popover"
        ].Root,
        {
          "data-slot": "popover",
          ...props,
        },
        void 0,
        false,
        {
          fileName: "[project]/components/ui/popover.tsx",
          lineNumber: 9,
          columnNumber: 10,
        },
        this,
      );
    }
    _c = Popover;
    function PopoverTrigger({ ...props }) {
      return /*#__PURE__*/ (0,
      __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$2$2e$6_$40$babel$2b$core$40$7$2e$2_b2b5bf9f887181a2984b81848e41da58$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__[
        "jsxDEV"
      ])(
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$base$2d$ui$2b$react$40$1$2e$4$2e$1_$40$date$2d$_0a9496cc21ff104412e30a340f719083$2f$node_modules$2f40$base$2d$ui$2f$react$2f$esm$2f$popover$2f$index$2e$parts$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__Popover$3e$__[
          "Popover"
        ].Trigger,
        {
          "data-slot": "popover-trigger",
          ...props,
        },
        void 0,
        false,
        {
          fileName: "[project]/components/ui/popover.tsx",
          lineNumber: 13,
          columnNumber: 10,
        },
        this,
      );
    }
    _c1 = PopoverTrigger;
    function PopoverContent({
      className,
      align = "center",
      alignOffset = 0,
      side = "bottom",
      sideOffset = 4,
      ...props
    }) {
      return /*#__PURE__*/ (0,
      __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$2$2e$6_$40$babel$2b$core$40$7$2e$2_b2b5bf9f887181a2984b81848e41da58$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__[
        "jsxDEV"
      ])(
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$base$2d$ui$2b$react$40$1$2e$4$2e$1_$40$date$2d$_0a9496cc21ff104412e30a340f719083$2f$node_modules$2f40$base$2d$ui$2f$react$2f$esm$2f$popover$2f$index$2e$parts$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__Popover$3e$__[
          "Popover"
        ].Portal,
        {
          children: /*#__PURE__*/ (0,
          __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$2$2e$6_$40$babel$2b$core$40$7$2e$2_b2b5bf9f887181a2984b81848e41da58$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__[
            "jsxDEV"
          ])(
            __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$base$2d$ui$2b$react$40$1$2e$4$2e$1_$40$date$2d$_0a9496cc21ff104412e30a340f719083$2f$node_modules$2f40$base$2d$ui$2f$react$2f$esm$2f$popover$2f$index$2e$parts$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__Popover$3e$__[
              "Popover"
            ].Positioner,
            {
              align: align,
              alignOffset: alignOffset,
              side: side,
              sideOffset: sideOffset,
              className: "isolate z-50",
              children: /*#__PURE__*/ (0,
              __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$2$2e$6_$40$babel$2b$core$40$7$2e$2_b2b5bf9f887181a2984b81848e41da58$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__[
                "jsxDEV"
              ])(
                __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$base$2d$ui$2b$react$40$1$2e$4$2e$1_$40$date$2d$_0a9496cc21ff104412e30a340f719083$2f$node_modules$2f40$base$2d$ui$2f$react$2f$esm$2f$popover$2f$index$2e$parts$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__Popover$3e$__[
                  "Popover"
                ].Popup,
                {
                  "data-slot": "popover-content",
                  className: (0,
                  __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__[
                    "cn"
                  ])(
                    "z-50 flex w-72 origin-(--transform-origin) flex-col gap-2.5 rounded-lg bg-popover p-2.5 text-sm text-popover-foreground shadow-md ring-1 ring-foreground/10 outline-hidden duration-100 data-[side=bottom]:slide-in-from-top-2 data-[side=inline-end]:slide-in-from-left-2 data-[side=inline-start]:slide-in-from-right-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2 data-open:animate-in data-open:fade-in-0 data-open:zoom-in-95 data-closed:animate-out data-closed:fade-out-0 data-closed:zoom-out-95",
                    className,
                  ),
                  ...props,
                },
                void 0,
                false,
                {
                  fileName: "[project]/components/ui/popover.tsx",
                  lineNumber: 37,
                  columnNumber: 9,
                },
                this,
              ),
            },
            void 0,
            false,
            {
              fileName: "[project]/components/ui/popover.tsx",
              lineNumber: 30,
              columnNumber: 7,
            },
            this,
          ),
        },
        void 0,
        false,
        {
          fileName: "[project]/components/ui/popover.tsx",
          lineNumber: 29,
          columnNumber: 5,
        },
        this,
      );
    }
    _c2 = PopoverContent;
    function PopoverHeader({ className, ...props }) {
      return /*#__PURE__*/ (0,
      __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$2$2e$6_$40$babel$2b$core$40$7$2e$2_b2b5bf9f887181a2984b81848e41da58$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__[
        "jsxDEV"
      ])(
        "div",
        {
          "data-slot": "popover-header",
          className: (0,
          __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__[
            "cn"
          ])("flex flex-col gap-0.5 text-sm", className),
          ...props,
        },
        void 0,
        false,
        {
          fileName: "[project]/components/ui/popover.tsx",
          lineNumber: 52,
          columnNumber: 5,
        },
        this,
      );
    }
    _c3 = PopoverHeader;
    function PopoverTitle({ className, ...props }) {
      return /*#__PURE__*/ (0,
      __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$2$2e$6_$40$babel$2b$core$40$7$2e$2_b2b5bf9f887181a2984b81848e41da58$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__[
        "jsxDEV"
      ])(
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$base$2d$ui$2b$react$40$1$2e$4$2e$1_$40$date$2d$_0a9496cc21ff104412e30a340f719083$2f$node_modules$2f40$base$2d$ui$2f$react$2f$esm$2f$popover$2f$index$2e$parts$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__Popover$3e$__[
          "Popover"
        ].Title,
        {
          "data-slot": "popover-title",
          className: (0,
          __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__[
            "cn"
          ])("font-heading font-medium", className),
          ...props,
        },
        void 0,
        false,
        {
          fileName: "[project]/components/ui/popover.tsx",
          lineNumber: 62,
          columnNumber: 5,
        },
        this,
      );
    }
    _c4 = PopoverTitle;
    function PopoverDescription({ className, ...props }) {
      return /*#__PURE__*/ (0,
      __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$2$2e$6_$40$babel$2b$core$40$7$2e$2_b2b5bf9f887181a2984b81848e41da58$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__[
        "jsxDEV"
      ])(
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$base$2d$ui$2b$react$40$1$2e$4$2e$1_$40$date$2d$_0a9496cc21ff104412e30a340f719083$2f$node_modules$2f40$base$2d$ui$2f$react$2f$esm$2f$popover$2f$index$2e$parts$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__Popover$3e$__[
          "Popover"
        ].Description,
        {
          "data-slot": "popover-description",
          className: (0,
          __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__[
            "cn"
          ])("text-muted-foreground", className),
          ...props,
        },
        void 0,
        false,
        {
          fileName: "[project]/components/ui/popover.tsx",
          lineNumber: 75,
          columnNumber: 5,
        },
        this,
      );
    }
    _c5 = PopoverDescription;
    var _c, _c1, _c2, _c3, _c4, _c5;
    __turbopack_context__.k.register(_c, "Popover");
    __turbopack_context__.k.register(_c1, "PopoverTrigger");
    __turbopack_context__.k.register(_c2, "PopoverContent");
    __turbopack_context__.k.register(_c3, "PopoverHeader");
    __turbopack_context__.k.register(_c4, "PopoverTitle");
    __turbopack_context__.k.register(_c5, "PopoverDescription");
    if (
      typeof globalThis.$RefreshHelpers$ === "object" &&
      globalThis.$RefreshHelpers !== null
    ) {
      __turbopack_context__.k.registerExports(
        __turbopack_context__.m,
        globalThis.$RefreshHelpers$,
      );
    }
  },
  "[project]/components/ui/sheet.tsx [app-client] (ecmascript)",
  (__turbopack_context__) => {
    "use strict";

    __turbopack_context__.s([
      "Sheet",
      () => Sheet,
      "SheetClose",
      () => SheetClose,
      "SheetContent",
      () => SheetContent,
      "SheetDescription",
      () => SheetDescription,
      "SheetFooter",
      () => SheetFooter,
      "SheetHeader",
      () => SheetHeader,
      "SheetTitle",
      () => SheetTitle,
      "SheetTrigger",
      () => SheetTrigger,
    ]);
    var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$2$2e$6_$40$babel$2b$core$40$7$2e$2_b2b5bf9f887181a2984b81848e41da58$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ =
      __turbopack_context__.i(
        "[project]/node_modules/.pnpm/next@16.2.6_@babel+core@7.2_b2b5bf9f887181a2984b81848e41da58/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)",
      );
    var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$base$2d$ui$2b$react$40$1$2e$4$2e$1_$40$date$2d$_0a9496cc21ff104412e30a340f719083$2f$node_modules$2f40$base$2d$ui$2f$react$2f$esm$2f$dialog$2f$index$2e$parts$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__Dialog$3e$__ =
      __turbopack_context__.i(
        "[project]/node_modules/.pnpm/@base-ui+react@1.4.1_@date-_0a9496cc21ff104412e30a340f719083/node_modules/@base-ui/react/esm/dialog/index.parts.js [app-client] (ecmascript) <export * as Dialog>",
      );
    var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ =
      __turbopack_context__.i(
        "[project]/lib/utils.ts [app-client] (ecmascript)",
      );
    var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$button$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ =
      __turbopack_context__.i(
        "[project]/components/ui/button.tsx [app-client] (ecmascript)",
      );
    var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$1$2e$14$2e$0_react$40$19$2e$2$2e$6$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$x$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__XIcon$3e$__ =
      __turbopack_context__.i(
        "[project]/node_modules/.pnpm/lucide-react@1.14.0_react@19.2.6/node_modules/lucide-react/dist/esm/icons/x.mjs [app-client] (ecmascript) <export default as XIcon>",
      );
    ("use client");
    function Sheet({ ...props }) {
      return /*#__PURE__*/ (0,
      __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$2$2e$6_$40$babel$2b$core$40$7$2e$2_b2b5bf9f887181a2984b81848e41da58$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__[
        "jsxDEV"
      ])(
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$base$2d$ui$2b$react$40$1$2e$4$2e$1_$40$date$2d$_0a9496cc21ff104412e30a340f719083$2f$node_modules$2f40$base$2d$ui$2f$react$2f$esm$2f$dialog$2f$index$2e$parts$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__Dialog$3e$__[
          "Dialog"
        ].Root,
        {
          "data-slot": "sheet",
          ...props,
        },
        void 0,
        false,
        {
          fileName: "[project]/components/ui/sheet.tsx",
          lineNumber: 11,
          columnNumber: 10,
        },
        this,
      );
    }
    _c = Sheet;
    function SheetTrigger({ ...props }) {
      return /*#__PURE__*/ (0,
      __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$2$2e$6_$40$babel$2b$core$40$7$2e$2_b2b5bf9f887181a2984b81848e41da58$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__[
        "jsxDEV"
      ])(
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$base$2d$ui$2b$react$40$1$2e$4$2e$1_$40$date$2d$_0a9496cc21ff104412e30a340f719083$2f$node_modules$2f40$base$2d$ui$2f$react$2f$esm$2f$dialog$2f$index$2e$parts$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__Dialog$3e$__[
          "Dialog"
        ].Trigger,
        {
          "data-slot": "sheet-trigger",
          ...props,
        },
        void 0,
        false,
        {
          fileName: "[project]/components/ui/sheet.tsx",
          lineNumber: 15,
          columnNumber: 10,
        },
        this,
      );
    }
    _c1 = SheetTrigger;
    function SheetClose({ ...props }) {
      return /*#__PURE__*/ (0,
      __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$2$2e$6_$40$babel$2b$core$40$7$2e$2_b2b5bf9f887181a2984b81848e41da58$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__[
        "jsxDEV"
      ])(
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$base$2d$ui$2b$react$40$1$2e$4$2e$1_$40$date$2d$_0a9496cc21ff104412e30a340f719083$2f$node_modules$2f40$base$2d$ui$2f$react$2f$esm$2f$dialog$2f$index$2e$parts$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__Dialog$3e$__[
          "Dialog"
        ].Close,
        {
          "data-slot": "sheet-close",
          ...props,
        },
        void 0,
        false,
        {
          fileName: "[project]/components/ui/sheet.tsx",
          lineNumber: 19,
          columnNumber: 10,
        },
        this,
      );
    }
    _c2 = SheetClose;
    function SheetPortal({ ...props }) {
      return /*#__PURE__*/ (0,
      __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$2$2e$6_$40$babel$2b$core$40$7$2e$2_b2b5bf9f887181a2984b81848e41da58$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__[
        "jsxDEV"
      ])(
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$base$2d$ui$2b$react$40$1$2e$4$2e$1_$40$date$2d$_0a9496cc21ff104412e30a340f719083$2f$node_modules$2f40$base$2d$ui$2f$react$2f$esm$2f$dialog$2f$index$2e$parts$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__Dialog$3e$__[
          "Dialog"
        ].Portal,
        {
          "data-slot": "sheet-portal",
          ...props,
        },
        void 0,
        false,
        {
          fileName: "[project]/components/ui/sheet.tsx",
          lineNumber: 23,
          columnNumber: 10,
        },
        this,
      );
    }
    _c3 = SheetPortal;
    function SheetOverlay({ className, ...props }) {
      return /*#__PURE__*/ (0,
      __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$2$2e$6_$40$babel$2b$core$40$7$2e$2_b2b5bf9f887181a2984b81848e41da58$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__[
        "jsxDEV"
      ])(
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$base$2d$ui$2b$react$40$1$2e$4$2e$1_$40$date$2d$_0a9496cc21ff104412e30a340f719083$2f$node_modules$2f40$base$2d$ui$2f$react$2f$esm$2f$dialog$2f$index$2e$parts$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__Dialog$3e$__[
          "Dialog"
        ].Backdrop,
        {
          "data-slot": "sheet-overlay",
          className: (0,
          __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__[
            "cn"
          ])(
            "fixed inset-0 z-50 bg-black/10 transition-opacity duration-150 data-ending-style:opacity-0 data-starting-style:opacity-0 supports-backdrop-filter:backdrop-blur-xs",
            className,
          ),
          ...props,
        },
        void 0,
        false,
        {
          fileName: "[project]/components/ui/sheet.tsx",
          lineNumber: 28,
          columnNumber: 5,
        },
        this,
      );
    }
    _c4 = SheetOverlay;
    function SheetContent({
      className,
      children,
      side = "right",
      showCloseButton = true,
      ...props
    }) {
      return /*#__PURE__*/ (0,
      __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$2$2e$6_$40$babel$2b$core$40$7$2e$2_b2b5bf9f887181a2984b81848e41da58$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__[
        "jsxDEV"
      ])(
        SheetPortal,
        {
          children: [
            /*#__PURE__*/ (0,
            __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$2$2e$6_$40$babel$2b$core$40$7$2e$2_b2b5bf9f887181a2984b81848e41da58$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__[
              "jsxDEV"
            ])(
              SheetOverlay,
              {},
              void 0,
              false,
              {
                fileName: "[project]/components/ui/sheet.tsx",
                lineNumber: 51,
                columnNumber: 7,
              },
              this,
            ),
            /*#__PURE__*/ (0,
            __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$2$2e$6_$40$babel$2b$core$40$7$2e$2_b2b5bf9f887181a2984b81848e41da58$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__[
              "jsxDEV"
            ])(
              __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$base$2d$ui$2b$react$40$1$2e$4$2e$1_$40$date$2d$_0a9496cc21ff104412e30a340f719083$2f$node_modules$2f40$base$2d$ui$2f$react$2f$esm$2f$dialog$2f$index$2e$parts$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__Dialog$3e$__[
                "Dialog"
              ].Popup,
              {
                "data-slot": "sheet-content",
                "data-side": side,
                className: (0,
                __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__[
                  "cn"
                ])(
                  "fixed z-50 flex flex-col gap-4 bg-popover bg-clip-padding text-sm text-popover-foreground shadow-lg transition duration-200 ease-in-out data-ending-style:opacity-0 data-starting-style:opacity-0 data-[side=bottom]:inset-x-0 data-[side=bottom]:bottom-0 data-[side=bottom]:h-auto data-[side=bottom]:border-t data-[side=bottom]:data-ending-style:translate-y-[2.5rem] data-[side=bottom]:data-starting-style:translate-y-[2.5rem] data-[side=left]:inset-y-0 data-[side=left]:left-0 data-[side=left]:h-full data-[side=left]:w-3/4 data-[side=left]:border-r data-[side=left]:data-ending-style:translate-x-[-2.5rem] data-[side=left]:data-starting-style:translate-x-[-2.5rem] data-[side=right]:inset-y-0 data-[side=right]:right-0 data-[side=right]:h-full data-[side=right]:w-3/4 data-[side=right]:border-l data-[side=right]:data-ending-style:translate-x-[2.5rem] data-[side=right]:data-starting-style:translate-x-[2.5rem] data-[side=top]:inset-x-0 data-[side=top]:top-0 data-[side=top]:h-auto data-[side=top]:border-b data-[side=top]:data-ending-style:translate-y-[-2.5rem] data-[side=top]:data-starting-style:translate-y-[-2.5rem] data-[side=left]:sm:max-w-sm data-[side=right]:sm:max-w-sm",
                  className,
                ),
                ...props,
                children: [
                  children,
                  showCloseButton &&
                    /*#__PURE__*/ (0,
                    __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$2$2e$6_$40$babel$2b$core$40$7$2e$2_b2b5bf9f887181a2984b81848e41da58$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__[
                      "jsxDEV"
                    ])(
                      __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$base$2d$ui$2b$react$40$1$2e$4$2e$1_$40$date$2d$_0a9496cc21ff104412e30a340f719083$2f$node_modules$2f40$base$2d$ui$2f$react$2f$esm$2f$dialog$2f$index$2e$parts$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__Dialog$3e$__[
                        "Dialog"
                      ].Close,
                      {
                        "data-slot": "sheet-close",
                        render: /*#__PURE__*/ (0,
                        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$2$2e$6_$40$babel$2b$core$40$7$2e$2_b2b5bf9f887181a2984b81848e41da58$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__[
                          "jsxDEV"
                        ])(
                          __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$button$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__[
                            "Button"
                          ],
                          {
                            variant: "ghost",
                            className: "absolute top-3 right-3",
                            size: "icon-sm",
                          },
                          void 0,
                          false,
                          {
                            fileName: "[project]/components/ui/sheet.tsx",
                            lineNumber: 66,
                            columnNumber: 15,
                          },
                          this,
                        ),
                        children: [
                          /*#__PURE__*/ (0,
                          __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$2$2e$6_$40$babel$2b$core$40$7$2e$2_b2b5bf9f887181a2984b81848e41da58$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__[
                            "jsxDEV"
                          ])(
                            __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$1$2e$14$2e$0_react$40$19$2e$2$2e$6$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$x$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__XIcon$3e$__[
                              "XIcon"
                            ],
                            {},
                            void 0,
                            false,
                            {
                              fileName: "[project]/components/ui/sheet.tsx",
                              lineNumber: 73,
                              columnNumber: 13,
                            },
                            this,
                          ),
                          /*#__PURE__*/ (0,
                          __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$2$2e$6_$40$babel$2b$core$40$7$2e$2_b2b5bf9f887181a2984b81848e41da58$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__[
                            "jsxDEV"
                          ])(
                            "span",
                            {
                              className: "sr-only",
                              children: "Close",
                            },
                            void 0,
                            false,
                            {
                              fileName: "[project]/components/ui/sheet.tsx",
                              lineNumber: 74,
                              columnNumber: 13,
                            },
                            this,
                          ),
                        ],
                      },
                      void 0,
                      true,
                      {
                        fileName: "[project]/components/ui/sheet.tsx",
                        lineNumber: 63,
                        columnNumber: 11,
                      },
                      this,
                    ),
                ],
              },
              void 0,
              true,
              {
                fileName: "[project]/components/ui/sheet.tsx",
                lineNumber: 52,
                columnNumber: 7,
              },
              this,
            ),
          ],
        },
        void 0,
        true,
        {
          fileName: "[project]/components/ui/sheet.tsx",
          lineNumber: 50,
          columnNumber: 5,
        },
        this,
      );
    }
    _c5 = SheetContent;
    function SheetHeader({ className, ...props }) {
      return /*#__PURE__*/ (0,
      __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$2$2e$6_$40$babel$2b$core$40$7$2e$2_b2b5bf9f887181a2984b81848e41da58$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__[
        "jsxDEV"
      ])(
        "div",
        {
          "data-slot": "sheet-header",
          className: (0,
          __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__[
            "cn"
          ])("flex flex-col gap-0.5 p-4", className),
          ...props,
        },
        void 0,
        false,
        {
          fileName: "[project]/components/ui/sheet.tsx",
          lineNumber: 84,
          columnNumber: 5,
        },
        this,
      );
    }
    _c6 = SheetHeader;
    function SheetFooter({ className, ...props }) {
      return /*#__PURE__*/ (0,
      __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$2$2e$6_$40$babel$2b$core$40$7$2e$2_b2b5bf9f887181a2984b81848e41da58$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__[
        "jsxDEV"
      ])(
        "div",
        {
          "data-slot": "sheet-footer",
          className: (0,
          __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__[
            "cn"
          ])("mt-auto flex flex-col gap-2 p-4", className),
          ...props,
        },
        void 0,
        false,
        {
          fileName: "[project]/components/ui/sheet.tsx",
          lineNumber: 94,
          columnNumber: 5,
        },
        this,
      );
    }
    _c7 = SheetFooter;
    function SheetTitle({ className, ...props }) {
      return /*#__PURE__*/ (0,
      __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$2$2e$6_$40$babel$2b$core$40$7$2e$2_b2b5bf9f887181a2984b81848e41da58$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__[
        "jsxDEV"
      ])(
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$base$2d$ui$2b$react$40$1$2e$4$2e$1_$40$date$2d$_0a9496cc21ff104412e30a340f719083$2f$node_modules$2f40$base$2d$ui$2f$react$2f$esm$2f$dialog$2f$index$2e$parts$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__Dialog$3e$__[
          "Dialog"
        ].Title,
        {
          "data-slot": "sheet-title",
          className: (0,
          __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__[
            "cn"
          ])("font-heading text-base font-medium text-foreground", className),
          ...props,
        },
        void 0,
        false,
        {
          fileName: "[project]/components/ui/sheet.tsx",
          lineNumber: 104,
          columnNumber: 5,
        },
        this,
      );
    }
    _c8 = SheetTitle;
    function SheetDescription({ className, ...props }) {
      return /*#__PURE__*/ (0,
      __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$2$2e$6_$40$babel$2b$core$40$7$2e$2_b2b5bf9f887181a2984b81848e41da58$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__[
        "jsxDEV"
      ])(
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$base$2d$ui$2b$react$40$1$2e$4$2e$1_$40$date$2d$_0a9496cc21ff104412e30a340f719083$2f$node_modules$2f40$base$2d$ui$2f$react$2f$esm$2f$dialog$2f$index$2e$parts$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__Dialog$3e$__[
          "Dialog"
        ].Description,
        {
          "data-slot": "sheet-description",
          className: (0,
          __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__[
            "cn"
          ])("text-sm text-muted-foreground", className),
          ...props,
        },
        void 0,
        false,
        {
          fileName: "[project]/components/ui/sheet.tsx",
          lineNumber: 120,
          columnNumber: 5,
        },
        this,
      );
    }
    _c9 = SheetDescription;
    var _c, _c1, _c2, _c3, _c4, _c5, _c6, _c7, _c8, _c9;
    __turbopack_context__.k.register(_c, "Sheet");
    __turbopack_context__.k.register(_c1, "SheetTrigger");
    __turbopack_context__.k.register(_c2, "SheetClose");
    __turbopack_context__.k.register(_c3, "SheetPortal");
    __turbopack_context__.k.register(_c4, "SheetOverlay");
    __turbopack_context__.k.register(_c5, "SheetContent");
    __turbopack_context__.k.register(_c6, "SheetHeader");
    __turbopack_context__.k.register(_c7, "SheetFooter");
    __turbopack_context__.k.register(_c8, "SheetTitle");
    __turbopack_context__.k.register(_c9, "SheetDescription");
    if (
      typeof globalThis.$RefreshHelpers$ === "object" &&
      globalThis.$RefreshHelpers !== null
    ) {
      __turbopack_context__.k.registerExports(
        __turbopack_context__.m,
        globalThis.$RefreshHelpers$,
      );
    }
  },
  "[project]/lib/home-nav-active.ts [app-client] (ecmascript)",
  (__turbopack_context__) => {
    "use strict";

    __turbopack_context__.s(["isHomeNavLinkActive", () => isHomeNavLinkActive]);
    const normalizePathname = (pathname, locale) => {
      if (!pathname) {
        return `/${locale}`;
      }
      const trimmed = pathname.replace(/\/$/, "") || `/${locale}`;
      if (trimmed === `/${locale}/`) {
        return `/${locale}`;
      }
      return trimmed;
    };
    const isHomeNavLinkActive = ({ href, locale, pathname, hash }) => {
      const normalizedPath = normalizePathname(pathname, locale);
      const base = `/${locale}`;
      const hashIdx = href.indexOf("#");
      const pathPart = (hashIdx >= 0 ? href.slice(0, hashIdx) : href).split(
        "?",
      )[0];
      const pathOnly = pathPart.replace(/\/$/, "") || base;
      const hrefHash = hashIdx >= 0 ? href.slice(hashIdx) : null;
      if (hrefHash) {
        return normalizedPath === base && hash === hrefHash;
      }
      return normalizedPath === pathOnly;
    };
    if (
      typeof globalThis.$RefreshHelpers$ === "object" &&
      globalThis.$RefreshHelpers !== null
    ) {
      __turbopack_context__.k.registerExports(
        __turbopack_context__.m,
        globalThis.$RefreshHelpers$,
      );
    }
  },
  "[project]/components/molecules/home/SiteHeaderNav.tsx [app-client] (ecmascript)",
  (__turbopack_context__) => {
    "use strict";

    __turbopack_context__.s(["SiteHeaderNav", () => SiteHeaderNav]);
    var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$2$2e$6_$40$babel$2b$core$40$7$2e$2_b2b5bf9f887181a2984b81848e41da58$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ =
      __turbopack_context__.i(
        "[project]/node_modules/.pnpm/next@16.2.6_@babel+core@7.2_b2b5bf9f887181a2984b81848e41da58/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)",
      );
    var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$2$2e$6_$40$babel$2b$core$40$7$2e$2_b2b5bf9f887181a2984b81848e41da58$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ =
      __turbopack_context__.i(
        "[project]/node_modules/.pnpm/next@16.2.6_@babel+core@7.2_b2b5bf9f887181a2984b81848e41da58/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)",
      );
    var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$2$2e$6_$40$babel$2b$core$40$7$2e$2_b2b5bf9f887181a2984b81848e41da58$2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ =
      __turbopack_context__.i(
        "[project]/node_modules/.pnpm/next@16.2.6_@babel+core@7.2_b2b5bf9f887181a2984b81848e41da58/node_modules/next/dist/client/app-dir/link.js [app-client] (ecmascript)",
      );
    var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$2$2e$6_$40$babel$2b$core$40$7$2e$2_b2b5bf9f887181a2984b81848e41da58$2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ =
      __turbopack_context__.i(
        "[project]/node_modules/.pnpm/next@16.2.6_@babel+core@7.2_b2b5bf9f887181a2984b81848e41da58/node_modules/next/navigation.js [app-client] (ecmascript)",
      );
    var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$1$2e$14$2e$0_react$40$19$2e$2$2e$6$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chevron$2d$down$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ChevronDown$3e$__ =
      __turbopack_context__.i(
        "[project]/node_modules/.pnpm/lucide-react@1.14.0_react@19.2.6/node_modules/lucide-react/dist/esm/icons/chevron-down.mjs [app-client] (ecmascript) <export default as ChevronDown>",
      );
    var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$1$2e$14$2e$0_react$40$19$2e$2$2e$6$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$menu$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Menu$3e$__ =
      __turbopack_context__.i(
        "[project]/node_modules/.pnpm/lucide-react@1.14.0_react@19.2.6/node_modules/lucide-react/dist/esm/icons/menu.mjs [app-client] (ecmascript) <export default as Menu>",
      );
    var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$molecules$2f$LanguageSwitcher$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ =
      __turbopack_context__.i(
        "[project]/components/molecules/LanguageSwitcher.tsx [app-client] (ecmascript)",
      );
    var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$button$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ =
      __turbopack_context__.i(
        "[project]/components/ui/button.tsx [app-client] (ecmascript)",
      );
    var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$popover$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ =
      __turbopack_context__.i(
        "[project]/components/ui/popover.tsx [app-client] (ecmascript)",
      );
    var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$sheet$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ =
      __turbopack_context__.i(
        "[project]/components/ui/sheet.tsx [app-client] (ecmascript)",
      );
    var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$home$2d$nav$2d$active$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ =
      __turbopack_context__.i(
        "[project]/lib/home-nav-active.ts [app-client] (ecmascript)",
      );
    var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ =
      __turbopack_context__.i(
        "[project]/lib/utils.ts [app-client] (ecmascript)",
      );
    var _s = __turbopack_context__.k.signature();
    ("use client");
    const SiteHeaderNav = ({
      locale,
      brandLabel,
      brandMark,
      links,
      desktopHeadCount,
      moreMenuLabel,
      moreMenuAriaLabel,
      contactHref,
      contactLabel,
      a11y,
      language,
      className,
    }) => {
      _s();
      const [open, setOpen] = (0,
      __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$2$2e$6_$40$babel$2b$core$40$7$2e$2_b2b5bf9f887181a2984b81848e41da58$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__[
        "useState"
      ])(false);
      const [moreOpen, setMoreOpen] = (0,
      __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$2$2e$6_$40$babel$2b$core$40$7$2e$2_b2b5bf9f887181a2984b81848e41da58$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__[
        "useState"
      ])(false);
      const pathname = (0,
      __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$2$2e$6_$40$babel$2b$core$40$7$2e$2_b2b5bf9f887181a2984b81848e41da58$2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__[
        "usePathname"
      ])();
      const [hash, setHash] = (0,
      __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$2$2e$6_$40$babel$2b$core$40$7$2e$2_b2b5bf9f887181a2984b81848e41da58$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__[
        "useState"
      ])("");
      (0,
      __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$2$2e$6_$40$babel$2b$core$40$7$2e$2_b2b5bf9f887181a2984b81848e41da58$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__[
        "useEffect"
      ])(
        {
          "SiteHeaderNav.useEffect": () => {
            const syncHash = {
              "SiteHeaderNav.useEffect.syncHash": () => {
                setHash(
                  ("TURBOPACK compile-time truthy", 1)
                    ? window.location.hash
                    : "TURBOPACK unreachable",
                );
              },
            }["SiteHeaderNav.useEffect.syncHash"];
            syncHash();
            window.addEventListener("hashchange", syncHash);
            return {
              "SiteHeaderNav.useEffect": () => {
                window.removeEventListener("hashchange", syncHash);
              },
            }["SiteHeaderNav.useEffect"];
          },
        }["SiteHeaderNav.useEffect"],
        [],
      );
      const handleNavigate = () => {
        setOpen(false);
      };
      const getPrimaryNavLinkClassName = (active) =>
        (0,
        __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__[
          "cn"
        ])(
          "relative pb-1.5 text-base font-normal transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-brand-primary)]",
          active
            ? "text-[var(--color-text-primary)] after:pointer-events-none after:absolute after:left-0 after:right-0 after:bottom-0 after:h-[3px] after:rounded-full after:bg-[var(--color-brand-primary)]"
            : "text-[var(--color-text-primary)] hover:text-[var(--color-text-accent)]",
        );
      const headN = desktopHeadCount ?? links.length;
      const headLinks = links.slice(0, headN);
      const tailLinks = links.slice(headN);
      const moreLabel = moreMenuLabel ?? "More";
      const renderNavLink = (item, onActivate) => {
        const active = (0,
        __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$home$2d$nav$2d$active$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__[
          "isHomeNavLinkActive"
        ])({
          href: item.href,
          locale,
          pathname,
          hash,
        });
        return /*#__PURE__*/ (0,
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$2$2e$6_$40$babel$2b$core$40$7$2e$2_b2b5bf9f887181a2984b81848e41da58$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__[
          "jsxDEV"
        ])(
          __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$2$2e$6_$40$babel$2b$core$40$7$2e$2_b2b5bf9f887181a2984b81848e41da58$2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__[
            "default"
          ],
          {
            href: item.href,
            id: item.domId,
            onClick: onActivate,
            "aria-current": active ? "page" : undefined,
            className: getPrimaryNavLinkClassName(active),
            children: item.label,
          },
          item.href,
          false,
          {
            fileName: "[project]/components/molecules/home/SiteHeaderNav.tsx",
            lineNumber: 104,
            columnNumber: 7,
          },
          ("TURBOPACK compile-time value", void 0),
        );
      };
      return /*#__PURE__*/ (0,
      __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$2$2e$6_$40$babel$2b$core$40$7$2e$2_b2b5bf9f887181a2984b81848e41da58$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__[
        "jsxDEV"
      ])(
        "div",
        {
          className: (0,
          __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__[
            "cn"
          ])("flex w-full items-center justify-between gap-4", className),
          children: [
            /*#__PURE__*/ (0,
            __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$2$2e$6_$40$babel$2b$core$40$7$2e$2_b2b5bf9f887181a2984b81848e41da58$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__[
              "jsxDEV"
            ])(
              __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$2$2e$6_$40$babel$2b$core$40$7$2e$2_b2b5bf9f887181a2984b81848e41da58$2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__[
                "default"
              ],
              {
                href: `/${locale}`,
                "aria-label": a11y.brandLink,
                className:
                  "flex min-w-0 items-center gap-2.5 text-[var(--color-text-primary)] transition-opacity hover:opacity-90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-brand-primary)]",
                children: [
                  brandMark
                    ? /*#__PURE__*/ (0,
                      __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$2$2e$6_$40$babel$2b$core$40$7$2e$2_b2b5bf9f887181a2984b81848e41da58$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__[
                        "jsxDEV"
                      ])(
                        "span",
                        {
                          className: "flex shrink-0 items-center",
                          children: brandMark,
                        },
                        void 0,
                        false,
                        {
                          fileName:
                            "[project]/components/molecules/home/SiteHeaderNav.tsx",
                          lineNumber: 124,
                          columnNumber: 22,
                        },
                        ("TURBOPACK compile-time value", void 0),
                      )
                    : null,
                  /*#__PURE__*/ (0,
                  __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$2$2e$6_$40$babel$2b$core$40$7$2e$2_b2b5bf9f887181a2984b81848e41da58$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__[
                    "jsxDEV"
                  ])(
                    "span",
                    {
                      className:
                        "truncate font-[family-name:var(--font-family-sans)] text-lg font-extrabold leading-tight tracking-tight sm:text-[1.45rem]",
                      children: brandLabel,
                    },
                    void 0,
                    false,
                    {
                      fileName:
                        "[project]/components/molecules/home/SiteHeaderNav.tsx",
                      lineNumber: 125,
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
                  "[project]/components/molecules/home/SiteHeaderNav.tsx",
                lineNumber: 119,
                columnNumber: 7,
              },
              ("TURBOPACK compile-time value", void 0),
            ),
            /*#__PURE__*/ (0,
            __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$2$2e$6_$40$babel$2b$core$40$7$2e$2_b2b5bf9f887181a2984b81848e41da58$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__[
              "jsxDEV"
            ])(
              "div",
              {
                className:
                  "hidden min-w-0 items-center gap-6 xl:gap-8 2xl:gap-10 lg:flex",
                children: [
                  /*#__PURE__*/ (0,
                  __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$2$2e$6_$40$babel$2b$core$40$7$2e$2_b2b5bf9f887181a2984b81848e41da58$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__[
                    "jsxDEV"
                  ])(
                    "nav",
                    {
                      "aria-label": a11y.primaryNav,
                      className:
                        "flex min-w-0 items-center gap-4 xl:gap-6 2xl:gap-8",
                      children: [
                        headLinks.map((item) => renderNavLink(item)),
                        tailLinks.length > 0
                          ? /*#__PURE__*/ (0,
                            __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$2$2e$6_$40$babel$2b$core$40$7$2e$2_b2b5bf9f887181a2984b81848e41da58$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__[
                              "jsxDEV"
                            ])(
                              __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$popover$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__[
                                "Popover"
                              ],
                              {
                                open: moreOpen,
                                onOpenChange: setMoreOpen,
                                children: [
                                  /*#__PURE__*/ (0,
                                  __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$2$2e$6_$40$babel$2b$core$40$7$2e$2_b2b5bf9f887181a2984b81848e41da58$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__[
                                    "jsxDEV"
                                  ])(
                                    __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$popover$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__[
                                      "PopoverTrigger"
                                    ],
                                    {
                                      type: "button",
                                      "aria-label":
                                        moreMenuAriaLabel ?? moreLabel,
                                      "aria-expanded": moreOpen,
                                      className: (0,
                                      __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__[
                                        "cn"
                                      ])(
                                        getPrimaryNavLinkClassName(false),
                                        "inline-flex items-center gap-1 border-none bg-transparent p-0 font-[family-name:var(--font-family-sans)]",
                                      ),
                                      children: [
                                        moreLabel,
                                        /*#__PURE__*/ (0,
                                        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$2$2e$6_$40$babel$2b$core$40$7$2e$2_b2b5bf9f887181a2984b81848e41da58$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__[
                                          "jsxDEV"
                                        ])(
                                          __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$1$2e$14$2e$0_react$40$19$2e$2$2e$6$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chevron$2d$down$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ChevronDown$3e$__[
                                            "ChevronDown"
                                          ],
                                          {
                                            className:
                                              "size-4 shrink-0 opacity-80",
                                            "aria-hidden": true,
                                          },
                                          void 0,
                                          false,
                                          {
                                            fileName:
                                              "[project]/components/molecules/home/SiteHeaderNav.tsx",
                                            lineNumber: 145,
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
                                        "[project]/components/molecules/home/SiteHeaderNav.tsx",
                                      lineNumber: 135,
                                      columnNumber: 15,
                                    },
                                    ("TURBOPACK compile-time value", void 0),
                                  ),
                                  /*#__PURE__*/ (0,
                                  __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$2$2e$6_$40$babel$2b$core$40$7$2e$2_b2b5bf9f887181a2984b81848e41da58$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__[
                                    "jsxDEV"
                                  ])(
                                    __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$popover$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__[
                                      "PopoverContent"
                                    ],
                                    {
                                      align: "end",
                                      className: "w-56 p-2",
                                      children: /*#__PURE__*/ (0,
                                      __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$2$2e$6_$40$babel$2b$core$40$7$2e$2_b2b5bf9f887181a2984b81848e41da58$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__[
                                        "jsxDEV"
                                      ])(
                                        "div",
                                        {
                                          className: "flex flex-col gap-0.5",
                                          role: "menu",
                                          children: tailLinks.map((item) =>
                                            /*#__PURE__*/ (0,
                                            __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$2$2e$6_$40$babel$2b$core$40$7$2e$2_b2b5bf9f887181a2984b81848e41da58$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__[
                                              "jsxDEV"
                                            ])(
                                              __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$2$2e$6_$40$babel$2b$core$40$7$2e$2_b2b5bf9f887181a2984b81848e41da58$2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__[
                                                "default"
                                              ],
                                              {
                                                href: item.href,
                                                role: "menuitem",
                                                onClick: () => {
                                                  setMoreOpen(false);
                                                },
                                                className:
                                                  "rounded-md px-3 py-2 text-sm font-medium text-popover-foreground transition-colors hover:bg-accent hover:text-accent-foreground focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-brand-primary)]",
                                                children: item.label,
                                              },
                                              item.href,
                                              false,
                                              {
                                                fileName:
                                                  "[project]/components/molecules/home/SiteHeaderNav.tsx",
                                                lineNumber: 150,
                                                columnNumber: 21,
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
                                            "[project]/components/molecules/home/SiteHeaderNav.tsx",
                                          lineNumber: 148,
                                          columnNumber: 17,
                                        },
                                        ("TURBOPACK compile-time value",
                                        void 0),
                                      ),
                                    },
                                    void 0,
                                    false,
                                    {
                                      fileName:
                                        "[project]/components/molecules/home/SiteHeaderNav.tsx",
                                      lineNumber: 147,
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
                                  "[project]/components/molecules/home/SiteHeaderNav.tsx",
                                lineNumber: 134,
                                columnNumber: 13,
                              },
                              ("TURBOPACK compile-time value", void 0),
                            )
                          : null,
                      ],
                    },
                    void 0,
                    true,
                    {
                      fileName:
                        "[project]/components/molecules/home/SiteHeaderNav.tsx",
                      lineNumber: 131,
                      columnNumber: 9,
                    },
                    ("TURBOPACK compile-time value", void 0),
                  ),
                  /*#__PURE__*/ (0,
                  __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$2$2e$6_$40$babel$2b$core$40$7$2e$2_b2b5bf9f887181a2984b81848e41da58$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__[
                    "jsxDEV"
                  ])(
                    "div",
                    {
                      className: "flex shrink-0 items-center gap-3 xl:gap-4",
                      children: [
                        /*#__PURE__*/ (0,
                        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$2$2e$6_$40$babel$2b$core$40$7$2e$2_b2b5bf9f887181a2984b81848e41da58$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__[
                          "jsxDEV"
                        ])(
                          __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$molecules$2f$LanguageSwitcher$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__[
                            "LanguageSwitcher"
                          ],
                          {
                            currentLocale: locale,
                            tone: "inverse",
                            labels: {
                              navAriaLabel: language.navAriaLabel,
                              currentLanguagePrefix:
                                language.currentLanguagePrefix,
                              switchLanguagePrefix:
                                language.switchLanguagePrefix,
                            },
                          },
                          void 0,
                          false,
                          {
                            fileName:
                              "[project]/components/molecules/home/SiteHeaderNav.tsx",
                            lineNumber: 168,
                            columnNumber: 11,
                          },
                          ("TURBOPACK compile-time value", void 0),
                        ),
                        /*#__PURE__*/ (0,
                        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$2$2e$6_$40$babel$2b$core$40$7$2e$2_b2b5bf9f887181a2984b81848e41da58$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__[
                          "jsxDEV"
                        ])(
                          __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$2$2e$6_$40$babel$2b$core$40$7$2e$2_b2b5bf9f887181a2984b81848e41da58$2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__[
                            "default"
                          ],
                          {
                            href: contactHref,
                            "aria-label": a11y.contactCta,
                            className: (0,
                            __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__[
                              "cn"
                            ])(
                              (0,
                              __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$button$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__[
                                "buttonVariants"
                              ])({
                                variant: "default",
                                size: "lg",
                              }),
                              "h-10 shrink-0 rounded-md border-0 bg-[var(--color-brand-primary)] px-4 text-[13px] font-normal text-[var(--color-text-primary)] shadow-none hover:bg-[var(--color-brand-accent)] focus-visible:ring-[var(--color-text-primary)] xl:px-6",
                            ),
                            children: contactLabel,
                          },
                          void 0,
                          false,
                          {
                            fileName:
                              "[project]/components/molecules/home/SiteHeaderNav.tsx",
                            lineNumber: 177,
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
                        "[project]/components/molecules/home/SiteHeaderNav.tsx",
                      lineNumber: 167,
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
                  "[project]/components/molecules/home/SiteHeaderNav.tsx",
                lineNumber: 130,
                columnNumber: 7,
              },
              ("TURBOPACK compile-time value", void 0),
            ),
            /*#__PURE__*/ (0,
            __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$2$2e$6_$40$babel$2b$core$40$7$2e$2_b2b5bf9f887181a2984b81848e41da58$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__[
              "jsxDEV"
            ])(
              "div",
              {
                className: "flex shrink-0 items-center gap-2 lg:hidden",
                children: [
                  /*#__PURE__*/ (0,
                  __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$2$2e$6_$40$babel$2b$core$40$7$2e$2_b2b5bf9f887181a2984b81848e41da58$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__[
                    "jsxDEV"
                  ])(
                    __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$molecules$2f$LanguageSwitcher$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__[
                      "LanguageSwitcher"
                    ],
                    {
                      currentLocale: locale,
                      tone: "inverse",
                      labels: {
                        navAriaLabel: language.navAriaLabel,
                        currentLanguagePrefix: language.currentLanguagePrefix,
                        switchLanguagePrefix: language.switchLanguagePrefix,
                      },
                    },
                    void 0,
                    false,
                    {
                      fileName:
                        "[project]/components/molecules/home/SiteHeaderNav.tsx",
                      lineNumber: 191,
                      columnNumber: 9,
                    },
                    ("TURBOPACK compile-time value", void 0),
                  ),
                  /*#__PURE__*/ (0,
                  __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$2$2e$6_$40$babel$2b$core$40$7$2e$2_b2b5bf9f887181a2984b81848e41da58$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__[
                    "jsxDEV"
                  ])(
                    __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$sheet$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__[
                      "Sheet"
                    ],
                    {
                      open: open,
                      onOpenChange: setOpen,
                      children: [
                        /*#__PURE__*/ (0,
                        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$2$2e$6_$40$babel$2b$core$40$7$2e$2_b2b5bf9f887181a2984b81848e41da58$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__[
                          "jsxDEV"
                        ])(
                          __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$sheet$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__[
                            "SheetTrigger"
                          ],
                          {
                            "aria-label": a11y.openMenu,
                            className: (0,
                            __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__[
                              "cn"
                            ])(
                              (0,
                              __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$button$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__[
                                "buttonVariants"
                              ])({
                                variant: "ghost",
                                size: "icon",
                              }),
                              "text-[var(--color-text-primary)] hover:bg-[var(--color-surface-glass)]",
                            ),
                            children: /*#__PURE__*/ (0,
                            __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$2$2e$6_$40$babel$2b$core$40$7$2e$2_b2b5bf9f887181a2984b81848e41da58$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__[
                              "jsxDEV"
                            ])(
                              __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$1$2e$14$2e$0_react$40$19$2e$2$2e$6$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$menu$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Menu$3e$__[
                                "Menu"
                              ],
                              {
                                className: "size-6",
                                "aria-hidden": true,
                              },
                              void 0,
                              false,
                              {
                                fileName:
                                  "[project]/components/molecules/home/SiteHeaderNav.tsx",
                                lineNumber: 208,
                                columnNumber: 13,
                              },
                              ("TURBOPACK compile-time value", void 0),
                            ),
                          },
                          void 0,
                          false,
                          {
                            fileName:
                              "[project]/components/molecules/home/SiteHeaderNav.tsx",
                            lineNumber: 201,
                            columnNumber: 11,
                          },
                          ("TURBOPACK compile-time value", void 0),
                        ),
                        /*#__PURE__*/ (0,
                        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$2$2e$6_$40$babel$2b$core$40$7$2e$2_b2b5bf9f887181a2984b81848e41da58$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__[
                          "jsxDEV"
                        ])(
                          __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$sheet$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__[
                            "SheetContent"
                          ],
                          {
                            side: "right",
                            className:
                              "border-[var(--color-border)] bg-[var(--color-background-surface)] text-[var(--color-text-primary)]",
                            children: [
                              /*#__PURE__*/ (0,
                              __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$2$2e$6_$40$babel$2b$core$40$7$2e$2_b2b5bf9f887181a2984b81848e41da58$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__[
                                "jsxDEV"
                              ])(
                                __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$sheet$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__[
                                  "SheetHeader"
                                ],
                                {
                                  children: /*#__PURE__*/ (0,
                                  __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$2$2e$6_$40$babel$2b$core$40$7$2e$2_b2b5bf9f887181a2984b81848e41da58$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__[
                                    "jsxDEV"
                                  ])(
                                    __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$sheet$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__[
                                      "SheetTitle"
                                    ],
                                    {
                                      className:
                                        "flex items-center gap-2 text-[var(--color-text-primary)]",
                                      children: [
                                        brandMark
                                          ? /*#__PURE__*/ (0,
                                            __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$2$2e$6_$40$babel$2b$core$40$7$2e$2_b2b5bf9f887181a2984b81848e41da58$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__[
                                              "jsxDEV"
                                            ])(
                                              "span",
                                              {
                                                className:
                                                  "flex shrink-0 items-center",
                                                children: brandMark,
                                              },
                                              void 0,
                                              false,
                                              {
                                                fileName:
                                                  "[project]/components/molecules/home/SiteHeaderNav.tsx",
                                                lineNumber: 216,
                                                columnNumber: 30,
                                              },
                                              ("TURBOPACK compile-time value",
                                              void 0),
                                            )
                                          : null,
                                        /*#__PURE__*/ (0,
                                        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$2$2e$6_$40$babel$2b$core$40$7$2e$2_b2b5bf9f887181a2984b81848e41da58$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__[
                                          "jsxDEV"
                                        ])(
                                          "span",
                                          {
                                            children: brandLabel,
                                          },
                                          void 0,
                                          false,
                                          {
                                            fileName:
                                              "[project]/components/molecules/home/SiteHeaderNav.tsx",
                                            lineNumber: 217,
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
                                        "[project]/components/molecules/home/SiteHeaderNav.tsx",
                                      lineNumber: 215,
                                      columnNumber: 15,
                                    },
                                    ("TURBOPACK compile-time value", void 0),
                                  ),
                                },
                                void 0,
                                false,
                                {
                                  fileName:
                                    "[project]/components/molecules/home/SiteHeaderNav.tsx",
                                  lineNumber: 214,
                                  columnNumber: 13,
                                },
                                ("TURBOPACK compile-time value", void 0),
                              ),
                              /*#__PURE__*/ (0,
                              __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$2$2e$6_$40$babel$2b$core$40$7$2e$2_b2b5bf9f887181a2984b81848e41da58$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__[
                                "jsxDEV"
                              ])(
                                "nav",
                                {
                                  "aria-label": a11y.primaryNav,
                                  className: "flex flex-col gap-2 px-4 pb-6",
                                  children: [
                                    links.map((item) => {
                                      const active = (0,
                                      __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$home$2d$nav$2d$active$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__[
                                        "isHomeNavLinkActive"
                                      ])({
                                        href: item.href,
                                        locale,
                                        pathname,
                                        hash,
                                      });
                                      return /*#__PURE__*/ (0,
                                      __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$2$2e$6_$40$babel$2b$core$40$7$2e$2_b2b5bf9f887181a2984b81848e41da58$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__[
                                        "jsxDEV"
                                      ])(
                                        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$2$2e$6_$40$babel$2b$core$40$7$2e$2_b2b5bf9f887181a2984b81848e41da58$2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__[
                                          "default"
                                        ],
                                        {
                                          href: item.href,
                                          onClick: handleNavigate,
                                          "aria-current": active
                                            ? "page"
                                            : undefined,
                                          className: (0,
                                          __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__[
                                            "cn"
                                          ])(
                                            "rounded-md px-3 py-2 text-base transition-colors hover:bg-[var(--color-surface-glass)]",
                                            getPrimaryNavLinkClassName(active),
                                            "after:bottom-1",
                                          ),
                                          children: item.label,
                                        },
                                        item.href,
                                        false,
                                        {
                                          fileName:
                                            "[project]/components/molecules/home/SiteHeaderNav.tsx",
                                          lineNumber: 224,
                                          columnNumber: 19,
                                        },
                                        ("TURBOPACK compile-time value",
                                        void 0),
                                      );
                                    }),
                                    /*#__PURE__*/ (0,
                                    __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$2$2e$6_$40$babel$2b$core$40$7$2e$2_b2b5bf9f887181a2984b81848e41da58$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__[
                                      "jsxDEV"
                                    ])(
                                      __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$2$2e$6_$40$babel$2b$core$40$7$2e$2_b2b5bf9f887181a2984b81848e41da58$2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__[
                                        "default"
                                      ],
                                      {
                                        href: contactHref,
                                        onClick: handleNavigate,
                                        className: (0,
                                        __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__[
                                          "cn"
                                        ])(
                                          (0,
                                          __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$button$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__[
                                            "buttonVariants"
                                          ])({
                                            variant: "default",
                                            size: "default",
                                          }),
                                          "mt-2 justify-center rounded-md border-0 bg-[var(--color-brand-primary)] text-[13px] text-[var(--color-text-primary)] hover:bg-[var(--color-brand-accent)]",
                                        ),
                                        children: contactLabel,
                                      },
                                      void 0,
                                      false,
                                      {
                                        fileName:
                                          "[project]/components/molecules/home/SiteHeaderNav.tsx",
                                        lineNumber: 239,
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
                                    "[project]/components/molecules/home/SiteHeaderNav.tsx",
                                  lineNumber: 220,
                                  columnNumber: 13,
                                },
                                ("TURBOPACK compile-time value", void 0),
                              ),
                              /*#__PURE__*/ (0,
                              __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$2$2e$6_$40$babel$2b$core$40$7$2e$2_b2b5bf9f887181a2984b81848e41da58$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__[
                                "jsxDEV"
                              ])(
                                "p",
                                {
                                  className: "sr-only",
                                  children: a11y.closeMenu,
                                },
                                void 0,
                                false,
                                {
                                  fileName:
                                    "[project]/components/molecules/home/SiteHeaderNav.tsx",
                                  lineNumber: 250,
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
                              "[project]/components/molecules/home/SiteHeaderNav.tsx",
                            lineNumber: 210,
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
                        "[project]/components/molecules/home/SiteHeaderNav.tsx",
                      lineNumber: 200,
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
                  "[project]/components/molecules/home/SiteHeaderNav.tsx",
                lineNumber: 190,
                columnNumber: 7,
              },
              ("TURBOPACK compile-time value", void 0),
            ),
          ],
        },
        void 0,
        true,
        {
          fileName: "[project]/components/molecules/home/SiteHeaderNav.tsx",
          lineNumber: 118,
          columnNumber: 5,
        },
        ("TURBOPACK compile-time value", void 0),
      );
    };
    _s(SiteHeaderNav, "4plbFNpWgATVj907dLThKTN7wk8=", false, function () {
      return [
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$2$2e$6_$40$babel$2b$core$40$7$2e$2_b2b5bf9f887181a2984b81848e41da58$2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__[
          "usePathname"
        ],
      ];
    });
    _c = SiteHeaderNav;
    var _c;
    __turbopack_context__.k.register(_c, "SiteHeaderNav");
    if (
      typeof globalThis.$RefreshHelpers$ === "object" &&
      globalThis.$RefreshHelpers !== null
    ) {
      __turbopack_context__.k.registerExports(
        __turbopack_context__.m,
        globalThis.$RefreshHelpers$,
      );
    }
  },
  "[project]/constants/home-nav-cable.ts [app-client] (ecmascript)",
  (__turbopack_context__) => {
    "use strict";

    /** Desktop nav link id for measuring the About → hero cable (unique; do not duplicate in mobile menu). */ __turbopack_context__.s(
      [
        "HOME_HERO_CABLE_ANCHOR_ID",
        () => HOME_HERO_CABLE_ANCHOR_ID,
        "HOME_NAV_CONTROLLER_CABLE_LINK_ID",
        () => HOME_NAV_CONTROLLER_CABLE_LINK_ID,
      ],
    );
    const HOME_NAV_CONTROLLER_CABLE_LINK_ID = "home-nav-controller-cable";
    const HOME_HERO_CABLE_ANCHOR_ID = "home-hero-cable-anchor";
    if (
      typeof globalThis.$RefreshHelpers$ === "object" &&
      globalThis.$RefreshHelpers !== null
    ) {
      __turbopack_context__.k.registerExports(
        __turbopack_context__.m,
        globalThis.$RefreshHelpers$,
      );
    }
  },
  "[project]/components/molecules/home/HomeNavToControllerCable.tsx [app-client] (ecmascript)",
  (__turbopack_context__) => {
    "use strict";

    __turbopack_context__.s([
      "HomeNavToControllerCable",
      () => HomeNavToControllerCable,
    ]);
    var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$2$2e$6_$40$babel$2b$core$40$7$2e$2_b2b5bf9f887181a2984b81848e41da58$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ =
      __turbopack_context__.i(
        "[project]/node_modules/.pnpm/next@16.2.6_@babel+core@7.2_b2b5bf9f887181a2984b81848e41da58/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)",
      );
    var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$2$2e$6_$40$babel$2b$core$40$7$2e$2_b2b5bf9f887181a2984b81848e41da58$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ =
      __turbopack_context__.i(
        "[project]/node_modules/.pnpm/next@16.2.6_@babel+core@7.2_b2b5bf9f887181a2984b81848e41da58/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)",
      );
    var __TURBOPACK__imported__module__$5b$project$5d2f$constants$2f$home$2d$nav$2d$cable$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ =
      __turbopack_context__.i(
        "[project]/constants/home-nav-cable.ts [app-client] (ecmascript)",
      );
    var _s = __turbopack_context__.k.signature();
    ("use client");
    const LG_MIN = "(min-width: 1024px)";
    const HomeNavToControllerCable = () => {
      _s();
      const [pathD, setPathD] = (0,
      __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$2$2e$6_$40$babel$2b$core$40$7$2e$2_b2b5bf9f887181a2984b81848e41da58$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__[
        "useState"
      ])(null);
      const updatePath = (0,
      __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$2$2e$6_$40$babel$2b$core$40$7$2e$2_b2b5bf9f887181a2984b81848e41da58$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__[
        "useCallback"
      ])(
        {
          "HomeNavToControllerCable.useCallback[updatePath]": () => {
            if (("TURBOPACK compile-time falsy", 0)) //TURBOPACK unreachable
            ;
            if (!window.matchMedia(LG_MIN).matches) {
              setPathD(null);
              return;
            }
            const navEl = document.getElementById(
              __TURBOPACK__imported__module__$5b$project$5d2f$constants$2f$home$2d$nav$2d$cable$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__[
                "HOME_NAV_CONTROLLER_CABLE_LINK_ID"
              ],
            );
            const anchorEl = document.getElementById(
              __TURBOPACK__imported__module__$5b$project$5d2f$constants$2f$home$2d$nav$2d$cable$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__[
                "HOME_HERO_CABLE_ANCHOR_ID"
              ],
            );
            if (!navEl || !anchorEl) {
              setPathD(null);
              return;
            }
            const n = navEl.getBoundingClientRect();
            const a = anchorEl.getBoundingClientRect();
            /** Cable runs from the controller upward into the navbar (Figma composition). */ const sx =
              a.left + a.width / 2;
            const sy = a.top;
            const ex = n.left + n.width / 2;
            const ey = n.bottom;
            const midY = (sy + ey) / 2;
            const c1x = sx;
            const c1y = midY - 72;
            const c2x = ex + (sx - ex) * 0.18;
            const c2y = midY + 8;
            setPathD(`M ${sx} ${sy} C ${c1x} ${c1y} ${c2x} ${c2y} ${ex} ${ey}`);
          },
        }["HomeNavToControllerCable.useCallback[updatePath]"],
        [],
      );
      (0,
      __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$2$2e$6_$40$babel$2b$core$40$7$2e$2_b2b5bf9f887181a2984b81848e41da58$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__[
        "useLayoutEffect"
      ])(
        {
          "HomeNavToControllerCable.useLayoutEffect": () => {
            updatePath();
            const onFrame = {
              "HomeNavToControllerCable.useLayoutEffect.onFrame": () => {
                requestAnimationFrame(updatePath);
              },
            }["HomeNavToControllerCable.useLayoutEffect.onFrame"];
            window.addEventListener("resize", onFrame);
            window.addEventListener("scroll", onFrame, {
              passive: true,
            });
            window.addEventListener("hashchange", onFrame);
            const mq = window.matchMedia(LG_MIN);
            mq.addEventListener("change", onFrame);
            const ro = new ResizeObserver(onFrame);
            ro.observe(document.documentElement);
            const navEl = document.getElementById(
              __TURBOPACK__imported__module__$5b$project$5d2f$constants$2f$home$2d$nav$2d$cable$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__[
                "HOME_NAV_CONTROLLER_CABLE_LINK_ID"
              ],
            );
            const anchorEl = document.getElementById(
              __TURBOPACK__imported__module__$5b$project$5d2f$constants$2f$home$2d$nav$2d$cable$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__[
                "HOME_HERO_CABLE_ANCHOR_ID"
              ],
            );
            if (navEl) {
              ro.observe(navEl);
            }
            if (anchorEl) {
              ro.observe(anchorEl);
            }
            return {
              "HomeNavToControllerCable.useLayoutEffect": () => {
                window.removeEventListener("resize", onFrame);
                window.removeEventListener("scroll", onFrame);
                window.removeEventListener("hashchange", onFrame);
                mq.removeEventListener("change", onFrame);
                ro.disconnect();
              },
            }["HomeNavToControllerCable.useLayoutEffect"];
          },
        }["HomeNavToControllerCable.useLayoutEffect"],
        [updatePath],
      );
      if (!pathD) {
        return null;
      }
      return /*#__PURE__*/ (0,
      __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$2$2e$6_$40$babel$2b$core$40$7$2e$2_b2b5bf9f887181a2984b81848e41da58$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__[
        "jsxDEV"
      ])(
        "svg",
        {
          "aria-hidden": true,
          className:
            "pointer-events-none fixed inset-0 z-25 h-full w-full overflow-visible",
          role: "presentation",
          children: /*#__PURE__*/ (0,
          __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$2$2e$6_$40$babel$2b$core$40$7$2e$2_b2b5bf9f887181a2984b81848e41da58$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__[
            "jsxDEV"
          ])(
            "path",
            {
              d: pathD,
              fill: "none",
              stroke: "var(--color-text-primary)",
              strokeWidth: 2.75,
              strokeLinecap: "round",
              strokeLinejoin: "round",
              opacity: 0.88,
            },
            void 0,
            false,
            {
              fileName:
                "[project]/components/molecules/home/HomeNavToControllerCable.tsx",
              lineNumber: 83,
              columnNumber: 7,
            },
            ("TURBOPACK compile-time value", void 0),
          ),
        },
        void 0,
        false,
        {
          fileName:
            "[project]/components/molecules/home/HomeNavToControllerCable.tsx",
          lineNumber: 78,
          columnNumber: 5,
        },
        ("TURBOPACK compile-time value", void 0),
      );
    };
    _s(HomeNavToControllerCable, "zlm0/dQg2OFFQQeK0wlEaOjRSXc=");
    _c = HomeNavToControllerCable;
    var _c;
    __turbopack_context__.k.register(_c, "HomeNavToControllerCable");
    if (
      typeof globalThis.$RefreshHelpers$ === "object" &&
      globalThis.$RefreshHelpers !== null
    ) {
      __turbopack_context__.k.registerExports(
        __turbopack_context__.m,
        globalThis.$RefreshHelpers$,
      );
    }
  },
  "[project]/components/ui/native-select.tsx [app-client] (ecmascript)",
  (__turbopack_context__) => {
    "use strict";

    __turbopack_context__.s([
      "NativeSelect",
      () => NativeSelect,
      "NativeSelectOptGroup",
      () => NativeSelectOptGroup,
      "NativeSelectOption",
      () => NativeSelectOption,
    ]);
    var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$2$2e$6_$40$babel$2b$core$40$7$2e$2_b2b5bf9f887181a2984b81848e41da58$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ =
      __turbopack_context__.i(
        "[project]/node_modules/.pnpm/next@16.2.6_@babel+core@7.2_b2b5bf9f887181a2984b81848e41da58/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)",
      );
    var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ =
      __turbopack_context__.i(
        "[project]/lib/utils.ts [app-client] (ecmascript)",
      );
    var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$1$2e$14$2e$0_react$40$19$2e$2$2e$6$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chevron$2d$down$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ChevronDownIcon$3e$__ =
      __turbopack_context__.i(
        "[project]/node_modules/.pnpm/lucide-react@1.14.0_react@19.2.6/node_modules/lucide-react/dist/esm/icons/chevron-down.mjs [app-client] (ecmascript) <export default as ChevronDownIcon>",
      );
    function NativeSelect({ className, size = "default", ...props }) {
      return /*#__PURE__*/ (0,
      __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$2$2e$6_$40$babel$2b$core$40$7$2e$2_b2b5bf9f887181a2984b81848e41da58$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__[
        "jsxDEV"
      ])(
        "div",
        {
          className: (0,
          __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__[
            "cn"
          ])(
            "group/native-select relative w-fit has-[select:disabled]:opacity-50",
            className,
          ),
          "data-slot": "native-select-wrapper",
          "data-size": size,
          children: [
            /*#__PURE__*/ (0,
            __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$2$2e$6_$40$babel$2b$core$40$7$2e$2_b2b5bf9f887181a2984b81848e41da58$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__[
              "jsxDEV"
            ])(
              "select",
              {
                "data-slot": "native-select",
                "data-size": size,
                className:
                  "h-8 w-full min-w-0 appearance-none rounded-lg border border-input bg-transparent py-1 pr-8 pl-2.5 text-sm transition-colors outline-none select-none selection:bg-primary selection:text-primary-foreground placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 disabled:pointer-events-none disabled:cursor-not-allowed aria-invalid:border-destructive aria-invalid:ring-3 aria-invalid:ring-destructive/20 data-[size=sm]:h-7 data-[size=sm]:rounded-[min(var(--radius-md),10px)] data-[size=sm]:py-0.5 dark:bg-input/30 dark:hover:bg-input/50 dark:aria-invalid:border-destructive/50 dark:aria-invalid:ring-destructive/40",
                ...props,
              },
              void 0,
              false,
              {
                fileName: "[project]/components/ui/native-select.tsx",
                lineNumber: 24,
                columnNumber: 7,
              },
              this,
            ),
            /*#__PURE__*/ (0,
            __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$2$2e$6_$40$babel$2b$core$40$7$2e$2_b2b5bf9f887181a2984b81848e41da58$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__[
              "jsxDEV"
            ])(
              __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$1$2e$14$2e$0_react$40$19$2e$2$2e$6$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chevron$2d$down$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ChevronDownIcon$3e$__[
                "ChevronDownIcon"
              ],
              {
                className:
                  "pointer-events-none absolute top-1/2 right-2.5 size-4 -translate-y-1/2 text-muted-foreground select-none",
                "aria-hidden": "true",
                "data-slot": "native-select-icon",
              },
              void 0,
              false,
              {
                fileName: "[project]/components/ui/native-select.tsx",
                lineNumber: 30,
                columnNumber: 7,
              },
              this,
            ),
          ],
        },
        void 0,
        true,
        {
          fileName: "[project]/components/ui/native-select.tsx",
          lineNumber: 16,
          columnNumber: 5,
        },
        this,
      );
    }
    _c = NativeSelect;
    function NativeSelectOption({ ...props }) {
      return /*#__PURE__*/ (0,
      __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$2$2e$6_$40$babel$2b$core$40$7$2e$2_b2b5bf9f887181a2984b81848e41da58$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__[
        "jsxDEV"
      ])(
        "option",
        {
          "data-slot": "native-select-option",
          ...props,
        },
        void 0,
        false,
        {
          fileName: "[project]/components/ui/native-select.tsx",
          lineNumber: 40,
          columnNumber: 10,
        },
        this,
      );
    }
    _c1 = NativeSelectOption;
    function NativeSelectOptGroup({ className, ...props }) {
      return /*#__PURE__*/ (0,
      __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$2$2e$6_$40$babel$2b$core$40$7$2e$2_b2b5bf9f887181a2984b81848e41da58$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__[
        "jsxDEV"
      ])(
        "optgroup",
        {
          "data-slot": "native-select-optgroup",
          className: (0,
          __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__[
            "cn"
          ])(className),
          ...props,
        },
        void 0,
        false,
        {
          fileName: "[project]/components/ui/native-select.tsx",
          lineNumber: 48,
          columnNumber: 5,
        },
        this,
      );
    }
    _c2 = NativeSelectOptGroup;
    var _c, _c1, _c2;
    __turbopack_context__.k.register(_c, "NativeSelect");
    __turbopack_context__.k.register(_c1, "NativeSelectOption");
    __turbopack_context__.k.register(_c2, "NativeSelectOptGroup");
    if (
      typeof globalThis.$RefreshHelpers$ === "object" &&
      globalThis.$RefreshHelpers !== null
    ) {
      __turbopack_context__.k.registerExports(
        __turbopack_context__.m,
        globalThis.$RefreshHelpers$,
      );
    }
  },
  "[project]/lib/rawg/new-releases-filters.ts [app-client] (ecmascript)",
  (__turbopack_context__) => {
    "use strict";

    __turbopack_context__.s([
      "DEFAULT_NEW_RELEASES_FILTER",
      () => DEFAULT_NEW_RELEASES_FILTER,
      "NEW_RELEASES_FILTER_VALUES",
      () => NEW_RELEASES_FILTER_VALUES,
      "buildRawgQueryForNewReleasesFilter",
      () => buildRawgQueryForNewReleasesFilter,
      "parseGenreIdParam",
      () => parseGenreIdParam,
      "parseNewReleasesFilter",
      () => parseNewReleasesFilter,
    ]);
    const NEW_RELEASES_FILTER_VALUES = [
      "last30",
      "trending",
      "upcoming",
      "popular",
      "added",
      "genres",
    ];
    const DEFAULT_NEW_RELEASES_FILTER = "popular";
    const parseNewReleasesFilter = (value) => {
      const raw = Array.isArray(value) ? value[0] : value;
      if (!raw) {
        return DEFAULT_NEW_RELEASES_FILTER;
      }
      if (NEW_RELEASES_FILTER_VALUES.includes(raw)) {
        return raw;
      }
      return DEFAULT_NEW_RELEASES_FILTER;
    };
    const parseGenreIdParam = (value) => {
      const raw = Array.isArray(value) ? value[0] : value;
      if (!raw) {
        return undefined;
      }
      const parsed = Number.parseInt(raw, 10);
      if (!Number.isFinite(parsed) || parsed <= 0) {
        return undefined;
      }
      return parsed;
    };
    const formatIsoDate = (d) => d.toISOString().slice(0, 10);
    const buildRawgQueryForNewReleasesFilter = (params) => {
      const today = new Date();
      const end = formatIsoDate(today);
      const startLast30 = new Date(today);
      startLast30.setUTCDate(startLast30.getUTCDate() - 30);
      const startLast30Iso = formatIsoDate(startLast30);
      const tomorrow = new Date(today);
      tomorrow.setUTCDate(tomorrow.getUTCDate() + 1);
      const tomorrowIso = formatIsoDate(tomorrow);
      const farFuture = "2035-12-31";
      if (params.filter === "last30") {
        return {
          pageSize: 12,
          ordering: "-released",
          dates: `${startLast30Iso},${end}`,
        };
      }
      if (params.filter === "trending") {
        return {
          pageSize: 12,
          ordering: "-added",
        };
      }
      if (params.filter === "upcoming") {
        return {
          pageSize: 12,
          ordering: "released",
          dates: `${tomorrowIso},${farFuture}`,
        };
      }
      if (params.filter === "popular") {
        return {
          pageSize: 12,
          ordering: "-rating",
        };
      }
      if (params.filter === "added") {
        return {
          pageSize: 12,
          ordering: "-added",
        };
      }
      if (params.filter === "genres") {
        const genre = params.genreId ? String(params.genreId) : undefined;
        return {
          pageSize: 12,
          ordering: "-rating",
          ...(genre
            ? {
                genres: genre,
              }
            : {}),
        };
      }
      return {
        pageSize: 12,
        ordering: "-rating",
      };
    };
    if (
      typeof globalThis.$RefreshHelpers$ === "object" &&
      globalThis.$RefreshHelpers !== null
    ) {
      __turbopack_context__.k.registerExports(
        __turbopack_context__.m,
        globalThis.$RefreshHelpers$,
      );
    }
  },
  "[project]/components/molecules/home/HomeNewReleasesFilterBar.tsx [app-client] (ecmascript)",
  (__turbopack_context__) => {
    "use strict";

    __turbopack_context__.s([
      "HomeNewReleasesFilterBar",
      () => HomeNewReleasesFilterBar,
    ]);
    var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$2$2e$6_$40$babel$2b$core$40$7$2e$2_b2b5bf9f887181a2984b81848e41da58$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ =
      __turbopack_context__.i(
        "[project]/node_modules/.pnpm/next@16.2.6_@babel+core@7.2_b2b5bf9f887181a2984b81848e41da58/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)",
      );
    var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$2$2e$6_$40$babel$2b$core$40$7$2e$2_b2b5bf9f887181a2984b81848e41da58$2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ =
      __turbopack_context__.i(
        "[project]/node_modules/.pnpm/next@16.2.6_@babel+core@7.2_b2b5bf9f887181a2984b81848e41da58/node_modules/next/navigation.js [app-client] (ecmascript)",
      );
    var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$2$2e$6_$40$babel$2b$core$40$7$2e$2_b2b5bf9f887181a2984b81848e41da58$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ =
      __turbopack_context__.i(
        "[project]/node_modules/.pnpm/next@16.2.6_@babel+core@7.2_b2b5bf9f887181a2984b81848e41da58/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)",
      );
    var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$native$2d$select$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ =
      __turbopack_context__.i(
        "[project]/components/ui/native-select.tsx [app-client] (ecmascript)",
      );
    var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$rawg$2f$new$2d$releases$2d$filters$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ =
      __turbopack_context__.i(
        "[project]/lib/rawg/new-releases-filters.ts [app-client] (ecmascript)",
      );
    var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ =
      __turbopack_context__.i(
        "[project]/lib/utils.ts [app-client] (ecmascript)",
      );
    var _s = __turbopack_context__.k.signature();
    ("use client");
    const HomeNewReleasesFilterBar = ({
      locale,
      genres,
      copy,
      currentFilter,
      currentGenreId,
      className,
    }) => {
      _s();
      const router = (0,
      __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$2$2e$6_$40$babel$2b$core$40$7$2e$2_b2b5bf9f887181a2984b81848e41da58$2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__[
        "useRouter"
      ])();
      const searchParams = (0,
      __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$2$2e$6_$40$babel$2b$core$40$7$2e$2_b2b5bf9f887181a2984b81848e41da58$2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__[
        "useSearchParams"
      ])();
      const [pending, startTransition] = (0,
      __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$2$2e$6_$40$babel$2b$core$40$7$2e$2_b2b5bf9f887181a2984b81848e41da58$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__[
        "useTransition"
      ])();
      const basePath = (0,
      __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$2$2e$6_$40$babel$2b$core$40$7$2e$2_b2b5bf9f887181a2984b81848e41da58$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__[
        "useMemo"
      ])(
        {
          "HomeNewReleasesFilterBar.useMemo[basePath]": () => `/${locale}`,
        }["HomeNewReleasesFilterBar.useMemo[basePath]"],
        [locale],
      );
      const handlePushQuery = (0,
      __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$2$2e$6_$40$babel$2b$core$40$7$2e$2_b2b5bf9f887181a2984b81848e41da58$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__[
        "useCallback"
      ])(
        {
          "HomeNewReleasesFilterBar.useCallback[handlePushQuery]": (next) => {
            const qs = next.toString();
            const href = qs.length > 0 ? `${basePath}?${qs}` : basePath;
            startTransition(
              {
                "HomeNewReleasesFilterBar.useCallback[handlePushQuery]": () => {
                  router.push(href, {
                    scroll: false,
                  });
                },
              }["HomeNewReleasesFilterBar.useCallback[handlePushQuery]"],
            );
          },
        }["HomeNewReleasesFilterBar.useCallback[handlePushQuery]"],
        [basePath, router],
      );
      const handleFilterChange = (0,
      __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$2$2e$6_$40$babel$2b$core$40$7$2e$2_b2b5bf9f887181a2984b81848e41da58$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__[
        "useCallback"
      ])(
        {
          "HomeNewReleasesFilterBar.useCallback[handleFilterChange]": (
            value,
          ) => {
            const next = new URLSearchParams(searchParams.toString());
            next.set("releases", value);
            if (value !== "genres") {
              next.delete("genre");
            }
            handlePushQuery(next);
          },
        }["HomeNewReleasesFilterBar.useCallback[handleFilterChange]"],
        [handlePushQuery, searchParams],
      );
      const handleGenreChange = (0,
      __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$2$2e$6_$40$babel$2b$core$40$7$2e$2_b2b5bf9f887181a2984b81848e41da58$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__[
        "useCallback"
      ])(
        {
          "HomeNewReleasesFilterBar.useCallback[handleGenreChange]": (
            value,
          ) => {
            const next = new URLSearchParams(searchParams.toString());
            next.set("releases", "genres");
            if (value === "" || value === "all") {
              next.delete("genre");
            } else {
              next.set("genre", value);
            }
            handlePushQuery(next);
          },
        }["HomeNewReleasesFilterBar.useCallback[handleGenreChange]"],
        [handlePushQuery, searchParams],
      );
      const showGenreSelect = currentFilter === "genres";
      return /*#__PURE__*/ (0,
      __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$2$2e$6_$40$babel$2b$core$40$7$2e$2_b2b5bf9f887181a2984b81848e41da58$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__[
        "jsxDEV"
      ])(
        "div",
        {
          className: (0,
          __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__[
            "cn"
          ])(
            "flex w-full flex-col gap-3 rounded-[20px] border border-[var(--color-border)]/35 bg-[var(--color-surface-glass)]/60 p-4 backdrop-blur-md transition-opacity sm:flex-row sm:flex-wrap sm:items-end sm:gap-4",
            pending ? "opacity-70" : "opacity-100",
            className,
          ),
          children: [
            /*#__PURE__*/ (0,
            __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$2$2e$6_$40$babel$2b$core$40$7$2e$2_b2b5bf9f887181a2984b81848e41da58$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__[
              "jsxDEV"
            ])(
              "label",
              {
                className:
                  "flex min-w-0 flex-1 flex-col gap-1.5 text-xs font-semibold uppercase tracking-wide text-[var(--color-text-muted)]",
                children: [
                  /*#__PURE__*/ (0,
                  __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$2$2e$6_$40$babel$2b$core$40$7$2e$2_b2b5bf9f887181a2984b81848e41da58$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__[
                    "jsxDEV"
                  ])(
                    "span",
                    {
                      children: copy.filterLabel,
                    },
                    void 0,
                    false,
                    {
                      fileName:
                        "[project]/components/molecules/home/HomeNewReleasesFilterBar.tsx",
                      lineNumber: 97,
                      columnNumber: 9,
                    },
                    ("TURBOPACK compile-time value", void 0),
                  ),
                  /*#__PURE__*/ (0,
                  __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$2$2e$6_$40$babel$2b$core$40$7$2e$2_b2b5bf9f887181a2984b81848e41da58$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__[
                    "jsxDEV"
                  ])(
                    __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$native$2d$select$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__[
                      "NativeSelect"
                    ],
                    {
                      "aria-label": copy.filterLabel,
                      value: currentFilter,
                      onChange: (e) => {
                        handleFilterChange(e.target.value);
                      },
                      className: "w-full min-w-[min(100%,220px)] sm:w-auto",
                      children:
                        __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$rawg$2f$new$2d$releases$2d$filters$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__[
                          "NEW_RELEASES_FILTER_VALUES"
                        ].map((key) =>
                          /*#__PURE__*/ (0,
                          __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$2$2e$6_$40$babel$2b$core$40$7$2e$2_b2b5bf9f887181a2984b81848e41da58$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__[
                            "jsxDEV"
                          ])(
                            __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$native$2d$select$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__[
                              "NativeSelectOption"
                            ],
                            {
                              value: key,
                              children: copy.options[key],
                            },
                            key,
                            false,
                            {
                              fileName:
                                "[project]/components/molecules/home/HomeNewReleasesFilterBar.tsx",
                              lineNumber: 107,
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
                        "[project]/components/molecules/home/HomeNewReleasesFilterBar.tsx",
                      lineNumber: 98,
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
                  "[project]/components/molecules/home/HomeNewReleasesFilterBar.tsx",
                lineNumber: 96,
                columnNumber: 7,
              },
              ("TURBOPACK compile-time value", void 0),
            ),
            showGenreSelect
              ? /*#__PURE__*/ (0,
                __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$2$2e$6_$40$babel$2b$core$40$7$2e$2_b2b5bf9f887181a2984b81848e41da58$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__[
                  "jsxDEV"
                ])(
                  "label",
                  {
                    className:
                      "flex min-w-0 flex-1 flex-col gap-1.5 text-xs font-semibold uppercase tracking-wide text-[var(--color-text-muted)]",
                    children: [
                      /*#__PURE__*/ (0,
                      __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$2$2e$6_$40$babel$2b$core$40$7$2e$2_b2b5bf9f887181a2984b81848e41da58$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__[
                        "jsxDEV"
                      ])(
                        "span",
                        {
                          children: copy.genreLabel,
                        },
                        void 0,
                        false,
                        {
                          fileName:
                            "[project]/components/molecules/home/HomeNewReleasesFilterBar.tsx",
                          lineNumber: 116,
                          columnNumber: 11,
                        },
                        ("TURBOPACK compile-time value", void 0),
                      ),
                      /*#__PURE__*/ (0,
                      __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$2$2e$6_$40$babel$2b$core$40$7$2e$2_b2b5bf9f887181a2984b81848e41da58$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__[
                        "jsxDEV"
                      ])(
                        __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$native$2d$select$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__[
                          "NativeSelect"
                        ],
                        {
                          "aria-label": copy.genreLabel,
                          value: currentGenreId ? String(currentGenreId) : "",
                          onChange: (e) => {
                            handleGenreChange(e.target.value);
                          },
                          className: "w-full min-w-[min(100%,220px)] sm:w-auto",
                          children: [
                            /*#__PURE__*/ (0,
                            __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$2$2e$6_$40$babel$2b$core$40$7$2e$2_b2b5bf9f887181a2984b81848e41da58$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__[
                              "jsxDEV"
                            ])(
                              __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$native$2d$select$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__[
                                "NativeSelectOption"
                              ],
                              {
                                value: "",
                                children: copy.allGenres,
                              },
                              void 0,
                              false,
                              {
                                fileName:
                                  "[project]/components/molecules/home/HomeNewReleasesFilterBar.tsx",
                                lineNumber: 125,
                                columnNumber: 13,
                              },
                              ("TURBOPACK compile-time value", void 0),
                            ),
                            genres.map((g) =>
                              /*#__PURE__*/ (0,
                              __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$2$2e$6_$40$babel$2b$core$40$7$2e$2_b2b5bf9f887181a2984b81848e41da58$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__[
                                "jsxDEV"
                              ])(
                                __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$native$2d$select$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__[
                                  "NativeSelectOption"
                                ],
                                {
                                  value: String(g.id),
                                  children: g.name,
                                },
                                g.id,
                                false,
                                {
                                  fileName:
                                    "[project]/components/molecules/home/HomeNewReleasesFilterBar.tsx",
                                  lineNumber: 127,
                                  columnNumber: 15,
                                },
                                ("TURBOPACK compile-time value", void 0),
                              ),
                            ),
                          ],
                        },
                        void 0,
                        true,
                        {
                          fileName:
                            "[project]/components/molecules/home/HomeNewReleasesFilterBar.tsx",
                          lineNumber: 117,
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
                      "[project]/components/molecules/home/HomeNewReleasesFilterBar.tsx",
                    lineNumber: 115,
                    columnNumber: 9,
                  },
                  ("TURBOPACK compile-time value", void 0),
                )
              : null,
          ],
        },
        void 0,
        true,
        {
          fileName:
            "[project]/components/molecules/home/HomeNewReleasesFilterBar.tsx",
          lineNumber: 89,
          columnNumber: 5,
        },
        ("TURBOPACK compile-time value", void 0),
      );
    };
    _s(
      HomeNewReleasesFilterBar,
      "fsrjI1hBbTgWc1TFkhFtzngYPKY=",
      false,
      function () {
        return [
          __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$2$2e$6_$40$babel$2b$core$40$7$2e$2_b2b5bf9f887181a2984b81848e41da58$2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__[
            "useRouter"
          ],
          __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$2$2e$6_$40$babel$2b$core$40$7$2e$2_b2b5bf9f887181a2984b81848e41da58$2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__[
            "useSearchParams"
          ],
          __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$2$2e$6_$40$babel$2b$core$40$7$2e$2_b2b5bf9f887181a2984b81848e41da58$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__[
            "useTransition"
          ],
        ];
      },
    );
    _c = HomeNewReleasesFilterBar;
    var _c;
    __turbopack_context__.k.register(_c, "HomeNewReleasesFilterBar");
    if (
      typeof globalThis.$RefreshHelpers$ === "object" &&
      globalThis.$RefreshHelpers !== null
    ) {
      __turbopack_context__.k.registerExports(
        __turbopack_context__.m,
        globalThis.$RefreshHelpers$,
      );
    }
  },
  "[project]/components/molecules/home/HomeNewsletterForm.tsx [app-client] (ecmascript)",
  (__turbopack_context__) => {
    "use strict";

    __turbopack_context__.s(["HomeNewsletterForm", () => HomeNewsletterForm]);
    var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$2$2e$6_$40$babel$2b$core$40$7$2e$2_b2b5bf9f887181a2984b81848e41da58$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ =
      __turbopack_context__.i(
        "[project]/node_modules/.pnpm/next@16.2.6_@babel+core@7.2_b2b5bf9f887181a2984b81848e41da58/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)",
      );
    var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$2$2e$6_$40$babel$2b$core$40$7$2e$2_b2b5bf9f887181a2984b81848e41da58$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ =
      __turbopack_context__.i(
        "[project]/node_modules/.pnpm/next@16.2.6_@babel+core@7.2_b2b5bf9f887181a2984b81848e41da58/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)",
      );
    var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$button$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ =
      __turbopack_context__.i(
        "[project]/components/ui/button.tsx [app-client] (ecmascript)",
      );
    var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ =
      __turbopack_context__.i(
        "[project]/lib/utils.ts [app-client] (ecmascript)",
      );
    var _s = __turbopack_context__.k.signature();
    ("use client");
    const HomeNewsletterForm = ({ copy, className }) => {
      _s();
      const [email, setEmail] = (0,
      __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$2$2e$6_$40$babel$2b$core$40$7$2e$2_b2b5bf9f887181a2984b81848e41da58$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__[
        "useState"
      ])("");
      const handleSubmit = (event) => {
        event.preventDefault();
      };
      return /*#__PURE__*/ (0,
      __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$2$2e$6_$40$babel$2b$core$40$7$2e$2_b2b5bf9f887181a2984b81848e41da58$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__[
        "jsxDEV"
      ])(
        "form",
        {
          "aria-label": copy.a11yForm,
          onSubmit: handleSubmit,
          className: (0,
          __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__[
            "cn"
          ])(
            "relative w-full min-w-0 max-w-[386px] lg:max-w-[420px]",
            className,
          ),
          children: /*#__PURE__*/ (0,
          __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$2$2e$6_$40$babel$2b$core$40$7$2e$2_b2b5bf9f887181a2984b81848e41da58$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__[
            "jsxDEV"
          ])(
            "div",
            {
              className:
                "relative flex h-12 w-full items-stretch overflow-hidden rounded-lg bg-[var(--color-text-primary)] shadow-inner ring-1 ring-white/10",
              children: [
                /*#__PURE__*/ (0,
                __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$2$2e$6_$40$babel$2b$core$40$7$2e$2_b2b5bf9f887181a2984b81848e41da58$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__[
                  "jsxDEV"
                ])(
                  "label",
                  {
                    htmlFor: "home-newsletter-email",
                    className: "sr-only",
                    children: copy.a11yEmail,
                  },
                  void 0,
                  false,
                  {
                    fileName:
                      "[project]/components/molecules/home/HomeNewsletterForm.tsx",
                    lineNumber: 35,
                    columnNumber: 9,
                  },
                  ("TURBOPACK compile-time value", void 0),
                ),
                /*#__PURE__*/ (0,
                __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$2$2e$6_$40$babel$2b$core$40$7$2e$2_b2b5bf9f887181a2984b81848e41da58$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__[
                  "jsxDEV"
                ])(
                  "input",
                  {
                    id: "home-newsletter-email",
                    type: "email",
                    name: "email",
                    autoComplete: "email",
                    value: email,
                    onChange: (event) => setEmail(event.target.value),
                    placeholder: copy.emailPlaceholder,
                    "aria-label": copy.a11yEmail,
                    className:
                      "min-w-0 flex-1 border-0 bg-transparent px-4 py-2 text-[0.8125rem] font-light text-[var(--color-text-inverse)] outline-none placeholder:text-[var(--color-text-muted)] focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[var(--color-brand-primary)]",
                  },
                  void 0,
                  false,
                  {
                    fileName:
                      "[project]/components/molecules/home/HomeNewsletterForm.tsx",
                    lineNumber: 38,
                    columnNumber: 9,
                  },
                  ("TURBOPACK compile-time value", void 0),
                ),
                /*#__PURE__*/ (0,
                __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$2$2e$6_$40$babel$2b$core$40$7$2e$2_b2b5bf9f887181a2984b81848e41da58$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__[
                  "jsxDEV"
                ])(
                  __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$button$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__[
                    "Button"
                  ],
                  {
                    type: "submit",
                    "aria-label": copy.a11ySubmit,
                    className:
                      "m-1 shrink-0 rounded-md bg-[var(--color-brand-deep)] px-4 text-[0.8125rem] font-normal text-[var(--color-text-primary)] shadow-none hover:bg-[var(--color-brand-primary)] focus-visible:ring-2 focus-visible:ring-[var(--color-text-primary)] sm:px-5",
                    children: copy.submit,
                  },
                  void 0,
                  false,
                  {
                    fileName:
                      "[project]/components/molecules/home/HomeNewsletterForm.tsx",
                    lineNumber: 49,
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
                "[project]/components/molecules/home/HomeNewsletterForm.tsx",
              lineNumber: 34,
              columnNumber: 7,
            },
            ("TURBOPACK compile-time value", void 0),
          ),
        },
        void 0,
        false,
        {
          fileName:
            "[project]/components/molecules/home/HomeNewsletterForm.tsx",
          lineNumber: 29,
          columnNumber: 5,
        },
        ("TURBOPACK compile-time value", void 0),
      );
    };
    _s(HomeNewsletterForm, "Pe1zWWKcsJK82m3WyFiCTurRPxo=");
    _c = HomeNewsletterForm;
    var _c;
    __turbopack_context__.k.register(_c, "HomeNewsletterForm");
    if (
      typeof globalThis.$RefreshHelpers$ === "object" &&
      globalThis.$RefreshHelpers !== null
    ) {
      __turbopack_context__.k.registerExports(
        __turbopack_context__.m,
        globalThis.$RefreshHelpers$,
      );
    }
  },
]);

//# sourceMappingURL=_05wzi0m._.js.map
