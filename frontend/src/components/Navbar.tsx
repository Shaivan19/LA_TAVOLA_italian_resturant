import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu as MenuIcon, X } from "lucide-react";

const links = [
  { label: "Menu", href: "#menu" },
  { label: "Our Story", href: "#story" },
  { label: "Atmosphere", href: "#ambiente" },
  { label: "Reserve", href: "#reservations" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 80);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      data-testid="navbar"
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? "backdrop-blur-[14px] bg-parchment/70 border-b border-gold/15"
          : "bg-transparent border-b border-transparent"
      }`}
    >
      <div className="max-w-[1400px] mx-auto px-6 md:px-12 py-4 flex items-center justify-between">
        <a
          href="#hero"
          data-testid="navbar-logo"
          className="font-cinzel text-gold text-[20px] md:text-[24px] tracking-[0.08em] no-underline"
          style={{ fontWeight: 700 }}
        >
          La Tavola
        </a>

        <nav className="hidden md:flex items-center gap-9">
          {links.slice(0, 3).map((l) => (
            <a
              key={l.label}
              href={l.href}
              data-testid={`nav-link-${l.label.toLowerCase().replace(/\s+/g, "-")}`}
              className={`gold-link font-jost text-[13px] tracking-[0.18em] uppercase ${
                scrolled ? "text-espresso" : "text-cream"
              }`}
            >
              {l.label}
            </a>
          ))}
          <a
            href="#reservations"
            data-testid="nav-link-reserve"
            className="font-jost text-[13px] tracking-[0.18em] uppercase border border-gold px-5 py-2 rounded-sm text-gold hover:bg-gold hover:text-espresso transition-colors duration-300"
          >
            Reserve
          </a>
        </nav>

        <button
          data-testid="navbar-mobile-toggle"
          aria-label="Open menu"
          className={`md:hidden p-2 ${scrolled ? "text-espresso" : "text-cream"}`}
          onClick={() => setOpen(true)}
        >
          <MenuIcon size={26} />
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            data-testid="mobile-menu-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 bg-espresso z-[60] md:hidden flex flex-col"
          >
            <div className="flex justify-between items-center px-6 py-4">
              <span className="font-cinzel text-gold text-[22px]">La Tavola</span>
              <button
                data-testid="mobile-menu-close"
                aria-label="Close menu"
                onClick={() => setOpen(false)}
                className="text-cream p-2"
              >
                <X size={28} />
              </button>
            </div>
            <nav className="flex-1 flex flex-col items-center justify-center gap-8">
              {links.map((l, i) => (
                <motion.a
                  key={l.label}
                  href={l.href}
                  onClick={() => setOpen(false)}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 + i * 0.08, duration: 0.5 }}
                  className="font-cormorant italic text-cream text-[32px]"
                >
                  {l.label}
                </motion.a>
              ))}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
