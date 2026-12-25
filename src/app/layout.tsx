import type { Metadata } from "next";
import Script from "next/script";
import type { ReactNode } from "react";
import {
  Vazirmatn,
  IBM_Plex_Sans_Arabic,
  Space_Grotesk,
  JetBrains_Mono,
} from "next/font/google";
import "./globals.css";
import { LanguageProvider } from "@/i18n/LanguageContext";
import { ThemeProvider } from "@/context/ThemeContext";
import { StoreProvider } from "@/context/StoreContext";
import AppShell from "@/components/layout/AppShell";

const vazirmatn = Vazirmatn({
  subsets: ["arabic", "latin"],
  weight: ["400", "500", "600", "700", "800", "900"],
  variable: "--font-vazirmatn",
  display: "swap",
});

const ibmArabic = IBM_Plex_Sans_Arabic({
  subsets: ["arabic"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-arabic",
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-space",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-jetbrains",
  display: "swap",
});

export const metadata: Metadata = {
  title: "الوبیسیم | فروشگاه تخصصی بی‌سیم و تجهیزات رادیویی",
  description:
    "مرجع تخصصی خرید بی‌سیم و واکی‌تاکی‌های دیجیتال DMR، دریایی، خودرویی و کوهنوردی با تست توان RF در الوبیسیم.",
};

const INIT_SCRIPT = `
(function(){
  try {
    var t = localStorage.getItem('alobisim-theme');
    if (t !== 'dark' && t !== 'light') {
      t = window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
    }
    document.documentElement.setAttribute('data-theme', t);
    document.documentElement.style.colorScheme = t;
    var l = localStorage.getItem('alobisim-lang');
    if (l === 'en' || l === 'ar' || l === 'fa') {
      document.documentElement.lang = l;
      document.documentElement.dir = l === 'en' ? 'ltr' : 'rtl';
    } else {
      document.documentElement.lang = 'fa';
      document.documentElement.dir = 'rtl';
    }
  } catch (e) {}
})();
`;

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html
      lang="fa"
      dir="rtl"
      suppressHydrationWarning
      className={`${vazirmatn.variable} ${ibmArabic.variable} ${spaceGrotesk.variable} ${jetbrainsMono.variable}`}
    >
      <head />
      <body className="antialiased">
        <Script id="alobisim-init" strategy="beforeInteractive">
          {INIT_SCRIPT}
        </Script>
        <ThemeProvider>
          <LanguageProvider>
            <StoreProvider>
              <AppShell>{children}</AppShell>
            </StoreProvider>
          </LanguageProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
