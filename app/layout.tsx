import type { Metadata } from "next";
import { headers } from "next/headers";
import type { ReactNode } from "react";

import {
  defaultLocale,
  LOCALE_REQUEST_HEADER,
  parseLocaleParam,
} from "@/lang/locales";
import { getSiteUrl } from "@/lib/site-url";
import enMessages from "@/lang/messages/en.json";

import "../styles/globals.css";
import { Bricolage_Grotesque, Geist, Geist_Mono } from "next/font/google";
import { Providers } from "@/components/providers";
import { cn } from "@/lib/utils";

const geist = Geist({ subsets: ["latin"], variable: "--font-sans" });
const bricolage = Bricolage_Grotesque({
  subsets: ["latin"],
  variable: "--font-display",
});
const geistMono = Geist_Mono({ subsets: ["latin"], variable: "--font-mono" });

export const metadata: Metadata = {
  metadataBase: getSiteUrl(),
  title: {
    default: "Home",
    template: "%s | Jamesplay",
  },
  description: enMessages.home.meta.description,
  applicationName: "Jamesplay",
};

const RootLayout = async ({ children }: { children: ReactNode }) => {
  const headersList = await headers();
  const localeHeader = headersList.get(LOCALE_REQUEST_HEADER);
  const htmlLang = parseLocaleParam(localeHeader ?? "") ?? defaultLocale;

  return (
    <html
      lang={htmlLang}
      className={cn(
        "font-sans",
        geist.variable,
        bricolage.variable,
        geistMono.variable,
      )}
      suppressHydrationWarning
    >
      <body suppressHydrationWarning>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
};

export default RootLayout;
