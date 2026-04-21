import Link from "next/link";
import { Category } from "@/data/products";

export default function CategoryCard({ category }: { category: Category }) {
  return (
    <Link
      href="/products"
      id={`category-${category.slug}`}
      className="group relative bg-gradient-to-br from-white to-cream-50 rounded-3xl p-6 sm:p-8 overflow-hidden border border-warm-100/50 hover:border-rose-200 shadow-soft hover:shadow-card transition-all duration-500 hover:-translate-y-1"
    >
      {/* Decorative Glow */}
      <div className="absolute -top-10 -right-10 w-32 h-32 bg-rose-100/30 rounded-full blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

      <div className="relative z-10">
        <span className="text-4xl sm:text-5xl block mb-4 group-hover:scale-110 transition-transform duration-500 origin-center">
          {category.emoji}
        </span>
        <h3 className="font-display font-semibold text-foreground text-lg mb-1 group-hover:text-rose-500 transition-colors duration-300">
          {category.name}
        </h3>
        <p className="text-warm-400 text-sm">
          {category.description}
        </p>
        <div className="mt-4 inline-flex items-center gap-1 text-rose-400 text-sm font-medium opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 transition-all duration-300">
          Explore
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
        </div>
      </div>
    </Link>
  );
}
