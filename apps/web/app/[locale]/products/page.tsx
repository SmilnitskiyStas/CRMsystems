import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ProductsPage } from "../../../components/products-page";
import { getMessages, isLocale, type Locale, locales } from "../../../lib/i18n";

type LocaleProductsPageProps = {
  params: {
    locale: string;
  };
};

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: LocaleProductsPageProps): Promise<Metadata> {
  if (!isLocale(params.locale)) {
    return {};
  }

  const messages = getMessages(params.locale);

  return {
    title: messages.products.metaTitle,
    description: messages.products.metaDescription,
  };
}

export default function LocalizedProductsPage({
  params,
}: LocaleProductsPageProps) {
  if (!isLocale(params.locale)) {
    notFound();
  }

  const locale = params.locale as Locale;
  const messages = getMessages(locale);

  return <ProductsPage locale={locale} messages={messages} />;
}
