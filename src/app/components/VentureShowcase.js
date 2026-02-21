"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import TiltCard from "./TiltCard";

gsap.registerPlugin(ScrollTrigger);

export default function VentureShowcase() {
  const ref = useRef(null);

  useEffect(() => {
    const cards = ref.current.querySelectorAll(".bento-card");
    gsap.fromTo(
      cards,
      { opacity: 0, y: 60, scale: 0.95 },
      {
        opacity: 1,
        y: 0,
        scale: 1,
        stagger: 0.1,
        duration: 1,
        ease: "power3.out",
        scrollTrigger: { trigger: ref.current, start: "top 78%" },
      }
    );
  }, []);

  return (
    <section id="work" className="py-28 px-6 max-w-7xl mx-auto" ref={ref}>
      <p className="section-label">Venture Showcase</p>
      <h2 className="section-title font-serif italic mb-4">
        Projects &amp; Builds
      </h2>
      <p className="text-secondary font-light max-w-lg mb-16">
        Real products shipped to real users — from community platforms to
        aviation business solutions.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-5 auto-rows-[220px]">
        {/* ── Impact Diaries (Large) ── */}
        <TiltCard
          className="md:col-span-2 md:row-span-2 bento-card p-8 flex flex-col justify-end group cursor-pointer transition-all duration-700"
          href="https://github.com/reallvaibhav"
        >
          <div className="absolute top-6 right-8 text-[72px] font-serif italic text-white/[0.03] group-hover:text-accent/[0.06] transition-colors duration-500 leading-none select-none">
            01
          </div>
          <div className="absolute -bottom-20 -right-20 w-60 h-60 rounded-full bg-accent/[0.05] blur-[80px] group-hover:bg-accent/[0.15] transition-all duration-700" />
          <div className="mb-auto">
            <span className="text-[10px] uppercase tracking-[0.2em] text-accent font-bold px-3 py-1 bg-accent/10 rounded-md">
              Full-Stack · MERN
            </span>
          </div>
          <h3 className="text-3xl md:text-4xl font-serif mb-2 group-hover:text-accent transition-colors duration-500">
            Impact Diaries
          </h3>
          <p className="text-secondary text-sm max-w-md leading-relaxed">
            A community-based blogging platform built with MongoDB, Express,
            React &amp; Node.js. Features JWT authentication, user content
            management, and Python-integrated backend logic.
          </p>
          <span className="mt-4 text-[10px] uppercase tracking-widest text-white/20 font-mono">
            2025
          </span>
        </TiltCard>

        {/* ── Guga Aviation (Small) ── */}
        <TiltCard
          className="bento-card p-6 flex flex-col justify-end group cursor-pointer transition-all duration-500"
          href="https://github.com/reallvaibhav"
        >
          <div className="mb-auto">
            <span className="text-[10px] uppercase tracking-[0.2em] text-blue-400 font-bold px-3 py-1 bg-blue-400/10 rounded-md">
              Business · Web
            </span>
          </div>
          <h3 className="text-xl font-serif mb-1 group-hover:text-blue-400 transition-colors duration-300">
            Guga Aviation
          </h3>
          <p className="text-secondary text-xs leading-relaxed">
            Premium cleaning &amp; housekeeping web platform for an aviation
            services company with SEO optimization.
          </p>
        </TiltCard>

        {/* ── Backend Prowess ── */}
        <TiltCard
          className="bento-card p-6 flex flex-col justify-end group cursor-pointer transition-all duration-500"
          href="https://github.com/reallvaibhav"
        >
          <div className="mb-auto">
            <span className="text-[10px] uppercase tracking-[0.2em] text-green-400 font-bold px-3 py-1 bg-green-400/10 rounded-md">
              Backend · Go
            </span>
          </div>
          <h3 className="text-xl font-serif mb-1 group-hover:text-green-400 transition-colors duration-300">
            REST API Services
          </h3>
          <p className="text-secondary text-xs leading-relaxed">
            Microservices-based RESTful APIs built with Go at Astana IT
            University — Clean Architecture, JWT, and reusable utilities.
          </p>
        </TiltCard>

        {/* ── Kazakh Connection (Wide) ── */}
        <TiltCard
          className="md:col-span-2 bento-card p-8 flex flex-col justify-end group cursor-pointer transition-all duration-700"
          href="https://github.com/reallvaibhav"
        >
          <div className="absolute -top-16 -left-16 w-48 h-48 rounded-full bg-purple-500/[0.04] blur-[60px] group-hover:bg-purple-500/[0.12] transition-all duration-700" />
          <div className="mb-auto flex justify-between items-start">
            <span className="text-[10px] uppercase tracking-[0.2em] text-purple-400 font-bold px-3 py-1 bg-purple-400/10 rounded-md">
              Internship · Kazakhstan
            </span>
            <span className="text-white/15 text-xs font-mono italic">
              April 2025
            </span>
          </div>
          <h3 className="text-2xl font-serif mb-2 group-hover:text-purple-400 transition-colors duration-500">
            The Kazakh Connection
          </h3>
          <p className="text-secondary text-sm max-w-md leading-relaxed">
            Computer Engineer Intern at Astana IT University. Developed RESTful
            APIs using Go in a microservices environment, shipped JWT auth flows,
            and collaborated in an agile, international team.
          </p>
        </TiltCard>

        {/* ── View All ── */}
        <a
          href="https://github.com/reallvaibhav"
          target="_blank"
          rel="noopener noreferrer"
          className="bento-card p-6 flex flex-col justify-center items-center group cursor-pointer text-center hover:scale-105 transition-all duration-300"
        >
          <div className="w-14 h-14 rounded-full border border-white/10 flex items-center justify-center group-hover:border-accent group-hover:bg-accent/5 transition-all mb-4 group-hover:rotate-45 duration-500">
            <span className="text-xl group-hover:text-accent transition-colors">
              ↗
            </span>
          </div>
          <h3 className="text-[11px] font-bold uppercase tracking-[0.2em] text-secondary group-hover:text-primary transition-colors">
            View All on GitHub
          </h3>
        </a>
      </div>
    </section>
  );
}

