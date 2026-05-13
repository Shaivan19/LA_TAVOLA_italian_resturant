import { useRef } from "react";
import * as THREE from "three";
import { useFrame } from "@react-three/fiber";
import type { DishId } from "@/data/dishes";

/* ---------- Pizza Margherita ---------- */
function Margherita() {
  const g = useRef<THREE.Group>(null);
  useFrame((_, dt) => {
    if (g.current) g.current.rotation.y += dt * 0.25;
  });
  return (
    <group ref={g}>
      <mesh>
        <cylinderGeometry args={[1.2, 1.2, 0.12, 64]} />
        <meshStandardMaterial color="#F2D49B" roughness={0.85} />
      </mesh>
      <mesh position={[0, 0.07, 0]}>
        <cylinderGeometry args={[1.05, 1.05, 0.04, 64]} />
        <meshStandardMaterial color="#C0392B" roughness={0.7} />
      </mesh>
      {[
        [0.3, 0.4],
        [-0.4, 0.2],
        [0.5, -0.3],
        [-0.3, -0.5],
        [0.0, 0.5],
        [-0.6, -0.1],
      ].map(([x, z], i) => (
        <mesh key={i} position={[x, 0.12, z]}>
          <sphereGeometry args={[0.1, 16, 16]} />
          <meshStandardMaterial color="#FAF2E1" roughness={0.5} />
        </mesh>
      ))}
      {[
        [0.2, -0.2],
        [-0.5, 0.3],
        [0.45, 0.1],
      ].map(([x, z], i) => (
        <mesh key={`b${i}`} position={[x, 0.13, z]} scale={[0.18, 0.04, 0.08]}>
          <sphereGeometry args={[1, 8, 8]} />
          <meshStandardMaterial color="#3D6B1E" roughness={0.7} />
        </mesh>
      ))}
    </group>
  );
}

/* ---------- Carbonara ---------- */
function Carbonara() {
  const m = useRef<THREE.Mesh>(null);
  useFrame((_, dt) => {
    if (m.current) {
      m.current.rotation.y += dt * 0.3;
      m.current.rotation.x += dt * 0.1;
    }
  });
  return (
    <group>
      <mesh ref={m}>
        <torusKnotGeometry args={[0.7, 0.22, 180, 32]} />
        <meshStandardMaterial color="#F0C060" roughness={0.8} />
      </mesh>
      <mesh position={[-0.7, -0.5, 0.4]}>
        <sphereGeometry args={[0.18, 16, 16]} />
        <meshStandardMaterial color="#F4D85A" roughness={0.6} />
      </mesh>
      <mesh position={[0.6, -0.6, 0.3]}>
        <sphereGeometry args={[0.16, 16, 16]} />
        <meshStandardMaterial color="#F4D85A" roughness={0.6} />
      </mesh>
    </group>
  );
}

/* ---------- Lasagna ---------- */
function Lasagna() {
  const g = useRef<THREE.Group>(null);
  useFrame((state) => {
    if (g.current) g.current.position.y = Math.sin(state.clock.elapsedTime * 1.4) * 0.06;
  });
  const layers = [
    "#F0D080",
    "#8B3A2A",
    "#F5F0E8",
    "#F0D080",
    "#8B3A2A",
    "#F5F0E8",
    "#F0D080",
    "#F5F0E8",
  ];
  return (
    <group ref={g}>
      {layers.map((c, i) => (
        <mesh key={i} position={[0, -0.5 + i * 0.15, 0]} rotation={[0, 0, (i % 2 ? 0.04 : -0.04)]}>
          <boxGeometry args={[1.6, 0.13, 1.1]} />
          <meshStandardMaterial color={c} roughness={0.8} />
        </mesh>
      ))}
    </group>
  );
}

/* ---------- Risotto ---------- */
function Risotto() {
  const g = useRef<THREE.Group>(null);
  useFrame((_, dt) => {
    if (g.current) g.current.rotation.y += dt * 0.15;
  });
  return (
    <group ref={g}>
      <mesh>
        <cylinderGeometry args={[1.3, 1.1, 0.18, 48]} />
        <meshStandardMaterial color="#E8A020" roughness={0.6} />
      </mesh>
      {Array.from({ length: 22 }).map((_, i) => {
        const a = (i / 22) * Math.PI * 2;
        const r = 0.5 + Math.random() * 0.55;
        return (
          <mesh key={i} position={[Math.cos(a) * r, 0.12, Math.sin(a) * r]} scale={0.18}>
            <sphereGeometry args={[1, 8, 8]} />
            <meshStandardMaterial color="#F2C040" roughness={0.5} />
          </mesh>
        );
      })}
    </group>
  );
}

