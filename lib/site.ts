// 網站正式網址：用於 canonical、hreflang 等 SEO 標籤的完整網址。
// 優先順序：SITE_URL（手動設定，例如之後綁自訂網域）→ Vercel 自動提供的正式網域 → 本機。
export const siteUrl = new URL(
  process.env.SITE_URL ??
    (process.env.VERCEL_PROJECT_PRODUCTION_URL
      ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
      : "http://localhost:3000"),
);
