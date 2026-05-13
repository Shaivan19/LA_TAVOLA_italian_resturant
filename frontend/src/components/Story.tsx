import { motion } from "framer-motion";
import RomanNumeral from "@/components/shared/RomanNumeral";
import { storyBookPhoto } from "@/data/photos";

export default function Story() {
  return (
    <section
      id="story"
      data-testid="story-section"
      className="relative w-full bg-parchment py-28 md:py-40 overflow-hidden"
    >
      <div className="max-w-[1280px] mx-auto px-6 md:px-12 grid md:grid-cols-2 gap-12 md:gap-20 items-center relative">
        <RomanNumeral numeral="I" className="-top-10 -left-4 md:-left-10" />

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="relative z-10"
        >
          <p className="font-cinzel text-gold text-[11px] tracking-[0.4em] uppercase mb-4">
            Our Story
          </p>
          <h2
            className="font-cormorant italic text-espresso"
            style={{ fontSize: "clamp(40px, 5vw, 64px)", lineHeight: 1.05, fontWeight: 500 }}
            data-testid="story-heading"
          >
            A Family Table
          </h2>
          <p className="font-fell italic text-espresso/70 mt-6 text-[20px] md:text-[22px] leading-relaxed">
            &ldquo;Every dish is a letter home.&rdquo;
          </p>

          <div
            className="mt-8 space-y-5 font-cormorant text-espresso/85 text-[18px] md:text-[19px] leading-[1.7]"
            style={{ fontWeight: 400 }}
          >
            <p>
              In the autumn of 1987, Rosa Ferretti opened a narrow door on Via Montenapoleone with
              nine tables, a wood-fired oven and a wedding gift from her mother — a leather-bound
              recipe book filled with the cooking of three generations of women from the hills
              outside Bologna.
            </p>
            <p>
              We still cook the way Nonna Rosa did. Slowly. With the windows open in summer and the
              oven roaring in winter. Pasta rolled at six in the morning, ragù that breathes for
              eight hours, bread we tear with our hands.
            </p>
            <p>
              Our suppliers are friends. The cheese comes from a single dairy in the Veneto, the
              olive oil from one grove in Puglia, the wine from cousins in Piemonte and Toscana.
              We change the menu with the season, never with the trend.
            </p>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.9, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
          className="relative flex flex-col items-center justify-center"
          data-testid="story-book"
        >
          <div className="relative w-full max-w-[480px]">
            <div className="absolute -inset-3 border border-gold/30 rounded-sm pointer-events-none" />
            <div className="overflow-hidden rounded-sm">
              <img
                src={storyBookPhoto}
                alt="Our family recipe book — est. 1987"
                loading="lazy"
                className="w-full h-auto object-cover sepia-soft transition-transform duration-[1200ms] hover:scale-[1.04]"
              />
            </div>
          </div>
          <p className="font-fell italic text-espresso/55 mt-6 text-[15px] text-center">
            Our family recipe book — Est. 1987
          </p>
        </motion.div>
      </div>

      <div className="mt-24 md:mt-28 overflow-hidden border-y border-gold/25 py-4">
        <div className="flex whitespace-nowrap animate-marquee-x">
          {Array.from({ length: 2 }).map((_, k) => (
            <div
              key={k}
              className="flex shrink-0 items-center gap-12 pr-12 font-jost text-gold text-[11px] tracking-[0.4em] uppercase"
            >
              {[
                "Handmade Pasta",
                "Wood-Fired Oven",
                "Locally Sourced",
                "Family Recipes",
                "Milano",
                "Dal 1987",
                "Nonna Rosa",
                "Stagione per Stagione",
              ].map((t, i) => (
                <span key={i} className="flex items-center gap-12">
                  <span>·</span>
                  <span>{t}</span>
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
