interface Testimonial {
  name: string;
  text: string;
  rating: number;
  product: string;
}

export default function TestimonialCard({ testimonial }: { testimonial: Testimonial }) {
  return (
    <div className="bg-white rounded-3xl p-6 sm:p-8 shadow-soft hover:shadow-card transition-all duration-500 border border-warm-100/30 hover:border-rose-100">
      {/* Stars */}
      <div className="flex gap-0.5 mb-4">
        {Array.from({ length: testimonial.rating }).map((_, i) => (
          <svg key={i} width="16" height="16" viewBox="0 0 24 24" fill="#FB7185" className="text-rose-400">
            <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
          </svg>
        ))}
      </div>

      {/* Quote */}
      <p className="text-warm-600 text-sm sm:text-base leading-relaxed mb-5 italic">
        &ldquo;{testimonial.text}&rdquo;
      </p>

      {/* Author */}
      <div className="flex items-center justify-between">
        <div>
          <p className="font-semibold text-foreground text-sm">{testimonial.name}</p>
          <p className="text-warm-400 text-xs mt-0.5">Ordered: {testimonial.product}</p>
        </div>
        <div className="w-8 h-8 rounded-full bg-gradient-to-br from-rose-100 to-blush-100 flex items-center justify-center text-sm">
          💕
        </div>
      </div>
    </div>
  );
}
