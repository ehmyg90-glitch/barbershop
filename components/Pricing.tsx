"use client";
import { useEffect, useRef } from "react";

const plans = [
  {
    name: "Essential",
    tag: "Quick & Clean",
    price: 25,
    featured: false,
    items: [
      "Classic Haircut",
      "Beard Line-Up",
      "Hot Towel Finish",
      "Style & Blow Dry",
    ],
  },
  {
    name: "Signature",
    tag: "Most Popular",
    price: 45,
    featured: true,
    items: [
      "Premium Haircut",
      "Full Beard Trim & Shape",
      "Hot Towel Shave",
      "Head Massage",
      "Style & Product",
    ],
  },
  {
    name: "King's Package",
    tag: "The Full Works",
    price: 75,
    featured: false,
    items: [
      "Master-Level Cut",
      "Straight-Razor Shave",
      "Beard Sculpt",
      "Scalp Treatment",
      "Head & Shoulder Massage",
      "Premium Products",
    ],
  },
];

const addons = [
  { name: "Hair Wash & Condition", price: 8 },
  { name: "Beard Color", price: 15 },
  { name: "Hair Color (Full)", price: 40 },
  { name: "Kids Cut (under 12)", price: 18 },
  { name: "Senior Cut (60+)", price: 20 },
];

export default function Pricing() {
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

  return (
    <section
      id="pricing"
      ref={sectionRef}
      className="py-24 relative overflow-hidden"
      style={{
        background:
          "linear-gradient(180deg, #1a1208 0%, #211608 50%, #1a1208 100%)",
      }}
    >
      {/* Decorative left stripe */}
      <div className="absolute left-0 top-0 bottom-0 w-1 stripe-divider opacity-20" />

      <div className="max-w-6xl mx-auto px-6">
        {/* Header */}
        <div className="reveal text-center mb-16">
          <p className="font-body tracking-[0.3em] text-gold uppercase text-sm mb-4">
            Transparent Rates
          </p>
          <h2 className="font-display text-5xl md:text-6xl font-black text-cream">
            Pricing
          </h2>
          <div className="flex items-center justify-center gap-4 mt-6">
            <div className="h-px w-16 bg-gold/40" />
            <span className="text-gold">✦</span>
            <div className="h-px w-16 bg-gold/40" />
          </div>
        </div>

        {/* Plans */}
        <div className="grid md:grid-cols-3 gap-6 mb-14">
          {plans.map((plan, i) => (
            <div
              key={plan.name}
              className={`reveal card-lift relative rounded-2xl p-8 flex flex-col ${
                plan.featured
                  ? "bg-gradient-to-br from-gold/20 to-gold/5 border-2 border-gold"
                  : "bg-white/5 border border-white/10 hover:border-gold/30 transition-colors"
              }`}
              style={{ transitionDelay: `${i * 100}ms` }}
            >
              {plan.featured && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 px-6 py-1.5 bg-gold text-ink text-xs font-display font-bold rounded-full tracking-wide whitespace-nowrap">
                  ★ Most Popular
                </div>
              )}

              <div className="mb-6">
                <p className="font-body text-xs tracking-widest uppercase text-gold mb-2">
                  {plan.tag}
                </p>
                <h3 className="font-display text-2xl font-black text-cream">
                  {plan.name}
                </h3>
              </div>

              <div className="mb-8">
                <span className="font-display text-5xl font-black text-cream">
                  ${plan.price}
                </span>
                <span className="font-body text-warm-gray text-sm ml-1">
                  / session
                </span>
              </div>

              <ul className="flex-1 space-y-3 mb-8">
                {plan.items.map((item) => (
                  <li key={item} className="flex items-center gap-3">
                    <span className="text-gold text-sm">✓</span>
                    <span className="font-body text-warm-gray text-sm">
                      {item}
                    </span>
                  </li>
                ))}
              </ul>

              <a
                href="#contact"
                className={`w-full py-3 rounded-full font-display font-bold text-sm text-center transition-all duration-300 ${
                  plan.featured
                    ? "bg-gold text-ink hover:bg-gold-light"
                    : "border border-gold/40 text-cream hover:border-gold hover:text-gold"
                }`}
              >
                Book This →
              </a>
            </div>
          ))}
        </div>

        {/* Add-ons */}
        <div className="reveal">
          <div className="bg-white/[0.03] border border-white/10 rounded-2xl p-8">
            <h3 className="font-display text-xl font-bold text-cream mb-6 text-center">
              Add-Ons & Extras
            </h3>
            <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-4">
              {addons.map((a) => (
                <div
                  key={a.name}
                  className="flex justify-between items-center py-3 border-b border-white/10"
                >
                  <span className="font-body text-warm-gray text-sm">
                    {a.name}
                  </span>
                  <span className="font-display font-bold text-gold">
                    +${a.price}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
