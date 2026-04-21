import Image from "next/image";
import { getGeneralWhatsAppLink } from "@/data/products";

export default function HeroSection() {
  return (
    <section id="hero" className="relative min-h-[100dvh] flex items-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/hero-bg.png"
          alt="Handmade gifts flat-lay"
          fill
          className="object-cover"
          priority
          quality={85}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-background/95 via-background/80 to-background/40" />
        <div className="absolute inset-0 bg-gradient-to-t from-background/60 to-transparent" />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 w-full py-32 md:py-0">
        <div className="max-w-2xl">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 bg-rose-50/80 backdrop-blur-sm text-rose-500 px-4 py-2 rounded-full text-xs font-semibold mb-6 animate-fade-in">
            <span className="animate-float">🎀</span>
            Handcrafted with Love
          </div>

          {/* Headline */}
          <h1
            className="font-display text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold leading-[1.1] tracking-tight mb-6 animate-fade-up"
          >
            We don&apos;t just gift,{" "}
            <span className="text-gradient">we wrap emotions.</span>
          </h1>

          {/* Subtext */}
          <p
            className="text-warm-500 text-base sm:text-lg md:text-xl leading-relaxed max-w-lg mb-10 animate-fade-up"
            style={{ animationDelay: "0.15s" }}
          >
            Handmade bouquets, scrapbooks, hampers &amp; crochet gifts — crafted with care
            for birthdays, anniversaries, and every moment that matters.
          </p>

          {/* CTAs */}
          <div
            className="flex flex-col sm:flex-row gap-4 animate-fade-up"
            style={{ animationDelay: "0.3s" }}
          >
            <a
              href={getGeneralWhatsAppLink()}
              target="_blank"
              rel="noopener noreferrer"
              id="hero-cta-primary"
              className="group inline-flex items-center justify-center gap-2.5 bg-gradient-to-r from-rose-500 to-rose-400 text-white px-8 py-4 rounded-2xl font-semibold text-base shadow-soft hover:shadow-glow hover:scale-105 active:scale-[0.98] transition-all duration-300"
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" className="group-hover:scale-110 transition-transform">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
              </svg>
              Order Now
            </a>
            <a
              href="/products"
              id="hero-cta-secondary"
              className="inline-flex items-center justify-center gap-2 bg-white/70 backdrop-blur-sm border border-warm-200 text-foreground px-8 py-4 rounded-2xl font-semibold text-base hover:bg-white hover:border-rose-200 hover:shadow-soft transition-all duration-300"
            >
              Explore Collection
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
            </a>
          </div>

          {/* Trust Signal */}
          <div
            className="flex items-center gap-4 mt-10 animate-fade-up"
            style={{ animationDelay: "0.45s" }}
          >
            <div className="flex -space-x-2">
              {["🥰", "😍", "💕", "🤩"].map((emoji, i) => (
                <div key={i} className="w-8 h-8 rounded-full bg-rose-100 border-2 border-background flex items-center justify-center text-sm">{emoji}</div>
              ))}
            </div>
            <p className="text-warm-500 text-sm">
              <span className="font-semibold text-foreground">500+</span> happy customers across India
            </p>
          </div>
        </div>
      </div>

      {/* Decorative Floating Elements */}
      <div className="hidden lg:block absolute top-1/4 right-16 text-4xl animate-float" style={{ animationDelay: "0s" }}>🌸</div>
      <div className="hidden lg:block absolute bottom-1/3 right-32 text-3xl animate-float" style={{ animationDelay: "2s" }}>💝</div>
      <div className="hidden lg:block absolute top-1/2 right-48 text-2xl animate-float" style={{ animationDelay: "4s" }}>✨</div>
    </section>
  );
}
