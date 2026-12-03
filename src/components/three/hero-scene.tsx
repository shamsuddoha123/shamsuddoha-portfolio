"use client";
import { useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Float, Icosahedron, Torus, Octahedron, Points, PointMaterial } from "@react-three/drei";
import * as THREE from "three";
import { useApp } from "@/components/providers";

type ScrollState = {
  prog: number;
  elapsed: number;
};

function DeepDust({
  count,
  color,
  isDark,
  scrollRef,
}: {
  count: number;
  color: string;
  isDark: boolean;
  scrollRef: React.RefObject<ScrollState>;
}) {
  const ref = useRef<THREE.Points>(null);
  const positions = useMemo(() => {
    const arr = new Float32Array(count * 3);
    let seed = 1337;
    const rand = () => {
      seed = (seed * 16807) % 2147483647;
      return (seed - 1) / 2147483646;
    };
    for (let i = 0; i < count; i++) {
      const r = 4.5 + rand() * 8;
      const theta = rand() * Math.PI * 2;
      const phi = Math.acos(2 * rand() - 1);
      arr[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      arr[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      arr[i * 3 + 2] = r * Math.cos(phi);
    }
    return arr;
  }, [count]);

  useFrame((_, rawDt) => {
    if (!ref.current) return;
    const dt = Math.min(rawDt, 0.05);
    ref.current.rotation.y += dt * 0.035;
    ref.current.rotation.x += (scrollRef.current.prog * 1.4 - ref.current.rotation.x) * (1 - Math.exp(-4 * dt));
  });

  return (
    <Points ref={ref} positions={positions} stride={3} frustumCulled>
      <PointMaterial
        transparent
        color={color}
        size={isDark ? 0.04 : 0.048}
        sizeAttenuation
        depthWrite={false}
        opacity={isDark ? 0.65 : 0.72}
      />
    </Points>
  );
}

// Architectural 3D orbital sculpture — zero DOM reads inside useFrame,
// frame-rate-independent smooth damping, lean geometry, and mobile-tuned framing.
function ScrollSculpture({
  accent,
  accent2,
  ink,
  isDark,
  isMobile,
  scrollRef,
}: {
  accent: string;
  accent2: string;
  ink: string;
  isDark: boolean;
  isMobile: boolean;
  scrollRef: React.RefObject<ScrollState>;
}) {
  const group = useRef<THREE.Group>(null);
  const ringA = useRef<THREE.Mesh>(null);
  const ringB = useRef<THREE.Mesh>(null);
  const satA = useRef<THREE.Mesh>(null);
  const satB = useRef<THREE.Mesh>(null);
  const { pointer } = useThree();

  useFrame((_, rawDt) => {
    const dt = Math.min(rawDt, 0.05);
    scrollRef.current.elapsed += dt;
    const t = scrollRef.current.elapsed;
    const prog = scrollRef.current.prog;
    const damp = 1 - Math.exp(-3.6 * dt);

    if (group.current) {
      const xAmp = isMobile ? 0.95 : 2.55;
      const ptrX = isMobile ? 0 : pointer.x * 0.55;
      const ptrY = isMobile ? 0 : pointer.y * 0.35;

      const targetX = Math.cos(prog * Math.PI * 3.0) * xAmp + ptrX;
      const targetY = Math.sin(prog * Math.PI * 2.0) * 0.72 + ptrY;
      const targetZ = (isMobile ? -2.2 : -1.2) - Math.sin(prog * Math.PI) * 0.85;
      const baseScale = isMobile ? 0.68 : 0.92;
      const targetScale = baseScale + Math.sin(prog * Math.PI * 2) * 0.14;

      group.current.position.x += (targetX - group.current.position.x) * damp;
      group.current.position.y += (targetY - group.current.position.y) * damp;
      group.current.position.z += (targetZ - group.current.position.z) * damp;
      group.current.scale.setScalar(
        group.current.scale.x + (targetScale - group.current.scale.x) * damp
      );

      group.current.rotation.y += dt * 0.22;
      group.current.rotation.x += (prog * Math.PI * 2.2 + ptrY - group.current.rotation.x) * damp;
    }

    if (ringA.current) {
      ringA.current.rotation.z = t * 0.28 + prog * 3.5;
      ringA.current.rotation.x = Math.PI / 3 + Math.sin(t * 0.4) * 0.2;
    }
    if (ringB.current) {
      ringB.current.rotation.z = -t * 0.22 - prog * 2.8;
      ringB.current.rotation.y = Math.PI / 4 + Math.cos(t * 0.35) * 0.25;
    }
    if (satA.current) {
      satA.current.position.set(
        Math.cos(t * 0.7) * 2.15,
        Math.sin(t * 0.7) * 1.1,
        Math.sin(t * 0.5) * 1.2
      );
      satA.current.rotation.y += dt * 1.1;
    }
    if (satB.current) {
      satB.current.position.set(
        Math.cos(t * 0.55 + 3) * 1.9,
        Math.sin(t * 0.65 + 2) * 1.4,
        Math.cos(t * 0.45) * 1.1
      );
      satB.current.rotation.x += dt * 0.9;
    }
  });

  return (
    <group ref={group} position={[isMobile ? 0.85 : 2.4, 0, isMobile ? -2.2 : -1.2]}>
      <Float speed={1.5} rotationIntensity={0.45} floatIntensity={0.75}>
        <Icosahedron args={[1.45, 1]}>
          <meshBasicMaterial color={accent} wireframe transparent opacity={isDark ? 0.34 : 0.42} />
        </Icosahedron>

        <Icosahedron args={[0.92, 0]}>
          <meshStandardMaterial
            color={isDark ? "#1a1715" : "#efe7dc"}
            emissive={accent}
            emissiveIntensity={isDark ? 0.28 : 0.14}
            roughness={0.22}
            metalness={0.75}
            transparent
            opacity={isDark ? 0.68 : 0.58}
            flatShading
          />
        </Icosahedron>

        <Icosahedron args={[0.94, 0]}>
          <meshBasicMaterial color={isDark ? accent2 : ink} wireframe transparent opacity={isDark ? 0.42 : 0.38} />
        </Icosahedron>

        <Torus ref={ringA} args={[2.0, 0.018, 6, 48]}>
          <meshBasicMaterial color={accent} transparent opacity={isDark ? 0.48 : 0.55} />
        </Torus>

        <Torus ref={ringB} args={[2.35, 0.012, 6, 48]}>
          <meshBasicMaterial color={accent2} transparent opacity={isDark ? 0.42 : 0.52} />
        </Torus>

        <Octahedron ref={satA} args={[0.16, 0]}>
          <meshStandardMaterial
            color={accent}
            emissive={accent}
            emissiveIntensity={isDark ? 0.6 : 0.25}
            roughness={0.2}
            metalness={0.6}
          />
        </Octahedron>
        <Octahedron ref={satB} args={[0.13, 0]}>
          <meshStandardMaterial
            color={accent2}
            emissive={accent2}
            emissiveIntensity={isDark ? 0.6 : 0.25}
            roughness={0.2}
            metalness={0.6}
          />
        </Octahedron>
      </Float>
    </group>
  );
}

export default function HeroScene() {
  const { theme, reducedMotion } = useApp();
  const isDark = theme === "dark";
  const [isMobile, setIsMobile] = useState(false);
  const [hidden, setHidden] = useState(false);
  const scrollRef = useRef<ScrollState>({ prog: 0, elapsed: 0 });

  useEffect(() => {
    let maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);

    const updateSizes = () => {
      setIsMobile(window.innerWidth < 768);
      maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      scrollRef.current.prog = Math.min(1, Math.max(0, window.scrollY / maxScroll));
    };
    const onScroll = () => {
      scrollRef.current.prog = Math.min(1, Math.max(0, window.scrollY / maxScroll));
    };
    const onVisibility = () => setHidden(document.hidden);

    updateSizes();
    const ro = new ResizeObserver(updateSizes);
    ro.observe(document.body);
    window.addEventListener("resize", updateSizes, { passive: true });
    window.addEventListener("scroll", onScroll, { passive: true });
    document.addEventListener("visibilitychange", onVisibility);

    return () => {
      ro.disconnect();
      window.removeEventListener("resize", updateSizes);
      window.removeEventListener("scroll", onScroll);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, []);

  const accent = isDark ? "#f97316" : "#d9480f";
  const accent2 = isDark ? "#14b8a6" : "#0f766e";
  const ink = isDark ? "#f6f3ec" : "#1e293b";
  const dustColor = isDark ? "#fb923c" : "#0f766e";

  const count = isMobile ? 200 : 500;

  if (reducedMotion) return null;

  return (
    <div className="pointer-events-none fixed inset-0 -z-[1] overflow-hidden opacity-85">
      <Canvas
        dpr={isMobile ? [1, 1.25] : [1, 1.4]}
        camera={{ position: [0, 0, 6.5], fov: 46 }}
        frameloop={hidden ? "never" : "always"}
        gl={{
          antialias: !isMobile,
          alpha: true,
          powerPreference: "high-performance",
          stencil: false,
        }}
      >
        <ambientLight intensity={isDark ? 0.65 : 1.1} />
        <pointLight position={[6, 6, 6]} intensity={1.8} color={accent} />
        <pointLight position={[-6, -4, 4]} intensity={1.4} color={accent2} />
        <ScrollSculpture
          accent={accent}
          accent2={accent2}
          ink={ink}
          isDark={isDark}
          isMobile={isMobile}
          scrollRef={scrollRef}
        />
        <DeepDust count={count} color={dustColor} isDark={isDark} scrollRef={scrollRef} />
      </Canvas>
    </div>
  );
}
