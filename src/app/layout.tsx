import type { Metadata, Viewport } from "next";
import { Playfair_Display, Inter } from "next/font/google";
import "./globals.css";
import { site } from "@/lib/site";
import { LanguageProvider } from "@/lib/i18n/provider";

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  display: "swap",
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const description =
  "Grandma's Kitchen (Bếp Bà Ngoại) — homemade Vietnamese & French cuisine on Phú Quốc island since 2019. Fresh spring rolls, clay-pot braises, duck confit and island seafood, served under the lanterns on Trần Hưng Đạo.";

export const metadata: Metadata = {
  metadataBase: new URL("https://www.grandmaskitchenphuquoc.com"),
  title: {
    default: "Grandma's Kitchen · Vietnamese & French Cuisine · Phú Quốc",
    template: "%s · Grandma's Kitchen",
  },
  description,
  keywords: [
    "Grandma's Kitchen",
    "Bếp Bà Ngoại",
    "Phu Quoc restaurant",
    "Vietnamese French restaurant",
    "Duong Dong dining",
    "Phu Quoc fusion cuisine",
  ],
  openGraph: {
    title: "Grandma's Kitchen · Vietnamese & French Cuisine · Phú Quốc",
    description,
    type: "website",
    locale: "en_US",
    siteName: site.name,
    images: [{ url: "/images/hero/hero-lanterns.jpg", width: 1200, height: 800 }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Grandma's Kitchen · Phú Quốc",
    description,
  },
  icons: { icon: "/images/brand/logo.png" },
};

export const viewport: Viewport = {
  themeColor: "#1a120a",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${playfair.variable} ${inter.variable}`}>
      <body className="min-h-dvh antialiased">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[200] focus:rounded-full focus:bg-ink focus:px-5 focus:py-3 focus:text-cream"
        >
          Skip to content
        </a>
        <div className="grain-overlay" aria-hidden="true" />
        <LanguageProvider>{children}</LanguageProvider>
      </body>
    </html>
  );
}
