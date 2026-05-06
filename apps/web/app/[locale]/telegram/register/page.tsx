import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { MessengerRegistrationPage } from "../../../../components/messenger-registration-page";
import { getMessages, isLocale, type Locale, locales } from "../../../../lib/i18n";

type TelegramRegisterPageProps = {
  params: {
    locale: string;
  };
};

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: TelegramRegisterPageProps): Promise<Metadata> {
  if (!isLocale(params.locale)) {
    return {};
  }

  const messages = getMessages(params.locale);

  return {
    title: messages.messengerRegistration.metaTitle,
    description: messages.messengerRegistration.metaDescription,
  };
}

export default function LocalizedTelegramRegisterPage({
  params,
}: TelegramRegisterPageProps) {
  if (!isLocale(params.locale)) {
    notFound();
  }

  const locale = params.locale as Locale;
  const messages = getMessages(locale);

  return <MessengerRegistrationPage locale={locale} messages={messages} />;
}
