import {
  Inter,
  JetBrains_Mono,
  Noto_Sans_TC,
  Space_Grotesk,
} from "next/font/google";

// 字體（規格 §6）：next/font 會在 build 時下載並自架，訪客不會連到 Google。
// 官網與後台共用。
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

// 放在 <html> 的 className，讓 globals.css 的字體變數生效
export const fontVariables = `${inter.variable} ${spaceGrotesk.variable} ${jetbrainsMono.variable} ${notoSansTC.variable}`;
