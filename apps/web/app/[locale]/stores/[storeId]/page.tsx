import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { StoreDetailPage } from "../../../../components/store-detail-page";
import { storeRecords } from "../../../../components/stores-data";
import { getMessages, isLocale, type Locale, locales } from "../../../../lib/i18n";

type StoreDetailRouteProps = {
  params: {
    locale: string;
    storeId: string;
  };
};

export function generateStaticParams() {
  return locales.flatMap((locale) =>
    storeRecords.map((store) => ({ locale, storeId: store.id })),
  );
}

export async function generateMetadata({
  params,
}: StoreDetailRouteProps): Promise<Metadata> {
  if (!isLocale(params.locale)) {
    return {};
  }

  const messages = getMessages(params.locale);
  const store = storeRecords.find((item) => item.id === params.storeId);

  if (!store) {
    return {};
  }

  return {
    title: `${messages.stores.detail.title} - ${store.name}`,
    description: `${store.name} · ${store.address}`,
  };
}

export default function LocalizedStoreDetailRoute({ params }: StoreDetailRouteProps) {
  if (!isLocale(params.locale)) {
    notFound();
  }

  const locale = params.locale as Locale;
  const messages = getMessages(locale);
  const store = storeRecords.find((item) => item.id === params.storeId);

  if (!store) {
    notFound();
  }

  return <StoreDetailPage locale={locale} messages={messages} store={store} />;
}
