import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { SettingsPage } from "../../../components/settings-page";
import { getMessages, isLocale, type Locale, locales } from "../../../lib/i18n";

type LocaleSettingsPageProps = {
  params: {
    locale: string;
  };
};

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: LocaleSettingsPageProps): Promise<Metadata> {
  if (!isLocale(params.locale)) {
    return {};
  }

  const messages = getMessages(params.locale);

  return {
    title: messages.settings.metaTitle,
    description: messages.settings.metaDescription,
  };
}

export default function LocalizedSettingsPage({
  params,
}: LocaleSettingsPageProps) {
  if (!isLocale(params.locale)) {
    notFound();
  }

  const locale = params.locale as Locale;
  const messages = getMessages(locale);

  return <SettingsPage locale={locale} messages={messages} />;
}
