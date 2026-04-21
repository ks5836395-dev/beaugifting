import type { Metadata } from "next";
import CTABanner from "@/components/CTABanner";

export const metadata: Metadata = {
  title: "About Us | BeauGifting - Our Story",
  description: "Learn about BeauGifting — a student-led handmade gifting brand born from a love for creating emotional, personalized gifts.",
};

export default function AboutPage() {
  return (
    <main className="pt-28 pb-8">
      {/* Header */}
      <section className="max-w-7xl mx-auto px-5 sm:px-8 mb-16">
        <div className="max-w-3xl mx-auto text-center">
          <span className="inline-block text-sm font-semibold text-rose-400 uppercase tracking-wider mb-3">
            Our Story
          </span>
          <h1 className="font-display text-4xl sm:text-5xl md:text-6xl font-bold text-foreground leading-tight mb-6">
            Born from love,{" "}
            <span className="text-gradient">crafted by hand</span>
          </h1>
          <p className="text-warm-400 text-base sm:text-lg leading-relaxed">
            What started as a gift for a friend turned into a mission — to help people express their deepest emotions through handmade creations.
          </p>
        </div>
      </section>

      {/* Story Section */}
      <section className="max-w-7xl mx-auto px-5 sm:px-8 mb-20">
        <div className="max-w-3xl mx-auto">
          <div className="bg-white rounded-[2rem] p-8 sm:p-12 shadow-soft border border-warm-100/30">
            {/* Emoji header */}
            <div className="flex justify-center mb-8">
              <div className="flex gap-3">
                {["🌸", "✂️", "🧵", "💕", "🎁"].map((emoji, i) => (
                  <span key={i} className="text-3xl sm:text-4xl animate-float" style={{ animationDelay: `${i * 0.5}s` }}>
                    {emoji}
                  </span>
                ))}
              </div>
            </div>

            <div className="prose prose-warm max-w-none space-y-6 text-warm-600 leading-relaxed">
              <p className="text-lg sm:text-xl font-display text-foreground font-medium">
                Hi! I&apos;m the heart behind BeauGifting. 💕
              </p>

              <p>
                It all started during college when I made a handmade scrapbook for my best friend&apos;s birthday. The tears of joy on her face? That moment changed everything for me. I realized that in a world of instant everything, handmade gifts still have the power to make people feel truly special.
              </p>

              <p>
                <strong className="text-foreground">BeauGifting was born from that single moment.</strong> What started in my hostel room with scissors, glue, and a lot of love has now become a brand trusted by hundreds of people across India.
              </p>

              <p>
                Every bouquet we wrap, every scrapbook page we design, every crochet stitch we make — it carries a piece of our heart. We don&apos;t believe in mass-produced gifts. We believe in <em>emotional experiences</em>.
              </p>

              <div className="bg-gradient-to-br from-rose-50 to-blush-50 rounded-2xl p-6 sm:p-8 border border-rose-100/50">
                <p className="text-foreground font-display text-lg font-medium mb-2">
                  &ldquo;We don&apos;t just gift, we wrap emotions.&rdquo;
                </p>
                <p className="text-warm-400 text-sm">
                  — That&apos;s not just our tagline. It&apos;s our promise.
                </p>
              </div>

              <p>
                Whether you&apos;re surprising your partner on an anniversary, making your best friend cry happy tears on their birthday, or just wanting to say &ldquo;I love you&rdquo; in a way words can&apos;t — we&apos;re here to help you do it beautifully.
              </p>

              <p>
                Every order is personally handled. I chat with each customer, understand their story, and customize every detail. Because your gift isn&apos;t just a product to us — <strong className="text-foreground">it&apos;s someone&apos;s feelings, wrapped in our craft.</strong>
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="max-w-7xl mx-auto px-5 sm:px-8 mb-20">
        <div className="max-w-3xl mx-auto">
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-foreground text-center mb-10">
            What we stand for
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
            {[
              { emoji: "🤲", title: "Authenticity", desc: "Every product is genuinely handmade. No shortcuts, no factories." },
              { emoji: "💌", title: "Emotion First", desc: "We design gifts to make people feel, not just receive." },
              { emoji: "🌱", title: "Sustainability", desc: "We use eco-friendly materials and minimal waste packaging." },
            ].map((v, i) => (
              <div key={i} className="bg-white rounded-2xl p-6 text-center shadow-soft border border-warm-100/30 hover:shadow-card hover:-translate-y-1 transition-all duration-500">
                <span className="text-4xl block mb-3">{v.emoji}</span>
                <h3 className="font-display font-semibold text-foreground mb-2">{v.title}</h3>
                <p className="text-warm-400 text-sm leading-relaxed">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="max-w-7xl mx-auto px-5 sm:px-8 mb-8">
        <div className="max-w-3xl mx-auto">
          <div className="bg-gradient-to-br from-rose-50 to-cream-50 rounded-[2rem] p-8 sm:p-12">
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 text-center">
              {[
                { value: "500+", label: "Happy Customers" },
                { value: "1000+", label: "Gifts Delivered" },
                { value: "4.9★", label: "Average Rating" },
                { value: "100%", label: "Handmade" },
              ].map((stat, i) => (
                <div key={i}>
                  <p className="font-display text-2xl sm:text-3xl font-bold text-gradient">{stat.value}</p>
                  <p className="text-warm-400 text-xs sm:text-sm mt-1">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <CTABanner />
    </main>
  );
}
