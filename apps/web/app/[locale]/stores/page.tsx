import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { StoresPage } from "../../../components/stores-page";
import { getMessages, isLocale, type Locale, locales } from "../../../lib/i18n";

type LocaleStoresPageProps = {
  params: {
    locale: string;
  };
};

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: LocaleStoresPageProps): Promise<Metadata> {
  if (!isLocale(params.locale)) {
    return {};
  }

  const messages = getMessages(params.locale);

  return {
    title: messages.stores.metaTitle,
    description: messages.stores.metaDescription,
  };
}

export default function LocalizedStoresPage({ params }: LocaleStoresPageProps) {
  if (!isLocale(params.locale)) {
    notFound();
  }

  const locale = params.locale as Locale;
  const messages = getMessages(locale);

  return <StoresPage locale={locale} messages={messages} />;
}
