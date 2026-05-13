import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { useFrame } from "@react-three/fiber";
import { motion } from "framer-motion";
import Scene3D from "@/components/Scene3D";

const PROFILE: Array<[number, number]> = [
  [0.0, -1.5],
  [0.6, -1.5],
  [0.58, -1.43],
  [0.06, -1.4],
  [0.06, -0.4],
  [0.08, -0.3],
  [0.45, 0.0],
  [0.62, 0.4],
  [0.58, 0.85],
  [0.52, 1.0],
];

function Glass({ fill }: { fill: number }) {
  const ref = useRef<THREE.Group>(null);
  useFrame((_, dt) => {
    if (ref.current) ref.current.rotation.y += dt * 0.18;
  });
  const points = PROFILE.map(([x, y]) => new THREE.Vector2(x * 1.1, y * 0.85));
  // Wine sits inside the bowl: bowl goes from y ~ -0.4 to ~ 0.85 (scaled by 0.85 -> -0.34 to 0.72)
  const wineMax = 0.95;
  const wineHeight = wineMax * Math.max(0.001, fill);
  return (
    <group ref={ref} position={[0, 0.2, 0]}>
      {/* Wine — narrow cylinder inside bowl */}
      <mesh position={[0, -0.3 + wineHeight / 2, 0]}>
        <cylinderGeometry args={[0.62, 0.45, wineHeight, 48]} />
        <meshStandardMaterial color="#5C0010" roughness={0.35} metalness={0.05} />
      </mesh>
      {/* Glass shell */}
      <mesh>
        <latheGeometry args={[points, 64]} />
        <meshPhysicalMaterial
          color="#FFFFFF"
          transmission={0.95}
          roughness={0.05}
          thickness={0.4}
          ior={1.5}
          transparent
          opacity={0.4}
          side={THREE.DoubleSide}
        />
      </mesh>
    </group>
  );
}

export default function WineSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [fill, setFill] = useState(0);

  useEffect(() => {
    let raf = 0;
    const compute = () => {
      const el = sectionRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const winH = window.innerHeight;
      // Progress: 0 when top of section enters viewport bottom, 1 when bottom of section reaches viewport top
      const total = rect.height + winH;
      const passed = Math.min(Math.max(winH - rect.top, 0), total);
      const ratio = Math.min(Math.max(passed / total, 0), 1);
      // Compress: only show fill while center is on screen — 0.2 → 0.85
      const t = Math.min(Math.max((ratio - 0.2) / 0.65, 0), 1);
      setFill(t);
      raf = requestAnimationFrame(compute);
    };
    raf = requestAnimationFrame(compute);
    return () => cancelAnimationFrame(raf);
  }, []);

  const wines = [
    { name: "Barolo Riserva", region: "Piemonte", year: "2015" },
    { name: "Brunello di Montalcino", region: "Toscana", year: "2017" },
    { name: "Amarone della Valpolicella", region: "Veneto", year: "2016" },
    { name: "Etna Rosso", region: "Sicilia", year: "2019" },
  ];

  return (
    <section
      ref={sectionRef}
      id="wine"
      data-testid="wine-section"
      className="relative w-full bg-espresso py-24 md:py-32 overflow-hidden"
    >
      <div className="max-w-[1280px] mx-auto px-6 md:px-12 grid md:grid-cols-2 gap-10 md:gap-16">
        <div className="md:sticky md:top-32 self-start text-cream">
          <p className="font-cinzel text-gold text-[11px] tracking-[0.4em] uppercase mb-5">
            La Cantina
          </p>
          <h2
            className="font-cormorant italic text-cream"
            style={{ fontSize: "clamp(36px, 5vw, 60px)", lineHeight: 1.05 }}
            data-testid="wine-heading"
          >
            The perfect pairing<br />begins with a single pour.
          </h2>
          <div className="w-12 h-px bg-gold/40 my-8" />

          <div className="space-y-5 font-cormorant text-cream/80 text-[18px] leading-[1.7]">
            <p>
              Our cellar holds more than four hundred labels — sourced from quiet vineyards in
              Piemonte, Toscana, Veneto and Sicilia. Many are bottled by friends; a few by families
              we have known for forty years.
            </p>
            <p>
              Our sommelier, Lorenzo, treats every pairing as a conversation: the wine listens to
              the food, the food listens back. Tell him your dish and your mood; he will find the
              right bottle.
            </p>
          </div>

          <ul className="mt-10 space-y-3 border-t border-gold/25 pt-7" data-testid="wine-list">
            {wines.map((w, i) => (
              <li
                key={i}
                className="flex justify-between items-baseline text-cream/85 font-jost text-[14px] tracking-wide pb-3 border-b border-gold/10"
              >
                <span className="font-cormorant italic text-[20px] text-cream">{w.name}</span>
                <span className="text-gold/80 text-[12px] tracking-[0.3em] uppercase">
                  {w.region} · {w.year}
                </span>
              </li>
            ))}
          </ul>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
          className="relative h-[80vh] md:h-[120vh]"
        >
          <div className="sticky top-0 h-screen flex items-center justify-center">
            <div className="w-full h-[70vh]">
              <Scene3D
                camera={{ position: [0, 0.1, 4.0], fov: 40 }}
                frameloop="always"
                fallbackColor="#1C1208"
              >
                <ambientLight intensity={0.45} color="#FFE6C0" />
                <spotLight position={[-3, 4, 3]} angle={0.5} penumbra={0.6} intensity={2.6} color="#FFE6C0" />
                <spotLight position={[3, 4, 3]} angle={0.5} penumbra={0.6} intensity={2.4} color="#FFD89A" />
                <pointLight position={[0, -2, 2]} intensity={0.8} color="#FFB070" />
                <Glass fill={fill} />
              </Scene3D>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
