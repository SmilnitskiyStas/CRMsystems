import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { UsersPage } from "../../../components/users-page";
import { getMessages, isLocale, type Locale, locales } from "../../../lib/i18n";

type LocaleUsersPageProps = {
  params: {
    locale: string;
  };
};

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: LocaleUsersPageProps): Promise<Metadata> {
  if (!isLocale(params.locale)) {
    return {};
  }

  const messages = getMessages(params.locale);

  return {
    title: messages.users.metaTitle,
    description: messages.users.metaDescription,
  };
}

export default function LocalizedUsersPage({ params }: LocaleUsersPageProps) {
  if (!isLocale(params.locale)) {
    notFound();
  }

  const locale = params.locale as Locale;
  const messages = getMessages(locale);

  return <UsersPage locale={locale} messages={messages} />;
}
