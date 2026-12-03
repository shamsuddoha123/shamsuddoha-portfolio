"use client";
import { useMemo, useRef } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Float, Icosahedron, Torus, Octahedron, Points, PointMaterial } from "@react-three/drei";
import * as THREE from "three";
import { useApp } from "@/components/providers";

function DeepDust({ count, color, isDark }: { count: number; color: string; isDark: boolean }) {
  const ref = useRef<THREE.Points>(null);
  const positions = useMemo(() => {
    const arr = new Float32Array(count * 3);
    // Deterministic pseudo-random generator for React 19 purity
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

  useFrame((_, dt) => {
    if (!ref.current) return;
    const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    const prog = window.scrollY / maxScroll;
    ref.current.rotation.y += dt * 0.035;
    ref.current.rotation.x = prog * 1.4;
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

// Architectural 3D orbital sculpture that smoothly weaves across the viewport as
// the user scrolls from Hero all the way down to Contact!
function ScrollSculpture({
  accent,
  accent2,
  ink,
  isDark,
}: {
  accent: string;
  accent2: string;
  ink: string;
  isDark: boolean;
}) {
  const group = useRef<THREE.Group>(null);
  const ringA = useRef<THREE.Mesh>(null);
  const ringB = useRef<THREE.Mesh>(null);
  const satA = useRef<THREE.Mesh>(null);
  const satB = useRef<THREE.Mesh>(null);
  const { pointer } = useThree();

  useFrame((state, dt) => {
    const t = state.clock.elapsedTime;
    const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    const prog = Math.min(1, Math.max(0, window.scrollY / maxScroll));

    if (group.current) {
      // Glide smoothly left ↔ right ↔ center across sections as you scroll
      const targetX = Math.cos(prog * Math.PI * 3.0) * 2.55 + pointer.x * 0.55;
      const targetY = Math.sin(prog * Math.PI * 2.0) * 0.75 + pointer.y * 0.35;
      const targetZ = -1.2 - Math.sin(prog * Math.PI) * 0.9;
      const targetScale = 0.92 + Math.sin(prog * Math.PI * 2) * 0.16;

      group.current.position.x += (targetX - group.current.position.x) * 0.05;
      group.current.position.y += (targetY - group.current.position.y) * 0.05;
      group.current.position.z += (targetZ - group.current.position.z) * 0.05;
      group.current.scale.setScalar(
        group.current.scale.x + (targetScale - group.current.scale.x) * 0.05
      );

      group.current.rotation.y += dt * 0.22;
      group.current.rotation.x += (prog * Math.PI * 2.2 + pointer.y * 0.35 - group.current.rotation.x) * 0.04;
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
      satA.current.position.set(Math.cos(t * 0.7) * 2.15, Math.sin(t * 0.7) * 1.1, Math.sin(t * 0.5) * 1.2);
      satA.current.rotation.y += dt * 1.1;
    }
    if (satB.current) {
      satB.current.position.set(Math.cos(t * 0.55 + 3) * 1.9, Math.sin(t * 0.65 + 2) * 1.4, Math.cos(t * 0.45) * 1.1);
      satB.current.rotation.x += dt * 0.9;
    }
  });

  return (
    <group ref={group} position={[2.4, 0, -1.2]}>
      <Float speed={1.5} rotationIntensity={0.45} floatIntensity={0.75}>
        {/* Outer geodesic architectural wireframe */}
        <Icosahedron args={[1.45, 1]}>
          <meshBasicMaterial
            color={accent}
            wireframe
            transparent
            opacity={isDark ? 0.34 : 0.42}
          />
        </Icosahedron>

        {/* Sculpted inner faceted crystal */}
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

        {/* Secondary fine wireframe inner cage */}
        <Icosahedron args={[0.94, 0]}>
          <meshBasicMaterial
            color={isDark ? accent2 : ink}
            wireframe
            transparent
            opacity={isDark ? 0.42 : 0.38}
          />
        </Icosahedron>

        {/* Primary tilted orbital torus ring */}
        <Torus ref={ringA} args={[2.0, 0.018, 12, 80]}>
          <meshBasicMaterial
            color={accent}
            transparent
            opacity={isDark ? 0.48 : 0.55}
          />
        </Torus>

        {/* Counter-tilted secondary orbital ring */}
        <Torus ref={ringB} args={[2.35, 0.012, 12, 80]}>
          <meshBasicMaterial
            color={accent2}
            transparent
            opacity={isDark ? 0.42 : 0.52}
          />
        </Torus>

        {/* Orbiting polyhedral satellites */}
        <Octahedron ref={satA} args={[0.16, 0]}>
          <meshStandardMaterial color={accent} emissive={accent} emissiveIntensity={isDark ? 0.6 : 0.25} roughness={0.2} metalness={0.6} />
        </Octahedron>
        <Octahedron ref={satB} args={[0.13, 0]}>
          <meshStandardMaterial color={accent2} emissive={accent2} emissiveIntensity={isDark ? 0.6 : 0.25} roughness={0.2} metalness={0.6} />
        </Octahedron>
      </Float>
    </group>
  );
}

export default function HeroScene() {
  const { theme, reducedMotion } = useApp();
  const isDark = theme === "dark";

  // High-contrast bespoke studio colors for BOTH dark & light modes
  const accent = isDark ? "#f97316" : "#d9480f";
  const accent2 = isDark ? "#14b8a6" : "#0f766e";
  const ink = isDark ? "#f6f3ec" : "#1e293b";
  const dustColor = isDark ? "#fb923c" : "#0f766e";

  const count = typeof window !== "undefined" && window.innerWidth < 768 ? 350 : 750;

  if (reducedMotion) return null;

  return (
    <div className="pointer-events-none fixed inset-0 -z-[1] opacity-85">
      <Canvas
        dpr={[1, 1.5]}
        camera={{ position: [0, 0, 6.5], fov: 46 }}
        gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      >
        <ambientLight intensity={isDark ? 0.65 : 1.1} />
        <pointLight position={[6, 6, 6]} intensity={1.8} color={accent} />
        <pointLight position={[-6, -4, 4]} intensity={1.4} color={accent2} />
        <ScrollSculpture accent={accent} accent2={accent2} ink={ink} isDark={isDark} />
        <DeepDust count={count} color={dustColor} isDark={isDark} />
      </Canvas>
    </div>
  );
}
