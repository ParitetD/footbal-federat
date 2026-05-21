import type { Metadata } from "next";
import "./globals.css";
import { Inter, Montserrat } from "next/font/google";
import { ReactNode } from "react";

const inter = Inter({
  subsets: ["latin", "cyrillic"],
  variable: "--font-inter",
  display: 'swap',
});

const montserrat = Montserrat({
  subsets: ["latin", "cyrillic"],
  variable: "--font-montserrat",
  display: 'swap',
});

export const metadata: Metadata = {
  title: "Кыргызский Футбольный Союз | Официальный портал",
  description: "Официальный информационный портал Кыргызского Футбольного Союза. Развиваем футбол от любительского уровня до мировой арены.",
  keywords: ["футбол Кыргызстан", "КФС", "Кыргызский Футбольный Союз", "сборная Кыргызстана по футболу"],
  openGraph: {
    title: "Кыргызский Футбольный Союз",
    description: "Официальный портал КФС",
    url: "https://kfu.kg",
    siteName: "Кыргызский Футбольный Союз",
    locale: "ru_RU",
    type: "website",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="ru" suppressHydrationWarning className={`${inter.variable} ${montserrat.variable}`}>
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}