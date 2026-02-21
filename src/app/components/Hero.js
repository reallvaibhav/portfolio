"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import MagneticButton from "./MagneticButton";

const roles = [
  "Full-Stack Developer",
  "Software Engineer",
  "Problem Solver",
  "Product Designer",
];

export default function Hero() {
  const roleRef = useRef(null);
  const idx = useRef(0);

  useEffect(() => {
    const cycle = () => {
      const next = (idx.current + 1) % roles.length;
      gsap.to(roleRef.current, {
        opacity: 0,
        y: -12,
        duration: 0.4,
        ease: "power2.in",
        onComplete: () => {
          idx.current = next;
          if (roleRef.current) roleRef.current.innerText = roles[next];
          gsap.fromTo(
            roleRef.current,
            { opacity: 0, y: 12 },
            { opacity: 1, y: 0, duration: 0.4, ease: "power2.out" }
          );
        },
      });
    };
    const timer = setInterval(cycle, 2800);
    return () => clearInterval(timer);
  }, []);

  return (
    <section
      id="hero"
      className="relative min-h-screen flex flex-col items-center justify-center text-center px-4 pt-24"
    >
      {/* Status badge */}
      <div className="mb-8 inline-flex items-center gap-2.5 bg-white/[0.03] border border-white/[0.06] px-4 py-1.5 rounded-full text-[10px] uppercase tracking-[0.25em] font-semibold animate-fade-in-up">
        <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
        <span className="text-secondary">Open to Opportunities</span>
      </div>

      {/* Main Headline */}
      <h1 className="text-[clamp(2.5rem,8vw,6rem)] font-serif leading-[0.95] tracking-tighter mb-8 animate-fade-in-up delay-1">
        I design and build products<br />
        that <span className="italic">deliver real impact.</span>
      </h1>

      {/* Identity */}
      <div className="flex flex-col items-center gap-4 animate-fade-in-up delay-2">
        <p className="text-secondary text-lg md:text-xl font-light">
          Hey, I&apos;m{" "}
          <span className="text-primary font-semibold">Kumar Vaibhav</span>
        </p>

        {/* Cycling role tag */}
        <div
          className="border border-accent/40 bg-accent/[0.08] px-6 py-2 rounded-md text-accent text-[11px] uppercase tracking-[0.3em] font-bold transition-all"
          style={{ animation: "pulse-glow 3s ease-in-out infinite" }}
        >
          <span ref={roleRef}>{roles[0]}</span>
        </div>
      </div>

      {/* CTAs */}
      <div className="mt-14 flex flex-wrap items-center justify-center gap-5 animate-fade-in-up delay-3">
        <MagneticButton
          href="#contact"
          className="bg-primary text-black px-8 py-3.5 rounded-full font-bold text-sm hover:bg-neutral-200 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_10px_40px_rgba(255,255,255,0.2)]"
          strength={0.4}
        >
          Let&apos;s Connect ↗
        </MagneticButton>
        <MagneticButton
          href="/resume.pdf"
          target="_blank"
          rel="noopener noreferrer"
          className="border border-white/10 px-8 py-3.5 rounded-full font-medium text-sm hover:bg-white/5 hover:border-white/30 transition-all duration-300 hover:-translate-y-1"
          strength={0.3}
        >
          View Resume
        </MagneticButton>
        <a
          href="mailto:kumar1299.be23@chitkarauniversity.edu.in"
          className="text-secondary hover:text-primary transition-colors duration-300 text-sm font-medium border-b border-white/10 pb-1 hover:border-accent"
        >
          kumar1299.be23@chitkarauniversity.edu.in
        </a>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 animate-fade-in-up delay-5">
        <span className="text-[9px] uppercase tracking-[0.3em] text-white/20 font-bold">
          Scroll
        </span>
        <div className="w-[1px] h-8 bg-gradient-to-b from-white/20 to-transparent" />
      </div>

      {/* Decorative centre glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-accent/[0.04] rounded-full blur-[150px] -z-10 animate-pulse" style={{animationDuration: '4s'}} />
    </section>
  );
}
