import { useRef, useState } from "react";
import * as THREE from "three";
import { useFrame } from "@react-three/fiber";
import { motion } from "framer-motion";
import Scene3D from "@/components/Scene3D";
import RomanNumeral from "@/components/shared/RomanNumeral";

function FloatingBook({ hovered }: { hovered: boolean }) {
  const groupRef = useRef<THREE.Group>(null);
  const coverRef = useRef<THREE.Mesh>(null);

  useFrame((state, dt) => {
    if (!groupRef.current) return;
    const t = state.clock.elapsedTime;
    groupRef.current.position.y = Math.sin(t * 0.8) * 0.08;
    // Gentle oscillation so cover stays mostly facing the viewer
    groupRef.current.rotation.y = -0.25 + Math.sin(t * 0.45) * 0.18;
    groupRef.current.rotation.x = 0.12 + Math.sin(t * 0.6) * 0.04;
    if (coverRef.current) {
      const target = hovered ? -1.2 : 0;
      coverRef.current.rotation.y += (target - coverRef.current.rotation.y) * 0.08;
    }
  });

  return (
    <group ref={groupRef} scale={1.15}>
      {/* Pages (interior block) */}
      <mesh position={[0, 0, 0]}>
        <boxGeometry args={[1.6, 2.2, 0.4]} />
        <meshStandardMaterial color="#F4E8C8" roughness={0.95} />
      </mesh>
      {/* Back cover */}
      <mesh position={[0, 0, -0.22]}>
        <boxGeometry args={[1.72, 2.32, 0.08]} />
        <meshStandardMaterial color="#7A4626" roughness={0.7} />
      </mesh>
      {/* Spine */}
      <mesh position={[-0.86, 0, 0]}>
        <boxGeometry args={[0.06, 2.32, 0.5]} />
        <meshStandardMaterial color="#5C3220" roughness={0.7} />
      </mesh>
      {/* Front cover — rotates open from spine */}
      <group position={[-0.86, 0, 0.21]}>
        <mesh ref={coverRef} position={[0.86, 0, 0]}>
          <boxGeometry args={[1.72, 2.32, 0.08]} />
          <meshStandardMaterial color="#8B5530" roughness={0.65} />
        </mesh>
        {/* Decorative emblem on front (moves with cover) */}
        <mesh position={[0.86, 0.55, 0.045]}>
          <planeGeometry args={[1.0, 0.3]} />
          <meshStandardMaterial color="#C9953C" roughness={0.3} metalness={0.7} />
        </mesh>
        <mesh position={[0.86, -0.2, 0.045]}>
          <ringGeometry args={[0.42, 0.46, 32]} />
          <meshStandardMaterial color="#C9953C" roughness={0.3} metalness={0.7} side={THREE.DoubleSide} />
        </mesh>
      </group>
    </group>
  );
}

export default function Story() {
  const [hovered, setHovered] = useState(false);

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

          <div className="mt-8 space-y-5 font-cormorant text-espresso/85 text-[18px] md:text-[19px] leading-[1.7]" style={{ fontWeight: 400 }}>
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
        >
          <div
            className="w-full max-w-[380px] h-[320px] relative"
            onMouseEnter={() => setHovered(true)}
            onMouseLeave={() => setHovered(false)}
            data-testid="story-book"
          >
            <Scene3D camera={{ position: [0, 0, 5.5], fov: 38 }} frameloop="always" fallbackColor="#F9F4EC">
              <ambientLight intensity={0.9} />
              <directionalLight position={[3, 4, 3]} intensity={1.2} color="#FFE8C0" />
              <directionalLight position={[-3, 3, 2]} intensity={0.7} color="#FFF8EE" />
              <pointLight position={[0, 0, 3]} intensity={0.6} color="#FFD89A" />
              <FloatingBook hovered={hovered} />
            </Scene3D>
          </div>
          <p className="font-fell italic text-espresso/55 mt-4 text-[15px]">
            Our family recipe book — Est. 1987
          </p>
        </motion.div>
      </div>

      <div className="mt-24 md:mt-28 overflow-hidden border-y border-gold/25 py-4">
        <div className="flex whitespace-nowrap animate-marquee-x">
          {Array.from({ length: 2 }).map((_, k) => (
            <div key={k} className="flex shrink-0 items-center gap-12 pr-12 font-jost text-gold text-[11px] tracking-[0.4em] uppercase">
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
