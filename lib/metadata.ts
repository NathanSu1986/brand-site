import type { Metadata } from "next";
import type { Locale } from "next-intl";
import { getTranslations } from "next-intl/server";
import { getPathname } from "@/i18n/navigation";
import { routing } from "@/i18n/routing";

type PageKey = "Home" | "Services" | "Cases" | "About" | "Contact" | "Privacy";

// 每頁每語系各自的 title / description，加上 canonical 與 hreflang（規格 §5 SEO）
export async function buildPageMetadata(
  locale: Locale,
  page: PageKey,
  href: string,
): Promise<Metadata> {
  const t = await getTranslations({ locale, namespace: page });
  const tSite = await getTranslations({ locale, namespace: "Metadata" });

  const languages: Record<string, string> = {};
  for (const l of routing.locales) {
    languages[l] = getPathname({ locale: l, href });
  }
  // x-default：沒有語系前綴的網址，會依瀏覽器語言自動導向
  languages["x-default"] = href;

  const title = t("meta.title");
  const description = t("meta.description");

  return {
    // 首頁標題已含品牌名稱，不套用「%s｜說說」範本
    title: page === "Home" ? { absolute: title } : title,
    description,
    alternates: {
      canonical: getPathname({ locale, href }),
      languages,
    },
    openGraph: {
      type: "website",
      siteName: tSite("siteName"),
      title:
        page === "Home" ? title : tSite("titleTemplate").replace("%s", title),
      description,
      locale: locale === "zh-TW" ? "zh_TW" : "en_US",
      url: getPathname({ locale, href }),
    },
  };
}
