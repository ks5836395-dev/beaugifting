"use client";

import { getGeneralWhatsAppLink } from "@/data/products";

export default function ContactForm() {
  return (
    <div className="bg-white rounded-3xl p-8 sm:p-10 shadow-soft border border-warm-100/30">
      <h2 className="font-display text-xl font-semibold text-foreground mb-1">Send us a message</h2>
      <p className="text-warm-400 text-sm mb-6">We&apos;ll get back to you within 24 hours.</p>

      <form className="space-y-5" onSubmit={(e) => e.preventDefault()}>
        <div>
          <label htmlFor="name" className="block text-sm font-medium text-foreground mb-1.5">Your Name</label>
          <input
            type="text" id="name" placeholder="Enter your name"
            className="w-full px-4 py-3 rounded-xl border border-warm-200 bg-cream-50/50 text-foreground placeholder:text-warm-300 text-sm focus:outline-none focus:ring-2 focus:ring-rose-200 focus:border-rose-300 transition-all duration-300"
          />
        </div>
        <div>
          <label htmlFor="email" className="block text-sm font-medium text-foreground mb-1.5">Email</label>
          <input
            type="email" id="email" placeholder="your@email.com"
            className="w-full px-4 py-3 rounded-xl border border-warm-200 bg-cream-50/50 text-foreground placeholder:text-warm-300 text-sm focus:outline-none focus:ring-2 focus:ring-rose-200 focus:border-rose-300 transition-all duration-300"
          />
        </div>
        <div>
          <label htmlFor="occasion" className="block text-sm font-medium text-foreground mb-1.5">Occasion</label>
          <select
            id="occasion"
            className="w-full px-4 py-3 rounded-xl border border-warm-200 bg-cream-50/50 text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-rose-200 focus:border-rose-300 transition-all duration-300"
            defaultValue=""
          >
            <option value="" disabled>Select an occasion</option>
            <option>Birthday</option>
            <option>Anniversary</option>
            <option>Valentine&apos;s Day</option>
            <option>Friendship Day</option>
            <option>Just Because ❤️</option>
            <option>Other</option>
          </select>
        </div>
        <div>
          <label htmlFor="message" className="block text-sm font-medium text-foreground mb-1.5">Your Message</label>
          <textarea
            id="message" rows={4} placeholder="Tell us about the gift you have in mind..."
            className="w-full px-4 py-3 rounded-xl border border-warm-200 bg-cream-50/50 text-foreground placeholder:text-warm-300 text-sm focus:outline-none focus:ring-2 focus:ring-rose-200 focus:border-rose-300 transition-all duration-300 resize-none"
          />
        </div>
        <button
          type="submit"
          className="w-full bg-gradient-to-r from-rose-500 to-rose-400 text-white py-3.5 rounded-xl font-semibold text-sm hover:shadow-glow hover:scale-[1.02] active:scale-[0.98] transition-all duration-300"
        >
          Send Message 💌
        </button>
        <p className="text-center text-warm-400 text-xs">
          Or skip the form — just{" "}
          <a href={getGeneralWhatsAppLink()} target="_blank" rel="noopener noreferrer" className="text-rose-500 font-medium hover:underline">
            message us on WhatsApp
          </a>
          {" "}for instant replies!
        </p>
      </form>
    </div>
  );
}
