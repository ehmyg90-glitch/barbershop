"use client";
import { useEffect, useRef, useState } from "react";
import Image from "next/image";

const photos = [
  {
    src: "https://images.unsplash.com/photo-1621605815971-fbc98d665033?w=600&q=80",
    alt: "Fresh fade haircut",
    label: "Skin Fade",
  },
  {
    src: "https://images.unsplash.com/photo-1599351431202-1e0f0137899a?w=600&q=80",
    alt: "Classic barbershop interior",
    label: "Our Shop",
  },
  {
    src: "https://images.unsplash.com/photo-1633681926022-84c23e8cb2d6?w=600&q=80",
    alt: "Barber tools",
    label: "Master Tools",
  },
  {
    src: "https://images.unsplash.com/photo-1578301978693-85fa9c0320b9?w=600&q=80",
    alt: "Straight razor shave",
    label: "Hot Shave",
  },
  {
    src: "https://images.unsplash.com/photo-1540518614846-7eded433c457?w=600&q=80",
    alt: "Beard trim",
    label: "Beard Sculpt",
  },
  {
    src: "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?w=600&q=80",
    alt: "Haircut style",
    label: "Classic Cut",
  },
];

export default function Gallery() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [lightbox, setLightbox] = useState<null | (typeof photos)[0]>(null);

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

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightbox(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <section
      id="gallery"
      ref={sectionRef}
      className="py-24 bg-ink relative overflow-hidden"
    >
      <div className="max-w-6xl mx-auto px-6">
        {/* Header */}
        <div className="reveal text-center mb-16">
          <p className="font-body tracking-[0.3em] text-gold uppercase text-sm mb-4">
            The Work
          </p>
          <h2 className="font-display text-5xl md:text-6xl font-black text-cream">
            Gallery
          </h2>
          <div className="flex items-center justify-center gap-4 mt-6">
            <div className="h-px w-16 bg-gold/40" />
            <span className="text-gold">✦</span>
            <div className="h-px w-16 bg-gold/40" />
          </div>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {photos.map((photo, i) => (
            <button
              key={photo.src}
              className="reveal gallery-item relative overflow-hidden rounded-xl aspect-square group cursor-pointer text-left"
              style={{ transitionDelay: `${i * 80}ms` }}
              onClick={() => setLightbox(photo)}
            >
              <Image
                src={photo.src}
                alt={photo.alt}
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-110"
                sizes="(max-width: 768px) 50vw, 33vw"
              />
              {/* Overlay */}
              <div className="overlay absolute inset-0 bg-gradient-to-t from-ink/90 via-ink/20 to-transparent flex flex-col justify-end p-5">
                <span className="font-display text-cream font-bold text-base">
                  {photo.label}
                </span>
                <span className="font-body text-gold text-xs tracking-widest uppercase mt-1">
                  View →
                </span>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      {lightbox && (
        <div
          className="fixed inset-0 z-50 bg-ink/95 flex items-center justify-center p-4 cursor-pointer"
          onClick={() => setLightbox(null)}
        >
          <div
            className="relative w-full max-w-2xl max-h-[80vh] rounded-2xl overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <Image
              src={lightbox.src}
              alt={lightbox.alt}
              width={800}
              height={600}
              className="w-full h-full object-cover rounded-2xl"
            />
            <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-ink/90 to-transparent p-6">
              <span className="font-display text-cream text-xl font-bold">
                {lightbox.label}
              </span>
            </div>
            <button
              onClick={() => setLightbox(null)}
              className="absolute top-4 right-4 w-10 h-10 rounded-full bg-ink/80 border border-white/20 text-cream flex items-center justify-center hover:border-gold transition-colors"
            >
              ✕
            </button>
          </div>
        </div>
      )}
    </section>
  );
}
