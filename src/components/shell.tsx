"use client";
import dynamic from "next/dynamic";
import Cursor from "@/components/chrome/cursor";
import Navbar from "@/components/chrome/navbar";
import BootScreen from "@/components/chrome/boot-screen";
import CommandPalette from "@/components/chrome/command-palette";
import ChatWidget from "@/components/chrome/chat-widget";
import ScrollProgress from "@/components/chrome/scroll-progress";
import Footer from "@/components/chrome/footer";
import AmbientCanvas from "@/components/three/ambient-canvas";
import { useApp } from "@/components/providers";

const ScrollScene3D = dynamic(() => import("@/components/three/hero-scene"), {
  ssr: false,
  loading: () => null,
});

export default function Shell({ children }: { children: React.ReactNode }) {
  const { mode, booted, reducedMotion } = useApp();

  return (
    <>
      {/* Persistent full-page animated atmospheric backdrop visible in BOTH Dark & Light themes */}
      <div className="aurora" aria-hidden />
      <div className="fixed inset-0 -z-[2] bg-grid" aria-hidden />
      <AmbientCanvas />
      {mode === "os" && booted && !reducedMotion && <ScrollScene3D />}
      <div className="noise-overlay" aria-hidden />

      <Cursor />
      <ScrollProgress />
      <Navbar />
      <main className="relative z-10">{children}</main>
      <Footer />
      <CommandPalette />
      <ChatWidget />
      <BootScreen />
    </>
  );
}
