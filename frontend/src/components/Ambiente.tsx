import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";
import Scene3D from "@/components/Scene3D";
import RoomScene from "@/components/RoomScene";
import RomanNumeral from "@/components/shared/RomanNumeral";
import { interiorPhotos, interiorOverlays } from "@/data/photos";

export default function Ambiente() {
  const [lightbox, setLightbox] = useState<string | null>(null);

  return (
    <section
      id="ambiente"
      data-testid="ambiente-section"
      className="relative w-full bg-cream py-24 md:py-36 overflow-hidden"
    >
      <div className="max-w-[1320px] mx-auto px-6 md:px-12 relative">
        <RomanNumeral numeral="II" className="-top-12 left-0 md:left-6" />

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8 }}
          className="relative z-10 text-center md:text-left"
        >
          <p className="font-cinzel text-gold text-[11px] tracking-[0.4em] uppercase mb-4">
            The Atmosphere
          </p>
          <h2
            className="font-cinzel text-espresso"
            style={{ fontSize: "clamp(40px, 5.5vw, 72px)", letterSpacing: "0.05em", fontWeight: 700 }}
            data-testid="ambiente-heading"
          >
            L'Ambiente
          </h2>
          <p className="font-fell italic text-espresso/65 mt-4 text-[20px] md:text-[24px]">
            Where every corner tells a story.
          </p>
        </motion.div>

        {/* Masonry */}
        <div
          className="mt-14 md:mt-20"
          style={{ columnGap: "12px" }}
          data-testid="ambiente-masonry"
        >
          <div className="md:hidden columns-1" style={{ columnGap: 12 }}>
            <Grid items={interiorPhotos} overlays={interiorOverlays} setLightbox={setLightbox} />
          </div>
          <div className="hidden md:block lg:hidden columns-2" style={{ columnGap: 12 }}>
            <Grid items={interiorPhotos} overlays={interiorOverlays} setLightbox={setLightbox} />
          </div>
          <div className="hidden lg:block columns-3" style={{ columnGap: 12 }}>
            <Grid items={interiorPhotos} overlays={interiorOverlays} setLightbox={setLightbox} />
          </div>
        </div>

        {/* 3D Room — desktop only */}
        <div className="hidden md:block mt-24 rounded-2xl overflow-hidden border border-gold/25" style={{ height: "65vh" }}>
          <Scene3D
            camera={{ position: [0, 1.3, 4], fov: 55 }}
            frameloop="always"
            fallbackColor="#1C0E05"
          >
            <RoomScene />
          </Scene3D>
        </div>

        {/* Mobile fallback photo */}
        <div className="md:hidden mt-16 rounded-2xl overflow-hidden border border-gold/25 aspect-[4/3]">
          <img
            src={interiorPhotos[3]}
            alt="La Tavola dining room"
            loading="lazy"
            className="w-full h-full object-cover sepia-soft"
          />
        </div>

        <div className="mt-16 md:mt-20 grid md:grid-cols-3 gap-10 md:gap-14">
          {[
            { t: "The Space", d: ["A 19th-century palazzo on Via Montenapoleone.", "Beamed ceilings, walnut floors, candles in copper."] },
            { t: "The Light", d: ["Warm as a Tuscan evening.", "Candle-bright at every table — the rest is shadow."] },
            { t: "The Sound", d: ["Vinyl from Milano in the soft hours.", "Quiet enough to hear the espresso pour."] },
          ].map((c, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: i * 0.1 }}
            >
              <p className="font-cinzel text-gold text-[10px] tracking-[0.45em] uppercase mb-3">
                {String(i + 1).padStart(2, "0")}
              </p>
              <h4 className="font-cormorant italic text-espresso text-[28px] md:text-[32px] mb-3">
                {c.t}
              </h4>
              <div className="w-10 h-px bg-gold/40 mb-4" />
              {c.d.map((line, j) => (
                <p key={j} className="font-cormorant text-espresso/75 text-[17px] md:text-[18px] leading-relaxed">
                  {line}
                </p>
              ))}
            </motion.div>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {lightbox && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-[110] flex items-center justify-center p-6 cursor-zoom-out"
            style={{ background: "rgba(13, 9, 5, 0.96)" }}
            onClick={() => setLightbox(null)}
            data-testid="ambiente-lightbox"
          >
            <button
              className="absolute top-6 right-6 text-gold border border-gold/40 rounded-full w-12 h-12 flex items-center justify-center"
              aria-label="Close"
            >
              <X size={22} />
            </button>
            <motion.img
              initial={{ scale: 0.95 }}
              animate={{ scale: 1 }}
              src={lightbox}
              alt="Restaurant interior"
              className="max-w-[90vw] max-h-[88vh] object-contain rounded-lg"
            />
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

function Grid({
  items,
  overlays,
  setLightbox,
}: {
  items: string[];
  overlays: string[];
  setLightbox: (s: string | null) => void;
}) {
  return (
    <>
      {items.map((src, i) => (
        <motion.figure
          key={i}
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.7, delay: (i % 4) * 0.08 }}
          className="relative mb-3 break-inside-avoid overflow-hidden rounded-lg group cursor-zoom-in"
          onClick={() => setLightbox(src)}
          data-testid={`ambiente-photo-${i}`}
        >
          <img
            src={src}
            loading="lazy"
            alt={overlays[i % overlays.length]}
            className="w-full h-auto block transition-transform duration-700 group-hover:scale-105"
          />
          <figcaption className="absolute inset-0 bg-espresso/70 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-end p-5">
            <span className="font-fell italic text-cream text-[20px] md:text-[22px]">
              {overlays[i % overlays.length]}
            </span>
          </figcaption>
        </motion.figure>
      ))}
    </>
  );
}
