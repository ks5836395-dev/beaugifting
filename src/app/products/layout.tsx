import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Products | BeauGifting - Handmade Gifts & Bouquets",
  description: "Browse our collection of handmade bouquets, gift hampers, scrapbooks, crochet gifts, and custom creations. Each gift is crafted with love.",
};

export default function ProductsLayout({ children }: { children: React.ReactNode }) {
  return children;
}
