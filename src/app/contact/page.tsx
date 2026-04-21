import type { Metadata } from "next";
import { getGeneralWhatsAppLink, WHATSAPP_NUMBER } from "@/data/products";
import ContactForm from "@/components/ContactForm";

export const metadata: Metadata = {
  title: "Contact | BeauGifting - Get in Touch",
  description: "Reach out to BeauGifting via WhatsApp or Instagram. We'd love to help you create the perfect handmade gift.",
};

export default function ContactPage() {
  return (
    <main className="pt-28 pb-20">
      {/* Header */}
      <section className="max-w-7xl mx-auto px-5 sm:px-8 mb-14">
        <div className="max-w-2xl mx-auto text-center">
          <span className="inline-block text-sm font-semibold text-rose-400 uppercase tracking-wider mb-3">
            Get in Touch
          </span>
          <h1 className="font-display text-4xl sm:text-5xl font-bold text-foreground leading-tight mb-4">
            Let&apos;s create something <span className="text-gradient">beautiful</span>
          </h1>
          <p className="text-warm-400 text-base sm:text-lg leading-relaxed">
            Have a gift idea? Want to customize an order? We&apos;d love to hear from you. The easiest way to reach us is WhatsApp!
          </p>
        </div>
      </section>

      <div className="max-w-5xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Contact Cards */}
          <div className="space-y-5">
            {/* WhatsApp */}
            <a
              href={getGeneralWhatsAppLink()}
              target="_blank"
              rel="noopener noreferrer"
              id="contact-whatsapp"
              className="group block bg-gradient-to-br from-green-50 to-emerald-50 rounded-3xl p-8 border border-green-100/50 hover:shadow-card hover:-translate-y-1 transition-all duration-500"
            >
              <div className="flex items-start gap-5">
                <div className="w-14 h-14 rounded-2xl bg-green-500 flex items-center justify-center text-white shrink-0 group-hover:scale-110 transition-transform duration-500">
                  <svg width="24" height="24" fill="currentColor" viewBox="0 0 24 24"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
                </div>
                <div>
                  <h3 className="font-display font-semibold text-foreground text-lg mb-1">WhatsApp (Fastest!)</h3>
                  <p className="text-warm-400 text-sm leading-relaxed mb-2">Message us directly for orders, customizations, or any questions. We usually reply within minutes.</p>
                  <span className="inline-flex items-center gap-1 text-green-600 text-sm font-semibold">
                    Chat Now
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
                  </span>
                </div>
              </div>
            </a>

            {/* Instagram */}
            <a
              href="https://instagram.com/beaugifting"
              target="_blank"
              rel="noopener noreferrer"
              id="contact-instagram"
              className="group block bg-gradient-to-br from-purple-50 to-pink-50 rounded-3xl p-8 border border-purple-100/50 hover:shadow-card hover:-translate-y-1 transition-all duration-500"
            >
              <div className="flex items-start gap-5">
                <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-purple-500 via-pink-500 to-orange-400 flex items-center justify-center text-white shrink-0 group-hover:scale-110 transition-transform duration-500">
                  <svg width="24" height="24" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/></svg>
                </div>
                <div>
                  <h3 className="font-display font-semibold text-foreground text-lg mb-1">Instagram</h3>
                  <p className="text-warm-400 text-sm leading-relaxed mb-2">Follow us for latest designs, behind-the-scenes, and customer reviews. DM us anytime!</p>
                  <span className="inline-flex items-center gap-1 text-purple-600 text-sm font-semibold">
                    @beaugifting
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
                  </span>
                </div>
              </div>
            </a>

            {/* Info Cards */}
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-white rounded-2xl p-5 shadow-soft border border-warm-100/30 text-center">
                <span className="text-2xl block mb-2">📱</span>
                <p className="text-xs text-warm-400 mb-1">Phone</p>
                <a href={`tel:+${WHATSAPP_NUMBER}`} className="text-sm font-semibold text-foreground hover:text-rose-500 transition-colors">+{WHATSAPP_NUMBER}</a>
              </div>
              <div className="bg-white rounded-2xl p-5 shadow-soft border border-warm-100/30 text-center">
                <span className="text-2xl block mb-2">📧</span>
                <p className="text-xs text-warm-400 mb-1">Email</p>
                <a href="mailto:hello@beaugifting.in" className="text-sm font-semibold text-foreground hover:text-rose-500 transition-colors">hello@beaugifting.in</a>
              </div>
            </div>
          </div>

          {/* Contact Form (Client Component) */}
          <ContactForm />
        </div>
      </div>
    </main>
  );
}