/* ---------- Ossobuco ---------- */
function Ossobuco() {
  const g = useRef<THREE.Group>(null);
  useFrame((_, dt) => {
    if (g.current) {
      g.current.rotation.y += dt * 0.18;
      g.current.rotation.x += dt * 0.08;
      g.current.rotation.z += dt * 0.05;
    }
  });
  return (
    <group ref={g}>
      <mesh>
        <icosahedronGeometry args={[1.0, 1]} />
        <meshStandardMaterial color="#5C2E0A" roughness={0.9} />
      </mesh>
      <mesh>
        <cylinderGeometry args={[0.2, 0.2, 0.7, 24]} />
        <meshStandardMaterial color="#F5EFE0" roughness={0.6} />
      </mesh>
    </group>
  );
}

/* ---------- Frittata ---------- */
function Frittata() {
  const g = useRef<THREE.Group>(null);
  useFrame((_, dt) => {
    if (g.current) g.current.rotation.y += dt * 0.2;
  });
  return (
    <group ref={g}>
      <mesh>
        <cylinderGeometry args={[1.2, 1.2, 0.22, 48]} />
        <meshStandardMaterial color="#F5C842" roughness={0.7} />
      </mesh>
      <mesh position={[0, 0.13, 0]}>
        <sphereGeometry args={[1.18, 32, 24, 0, Math.PI * 2, 0, Math.PI / 4]} />
        <meshStandardMaterial color="#E8B638" roughness={0.7} />
      </mesh>
      {[
        ["#5A8A3C", 0.35, 0.25],
        ["#C03020", -0.4, 0.15],
        ["#5A8A3C", 0.15, -0.45],
        ["#C03020", -0.25, -0.35],
        ["#5A8A3C", 0.6, -0.1],
      ].map(([c, x, z], i) => (
        <mesh key={i} position={[x as number, 0.22, z as number]}>
          <sphereGeometry args={[0.1, 12, 12]} />
          <meshStandardMaterial color={c as string} roughness={0.6} />
        </mesh>
      ))}
    </group>
  );
}

/* ---------- Tiramisu ---------- */
function Tiramisu() {
  const g = useRef<THREE.Group>(null);
  useFrame((_, dt) => {
    if (g.current) g.current.rotation.y += dt * 0.22;
  });
  return (
    <group ref={g}>
      <mesh position={[0, -0.2, 0]}>
        <boxGeometry args={[1.6, 0.3, 1.0]} />
        <meshStandardMaterial color="#3B1F0A" roughness={0.85} />
      </mesh>
      <mesh position={[0, 0.05, 0]}>
        <boxGeometry args={[1.6, 0.2, 1.0]} />
        <meshStandardMaterial color="#F5F0E8" roughness={0.7} />
      </mesh>
      {Array.from({ length: 14 }).map((_, i) => {
        const x = (Math.random() - 0.5) * 1.4;
        const z = (Math.random() - 0.5) * 0.9;
        return (
          <mesh key={i} position={[x, 0.17, z]}>
            <sphereGeometry args={[0.04, 8, 8]} />
            <meshStandardMaterial color="#5B2E10" roughness={0.9} />
          </mesh>
        );
      })}
    </group>
  );
}

/* ---------- Gnocchi ---------- */
function Gnocchi() {
  const g = useRef<THREE.Group>(null);
  useFrame((_, dt) => {
    if (!g.current) return;
    g.current.children.forEach((c, i) => {
      c.rotation.y += dt * (0.2 + (i % 3) * 0.05);
      c.rotation.x += dt * 0.05;
    });
  });
  const pieces = Array.from({ length: 11 }).map((_, i) => {
    const a = (i / 11) * Math.PI * 2;
    const r = 0.25 + (i % 3) * 0.18;
    return { x: Math.cos(a) * r, z: Math.sin(a) * r, y: -0.05 + (i % 2) * 0.2 };
  });
  return (
    <group ref={g}>
      {pieces.map((p, i) => (
        <mesh key={i} position={[p.x, p.y, p.z]} scale={0.28}>
          <boxGeometry args={[1, 0.7, 1]} />
          <meshStandardMaterial color="#F0EAD0" roughness={0.75} />
        </mesh>
      ))}
    </group>
  );
}

/* ---------- Bistecca ---------- */
function Bistecca() {
  const g = useRef<THREE.Group>(null);
  useFrame((_, dt) => {
    if (g.current) g.current.rotation.y += dt * 0.18;
  });
  return (
    <group ref={g} rotation={[-0.2, 0, 0]}>
      <mesh>
        <boxGeometry args={[1.9, 0.28, 1.2]} />
        <meshStandardMaterial color="#3B1A0A" roughness={0.9} />
      </mesh>
      <mesh position={[0, 0.15, 0.3]}>
        <boxGeometry args={[1.85, 0.02, 0.05]} />
        <meshStandardMaterial color="#1A0A04" roughness={0.95} />
      </mesh>
      <mesh position={[0, 0.15, -0.3]}>
        <boxGeometry args={[1.85, 0.02, 0.05]} />
        <meshStandardMaterial color="#1A0A04" roughness={0.95} />
      </mesh>
    </group>
  );
}

