"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function VibeSection() {
  const ref = useRef(null);

  useEffect(() => {
    const cards = ref.current.querySelectorAll(".bento-card");
    gsap.fromTo(
      cards,
      { opacity: 0, y: 50, scale: 0.95 },
      {
        opacity: 1,
        y: 0,
        scale: 1,
        stagger: 0.15,
        duration: 0.9,
        ease: "power3.out",
        scrollTrigger: { trigger: ref.current, start: "top 80%" },
      }
    );
  }, []);

  return (
    <section id="vibe" className="py-28 px-6 max-w-5xl mx-auto" ref={ref}>
      <p className="section-label">Beyond The Code</p>
      <h2 className="section-title font-serif italic mb-4">
        The Vibe Section
      </h2>
      <p className="text-secondary font-light max-w-lg mb-16">
        Discipline, teamwork, and creative expression — what makes me, me.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {/* ── Basketball ── */}
        <div className="bento-card p-8 flex flex-col justify-between min-h-[280px] group cursor-pointer hover:scale-[1.02] transition-all duration-500">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 rounded-full bg-orange-500/10 border border-orange-500/20 flex items-center justify-center text-lg group-hover:scale-110 transition-transform">
              🏀
            </div>
            <span className="text-[10px] uppercase tracking-[0.2em] text-orange-400 font-bold">
              The Court
            </span>
          </div>

          <div>
            <h3 className="text-2xl font-serif mb-3 group-hover:text-orange-400 transition-colors duration-300">
              The Court &amp; The Code
            </h3>
            <p className="text-secondary text-sm leading-relaxed">
              Basketball taught me what no textbook could — teamwork under
              pressure, split-second decisions, and the grind of showing up
              every single day. Teamwork on the court, logic in the IDE.
            </p>
          </div>

          <div className="mt-6 flex gap-2">
            {["Teamwork", "Discipline", "Strategy"].map((tag) => (
              <span
                key={tag}
                className="text-[9px] uppercase tracking-widest text-orange-400/60 bg-orange-400/5 border border-orange-400/10 px-3 py-1 rounded-full font-bold"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>

        {/* ── Problem Solving ── */}
        <div className="bento-card p-8 flex flex-col justify-between min-h-[280px] group cursor-pointer hover:scale-[1.02] transition-all duration-500">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 rounded-full bg-purple-500/10 border border-purple-500/20 flex items-center justify-center text-lg group-hover:scale-110 transition-transform">
              💡
            </div>
            <span className="text-[10px] uppercase tracking-[0.2em] text-purple-400 font-bold">
              Mindset
            </span>
          </div>

          <div>
            <h3 className="text-2xl font-serif mb-3 group-hover:text-purple-400 transition-colors duration-300">
              Always Learning
            </h3>
            <p className="text-secondary text-sm leading-relaxed">
              Passionate about continuous learning and exploring new technologies.
              From data structures to system design, every challenge is an
              opportunity to grow and build better solutions.
            </p>
          </div>

          <div className="mt-6 flex gap-2">
            {["Growth", "Innovation", "Excellence"].map((tag) => (
              <span
                key={tag}
                className="text-[9px] uppercase tracking-widest text-purple-400/60 bg-purple-400/5 border border-purple-400/10 px-3 py-1 rounded-full font-bold"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>

        {/* ── Hackathon Mindset ── */}
        <div className="md:col-span-2 bento-card p-8 flex flex-col md:flex-row items-start md:items-center gap-8 group cursor-pointer hover:scale-[1.01] transition-all duration-500">
          <div className="flex-shrink-0 w-16 h-16 rounded-2xl bg-blue-500/10 border border-blue-500/20 flex items-center justify-center text-3xl group-hover:scale-110 transition-transform duration-300">
            ⚡
          </div>
          <div>
            <h3 className="text-2xl font-serif mb-2 group-hover:text-blue-400 transition-colors">
              Hackathon Warrior
            </h3>
            <p className="text-secondary text-sm leading-relaxed max-w-2xl">
              From HackIndian 2024 &amp; 2025 to advancing to the second round of the
              Israeli–India Hackathon — I thrive in high-pressure environments where
              speed meets problem-solving. Building under constraints sharpens the best
              code.
            </p>
          </div>
          <div className="flex-shrink-0 ml-auto hidden md:flex items-center gap-2">
            <span className="text-[9px] uppercase tracking-widest text-blue-400/60 bg-blue-400/5 border border-blue-400/10 px-3 py-1.5 rounded-full font-bold">
              4+ Hackathons
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
