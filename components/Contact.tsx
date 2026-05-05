"use client";
import { useEffect, useRef } from "react";

// ── UPDATE THESE VALUES ──────────────────────────────────────
const WHATSAPP_NUMBER = "15551234567"; // E.164 without +
const SHOP_EMAIL = "hello@kingscut.com";
const SHOP_PHONE = "(555) 123-4567";
const SHOP_ADDRESS = "123 Main Street, New York, NY 10001";
const SHOP_HOURS = [
  { day: "Monday – Friday", hours: "9:00 AM – 8:00 PM" },
  { day: "Saturday", hours: "8:00 AM – 6:00 PM" },
  { day: "Sunday", hours: "10:00 AM – 4:00 PM" },
];
// ────────────────────────────────────────────────────────────

export default function Contact() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) =>
        entries.forEach(
          (e) => e.isIntersecting && e.target.classList.add("visible")
        ),
      { threshold: 0.1 }
    );
    const el = sectionRef.current;
    if (!el) return;
    el.querySelectorAll(".reveal").forEach((r) => observer.observe(r));
    return () => observer.disconnect();
  }, []);

  const waMessage = encodeURIComponent(
    "Hi! I'd like to book an appointment at King's Cut. 💈"
  );
  const waLink = `https://wa.me/${WHATSAPP_NUMBER}?text=${waMessage}`;

  return (
    <section
      id="contact"
      ref={sectionRef}
      className="py-24 relative overflow-hidden"
      style={{
        background:
          "linear-gradient(180deg, #1a1208 0%, #0f0b04 100%)",
      }}
    >
      {/* Decorative stripe */}
      <div className="absolute right-0 top-0 bottom-0 w-1 stripe-divider opacity-20" />

      <div className="max-w-6xl mx-auto px-6">
        {/* Header */}
        <div className="reveal text-center mb-16">
          <p className="font-body tracking-[0.3em] text-gold uppercase text-sm mb-4">
            Come See Us
          </p>
          <h2 className="font-display text-5xl md:text-6xl font-black text-cream">
            Book & Contact
          </h2>
          <div className="flex items-center justify-center gap-4 mt-6">
            <div className="h-px w-16 bg-gold/40" />
            <span className="text-gold">✦</span>
            <div className="h-px w-16 bg-gold/40" />
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-10">
          {/* Left – Book via WhatsApp */}
          <div className="reveal">
            <div className="bg-white/5 border border-white/10 rounded-2xl p-10 h-full flex flex-col justify-between">
              <div>
                <h3 className="font-display text-2xl font-bold text-cream mb-4">
                  Book via WhatsApp
                </h3>
                <p className="font-body text-warm-gray leading-relaxed mb-8">
                  The easiest way to get your chair. Drop us a message and
                  we&apos;ll confirm your slot within minutes.
                </p>

                <a
                  href={waLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="wa-pulse inline-flex items-center gap-3 px-8 py-4 bg-[#25D366] text-white font-display font-bold text-base rounded-full hover:bg-[#1ebe59] transition-colors"
                >
                  {/* WhatsApp SVG */}
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    className="w-5 h-5"
                  >
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
                  </svg>
                  Chat on WhatsApp
                </a>
              </div>

              {/* Contact details */}
              <div className="mt-10 space-y-4">
                <a
                  href={`tel:${SHOP_PHONE.replace(/\D/g, "")}`}
                  className="flex items-center gap-3 group"
                >
                  <span className="text-gold text-lg">📞</span>
                  <span className="font-body text-warm-gray group-hover:text-cream transition-colors">
                    {SHOP_PHONE}
                  </span>
                </a>
                <a
                  href={`mailto:${SHOP_EMAIL}`}
                  className="flex items-center gap-3 group"
                >
                  <span className="text-gold text-lg">✉️</span>
                  <span className="font-body text-warm-gray group-hover:text-cream transition-colors">
                    {SHOP_EMAIL}
                  </span>
                </a>
                <div className="flex items-start gap-3">
                  <span className="text-gold text-lg">📍</span>
                  <span className="font-body text-warm-gray">{SHOP_ADDRESS}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Right – Hours */}
          <div className="reveal" style={{ transitionDelay: "120ms" }}>
            <div className="bg-white/5 border border-white/10 rounded-2xl p-10 h-full flex flex-col">
              <h3 className="font-display text-2xl font-bold text-cream mb-8">
                Opening Hours
              </h3>

              <div className="space-y-4 flex-1">
                {SHOP_HOURS.map((h) => (
                  <div
                    key={h.day}
                    className="flex justify-between items-center py-3 border-b border-white/10"
                  >
                    <span className="font-body text-warm-gray">{h.day}</span>
                    <span className="font-display font-bold text-gold text-sm">
                      {h.hours}
                    </span>
                  </div>
                ))}
              </div>

              {/* Walk-ins welcome badge */}
              <div className="mt-10 px-6 py-4 bg-gold/10 border border-gold/30 rounded-xl text-center">
                <span className="text-gold text-xl">💈</span>
                <p className="font-display font-bold text-cream mt-2">
                  Walk-ins Welcome
                </p>
                <p className="font-body text-warm-gray text-sm mt-1">
                  No appointment needed — just stop by!
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
