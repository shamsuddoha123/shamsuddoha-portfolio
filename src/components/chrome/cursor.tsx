"use client";
import { useEffect, useRef } from "react";
import { useApp } from "@/components/providers";

// Interactive two-part cursor + global touch-hover enhancer supporting BOTH
// desktop mouse AND mobile touch screens!
// - On mouse: glides smoothly and grows over interactive controls.
// - On mobile touch: follows fingertip on tap/drag AND applies `.is-touched` to
//   touched interactive cards/buttons/links/pills/groups so ALL hover colors,
//   lifts, border glows, and group-hover transitions fire crisply on touch!
export default function Cursor() {
  const dot = useRef<HTMLDivElement>(null);
  const ring = useRef<HTMLDivElement>(null);
  const { reducedMotion } = useApp();

  useEffect(() => {
    let rx = -100,
      ry = -100,
      x = -100,
      y = -100;
    let raf = 0;
    let running = false;
    let fadeTimer: ReturnType<typeof setTimeout> | null = null;
    let touchClearTimer: ReturnType<typeof setTimeout> | null = null;
    let touchedEls: HTMLElement[] = [];

    const clearTouched = () => {
      if (touchClearTimer) {
        clearTimeout(touchClearTimer);
        touchClearTimer = null;
      }
      for (const el of touchedEls) {
        el.classList.remove("is-touched");
      }
      touchedEls = [];
    };

    const markTouchedAt = (cx: number, cy: number) => {
      const hit = document.elementFromPoint(cx, cy);
      const next: HTMLElement[] = [];
      let node = hit instanceof HTMLElement ? hit : null;

      // Walk up ancestors to activate the touched pill/button/link AND enclosing .group card
      let depth = 0;
      while (node && node !== document.body && depth < 10) {
        if (
          node.matches(
            "a, button, .group, .btn-sheen, [data-touch], span.rounded-lg, span.rounded-full"
          )
        ) {
          next.push(node);
        }
        node = node.parentElement;
        depth += 1;
      }

      // Remove .is-touched from previously active nodes no longer under finger
      for (const el of touchedEls) {
        if (!next.includes(el)) el.classList.remove("is-touched");
      }
      for (const el of next) {
        el.classList.add("is-touched");
      }
      touchedEls = next;
    };

    const show = () => {
      if (reducedMotion) return;
      if (fadeTimer) {
        clearTimeout(fadeTimer);
        fadeTimer = null;
      }
      if (dot.current) dot.current.style.opacity = "1";
      if (ring.current) ring.current.style.opacity = "0.75";
    };

    const scheduleHide = (delay = 420) => {
      if (fadeTimer) clearTimeout(fadeTimer);
      fadeTimer = setTimeout(() => {
        if (dot.current) dot.current.style.opacity = "0";
        if (ring.current) {
          ring.current.style.opacity = "0";
          ring.current.classList.remove("hovering");
        }
      }, delay);
    };

    const tick = () => {
      rx += (x - rx) * 0.22;
      ry += (y - ry) * 0.22;
      if (ring.current) {
        ring.current.style.transform = `translate3d(${rx}px, ${ry}px, 0) translate(-50%,-50%)`;
      }
      if (Math.abs(x - rx) > 0.15 || Math.abs(y - ry) > 0.15) {
        raf = requestAnimationFrame(tick);
      } else {
        running = false;
      }
    };

    const startTick = () => {
      if (reducedMotion) return;
      if (!running) {
        running = true;
        raf = requestAnimationFrame(tick);
      }
    };

    const updatePoint = (cx: number, cy: number, target: EventTarget | null, snapRing = false) => {
      if (reducedMotion) return;
      x = cx;
      y = cy;
      if (snapRing) {
        rx = cx;
        ry = cy;
      }
      if (dot.current) {
        dot.current.style.transform = `translate3d(${x}px, ${y}px, 0) translate(-50%,-50%)`;
      }
      const el = target instanceof HTMLElement ? target : null;
      const interactive = el?.closest("a, button, [data-cursor], input, textarea, [role='button']");
      ring.current?.classList.toggle("hovering", !!interactive);
      show();
      startTick();
    };

    const onMouseMove = (e: MouseEvent) => {
      updatePoint(e.clientX, e.clientY, e.target);
    };
    const onMouseLeave = () => scheduleHide(100);

    // Mobile touch support — illuminates hovered/touched cards, buttons & pills + trails cursor
    const onTouchStart = (e: TouchEvent) => {
      const t = e.touches[0];
      if (!t) return;
      if (touchClearTimer) {
        clearTimeout(touchClearTimer);
        touchClearTimer = null;
      }
      markTouchedAt(t.clientX, t.clientY);
      updatePoint(t.clientX, t.clientY, e.target, true);
      ring.current?.classList.add("hovering");
    };

    const onTouchMove = (e: TouchEvent) => {
      const t = e.touches[0];
      if (!t) return;
      markTouchedAt(t.clientX, t.clientY);
      updatePoint(t.clientX, t.clientY, e.target, false);
    };

    const onTouchEnd = () => {
      scheduleHide(380);
      if (touchClearTimer) clearTimeout(touchClearTimer);
      touchClearTimer = setTimeout(clearTouched, 420);
    };

    window.addEventListener("mousemove", onMouseMove, { passive: true });
    document.addEventListener("mouseleave", onMouseLeave);
    window.addEventListener("touchstart", onTouchStart, { passive: true });
    window.addEventListener("touchmove", onTouchMove, { passive: true });
    window.addEventListener("touchend", onTouchEnd, { passive: true });
    window.addEventListener("touchcancel", onTouchEnd, { passive: true });

    return () => {
      clearTouched();
      if (fadeTimer) clearTimeout(fadeTimer);
      window.removeEventListener("mousemove", onMouseMove);
      document.removeEventListener("mouseleave", onMouseLeave);
      window.removeEventListener("touchstart", onTouchStart);
      window.removeEventListener("touchmove", onTouchMove);
      window.removeEventListener("touchend", onTouchEnd);
      window.removeEventListener("touchcancel", onTouchEnd);
      cancelAnimationFrame(raf);
    };
  }, [reducedMotion]);

  if (reducedMotion) return null;
  return (
    <>
      <div ref={dot} style={{ opacity: 0 }} className="cursor-dot" aria-hidden />
      <div ref={ring} style={{ opacity: 0 }} className="cursor-ring" aria-hidden />
    </>
  );
}
