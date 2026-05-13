import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import Scene3D from "@/components/Scene3D";
import DishScene from "@/components/DishMeshes";
import WavyDivider from "@/components/shared/WavyDivider";
import { dishes, type Dish } from "@/data/dishes";
import DishModal from "@/components/DishModal";

export default function Menu() {
  const scrollerRef = useRef<HTMLDivElement>(null);
  const [paused, setPaused] = useState(false);
  const [openDish, setOpenDish] = useState<Dish | null>(null);

  // Auto-scroll with seamless loop using duplicated cards
  useEffect(() => {
    const el = scrollerRef.current;
    if (!el) return;
    let raf = 0;
    let pos = 0;
    const tick = () => {
      if (!paused && el) {
        pos += 0.6;
        // Half because we render the array twice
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
            whileHover={{ scale: 1.03 }}
            transition={{ duration: 0.35 }}
            data-testid={`dish-card-${d.id}`}
            className="group relative shrink-0 w-[300px] md:w-[340px] rounded-2xl overflow-hidden text-left"
            style={{
              height: 500,
              background: "#1C1208",
              border: "1px solid #C9953C",
              boxShadow: "0 0 0 rgba(201,149,60,0)",
            }}
          >
            <div className="absolute inset-0 transition-shadow duration-500 group-hover:shadow-[0_0_28px_rgba(201,149,60,0.35)] pointer-events-none rounded-2xl" />
            <div className="h-[260px] w-full">
              <Scene3D
                camera={{ position: [0, 1.4, 3.4], fov: 50 }}
                frameloop="always"
                fallbackColor="#1C1208"
              >
                <DishScene id={d.id} />
              </Scene3D>
            </div>
            <div className="px-6 pt-5 pb-6 flex flex-col gap-2.5 text-cream">
              <p className="font-jost text-gold text-[10.5px] tracking-[0.35em] uppercase">
                {d.origin}
              </p>
              <h3 className="font-fell italic text-cream text-[22px] leading-snug">
                {d.name}
              </h3>
              <div className="mt-auto flex items-center justify-between pt-4 border-t border-gold/20">
                <span className="font-jost text-[10px] tracking-[0.3em] uppercase text-cream/60">
                  Tap to read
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
