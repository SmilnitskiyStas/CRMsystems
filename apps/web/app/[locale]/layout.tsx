import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Locale, getMessages, isLocale, locales } from "../../lib/i18n";

type LocaleLayoutProps = {
  children: React.ReactNode;
  params: {
    locale: string;
  };
};

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: LocaleLayoutProps): Promise<Metadata> {
  if (!isLocale(params.locale)) {
    return {};
  }

  const messages = getMessages(params.locale);

  return {
    title: {
      default: "CRM_Systems",
      template: `%s | CRM_Systems`,
    },
    description: messages.appShell.tagline,
    alternates: {
      languages: {
        uk: "/uk",
        en: "/en",
      },
    },
  };
}

export default function LocaleLayout({ children, params }: LocaleLayoutProps) {
  if (!isLocale(params.locale)) {
    notFound();
  }

  return children;
}

