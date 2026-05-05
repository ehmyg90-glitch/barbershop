export default function Footer() {
  return (
    <footer className="bg-[#0f0b04] border-t border-white/10 py-10">
      <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-6">
        {/* Brand */}
        <div className="flex items-center gap-3">
          <div className="barberpole w-2.5 h-7 rounded-full" />
          <span className="font-display font-bold text-cream tracking-widest text-lg">
            KING&apos;S CUT
          </span>
        </div>

        {/* Links */}
        <nav className="flex gap-6">
          {["#services", "#pricing", "#gallery", "#contact"].map((href) => (
            <a
              key={href}
              href={href}
              className="font-body text-xs tracking-widest uppercase text-warm-gray hover:text-gold transition-colors"
            >
              {href.replace("#", "")}
            </a>
          ))}
        </nav>

        {/* Copyright */}
        <p className="font-body text-xs text-warm-gray/50 text-center">
          © {new Date().getFullYear()} King&apos;s Cut. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
