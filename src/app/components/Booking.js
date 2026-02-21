"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";

export default function Booking() {
  const sectionRef = useRef(null);

  useEffect(() => {
    gsap.fromTo(sectionRef.current.children, 
      { opacity: 0, y: 30 },
      { 
        opacity: 1, 
        y: 0, 
        stagger: 0.1,
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 85%",
        }
      }
    );
  }, []);

  return (
    <section id="book" className="py-32 px-6" ref={sectionRef}>
      <div className="max-w-4xl mx-auto glass rounded-[40px] p-12 md:p-20 text-center relative overflow-hidden group">
        {/* Animated Background Element */}
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-accent/50 to-transparent"></div>
        <div className="absolute -top-24 -right-24 w-64 h-64 bg-accent/5 rounded-full blur-[100px] group-hover:bg-accent/10 transition-colors"></div>
        
        <h2 className="text-4xl md:text-6xl font-serif italic mb-6 leading-tight">
          Ready to build something <br />
          <span className="text-accent underline decoration-accent/20 underline-offset-8">extraordinary?</span>
        </h2>
        
        <p className="text-secondary text-lg font-light mb-12 max-w-2xl mx-auto">
          Currently accepting new projects and consulting opportunities. Whether you have a specific idea or just want to chat about product design, let&apos;s connect.
        </p>

        <div className="flex flex-col md:flex-row items-center justify-center gap-6">
          <button className="bg-primary text-black w-full md:w-auto px-10 py-5 rounded-full font-bold text-lg hover:bg-neutral-200 transition-all transform hover:-translate-y-1 shadow-[0_20px_40px_rgba(255,255,255,0.05)]">
            Book a Strategy Call
          </button>
          
          <div className="flex items-center gap-4 text-secondary hover:text-primary transition-colors cursor-pointer group/mail">
            <div className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center group-hover/mail:border-accent group-hover/mail:bg-accent/5 transition-all">
               <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>
            </div>
            <span className="font-medium">hello@parth.me</span>
          </div>
        </div>

        <div className="mt-16 flex items-center justify-center gap-8 text-[10px] uppercase tracking-[0.3em] font-bold text-white/20">
          <span>Available Worldwide</span>
          <span className="w-1 h-1 rounded-full bg-white/20"></span>
          <span>EST / IST Timezones</span>
        </div>
      </div>
    </section>
  );
}
