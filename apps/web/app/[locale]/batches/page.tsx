import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { BatchesPage } from "../../../components/batches-page";
import { getMessages, isLocale, type Locale, locales } from "../../../lib/i18n";

type LocaleBatchesPageProps = {
  params: {
    locale: string;
  };
};

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: LocaleBatchesPageProps): Promise<Metadata> {
  if (!isLocale(params.locale)) {
    return {};
  }

  const messages = getMessages(params.locale);

  return {
    title: messages.batches.metaTitle,
    description: messages.batches.metaDescription,
  };
}

export default function LocalizedBatchesPage({
  params,
}: LocaleBatchesPageProps) {
  if (!isLocale(params.locale)) {
    notFound();
  }

  const locale = params.locale as Locale;
  const messages = getMessages(locale);

  return <BatchesPage locale={locale} messages={messages} />;
}

