import { ReactNode, Suspense, useEffect, useRef, useState } from "react";
import { Canvas } from "@react-three/fiber";

interface Scene3DProps {
  children: ReactNode;
  className?: string;
  camera?: { position?: [number, number, number]; fov?: number };
  frameloop?: "always" | "demand" | "never";
  dpr?: number | [number, number];
  fallbackColor?: string;
  lazy?: boolean;
  rootMargin?: string;
}

export default function Scene3D({
  children,
  className,
  camera = { position: [0, 0, 5], fov: 45 },
  frameloop = "always",
  dpr = [1, 1.5],
  fallbackColor = "#F9F4EC",
  lazy = true,
  rootMargin = "300px",
}: Scene3DProps) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(!lazy);

  useEffect(() => {
    if (!lazy) return;
    const el = wrapRef.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => setInView(e.isIntersecting));
      },
      { rootMargin, threshold: 0 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [lazy, rootMargin]);

  return (
    <div
      ref={wrapRef}
      className={className}
      style={{
        position: "relative",
        width: "100%",
        height: "100%",
        background: fallbackColor,
      }}
    >
      {!inView && (
        <div
          style={{ position: "absolute", inset: 0, background: fallbackColor }}
          aria-hidden
        />
      )}
      {inView && (
        <Suspense
          fallback={
            <div
              style={{ position: "absolute", inset: 0, background: fallbackColor }}
            />
          }
        >
          <Canvas
            style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}
            dpr={dpr}
            camera={camera}
            frameloop={frameloop}
            gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
          >
            {children}
          </Canvas>
        </Suspense>
      )}
    </div>
  );
}
