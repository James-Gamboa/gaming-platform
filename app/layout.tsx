import type { Metadata } from "next";
import { headers } from "next/headers";
import type { ReactNode } from "react";

import {
  defaultLocale,
  locales,
  LOCALE_REQUEST_HEADER,
  type Locale,
} from "@/lang/locales";

import "../styles/globals.css";
import { Geist } from "next/font/google";
import { Providers } from "@/components/providers";
import { cn } from "@/lib/utils";

const geist = Geist({ subsets: ["latin"], variable: "--font-sans" });

export const metadata: Metadata = {
  title: {
    default: "JamesXP — Gaming news & trends",
    template: "%s | JamesXP",
  },
  description:
    "JamesXP is James’ independent gaming news desk — headlines, RAWG charts, and esports energy.",
  icons: {
    icon: [{ url: "/icon.svg", type: "image/svg+xml" }],
    apple: [{ url: "/icon.svg", type: "image/svg+xml" }],
  },
};

const RootLayout = async ({ children }: { children: ReactNode }) => {
  const headersList = await headers();
  const localeHeader = headersList.get(LOCALE_REQUEST_HEADER);
  const htmlLang =
    localeHeader && locales.includes(localeHeader as Locale)
      ? localeHeader
      : defaultLocale;

  return (
    <html lang={htmlLang} className={cn("font-sans", geist.variable)}>
      <body>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
};

export default RootLayout;
