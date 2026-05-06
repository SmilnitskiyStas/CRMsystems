import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { AnalyticsPage } from "../../../components/analytics-page";
import { getMessages, isLocale, type Locale, locales } from "../../../lib/i18n";

type LocaleAnalyticsPageProps = {
  params: {
    locale: string;
  };
};

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: LocaleAnalyticsPageProps): Promise<Metadata> {
  if (!isLocale(params.locale)) {
    return {};
  }

  const messages = getMessages(params.locale);

  return {
    title: messages.analytics.metaTitle,
    description: messages.analytics.metaDescription,
  };
}

export default function LocalizedAnalyticsPage({
  params,
}: LocaleAnalyticsPageProps) {
  if (!isLocale(params.locale)) {
    notFound();
  }

  const locale = params.locale as Locale;
  const messages = getMessages(locale);

  return <AnalyticsPage locale={locale} messages={messages} />;
}
