import "server-only";

import { defaultLocale, locales, type Locale } from "./locales";

type MessagesModule = typeof import("./messages/en.json");

const messageLoaders: Record<Locale, () => Promise<MessagesModule>> = {
  en: () => import("./messages/en.json").then((mod) => mod.default),
  es: () => import("./messages/es.json").then((mod) => mod.default),
};

export { defaultLocale, locales };

export const getMessages = async (locale: Locale): Promise<MessagesModule> => {
  return messageLoaders[locale]();
};