/* ---------- Parmigiana ---------- */
function Parmigiana() {
  const g = useRef<THREE.Group>(null);
  useFrame((state) => {
    if (g.current) g.current.position.y = Math.sin(state.clock.elapsedTime * 1.2) * 0.06;
  });
  const layers = [
    { c: "#4A2040", h: 0.18 },
    { c: "#C0392B", h: 0.12 },
    { c: "#4A2040", h: 0.18 },
    { c: "#C0392B", h: 0.12 },
    { c: "#F5F5F0", h: 0.18 },
  ];
  let acc = -0.45;
  return (
    <group ref={g}>
      {layers.map((l, i) => {
        const y = acc + l.h / 2;
        acc += l.h;
        return (
          <mesh key={i} position={[0, y, 0]}>
            <cylinderGeometry args={[1.0, 1.0, l.h, 36]} />
            <meshStandardMaterial color={l.c} roughness={0.8} />
          </mesh>
        );
      })}
    </group>
  );
}

interface SceneProps {
  id: DishId;
}

/* Per-dish scene lighting & geometry */
export default function DishScene({ id }: SceneProps) {
  const lights = (() => {
    switch (id) {
      case "margherita":
        return (
          <>
            <ambientLight intensity={0.4} />
            <spotLight position={[2, 5, 2]} angle={0.6} intensity={2.2} color="#FFD89A" />
          </>
        );
      case "carbonara":
        return (
          <>
            <fog attach="fog" args={["#FFF5E0", 4, 10]} />
            <ambientLight intensity={0.35} />
            <pointLight position={[0, 3, 2]} intensity={1.5} color="#FFA040" />
          </>
        );
      case "lasagna":
        return (
          <>
            <ambientLight intensity={0.4} />
            <spotLight position={[3, 4, 3]} angle={0.6} intensity={1.6} color="#FFC080" />
            <directionalLight position={[-3, 2, 1]} intensity={0.4} color="#FFE6C0" />
          </>
        );
      case "risotto":
        return (
          <>
            <fog attach="fog" args={["#FDF0C0", 3, 9]} />
            <ambientLight intensity={0.45} />
            <pointLight position={[0, 3, 0]} intensity={2} color="#FFD060" />
          </>
        );
      case "ossobuco":
        return (
          <>
            <ambientLight intensity={0.5} color="#FFE0C0" />
            <spotLight position={[3, 4, 2]} angle={0.7} intensity={2.6} color="#FFB070" />
            <directionalLight position={[-2, 2, 3]} intensity={0.8} color="#FFD89A" />
          </>
        );
      case "frittata":
        return (
          <>
            <ambientLight intensity={0.5} />
            <spotLight position={[2, 4, 3]} angle={0.7} intensity={1.4} color="#FFE0A0" />
          </>
        );
      case "tiramisu":
        return (
          <>
            <color attach="background" args={["#181210"]} />
            <ambientLight intensity={0.5} color="#FFE0C0" />
            <spotLight position={[0, 4, 2]} angle={0.7} intensity={2.2} color="#FFD9A0" />
            <pointLight position={[2, 1, 2]} intensity={0.6} color="#FFC080" />
          </>
        );
      case "gnocchi":
        return (
          <>
            <ambientLight intensity={0.4} />
            <pointLight position={[3, 2, 1]} intensity={1.3} color="#FF7A50" />
            <directionalLight position={[-2, 3, 2]} intensity={0.6} color="#FFE6C0" />
          </>
        );
      case "bistecca":
        return (
          <>
            <color attach="background" args={["#0A0604"]} />
            <ambientLight intensity={0.3} color="#FFD9A0" />
            <spotLight position={[3, 5, 2]} angle={0.5} penumbra={0.4} intensity={2.8} color="#FFB070" castShadow />
            <pointLight position={[-2, 1, 2]} intensity={0.7} color="#FF8040" />
          </>
        );
      case "parmigiana":
        return (
          <>
            <ambientLight intensity={0.45} />
            <spotLight position={[2, 4, 3]} angle={0.6} intensity={1.6} color="#FFC080" />
          </>
        );
    }
  })();

  const mesh = (() => {
    switch (id) {
      case "margherita": return <Margherita />;
      case "carbonara": return <Carbonara />;
      case "lasagna": return <Lasagna />;
      case "risotto": return <Risotto />;
      case "ossobuco": return <Ossobuco />;
      case "frittata": return <Frittata />;
      case "tiramisu": return <Tiramisu />;
      case "gnocchi": return <Gnocchi />;
      case "bistecca": return <Bistecca />;
      case "parmigiana": return <Parmigiana />;
    }
  })();

  return (
    <>
      {lights}
      {mesh}
    </>
  );
}
