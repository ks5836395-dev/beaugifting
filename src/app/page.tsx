import HeroSection from "@/components/HeroSection";
import CategoryCard from "@/components/CategoryCard";
import ProductCard from "@/components/ProductCard";
import WhyChooseUs from "@/components/WhyChooseUs";
import TestimonialCard from "@/components/TestimonialCard";
import CTABanner from "@/components/CTABanner";
import { categories, products, testimonials } from "@/data/products";

const featuredProducts = products.filter((p) => p.badge).slice(0, 4);

export default function Home() {
  return (
    <main>
      {/* Hero */}
      <HeroSection />

      {/* Categories */}
      <section id="categories" className="py-20 sm:py-28">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <span className="inline-block text-sm font-semibold text-rose-400 uppercase tracking-wider mb-3">
              Shop by Category
            </span>
            <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold text-foreground leading-tight">
              Find the <span className="text-gradient">perfect gift</span>
            </h2>
            <p className="text-warm-400 mt-4 text-base sm:text-lg">
              From bouquets to custom creations — there&apos;s something for every occasion.
            </p>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4 sm:gap-5">
            {categories.map((cat) => (
              <CategoryCard key={cat.slug} category={cat} />
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section id="featured-products" className="py-20 sm:py-28 bg-gradient-to-b from-cream-50/50 to-background">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <span className="inline-block text-sm font-semibold text-rose-400 uppercase tracking-wider mb-3">
              Featured
            </span>
            <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold text-foreground leading-tight">
              Our <span className="text-gradient">bestsellers</span>
            </h2>
            <p className="text-warm-400 mt-4 text-base sm:text-lg">
              The gifts our customers love the most.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
            {featuredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
          <div className="text-center mt-12">
            <a
              href="/products"
              className="inline-flex items-center gap-2 bg-white border border-warm-200 text-foreground px-8 py-3.5 rounded-2xl font-semibold text-sm hover:border-rose-200 hover:shadow-soft transition-all duration-300"
            >
              View All Products
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
            </a>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <WhyChooseUs />

      {/* Testimonials */}
      <section id="testimonials" className="py-20 sm:py-28">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <span className="inline-block text-sm font-semibold text-rose-400 uppercase tracking-wider mb-3">
              Love Letters from Customers
            </span>
            <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold text-foreground leading-tight">
              What they <span className="text-gradient">say about us</span>
            </h2>
            <p className="text-warm-400 mt-4 text-base sm:text-lg">
              Real stories from real people who trusted us with their emotions.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
            {testimonials.slice(0, 6).map((t, i) => (
              <TestimonialCard key={i} testimonial={t} />
            ))}
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <CTABanner />
    </main>
  );
}
