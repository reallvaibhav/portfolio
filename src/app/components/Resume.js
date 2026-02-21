"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function Resume() {
  const ref = useRef(null);

  useEffect(() => {
    gsap.fromTo(
      ref.current.children,
      { opacity: 0, y: 40 },
      {
        opacity: 1,
        y: 0,
        stagger: 0.12,
        duration: 0.9,
        ease: "power3.out",
        scrollTrigger: { trigger: ref.current, start: "top 85%" },
      }
    );
  }, []);

  return (
    <section id="resume" className="py-28 px-6 max-w-4xl mx-auto" ref={ref}>
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-14 border-b border-white/[0.06] pb-10">
        <div>
          <p className="section-label">Curriculum Vitae</p>
          <h2 className="section-title font-serif italic">Download My Resume</h2>
          <p className="text-secondary font-light mt-2 text-sm">
            B.E. in Computer Science · Chitkara University · Grad 2027
          </p>
        </div>
        <a
          href="/resume.pdf"
          download
          className="group flex items-center gap-3 bg-accent hover:bg-red-700 text-white px-7 py-4 rounded-2xl font-bold text-sm transition-all duration-300 hover:-translate-y-1 shadow-[0_8px_30px_rgba(255,32,32,0.15)] hover:shadow-[0_15px_50px_rgba(255,32,32,0.3)]"
        >
          <span>Download CV</span>
          <svg
            className="group-hover:translate-y-1 transition-transform duration-300"
            width="18"
            height="18"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            viewBox="0 0 24 24"
          >
            <path d="M12 5v14m7-7-7 7-7-7" />
          </svg>
        </a>
      </div>

      {/* Experience */}
      <div className="mb-12">
        <h3 className="text-[11px] uppercase tracking-[0.25em] text-white/30 font-bold mb-6">
          Experience
        </h3>
        <div className="bento-card p-6 md:p-8">
          <div className="flex flex-col md:flex-row justify-between md:items-center gap-2 mb-4">
            <div>
              <h4 className="font-serif text-xl">Computer Engineer Intern</h4>
              <p className="text-accent text-sm font-medium italic">
                Astana IT University, Kazakhstan
              </p>
            </div>
            <span className="text-white/20 text-xs font-mono">April 2025</span>
          </div>
          <ul className="text-secondary text-sm space-y-2 leading-relaxed list-disc list-inside marker:text-accent/40">
            <li>
              Built RESTful APIs using Go (Golang) within a Microservices
              environment, adhering to Clean Architecture principles.
            </li>
            <li>
              Implemented authentication flows (JWT) and wrote reusable backend
              utilities.
            </li>
            <li>
              Worked in an agile environment with code reviews and debugging.
            </li>
          </ul>
        </div>
      </div>

      {/* Education */}
      <div className="mb-12">
        <h3 className="text-[11px] uppercase tracking-[0.25em] text-white/30 font-bold mb-6">
          Education
        </h3>
        <div className="bento-card p-6 md:p-8 flex flex-col md:flex-row justify-between md:items-center gap-4">
          <div>
            <h4 className="font-serif text-xl">
              Bachelor of Engineering, Computer Science
            </h4>
            <p className="text-secondary text-sm">
              Chitkara University, Himachal Pradesh
            </p>
          </div>
          <span className="text-white/20 text-xs font-mono">2023 – 2027</span>
        </div>
      </div>

      {/* Hackathons */}
      <div>
        <h3 className="text-[11px] uppercase tracking-[0.25em] text-white/30 font-bold mb-6">
          Hackathons &amp; Activities
        </h3>
        <div className="space-y-4">
          <div className="bento-card p-6">
            <h4 className="font-semibold mb-1">HackIndian Hackathon</h4>
            <p className="text-secondary text-sm">
              Collaborated in team-based problem solving in 2024 &amp; 2025,
              building technology-driven solutions under time constraints.
            </p>
          </div>
          <div className="bento-card p-6">
            <h4 className="font-semibold mb-1">
              Israeli–India Hackathon — Round 2
            </h4>
            <p className="text-secondary text-sm">
              Advanced to the second round, demonstrating analytical thinking and
              technical proficiency in a competitive, innovation-focused
              environment.
            </p>
          </div>
          <div className="bento-card p-6">
            <h4 className="font-semibold mb-1">
              IEEE SIST International Conference 2025
            </h4>
            <p className="text-secondary text-sm">
              Volunteered at Astana IT University — coordinated technical
              sessions and collaborated with international faculty.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
