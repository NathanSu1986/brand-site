import type { Metadata } from "next";
import {
  Inter,
  JetBrains_Mono,
  Noto_Sans_TC,
  Space_Grotesk,
} from "next/font/google";
import { notFound } from "next/navigation";
import { hasLocale, NextIntlClientProvider } from "next-intl";
import { getTranslations } from "next-intl/server";
import { routing } from "@/i18n/routing";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import SkipLink from "@/components/SkipLink";
import SourcePageTracker from "@/components/SourcePageTracker";
import { siteUrl } from "@/lib/site";
import "../globals.css";

// 字體（規格 §6）：next/font 會在 build 時下載並自架，訪客不會連到 Google
const inter = Inter({ variable: "--font-inter", subsets: ["latin"] });
const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
});
const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
});
// 中文字體檔很大：不預先載入，瀏覽器只下載頁面上實際用到的字（unicode-range 分片）
const notoSansTC = Noto_Sans_TC({
  variable: "--font-noto-tc",
  preload: false,
  display: "swap",
});

// cacheComponents 開啟時必填：讓每個語系都能在 build 時預先產生
export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: LayoutProps<"/[locale]">): Promise<Metadata> {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) return {};
  const t = await getTranslations({ locale, namespace: "Metadata" });
  return {
    metadataBase: siteUrl,
    title: { template: t("titleTemplate"), default: t("defaultTitle") },
    description: t("defaultDescription"),
  };
}

export default async function LocaleLayout({
  children,
  params,
}: LayoutProps<"/[locale]">) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }

  return (
    <html
      lang={locale}
      className={`${inter.variable} ${spaceGrotesk.variable} ${jetbrainsMono.variable} ${notoSansTC.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col">
        <NextIntlClientProvider>
          <SkipLink />
          <Header />
          <main id="main" className="flex flex-1 flex-col">
            {children}
          </main>
          <Footer />
          <SourcePageTracker />
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
