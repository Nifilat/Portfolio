"use client";

import { useEffect, useRef } from "react";

/** Letters swell towards the pointer. With no pointer, a slow wave passes through them. */
export default function Name({ word, className }: { word: string; className: string }) {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const root = ref.current;
    if (!root || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const letters = [...root.children] as HTMLElement[];
    const widths = letters.map(() => 100);
    let pointer: number | null = null;
    let frame = 0;
    let visible = true;

    const tick = (time: number) => {
      const wave = (Math.sin(time / 1500) * 0.5 + 0.5) * (letters.length - 1);
      const rect = root.getBoundingClientRect();
      const at = pointer === null ? wave : ((pointer - rect.left) / rect.width) * letters.length - 0.5;
      const pull = letters.map((_, i) => Math.exp(-((i - at) ** 2) / 3));
      const mean = pull.reduce((a, b) => a + b) / pull.length;
      letters.forEach((letter, i) => {
        // Subtracting the mean keeps the whole word about the same length.
        const target = 100 + (pull[i] - mean) * 62;
        widths[i] += (Math.max(55, Math.min(150, target)) - widths[i]) * 0.09;
        letter.style.fontStretch = `${widths[i].toFixed(1)}%`;
      });
      if (visible) frame = requestAnimationFrame(tick);
    };

    const move = (e: PointerEvent) => { if (e.pointerType === "mouse") pointer = e.clientX; };
    const leave = () => { pointer = null; };
    const hero = root.closest("section");
    hero?.addEventListener("pointermove", move);
    hero?.addEventListener("pointerleave", leave);
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      cancelAnimationFrame(frame);
      if (visible) frame = requestAnimationFrame(tick);
    });
    observer.observe(root);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
      hero?.removeEventListener("pointermove", move);
      hero?.removeEventListener("pointerleave", leave);
    };
  }, []);

  return (
    <span className={className} aria-hidden="true" ref={ref}>
      {[...word].map((letter, i) => <span key={i}>{letter}</span>)}
    </span>
  );
}
