"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { motion, AnimatePresence } from "framer-motion";

gsap.registerPlugin(ScrollTrigger);

const techStack = {
  Languages: [
    { name: "Java", color: "#f97316", tooltip: "Object-Oriented Programming & Spring Boot" },
    { name: "C++", color: "#a855f7", tooltip: "Systems Programming & Algorithms" },
    { name: "JavaScript", color: "#facc15", tooltip: "Full-Stack Development & ES6+" },
    { name: "Go", color: "#38bdf8", tooltip: "Microservices & RESTful APIs" },
  ],
  Frontend: [
    { name: "React", color: "#61dafb", tooltip: "Component-Based UI Library" },
    { name: "Next.js", color: "#ffffff", tooltip: "React Framework with SSR" },
    { name: "HTML / CSS", color: "#f472b6", tooltip: "Web Fundamentals & Responsive Design" },
  ],
  Backend: [
    { name: "Node.js", color: "#4ade80", tooltip: "JavaScript Runtime Environment" },
    { name: "Express.js", color: "#a3a3a3", tooltip: "Web Application Framework" },
    { name: "REST APIs", color: "#ff2020", tooltip: "RESTful Service Architecture" },
    { name: "JWT Auth", color: "#fb923c", tooltip: "JSON Web Token Authentication" },
  ],
  Databases: [
    { name: "MongoDB", color: "#22c55e", tooltip: "NoSQL Document Database" },
    { name: "SQL", color: "#60a5fa", tooltip: "Relational Database Management" },
  ],
  Tools: [
    { name: "Git", color: "#f87171", tooltip: "Version Control System" },
    { name: "Docker", color: "#38bdf8", tooltip: "Containerization Platform" },
    { name: "Postman", color: "#f97316", tooltip: "API Testing & Development" },
  ],
};

export default function TechStack() {
  const ref = useRef(null);
  const [hoveredTech, setHoveredTech] = useState(null);
  const [tooltipPosition, setTooltipPosition] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e) => {
    setTooltipPosition({ x: e.clientX, y: e.clientY });
  };

  useEffect(() => {
    const pills = ref.current.querySelectorAll(".tech-pill");
    gsap.fromTo(
      pills,
      { opacity: 0, y: 20, scale: 0.9 },
      {
        opacity: 1,
        y: 0,
        scale: 1,
        stagger: 0.03,
        duration: 0.7,
        ease: "back.out(1.2)",
        scrollTrigger: { trigger: ref.current, start: "top 82%" },
      }
    );
  }, []);

  return (
    <>
      {/* Tooltip */}
      <AnimatePresence>
        {hoveredTech && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            className="fixed z-[9999] pointer-events-none"
            style={{
              left: tooltipPosition.x + 20,
              top: tooltipPosition.y - 40,
            }}
          >
            <div className="bg-black/90 backdrop-blur-xl border border-white/20 px-4 py-2 rounded-lg shadow-[0_8px_32px_rgba(0,0,0,0.4)]">
              <p className="text-xs text-white/90 whitespace-nowrap">
                {hoveredTech.tooltip}
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <section id="stack" className="py-28 px-6 max-w-5xl mx-auto" ref={ref}>
        <p className="section-label">The Tech Orbit</p>
        <h2 className="section-title font-serif italic mb-4">
          Technologies I master
        </h2>
        <p className="text-secondary font-light max-w-lg mb-16">
          From low-level languages to cloud-native tooling — the stack I use to
          ship production-grade software.
        </p>

        <div className="space-y-10">
          {Object.entries(techStack).map(([category, items]) => (
            <div key={category}>
              <h3 className="text-[11px] uppercase tracking-[0.25em] text-white/30 font-bold mb-4">
                {category}
              </h3>
              <div className="flex flex-wrap gap-3">
                {items.map((t) => (
                  <motion.div
                    key={t.name}
                    className="tech-pill cursor-pointer select-none"
                    onMouseEnter={(e) => {
                      setHoveredTech(t);
                      handleMouseMove(e);
                    }}
                    onMouseMove={handleMouseMove}
                    onMouseLeave={() => setHoveredTech(null)}
                    whileHover={{ scale: 1.05, y: -2 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <span
                      className="dot"
                      style={{ backgroundColor: t.color }}
                    />
                    {t.name}
                  </motion.div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}

