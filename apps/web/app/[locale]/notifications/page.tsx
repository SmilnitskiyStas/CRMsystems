import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { NotificationsPage } from "../../../components/notifications-page";
import { getMessages, isLocale, type Locale, locales } from "../../../lib/i18n";

type LocaleNotificationsPageProps = {
  params: {
    locale: string;
  };
};

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: LocaleNotificationsPageProps): Promise<Metadata> {
  if (!isLocale(params.locale)) {
    return {};
  }

  const messages = getMessages(params.locale);

  return {
    title: messages.notifications.metaTitle,
    description: messages.notifications.metaDescription,
  };
}

export default function LocalizedNotificationsPage({
  params,
}: LocaleNotificationsPageProps) {
  if (!isLocale(params.locale)) {
    notFound();
  }

  const locale = params.locale as Locale;
  const messages = getMessages(locale);

  return <NotificationsPage locale={locale} messages={messages} />;
}
