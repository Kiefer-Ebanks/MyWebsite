import type { Metadata, Viewport } from "next";
import { Inter, Martian_Mono, Sofia_Sans_Extra_Condensed } from "next/font/google";
import { SITE_NAME, SITE_URL } from "@/lib/site";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const sofia = Sofia_Sans_Extra_Condensed({
  subsets: ["latin"],
  weight: "900",
  variable: "--font-sofia",
});
const martian = Martian_Mono({
  subsets: ["latin"],
  variable: "--font-martian",
  preload: false,
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Kiefer Ebanks | Software Engineer and Filmmaker",
    template: "%s | Kiefer Ebanks",
  },
  openGraph: { siteName: SITE_NAME, type: "website", locale: "en_US" },
  twitter: { card: "summary_large_image" },
  // Proves to Google Search Console who owns the site. Keep it, or access is lost.
  verification: { google: "jUFoFicXK6slNAC04_xnwe3pLiQc7dkOe1aOB9Zakbg" },
};

export const viewport: Viewport = { themeColor: "#ffffff" };

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${inter.variable} ${sofia.variable} ${martian.variable}`}
    >
      <body>{children}</body>
    </html>
  );
}
