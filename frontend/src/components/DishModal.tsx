import { useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";
import { type Dish } from "@/data/dishes";
import { dishPhotos, fallbackFoodPhoto } from "@/data/photos";
import { toast } from "sonner";

interface Props {
  dish: Dish | null;
  onClose: () => void;
}

export default function DishModal({ dish, onClose }: Props) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    if (dish) {
      document.body.style.overflow = "hidden";
      window.addEventListener("keydown", onKey);
    }
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [dish, onClose]);

  return (
    <AnimatePresence>
      {dish && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.35 }}
          className="fixed inset-0 z-[100] overflow-y-auto"
          style={{ background: "#0D0905" }}
          data-testid="dish-modal"
          onClick={(e) => e.target === e.currentTarget && onClose()}
        >
          <motion.div
            initial={{ scale: 0.92, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.96, opacity: 0 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="relative max-w-[1100px] mx-auto px-6 md:px-12 py-16 md:py-24 text-cream"
          >
            <button
              onClick={onClose}
              data-testid="dish-modal-close"
              aria-label="Close"
              className="absolute top-6 right-6 md:top-8 md:right-12 w-12 h-12 rounded-full border border-gold/40 text-gold flex items-center justify-center hover:bg-gold hover:text-espresso transition-colors duration-300"
            >
              <X size={22} />
            </button>

            <p className="font-jost text-gold text-[11px] tracking-[0.4em] uppercase">
              {dish.origin}
            </p>
            <h3
              className="font-cormorant italic text-cream mt-3"
              style={{ fontSize: "clamp(36px, 5vw, 64px)", lineHeight: 1.05 }}
            >
              {dish.name}
            </h3>

            <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-4">
              {dishPhotos[dish.id]?.map((src, i) => (
                <div
                  key={i}
                  className="overflow-hidden rounded-xl bg-espresso aspect-[4/3]"
                >
                  <img
                    src={src}
                    alt={`${dish.name} ${i + 1}`}
                    loading="lazy"
                    onError={(e) => {
                      const img = e.currentTarget;
                      if (img.src !== fallbackFoodPhoto) img.src = fallbackFoodPhoto;
                    }}
                    className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
                  />
                </div>
              ))}
            </div>

            <div className="mt-14 grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-16">
              <div>
                <h4 className="font-cormorant italic text-gold text-[26px] md:text-[30px]">
                  The Story
                </h4>
                <div className="w-12 h-px bg-gold/40 my-4" />
                <p className="font-cormorant text-cream/85 text-[17px] md:text-[19px] leading-[1.75]">
                  {dish.story}
                </p>
              </div>
              <div>
                <h4 className="font-cormorant italic text-gold text-[26px] md:text-[30px]">
                  How We Make It
                </h4>
                <div className="w-12 h-px bg-gold/40 my-4" />
                <ol className="space-y-3.5">
                  {dish.steps.map((s, i) => (
                    <li key={i} className="flex gap-4 font-jost text-cream/85 text-[15px] leading-relaxed">
                      <span className="font-fell italic text-gold text-[18px] shrink-0 w-6">
                        {i + 1}.
                      </span>
                      <span>{s}</span>
                    </li>
                  ))}
                </ol>
              </div>
            </div>

            <div className="mt-16 pt-10 border-t border-gold/25 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
              <span
                className="font-cormorant italic text-gold"
                style={{ fontSize: "clamp(48px, 5vw, 64px)" }}
              >
                {dish.price}
              </span>
              <button
                data-testid="dish-modal-add"
                onClick={() => {
                  toast(`${dish.name} added to your reservation notes.`, {
                    description: "We'll have it ready for your table.",
                  });
                  onClose();
                }}
                className="font-jost text-[12px] tracking-[0.3em] uppercase border border-gold px-8 py-4 rounded-sm text-gold hover:bg-gold hover:text-espresso transition-colors duration-300"
              >
                Add to Reservation Notes
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
