import { useEffect, useMemo, useRef } from "react";
import * as THREE from "three";
import { useFrame } from "@react-three/fiber";
import { motion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import Scene3D from "@/components/Scene3D";

function GoldenKnot() {
  const ringRef = useRef<THREE.Mesh>(null);
  const innerRef = useRef<THREE.Mesh>(null);
  const groupRef = useRef<THREE.Group>(null);
  const target = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      const nx = (e.clientX / window.innerWidth) * 2 - 1;
      const ny = (e.clientY / window.innerHeight) * 2 - 1;
      target.current.x = ny * 0.18;
      target.current.y = nx * 0.18;
    };
    window.addEventListener("mousemove", onMove);
    return () => window.removeEventListener("mousemove", onMove);
  }, []);

  useFrame((state, dt) => {
    if (groupRef.current) {
      // Subtle parallax based on mouse
      groupRef.current.rotation.x += (target.current.x - groupRef.current.rotation.x) * 0.05;
      groupRef.current.rotation.y += (target.current.y - groupRef.current.rotation.y) * 0.05;
      // Gentle breathing
      const s = 1 + Math.sin(state.clock.elapsedTime * 0.6) * 0.025;
      groupRef.current.scale.setScalar(s);
    }
    if (ringRef.current) ringRef.current.rotation.z += dt * 0.18;
    if (innerRef.current) innerRef.current.rotation.z -= dt * 0.32;
  });

  return (
    <group ref={groupRef}>
      {/* Outer ornate ring — facing camera */}
      <mesh ref={ringRef}>
        <torusGeometry args={[1.55, 0.08, 18, 128]} />
        <meshStandardMaterial color="#C9953C" roughness={0.32} metalness={0.55} />
      </mesh>
      {/* Decorative outer rim */}
      <mesh>
        <torusGeometry args={[1.75, 0.01, 8, 96]} />
        <meshStandardMaterial color="#E8B65A" roughness={0.4} metalness={0.5} />
      </mesh>
      {/* Inner ring */}
      <mesh ref={innerRef}>
        <torusGeometry args={[1.0, 0.04, 14, 96]} />
        <meshStandardMaterial color="#E8B65A" roughness={0.3} metalness={0.6} />
      </mesh>
      {/* Center monogram disk */}
      <mesh position={[0, 0, -0.05]}>
        <circleGeometry args={[0.42, 64]} />
        <meshStandardMaterial color="#1C1208" roughness={0.85} />
      </mesh>
      {/* Center sparkle dot */}
      <mesh position={[0, 0, 0]}>
        <sphereGeometry args={[0.06, 16, 16]} />
        <meshStandardMaterial color="#FFD89A" emissive="#FFA040" emissiveIntensity={1.8} />
      </mesh>
    </group>
  );
}

function FlourParticles({ count = 180 }: { count?: number }) {
  const ref = useRef<THREE.Points>(null);
  const { positions, speeds } = useMemo(() => {
    const positions = new Float32Array(count * 3);
    const speeds = new Float32Array(count);
    for (let i = 0; i < count; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 18;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 12;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 10;
      speeds[i] = 0.2 + Math.random() * 0.5;
    }
    return { positions, speeds };
  }, [count]);

  useFrame((_, dt) => {
    if (!ref.current) return;
    const arr = ref.current.geometry.attributes.position.array as Float32Array;
    for (let i = 0; i < count; i++) {
      arr[i * 3 + 1] += speeds[i] * dt * 0.5;
      if (arr[i * 3 + 1] > 6) {
        arr[i * 3 + 1] = -6;
        arr[i * 3] = (Math.random() - 0.5) * 18;
      }
    }
    ref.current.geometry.attributes.position.needsUpdate = true;
  });

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} count={count} />
      </bufferGeometry>
      <pointsMaterial color="#FFF8EE" size={0.035} transparent opacity={0.6} sizeAttenuation />
    </points>
  );
}

export default function Hero() {
  return (
    <section
      id="hero"
      data-testid="hero-section"
      className="relative w-full h-screen overflow-hidden"
      style={{ background: "#0D0905" }}
    >
      <div className="absolute inset-0">
        <Scene3D
          camera={{ position: [0, 0, 5.5], fov: 45 }}
          frameloop="always"
          fallbackColor="#0D0905"
          lazy={false}
        >
          <color attach="background" args={["#0D0905"]} />
          <fog attach="fog" args={["#1C1208", 8, 22]} />
          <ambientLight intensity={0.35} />
          <spotLight position={[-6, 6, 4]} angle={0.5} penumbra={0.7} intensity={1.8} color="#FFA040" />
          <spotLight position={[6, 6, 4]} angle={0.5} penumbra={0.7} intensity={1.6} color="#FFD080" />
          <pointLight position={[0, 0, 4]} intensity={1.3} color="#FFD89A" />
          <GoldenKnot />
          <FlourParticles count={180} />
        </Scene3D>
      </div>

      <div className="absolute inset-0 z-10 flex flex-col items-center justify-center text-center px-6 pointer-events-none">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.9 }}
          className="font-cinzel text-gold text-[11px] md:text-[13px] tracking-[0.45em] uppercase italic"
          data-testid="hero-eyebrow"
        >
          Cucina Italiana dal 1987
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
          className="font-cormorant italic text-cream mt-6"
          style={{ fontSize: "clamp(56px, 10vw, 132px)", lineHeight: 0.9, fontWeight: 400 }}
          data-testid="hero-title"
        >
          La<br />Tavola
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.0, duration: 0.9 }}
          className="font-jost text-cream/80 mt-8 text-[14px] md:text-[16px] tracking-[0.3em] uppercase"
          data-testid="hero-tagline"
          style={{ fontWeight: 300 }}
        >
          Handmade pasta · Wood-fired soul · Milano
        </motion.p>

        <motion.a
          href="#reservations"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.3, duration: 0.7 }}
          className="pointer-events-auto mt-12 inline-block font-jost text-[13px] tracking-[0.3em] uppercase border border-gold px-9 py-4 rounded-sm text-gold hover:bg-gold hover:text-espresso transition-colors duration-500"
          data-testid="hero-cta"
        >
          Reserve a Table
        </motion.a>
      </div>

      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 text-gold/70"
        animate={{ y: [0, 8, 0] }}
        transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
        aria-hidden
      >
        <ChevronDown size={28} />
      </motion.div>
    </section>
  );
}
