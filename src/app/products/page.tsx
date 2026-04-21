"use client";

import { useState } from "react";
import ProductCard from "@/components/ProductCard";
import CTABanner from "@/components/CTABanner";
import { products, categories } from "@/data/products";

export default function ProductsPage() {
  const [activeFilter, setActiveFilter] = useState("all");

  const filtered =
    activeFilter === "all"
      ? products
      : products.filter((p) => p.category === activeFilter);

  return (
    <main className="pt-28 pb-8">
      {/* Header */}
      <section className="max-w-7xl mx-auto px-5 sm:px-8 mb-12">
        <div className="max-w-2xl">
          <span className="inline-block text-sm font-semibold text-rose-400 uppercase tracking-wider mb-3">
            Our Collection
          </span>
          <h1 className="font-display text-4xl sm:text-5xl font-bold text-foreground leading-tight mb-4">
            Gifts crafted with <span className="text-gradient">heart & soul</span>
          </h1>
          <p className="text-warm-400 text-base sm:text-lg leading-relaxed">
            Every piece is handmade with love. Browse our collection and find the perfect gift for your special someone.
          </p>
        </div>
      </section>

      {/* Filter */}
      <section className="max-w-7xl mx-auto px-5 sm:px-8 mb-10">
        <div className="flex flex-wrap gap-2">
          <button
            id="filter-all"
            onClick={() => setActiveFilter("all")}
            className={`px-5 py-2.5 rounded-xl text-sm font-medium transition-all duration-300 ${
              activeFilter === "all"
                ? "bg-gradient-to-r from-rose-500 to-rose-400 text-white shadow-soft"
                : "bg-white border border-warm-200 text-warm-500 hover:border-rose-200 hover:text-rose-500"
            }`}
          >
            All Gifts
          </button>
          {categories.map((cat) => (
            <button
              key={cat.slug}
              id={`filter-${cat.slug}`}
              onClick={() => setActiveFilter(cat.slug)}
              className={`px-5 py-2.5 rounded-xl text-sm font-medium transition-all duration-300 ${
                activeFilter === cat.slug
                  ? "bg-gradient-to-r from-rose-500 to-rose-400 text-white shadow-soft"
                  : "bg-white border border-warm-200 text-warm-500 hover:border-rose-200 hover:text-rose-500"
              }`}
            >
              {cat.emoji} {cat.name}
            </button>
          ))}
        </div>
      </section>

      {/* Product Grid */}
      <section className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5 sm:gap-6">
          {filtered.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>

        {filtered.length === 0 && (
          <div className="text-center py-20">
            <span className="text-5xl mb-4 block">🔍</span>
            <p className="text-warm-400 text-lg">No products found in this category.</p>
          </div>
        )}
      </section>

      {/* CTA */}
      <CTABanner />
    </main>
  );
}
