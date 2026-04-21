import type { Metadata } from "next";
import { Outfit, Playfair_Display } from "next/font/google";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import "./globals.css";

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
  display: "swap",
});

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "BeauGifting — Handmade Gifts that Wrap Emotions",
  description:
    "Handmade bouquets, scrapbooks, gift hampers & crochet gifts crafted with love. Perfect for birthdays, anniversaries & surprises. Order via WhatsApp.",
  keywords: [
    "handmade gifts",
    "gift hampers",
    "bouquets",
    "scrapbooks",
    "crochet gifts",
    "custom gifts India",
    "birthday gifts",
    "anniversary gifts",
  ],
  openGraph: {
    title: "BeauGifting — Handmade Gifts that Wrap Emotions",
    description: "Handcrafted bouquets, scrapbooks & hampers made with love. Order via WhatsApp.",
    type: "website",
    locale: "en_IN",
    siteName: "BeauGifting",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${outfit.variable} ${playfair.variable} antialiased`}>
      <head>
        <meta name="theme-color" content="#FFF9F5" />
      </head>
      <body className="min-h-dvh flex flex-col" style={{ fontFamily: "var(--font-outfit), system-ui, sans-serif" }}>
        <Navbar />
        <div className="flex-1">{children}</div>
        <Footer />
      </body>
    </html>
  );
}
