import type { Metadata } from "next";
import { DashboardPage } from "../../components/dashboard-page";
import { getMessages, isLocale, type Locale, locales } from "../../lib/i18n";
import { notFound } from "next/navigation";

type LocalePageProps = {
  params: {
    locale: string;
  };
};

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: LocalePageProps): Promise<Metadata> {
  if (!isLocale(params.locale)) {
    return {};
  }

  const messages = getMessages(params.locale);

  return {
    title: messages.dashboard.metaTitle,
    description: messages.dashboard.metaDescription,
  };
}

export default function LocalizedDashboardPage({ params }: LocalePageProps) {
  if (!isLocale(params.locale)) {
    notFound();
  }

  const locale = params.locale as Locale;
  const messages = getMessages(locale);

  return <DashboardPage locale={locale} messages={messages} />;
}

