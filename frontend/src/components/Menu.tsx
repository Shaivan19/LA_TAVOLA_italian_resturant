import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import WavyDivider from "@/components/shared/WavyDivider";
import { dishes, type Dish } from "@/data/dishes";
import { dishPhotos, fallbackFoodPhoto } from "@/data/photos";
import DishModal from "@/components/DishModal";

export default function Menu() {
  const scrollerRef = useRef<HTMLDivElement>(null);
  const [paused, setPaused] = useState(false);
  const [openDish, setOpenDish] = useState<Dish | null>(null);

  // Seamless auto-scroll
  useEffect(() => {
    const el = scrollerRef.current;
    if (!el) return;
    let raf = 0;
    let pos = 0;
    const tick = () => {
      if (!paused && el) {
        pos += 0.55;
        const half = el.scrollWidth / 2;
        if (pos >= half) pos = 0;
        el.scrollLeft = pos;
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [paused]);

  const list = [...dishes, ...dishes];

  return (
    <section
      id="menu"
      data-testid="menu-section"
      className="relative w-full bg-parchment py-24 md:py-36 overflow-hidden"
    >
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.8 }}
        className="text-center px-6"
      >
        <div className="flex justify-center mb-6">
          <WavyDivider />
        </div>
        <h2
          className="font-cinzel text-espresso"
          style={{ fontSize: "clamp(40px, 5.5vw, 72px)", letterSpacing: "0.05em", fontWeight: 700 }}
          data-testid="menu-heading"
        >
          Il Menù
        </h2>
        <p className="font-fell italic text-espresso/65 mt-5 text-[18px] md:text-[22px]">
          Piatti preparati con amore, stagione per stagione.
        </p>
        <div className="flex justify-center mt-6">
          <WavyDivider />
        </div>
      </motion.div>

      <div
        ref={scrollerRef}
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
        onTouchStart={() => setPaused(true)}
        onTouchEnd={() => setPaused(false)}
        className="no-scrollbar mt-16 md:mt-20 flex gap-6 md:gap-8 overflow-x-scroll px-6 md:px-12"
        style={{ scrollBehavior: "auto" }}
        data-testid="menu-scroller"
      >
        {list.map((d, i) => (
          <motion.button
            key={`${d.id}-${i}`}
            onClick={() => setOpenDish(d)}
            whileHover={{ y: -4 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            data-testid={`dish-card-${d.id}`}
            className="group relative shrink-0 w-[300px] md:w-[340px] rounded-2xl overflow-hidden text-left bg-espresso border border-gold/40 hover:border-gold transition-colors duration-500 hover:shadow-[0_18px_50px_-12px_rgba(201,149,60,0.45)]"
            style={{ height: 500 }}
          >
            <div className="relative h-[300px] w-full overflow-hidden bg-espresso">
              <img
                src={dishPhotos[d.id][0]}
                alt={d.name}
                loading="lazy"
                onError={(e) => {
                  const img = e.currentTarget;
                  if (img.src !== fallbackFoodPhoto) img.src = fallbackFoodPhoto;
                }}
                className="w-full h-full object-cover transition-transform duration-[1200ms] group-hover:scale-110"
              />
              <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-espresso via-espresso/60 to-transparent" />
              <span className="absolute top-4 left-4 inline-block px-3 py-1 rounded-full bg-espresso/70 backdrop-blur-sm border border-gold/30 font-jost text-gold text-[9.5px] tracking-[0.3em] uppercase">
                {d.origin}
              </span>
            </div>
            <div className="px-6 pt-5 pb-6 flex flex-col gap-3 text-cream h-[200px]">
              <h3 className="font-fell italic text-cream text-[22px] leading-snug">
                {d.name}
              </h3>
              <p className="font-cormorant text-cream/60 text-[15px] leading-snug line-clamp-2 italic">
                {d.story.split(".")[0]}.
              </p>
              <div className="mt-auto flex items-center justify-between pt-3 border-t border-gold/20">
                <span className="font-jost text-[10px] tracking-[0.3em] uppercase text-cream/60 group-hover:text-gold transition-colors">
                  Read the story →
                </span>
                <span className="font-jost text-[18px] text-gold">{d.price}</span>
              </div>
            </div>
          </motion.button>
        ))}
      </div>

      <DishModal dish={openDish} onClose={() => setOpenDish(null)} />
    </section>
  );
}
