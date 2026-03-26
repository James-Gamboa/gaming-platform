import { notFound } from "next/navigation";

import { LanguageSwitcher } from "@/components/molecules/LanguageSwitcher";
import { Text } from "@/components/atoms/Text";
import { Button } from "@/components/ui/button";
import { getMessages } from "@/lang/getMessages";
import type { Locale } from "@/lang/locales";
import { locales } from "@/lang/locales";

type LocalePageProps = {
  params: Promise<{ locale: string }>;
};

const LocalePage = async ({ params }: LocalePageProps) => {
  const { locale: localeCandidate } = await params;

  if (!locales.includes(localeCandidate as Locale)) {
    notFound();
  }

  const locale = localeCandidate as Locale;
  const messages = await getMessages(locale);

  return (
    <main className="container mx-auto flex min-h-[80vh] flex-col gap-6 px-4 py-12">
      <div className="flex flex-col items-start justify-between gap-4 md:flex-row md:items-center">
        <div className="space-y-2">
          <Text as="h1" variant="lg" className="font-semibold text-zinc-900">
            {messages.home.title}
          </Text>
          <Text variant="base" className="text-zinc-600">
            {messages.home.subtitle}
          </Text>
        </div>

        <LanguageSwitcher currentLocale={locale} />
      </div>

      <section className="rounded-lg border border-zinc-200 bg-white p-6">
        <Text as="h2" variant="base" className="font-medium text-zinc-900">
          {messages.common.appName}
        </Text>
        <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center">
          <Button aria-label={messages.home.cta}>{messages.home.cta}</Button>
        </div>
      </section>
    </main>
  );
};

export default LocalePage;
