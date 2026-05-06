import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ActivityLogPage } from "../../../components/activity-log-page";
import { getMessages, isLocale, type Locale, locales } from "../../../lib/i18n";

type LocaleActivityLogPageProps = {
  params: {
    locale: string;
  };
};

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: LocaleActivityLogPageProps): Promise<Metadata> {
  if (!isLocale(params.locale)) {
    return {};
  }

  const messages = getMessages(params.locale);

  return {
    title: messages.activityLog.metaTitle,
    description: messages.activityLog.metaDescription,
  };
}

export default function LocalizedActivityLogPage({
  params,
}: LocaleActivityLogPageProps) {
  if (!isLocale(params.locale)) {
    notFound();
  }

  const locale = params.locale as Locale;
  const messages = getMessages(locale);

  return <ActivityLogPage locale={locale} messages={messages} />;
}
