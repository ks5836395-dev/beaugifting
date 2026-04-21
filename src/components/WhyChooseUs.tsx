const features = [
  {
    emoji: "🤲",
    title: "100% Handmade",
    description: "Every gift is crafted by hand with meticulous attention to detail — no mass production.",
  },
  {
    emoji: "💝",
    title: "Made with Love",
    description: "We pour our heart into every creation, ensuring each gift carries genuine emotion.",
  },
  {
    emoji: "🎨",
    title: "Fully Customizable",
    description: "Your ideas, our craft. Tell us your vision and we'll bring it to life exactly how you want.",
  },
  {
    emoji: "📦",
    title: "Premium Packaging",
    description: "Beautiful presentation is part of the gift. Every order is wrapped to perfection.",
  },
  {
    emoji: "⚡",
    title: "Quick Delivery",
    description: "We understand surprises can't wait. Fast turnaround for your special moments.",
  },
  {
    emoji: "💬",
    title: "Easy Ordering",
    description: "No complicated checkout. Just message us on WhatsApp and we'll handle the rest.",
  },
];

export default function WhyChooseUs() {
  return (
    <section id="why-choose-us" className="py-20 sm:py-28 bg-gradient-to-b from-warm-50/50 to-background">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-14">
          <span className="inline-block text-sm font-semibold text-rose-400 uppercase tracking-wider mb-3">
            Why BeauGifting?
          </span>
          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold text-foreground leading-tight">
            Gifts that feel <span className="text-gradient">different</span>
          </h2>
          <p className="text-warm-400 mt-4 text-base sm:text-lg leading-relaxed">
            We&apos;re not just another gift shop. Every product is a labor of love.
          </p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
          {features.map((feature, i) => (
            <div
              key={i}
              className="group bg-white rounded-3xl p-6 sm:p-8 border border-warm-100/50 hover:border-rose-200 shadow-soft hover:shadow-card transition-all duration-500 hover:-translate-y-1"
            >
              <span className="text-3xl sm:text-4xl block mb-4 group-hover:scale-110 transition-transform duration-500">
                {feature.emoji}
              </span>
              <h3 className="font-display font-semibold text-foreground text-lg mb-2">
                {feature.title}
              </h3>
              <p className="text-warm-400 text-sm leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
