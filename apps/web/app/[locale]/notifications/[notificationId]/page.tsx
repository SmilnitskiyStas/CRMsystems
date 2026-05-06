import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { NotificationDetailPage } from "../../../../components/notification-detail-page";
import { notificationDetails } from "../../../../components/notifications-data";
import {
  getMessages,
  isLocale,
  type Locale,
  locales,
} from "../../../../lib/i18n";

type NotificationDetailRouteProps = {
  params: {
    locale: string;
    notificationId: string;
  };
};

export function generateStaticParams() {
  return locales.flatMap((locale) =>
    Object.keys(notificationDetails).map((notificationId) => ({
      locale,
      notificationId,
    })),
  );
}

export async function generateMetadata({
  params,
}: NotificationDetailRouteProps): Promise<Metadata> {
  if (!isLocale(params.locale)) {
    return {};
  }

  const messages = getMessages(params.locale);
  const detail =
    notificationDetails[params.notificationId as keyof typeof notificationDetails];

  if (!detail) {
    return {};
  }

  return {
    title: `${messages.notifications.detail.title} - ${detail.product}`,
    description: `${detail.product} notification for ${detail.store}`,
  };
}

export default function LocalizedNotificationDetailRoute({
  params,
}: NotificationDetailRouteProps) {
  if (!isLocale(params.locale)) {
    notFound();
  }

  const locale = params.locale as Locale;
  const messages = getMessages(locale);
  const detail =
    notificationDetails[params.notificationId as keyof typeof notificationDetails];

  if (!detail) {
    notFound();
  }

  return <NotificationDetailPage locale={locale} messages={messages} detail={detail} />;
}
