"use client";

import { useEffect, useState } from "react";
import { motion, useMotionValue, useReducedMotion, useSpring } from "motion/react";

export function CursorGlow() {
  const reduce = useReducedMotion();
  const [enabled, setEnabled] = useState(false);
  const x = useMotionValue(-300);
  const y = useMotionValue(-300);
  const sx = useSpring(x, { stiffness: 95, damping: 24, mass: 0.4 });
  const sy = useSpring(y, { stiffness: 95, damping: 24, mass: 0.4 });

  useEffect(() => {
    if (reduce) return;
    const fine = window.matchMedia("(pointer: fine)");
    if (!fine.matches) return;

    setEnabled(true);
    const move = (event: PointerEvent) => {
      x.set(event.clientX);
      y.set(event.clientY);
    };
    window.addEventListener("pointermove", move, { passive: true });
    return () => window.removeEventListener("pointermove", move);
  }, [reduce, x, y]);

  if (!enabled) return null;

  return (
    <motion.div
      aria-hidden
      className="pointer-events-none fixed z-0 hidden h-[480px] w-[480px] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-55 blur-[95px] md:block"
      style={{
        left: sx,
        top: sy,
        background:
          "radial-gradient(circle at 35% 35%, rgba(79,70,229,0.16) 0%, rgba(124,58,237,0.12) 35%, rgba(249,115,22,0.1) 65%, transparent 80%)",
      }}
    />
  );
}
