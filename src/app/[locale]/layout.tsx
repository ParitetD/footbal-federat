import BaseLayout from "../../components/ui/BaseLayout";
import { NextIntlClientProvider } from "next-intl";
import { getMessages } from "next-intl/server";
import { ReactNode } from "react";

export const metadata = {
  title: 'Кыргызский Футбольный Союз | Официальный сайт',
  description: 'Официальный портал Кыргызского Футбольного Союза. Новости, турниры, сборная команда. Развиваем футбол в Кыргызстане.',
  keywords: 'футбол Кыргызстан, КФС, Киргизский футбольный союз, национальная сборная Кыргызстана, Топ Лига Кыргызстан',
  authors: [{ name: 'КФС', url: 'https://kfu.kg' }],
  openGraph: {
    title: 'Кыргызский Футбольный Союз',
    description: 'Официальный портал Кыргызского Футбольного Союза. Новости, турниры, сборная команда.',
    url: 'https://kfu.kg',
    siteName: 'КФС',
    locale: 'ru_RU',
    type: 'website',
    images: ['https://images.unsplash.com/photo-1574629810360-7efbbe195018?q=80&w=1200']
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Кыргызский Футбольный Союз',
    description: 'Официальный портал Кыргызского Футбольного Союза',
  }
};

export default async function LocaleLayout({
  children,
  params
}: {
  children: ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const messages = await getMessages();

  return (
    <NextIntlClientProvider messages={messages} locale={locale}>
      <BaseLayout>{children}</BaseLayout>
    </NextIntlClientProvider>
  );
}