"use client";
import { useEffect, useRef } from "react";

const services = [
  {
    icon: "✂️",
    name: "Classic Haircut",
    desc: "Precision cut tailored to your face shape. Includes consultation, wash, and style.",
  },
  {
    icon: "🪒",
    name: "Hot Towel Shave",
    desc: "Traditional straight-razor shave with hot towel prep and aftershave balm.",
  },
  {
    icon: "💈",
    name: "Beard Trim & Shape",
    desc: "Sculpted lines, sharp edges, and a clean finish for any beard style.",
  },
  {
    icon: "👑",
    name: "The King's Package",
    desc: "Full haircut + hot shave + beard shape + head massage. The works.",
  },
  {
    icon: "🎨",
    name: "Hair Color & Fade",
    desc: "Custom color, highlights, or signature fades from our master stylists.",
  },
  {
    icon: "🧴",
    name: "Scalp Treatment",
    desc: "Deep conditioning scalp massage and treatment for healthy hair growth.",
  },
];

export default function Services() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
          }
        });
      },
      { threshold: 0.1 }
    );

    const el = sectionRef.current;
    if (!el) return;
    el.querySelectorAll(".reveal").forEach((r) => observer.observe(r));
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="services"
      ref={sectionRef}
      className="py-24 bg-ink relative overflow-hidden"
    >
      {/* Background detail */}
      <div className="absolute right-0 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-gold/20 to-transparent" />

      <div className="max-w-6xl mx-auto px-6">
        {/* Section header */}
        <div className="reveal text-center mb-16">
          <p className="font-body tracking-[0.3em] text-gold uppercase text-sm mb-4">
            What We Offer
          </p>
          <h2 className="font-display text-5xl md:text-6xl font-black text-cream">
            Our Services
          </h2>
          <div className="flex items-center justify-center gap-4 mt-6">
            <div className="h-px w-16 bg-gold/40" />
            <span className="text-gold">✦</span>
            <div className="h-px w-16 bg-gold/40" />
          </div>
        </div>

        {/* Services grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((s, i) => (
            <div
              key={s.name}
              className="reveal card-lift"
              style={{ transitionDelay: `${i * 80}ms` }}
            >
              <div className="h-full bg-gradient-to-br from-white/5 to-white/[0.02] border border-white/10 rounded-2xl p-8 hover:border-gold/30 transition-colors group">
                <div className="text-4xl mb-5">{s.icon}</div>
                <h3 className="font-display text-xl font-bold text-cream mb-3 group-hover:text-gold transition-colors">
                  {s.name}
                </h3>
                <p className="font-body text-warm-gray leading-relaxed text-sm">
                  {s.desc}
                </p>
                <div className="mt-6 w-8 h-0.5 bg-gold/40 group-hover:w-full transition-all duration-500" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
