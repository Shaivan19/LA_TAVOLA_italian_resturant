import { useRef } from "react";
import * as THREE from "three";
import { useFrame } from "@react-three/fiber";
import { motion } from "framer-motion";
import Scene3D from "@/components/Scene3D";
import Laurel from "@/components/shared/Laurel";
import { chefPhotos } from "@/data/photos";

function ChefBust() {
  const g = useRef<THREE.Group>(null);
  useFrame((state) => {
    if (g.current) g.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.6) * 0.26;
  });
  return (
    <group ref={g} position={[0, -0.7, 0]} scale={1.3}>
      {/* Shoulders / chef coat */}
      <mesh position={[0, 0.2, 0]}>
        <cylinderGeometry args={[0.95, 1.15, 0.6, 32]} />
        <meshStandardMaterial color="#F5F0E8" roughness={0.85} />
      </mesh>
      {/* V cut on coat (button row) */}
      <mesh position={[0, 0.25, 0.95]}>
        <boxGeometry args={[0.05, 0.5, 0.02]} />
        <meshStandardMaterial color="#1C1208" roughness={0.7} />
      </mesh>
      {/* Collar */}
      <mesh position={[0, 0.55, 0]}>
        <cylinderGeometry args={[0.5, 0.55, 0.15, 32]} />
        <meshStandardMaterial color="#1C1208" roughness={0.8} />
      </mesh>
      {/* Neck */}
      <mesh position={[0, 0.72, 0]}>
        <cylinderGeometry args={[0.24, 0.28, 0.28, 24]} />
        <meshStandardMaterial color="#D08A6E" roughness={0.6} />
      </mesh>
      {/* Head */}
      <mesh position={[0, 1.16, 0]}>
        <sphereGeometry args={[0.48, 32, 32]} />
        <meshStandardMaterial color="#D08A6E" roughness={0.6} />
      </mesh>
      {/* Chef hat */}
      <mesh position={[0, 1.62, 0]}>
        <cylinderGeometry args={[0.42, 0.42, 0.32, 32]} />
        <meshStandardMaterial color="#FFFFFF" roughness={0.9} />
      </mesh>
      <mesh position={[0, 1.85, 0]}>
        <sphereGeometry args={[0.5, 32, 24]} />
        <meshStandardMaterial color="#FFFFFF" roughness={0.95} />
      </mesh>
    </group>
  );
}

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
      className="relative w-full bg-parchment py-24 md:py-36 overflow-hidden"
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

        <div className="mt-16 md:mt-20 grid md:grid-cols-3 gap-8 md:gap-10">
          {chefs.map((c, i) => (
            <motion.article
              key={c.key}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.8, delay: i * 0.15, ease: [0.22, 1, 0.36, 1] }}
              className="bg-parchment border border-gold/30 rounded-2xl overflow-hidden flex flex-col"
              data-testid={`chef-card-${c.key}`}
            >
              <div className="w-full h-[220px] bg-cream">
                <Scene3D
                  camera={{ position: [0, 0.5, 4.0], fov: 42 }}
                  frameloop="always"
                  fallbackColor="#FFF8EE"
                >
                  <ambientLight intensity={0.7} color="#FFF0D0" />
                  <directionalLight position={[-2, 4, 3]} intensity={1.3} color="#FFE6C0" />
                  <directionalLight position={[3, 2, 2]} intensity={0.7} color="#FFD89A" />
                  <ChefBust />
                </Scene3D>
              </div>

              <div className="p-6 flex flex-col gap-3">
                <h3 className="font-cormorant text-espresso text-[24px] leading-tight" style={{ fontWeight: 600 }}>
                  {c.name}
                </h3>
                <p className="font-jost text-gold text-[10.5px] tracking-[0.35em] uppercase">
                  {c.title}
                </p>
                <div className="w-10 h-px bg-gold/40 my-1" />
                <p className="font-fell italic text-espresso/75 text-[17px] leading-snug">
                  &ldquo;{c.quote}&rdquo;
                </p>
                <div className="mt-4 aspect-[16/10] overflow-hidden rounded-lg">
                  <img
                    src={chefPhotos[c.key]}
                    alt={c.name}
                    loading="lazy"
                    className="w-full h-full object-cover sepia-soft"
                  />
                </div>
                <p className="font-cormorant text-espresso/70 text-[15px] leading-relaxed mt-1">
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
