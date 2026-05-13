import { Instagram, Facebook, Twitter } from "lucide-react";

const links = [
  { label: "Menu", href: "#menu" },
  { label: "Our Story", href: "#story" },
  { label: "Atmosphere", href: "#ambiente" },
  { label: "Reserve", href: "#reservations" },
];

export default function Footer() {
  return (
    <footer className="bg-parchment text-espresso" data-testid="footer">
      <div className="max-w-[1280px] mx-auto px-6 md:px-12 py-20 text-center">
        <h3
          className="font-cinzel text-gold"
          style={{ fontSize: "clamp(36px, 5vw, 56px)", letterSpacing: "0.05em", fontWeight: 700 }}
        >
          La Tavola
        </h3>
        <p className="font-cormorant italic text-espresso/70 mt-3 text-[18px] md:text-[20px]">
          Milano · Cucina dal 1987
        </p>

        <nav className="flex flex-wrap justify-center items-center gap-7 md:gap-10 mt-10">
          {links.map((l) => (
            <a
              key={l.label}
              href={l.href}
              className="gold-link font-jost text-espresso text-[12px] tracking-[0.3em] uppercase"
            >
              {l.label}
            </a>
          ))}
        </nav>

        <div className="flex justify-center items-center gap-6 mt-8">
          {[
            { Icon: Instagram, href: "#", label: "Instagram" },
            { Icon: Facebook, href: "#", label: "Facebook" },
            { Icon: Twitter, href: "#", label: "Twitter" },
          ].map(({ Icon, href, label }) => (
            <a
              key={label}
              href={href}
              aria-label={label}
              className="text-gold hover:text-gold-dark transition-colors duration-300"
            >
              <Icon size={20} />
            </a>
          ))}
        </div>

        <div className="mt-12">
          <svg width="220" height="6" viewBox="0 0 220 6" className="mx-auto" aria-hidden>
            <path d="M0 3 L220 3" stroke="#C9953C" strokeWidth="0.6" opacity="0.55" />
            <circle cx="110" cy="3" r="1.4" fill="#C9953C" />
          </svg>
        </div>
      </div>

      <div className="border-t border-gold/20">
        <div className="max-w-[1280px] mx-auto px-6 md:px-12 py-5 flex flex-col md:flex-row items-center justify-between gap-3">
          <span className="font-jost text-espresso/55 text-[11px] tracking-wide">
            © {new Date().getFullYear()} La Tavola. All rights reserved.
          </span>
          <span className="font-fell italic text-espresso/55 text-[13px]">
            Fatto con amore a Milano
          </span>
        </div>
      </div>
    </footer>
  );
}
