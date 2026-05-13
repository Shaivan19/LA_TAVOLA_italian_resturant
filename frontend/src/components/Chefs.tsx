import { motion } from "framer-motion";
import Laurel from "@/components/shared/Laurel";
import { chefPhotos } from "@/data/photos";

const chefs = [
  {
    key: "marco",
    name: "Marco Ferretti",
    title: "Head Chef",
    quote: "Cooking is memory made edible.",
    bio: "Grandson of Nonna Rosa. Trained in Modena, returned home in 2014.",
  },
  {
    key: "giulia",
    name: "Giulia Conti",
    title: "Pastry Chef",
    quote: "Sweetness is an art of patience.",
    bio: "From a small bakery in Treviso. Champion of the lost desserts of the Veneto.",
  },
  {
    key: "lorenzo",
    name: "Lorenzo Bianchi",
    title: "Sommelier",
    quote: "Every bottle has a story to tell.",
    bio: "Master Sommelier since 2018. Speaks six dialects of wine.",
  },
];

export default function Chefs() {
  return (
    <section
      id="chefs"
      data-testid="chefs-section"
      className="relative w-full bg-parchment py-24 md:py-32 overflow-hidden"
    >
      <div className="max-w-[1320px] mx-auto px-6 md:px-12">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8 }}
          className="text-center"
        >
          <p className="font-cinzel text-gold text-[11px] tracking-[0.4em] uppercase mb-5">
            The Hands Behind the Plates
          </p>
          <div className="flex items-center justify-center gap-8">
            <Laurel side="left" />
            <h2
              className="font-cinzel text-espresso"
              style={{ fontSize: "clamp(40px, 5.5vw, 72px)", letterSpacing: "0.05em", fontWeight: 700 }}
              data-testid="chefs-heading"
            >
              Il Cuoco
            </h2>
            <Laurel side="right" />
          </div>
          <p className="font-fell italic text-espresso/65 mt-5 text-[18px] md:text-[22px]">
            Three hands, one table — three lifetimes of practice.
          </p>
        </motion.div>

        <div className="mt-14 md:mt-20 grid md:grid-cols-3 gap-7 md:gap-9">
          {chefs.map((c, i) => (
            <motion.article
              key={c.key}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.8, delay: i * 0.15, ease: [0.22, 1, 0.36, 1] }}
              className="group relative bg-cream border border-gold/25 rounded-sm overflow-hidden flex flex-col hover:border-gold transition-colors duration-500"
              data-testid={`chef-card-${c.key}`}
            >
              <div className="relative w-full aspect-[3/4] overflow-hidden bg-espresso">
                <img
                  src={chefPhotos[c.key]}
                  alt={c.name}
                  loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-[1500ms] group-hover:scale-[1.06] sepia-soft"
                />
                <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-espresso/85 via-espresso/30 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-6 text-cream">
                  <p className="font-jost text-gold text-[10px] tracking-[0.4em] uppercase mb-2">
                    {c.title}
                  </p>
                  <h3
                    className="font-cormorant italic"
                    style={{ fontSize: "clamp(26px, 2vw, 30px)", lineHeight: 1.05, fontWeight: 500 }}
                  >
                    {c.name}
                  </h3>
                </div>
              </div>

              <div className="p-6 md:p-7 flex flex-col gap-3 flex-1">
                <p className="font-fell italic text-espresso/85 text-[18px] leading-snug">
                  &ldquo;{c.quote}&rdquo;
                </p>
                <div className="w-10 h-px bg-gold/40 my-1" />
                <p className="font-cormorant text-espresso/70 text-[15px] leading-relaxed">
                  {c.bio}
                </p>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
