import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ProductIntakePage } from "../../../../components/product-intake-page";
import { getMessages, isLocale, type Locale, locales } from "../../../../lib/i18n";

type TelegramAddProductPageProps = {
  params: {
    locale: string;
  };
};

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: TelegramAddProductPageProps): Promise<Metadata> {
  if (!isLocale(params.locale)) {
    return {};
  }

  const messages = getMessages(params.locale);

  return {
    title: messages.productIntake.metaTitle,
    description: messages.productIntake.metaDescription,
  };
}

export default function LocalizedTelegramAddProductPage({
  params,
}: TelegramAddProductPageProps) {
  if (!isLocale(params.locale)) {
    notFound();
  }

  const locale = params.locale as Locale;
  const messages = getMessages(locale);

  return (
    <ProductIntakePage
      locale={locale}
      messages={messages}
      entrySource="telegram"
    />
  );
}
