import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { BatchDetailPage } from "../../../../components/batch-detail-page";
import { batchDetails } from "../../../../components/batches-data";
import { getMessages, isLocale, type Locale, locales } from "../../../../lib/i18n";

type BatchDetailRouteProps = {
  params: {
    locale: string;
    batchId: string;
  };
};

export function generateStaticParams() {
  return locales.flatMap((locale) =>
    Object.keys(batchDetails).map((batchId) => ({ locale, batchId })),
  );
}

export async function generateMetadata({
  params,
}: BatchDetailRouteProps): Promise<Metadata> {
  if (!isLocale(params.locale)) {
    return {};
  }

  const messages = getMessages(params.locale);
  const detail = batchDetails[params.batchId as keyof typeof batchDetails];

  if (!detail) {
    return {};
  }

  return {
    title: `${messages.batches.detail.title} - ${detail.product}`,
    description: `${detail.product} at ${detail.store}`,
  };
}

export default function LocalizedBatchDetailRoute({
  params,
}: BatchDetailRouteProps) {
  if (!isLocale(params.locale)) {
    notFound();
  }

  const locale = params.locale as Locale;
  const messages = getMessages(locale);
  const detail = batchDetails[params.batchId as keyof typeof batchDetails];

  if (!detail) {
    notFound();
  }

  return (
    <BatchDetailPage
      locale={locale}
      messages={messages}
      batchId={params.batchId}
      detail={detail}
    />
  );
}
