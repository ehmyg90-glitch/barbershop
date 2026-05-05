"use client";
import { useEffect, useRef } from "react";

export default function Hero() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const items = el.querySelectorAll(".hero-item");
    items.forEach((item, i) => {
      setTimeout(() => {
        (item as HTMLElement).style.opacity = "1";
        (item as HTMLElement).style.transform = "translateY(0)";
      }, 200 + i * 150);
    });
  }, []);

  return (
    <section
      ref={ref}
      className="relative min-h-screen flex flex-col justify-center overflow-hidden"
    >
      {/* Background image */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1503951914875-452162b0f3f1?w=1600&q=80')",
        }}
      />
      {/* Layered overlays */}
      <div className="absolute inset-0 bg-gradient-to-b from-ink/80 via-ink/60 to-ink" />
      <div className="absolute inset-0 bg-gradient-to-r from-ink/70 to-transparent" />

      {/* Decorative vertical line */}
      <div className="absolute left-0 top-0 bottom-0 w-1 stripe-divider opacity-40" />

      {/* Corner ornaments */}
      <div className="absolute top-28 left-8 w-16 h-16 border-l-2 border-t-2 border-gold/30" />
      <div className="absolute top-28 right-8 w-16 h-16 border-r-2 border-t-2 border-gold/30" />
      <div className="absolute bottom-16 left-8 w-16 h-16 border-l-2 border-b-2 border-gold/30" />
      <div className="absolute bottom-16 right-8 w-16 h-16 border-r-2 border-b-2 border-gold/30" />

      {/* Content */}
      <div className="relative z-10 max-w-6xl mx-auto px-6 pt-24">
        <div className="max-w-2xl">
          {/* Eyebrow */}
          <p
            className="hero-item font-body tracking-[0.3em] text-gold uppercase text-sm mb-6 opacity-0"
            style={{
              transition: "opacity 0.7s ease, transform 0.7s ease",
              transform: "translateY(20px)",
            }}
          >
            ✦ Est. 2015 · Premium Grooming ✦
          </p>

          {/* Headline */}
          <h1
            className="hero-item font-display text-6xl md:text-8xl font-black leading-none mb-4 opacity-0"
            style={{
              transition: "opacity 0.7s ease, transform 0.7s ease",
              transform: "translateY(20px)",
            }}
          >
            <span className="block text-cream">THE</span>
            <span className="gold-shimmer block">KING&apos;S</span>
            <span className="block text-cream">CUT</span>
          </h1>

          {/* Divider */}
          <div
            className="hero-item flex items-center gap-4 my-8 opacity-0"
            style={{
              transition: "opacity 0.7s ease, transform 0.7s ease",
              transform: "translateY(20px)",
            }}
          >
            <div className="h-px flex-1 bg-gold/40" />
            <span className="text-gold text-lg">✦</span>
            <div className="h-px w-16 bg-gold/40" />
          </div>

          {/* Tagline */}
          <p
            className="hero-item font-body text-xl text-warm-gray leading-relaxed mb-10 opacity-0"
            style={{
              transition: "opacity 0.7s ease, transform 0.7s ease",
              transform: "translateY(20px)",
            }}
          >
            Classic craft. Modern edge. Walk out feeling like royalty — every
            single time.
          </p>

          {/* CTAs */}
          <div
            className="hero-item flex flex-col sm:flex-row gap-4 opacity-0"
            style={{
              transition: "opacity 0.7s ease, transform 0.7s ease",
              transform: "translateY(20px)",
            }}
          >
            <a
              href="#contact"
              className="group px-8 py-4 bg-gold text-ink font-display font-bold text-base rounded-full hover:bg-gold-light transition-all duration-300 text-center relative overflow-hidden"
            >
              <span className="relative z-10">Book Appointment →</span>
            </a>
            <a
              href="#services"
              className="px-8 py-4 border border-gold/40 text-cream font-body rounded-full hover:border-gold hover:text-gold transition-all duration-300 text-center tracking-wide"
            >
              View Services
            </a>
          </div>

          {/* Stats */}
          <div
            className="hero-item grid grid-cols-3 gap-6 mt-16 opacity-0"
            style={{
              transition: "opacity 0.7s ease, transform 0.7s ease",
              transform: "translateY(20px)",
            }}
          >
            {[
              { value: "10+", label: "Years Experience" },
              { value: "5K+", label: "Happy Clients" },
              { value: "4.9★", label: "Avg. Rating" },
            ].map((s) => (
              <div key={s.label} className="text-center sm:text-left">
                <div className="font-display text-3xl font-black text-gold">
                  {s.value}
                </div>
                <div className="font-body text-xs text-warm-gray tracking-widest uppercase mt-1">
                  {s.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Scroll cue */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-50">
        <span className="font-body text-xs tracking-widest uppercase text-warm-gray">
          Scroll
        </span>
        <div className="w-px h-8 bg-gradient-to-b from-gold to-transparent animate-pulse" />
      </div>
    </section>
  );
}
