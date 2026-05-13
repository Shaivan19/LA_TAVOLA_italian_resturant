import { useRef } from "react";
import * as THREE from "three";
import { useFrame } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";

function Table({ position }: { position: [number, number, number] }) {
  return (
    <group position={position}>
      {/* Tabletop */}
      <mesh position={[0, 0.45, 0]} castShadow receiveShadow>
        <boxGeometry args={[1.6, 0.08, 1.0]} />
        <meshStandardMaterial color="#3B2010" roughness={0.85} />
      </mesh>
      {/* Tablecloth */}
      <mesh position={[0, 0.495, 0]}>
        <boxGeometry args={[1.7, 0.02, 1.08]} />
        <meshStandardMaterial color="#F5F0E5" roughness={0.95} />
      </mesh>
      {/* Legs */}
      {[
        [-0.7, 0, -0.4],
        [0.7, 0, -0.4],
        [-0.7, 0, 0.4],
        [0.7, 0, 0.4],
      ].map(([x, y, z], i) => (
        <mesh key={i} position={[x, 0.22, z]}>
          <boxGeometry args={[0.08, 0.45, 0.08]} />
          <meshStandardMaterial color="#3B2010" roughness={0.85} />
        </mesh>
      ))}
      {/* Candle */}
      <mesh position={[0, 0.6, 0]}>
        <cylinderGeometry args={[0.06, 0.06, 0.18, 16]} />
        <meshStandardMaterial color="#F2E8C8" roughness={0.7} />
      </mesh>
      {/* Flame */}
      <mesh position={[0, 0.74, 0]}>
        <sphereGeometry args={[0.045, 12, 12]} />
        <meshStandardMaterial color="#FF8C20" emissive="#FFA040" emissiveIntensity={2} roughness={0.2} />
      </mesh>
      <pointLight position={[0, 0.76, 0]} intensity={0.55} distance={3.2} color="#FFA040" />
      {/* Wine glasses */}
      {[
        [-0.45, 0],
        [0.45, 0],
      ].map(([x, z], i) => (
        <WineGlass key={i} position={[x, 0.51, z as number]} />
      ))}
      {/* Chairs */}
      <Chair position={[0, 0, 0.85]} rotation={[0, Math.PI, 0]} />
      <Chair position={[0, 0, -0.85]} rotation={[0, 0, 0]} />
    </group>
  );
}

function Chair({
  position,
  rotation = [0, 0, 0],
}: {
  position: [number, number, number];
  rotation?: [number, number, number];
}) {
  return (
    <group position={position} rotation={rotation}>
      <mesh position={[0, 0.22, 0]}>
        <boxGeometry args={[0.5, 0.06, 0.5]} />
        <meshStandardMaterial color="#3B2010" roughness={0.85} />
      </mesh>
      <mesh position={[0, 0.45, -0.22]}>
        <boxGeometry args={[0.5, 0.45, 0.06]} />
        <meshStandardMaterial color="#3B2010" roughness={0.85} />
      </mesh>
      {[
        [-0.2, 0, -0.2],
        [0.2, 0, -0.2],
        [-0.2, 0, 0.2],
        [0.2, 0, 0.2],
      ].map(([x, y, z], i) => (
        <mesh key={i} position={[x, 0.11, z]}>
          <boxGeometry args={[0.05, 0.22, 0.05]} />
          <meshStandardMaterial color="#3B2010" roughness={0.85} />
        </mesh>
      ))}
    </group>
  );
}

function WineGlass({ position }: { position: [number, number, number] }) {
  // Lathe points for wine glass
  const points = [
    new THREE.Vector2(0, 0),
    new THREE.Vector2(0.1, 0),
    new THREE.Vector2(0.06, 0.02),
    new THREE.Vector2(0.014, 0.05),
    new THREE.Vector2(0.014, 0.2),
    new THREE.Vector2(0.05, 0.22),
    new THREE.Vector2(0.11, 0.28),
    new THREE.Vector2(0.12, 0.36),
    new THREE.Vector2(0.085, 0.4),
  ];
  return (
    <mesh position={position}>
      <latheGeometry args={[points, 24]} />
      <meshPhysicalMaterial
        color="#FFFFFF"
        roughness={0.05}
        transmission={0.92}
        thickness={0.3}
        transparent
        opacity={0.6}
        ior={1.45}
      />
    </mesh>
  );
}

function CameraPanner() {
  useFrame((state) => {
    const t = state.clock.elapsedTime * 0.15;
    state.camera.position.x = Math.sin(t) * 2.0;
    state.camera.position.y = 1.3;
    state.camera.lookAt(0, 0.6, 0);
  });
  return null;
}

export default function RoomScene() {
  return (
    <>
      <color attach="background" args={["#1C0E05"]} />
      <fog attach="fog" args={["#1C0E05", 10, 25]} />
      <ambientLight intensity={0.35} color="#FFE8C0" />
      <directionalLight position={[-4, 6, 3]} intensity={0.55} color="#FFD9A0" castShadow />

      {/* Floor */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]} receiveShadow>
        <planeGeometry args={[20, 20]} />
        <meshStandardMaterial color="#8B6343" roughness={0.9} />
      </mesh>
      {/* Back wall */}
      <mesh position={[0, 3, -5]}>
        <planeGeometry args={[20, 6]} />
        <meshStandardMaterial color="#E8D5B0" roughness={0.85} />
      </mesh>
      {/* Side wall */}
      <mesh position={[-7, 3, 0]} rotation={[0, Math.PI / 2, 0]}>
        <planeGeometry args={[10, 6]} />
        <meshStandardMaterial color="#E8D5B0" roughness={0.85} />
      </mesh>

      <Table position={[-3.5, 0, -1.5]} />
      <Table position={[0, 0, -0.5]} />
      <Table position={[3.5, 0, -1.5]} />

      <CameraPanner />
      <OrbitControls
        enablePan={false}
        enableZoom={false}
        minPolarAngle={Math.PI / 2.4}
        maxPolarAngle={Math.PI / 2.05}
      />
    </>
  );
}
