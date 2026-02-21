"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";

export default function CustomCursor() {
  const ring = useRef(null);
  const dot = useRef(null);

  useEffect(() => {
    const move = (e) => {
      gsap.to(ring.current, {
        x: e.clientX,
        y: e.clientY,
        duration: 0.5,
        ease: "power2.out",
      });
      gsap.to(dot.current, {
        x: e.clientX,
        y: e.clientY,
        duration: 0.08,
      });
    };

    const hover = (e) => {
      const hit = e.target.closest("a, button, .bento-card, .tech-pill");
      if (hit) {
        gsap.to(ring.current, {
          scale: 2.5,
          borderColor: "rgba(255, 32, 32, 0.4)",
          backgroundColor: "rgba(255, 32, 32, 0.06)",
          duration: 0.3,
        });
        gsap.to(dot.current, { scale: 0, duration: 0.2 });
      } else {
        gsap.to(ring.current, {
          scale: 1,
          borderColor: "rgba(255, 255, 255, 0.15)",
          backgroundColor: "transparent",
          duration: 0.3,
        });
        gsap.to(dot.current, { scale: 1, duration: 0.2 });
      }
    };

    window.addEventListener("mousemove", move);
    window.addEventListener("mouseover", hover);
    return () => {
      window.removeEventListener("mousemove", move);
      window.removeEventListener("mouseover", hover);
    };
  }, []);

  return (
    <>
      <div
        ref={ring}
        className="fixed top-0 left-0 w-8 h-8 border border-white/15 rounded-full pointer-events-none z-[100] -translate-x-1/2 -translate-y-1/2 hidden md:block"
      />
      <div
        ref={dot}
        className="fixed top-0 left-0 w-1.5 h-1.5 bg-accent rounded-full pointer-events-none z-[101] -translate-x-1/2 -translate-y-1/2 hidden md:block"
      />
    </>
  );
}
