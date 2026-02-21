"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import MagneticButton from "./MagneticButton";
import Toast from "./Toast";

gsap.registerPlugin(ScrollTrigger);

export default function Contact() {
  const ref = useRef(null);
  const [showToast, setShowToast] = useState(false);
  const [toastMessage, setToastMessage] = useState("");

  const emailAddress = "kumar1299.be23@chitkarauniversity.edu.in";

  const handleEmailClick = (e) => {
    e.preventDefault();
    
    // Copy to clipboard
    navigator.clipboard.writeText(emailAddress).then(() => {
      setToastMessage("Email copied to clipboard!");
      setShowToast(true);
      
      // Also open mail client
      setTimeout(() => {
        window.location.href = `mailto:${emailAddress}`;
      }, 500);
    }).catch(() => {
      // Fallback: just open mail client
      window.location.href = `mailto:${emailAddress}`;
    });
  };

  useEffect(() => {
    gsap.fromTo(
      ref.current.children,
      { opacity: 0, y: 40 },
      {
        opacity: 1,
        y: 0,
        stagger: 0.1,
        duration: 0.9,
        ease: "power3.out",
        scrollTrigger: { trigger: ref.current, start: "top 85%" },
      }
    );
  }, []);

  return (
    <>
      <Toast
        message={toastMessage}
        show={showToast}
        onClose={() => setShowToast(false)}
        type="success"
      />
      
      <section id="contact" className="py-32 px-6" ref={ref}>
        <div className="max-w-4xl mx-auto glass rounded-[32px] p-10 md:p-20 text-center relative overflow-hidden group">
          {/* Top accent line */}
          <div className="absolute top-0 left-0 w-full h-[2px] bg-gradient-to-r from-transparent via-accent/50 to-transparent" />
          <div className="absolute -top-28 -right-28 w-72 h-72 bg-accent/[0.04] rounded-full blur-[100px] group-hover:bg-accent/[0.12] transition-all duration-700" />

          <p className="section-label mb-6">Get In Touch</p>

          <h2 className="text-4xl md:text-6xl font-serif italic mb-6 leading-tight">
            Let&apos;s build something{" "}
            <span className="text-accent">remarkable.</span>
          </h2>

          <p className="text-secondary text-lg font-light mb-12 max-w-xl mx-auto">
            Whether it&apos;s a backend system, a full-stack product, or just a
            great conversation about tech — I&apos;m always up for it.
          </p>

          <div className="flex flex-col md:flex-row items-center justify-center gap-5 mb-10">
            <MagneticButton
              href="https://calendly.com/your-link" 
              target="_blank"
              rel="noopener noreferrer"
              className="bg-accent hover:bg-red-700 text-white w-full md:w-auto px-10 py-5 rounded-full font-bold text-base transition-all duration-300 hover:-translate-y-1 shadow-[0_20px_40px_rgba(255,32,32,0.2)] hover:shadow-[0_25px_60px_rgba(255,32,32,0.35)]"
              strength={0.4}
            >
              Book a Call 📅
            </MagneticButton>
            
            <MagneticButton
              onClick={handleEmailClick}
              className="bg-primary text-black w-full md:w-auto px-10 py-5 rounded-full font-bold text-base hover:bg-neutral-200 transition-all duration-300 hover:-translate-y-1 shadow-[0_20px_40px_rgba(255,255,255,0.04)] hover:shadow-[0_25px_60px_rgba(255,255,255,0.08)] cursor-pointer"
              strength={0.4}
            >
              <span className="flex items-center gap-2">
                Send an Email
                <svg
                  className="w-4 h-4"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z"
                  />
                </svg>
              </span>
            </MagneticButton>
            
            <a
              href="tel:+918219898253"
              className="flex items-center gap-3 text-secondary hover:text-primary transition-colors group/phone"
            >
              <div className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center group-hover/phone:border-accent group-hover/phone:bg-accent/5 transition-all">
                <svg
                  width="18"
                  height="18"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  viewBox="0 0 24 24"
                >
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                </svg>
              </div>
              <span className="font-medium text-sm">+91 8219898253</span>
            </a>
          </div>

          <div className="flex items-center justify-center gap-8 text-[9px] uppercase tracking-[0.3em] font-bold text-white/15">
            <span>Haryana, India</span>
            <span className="w-1 h-1 rounded-full bg-white/15" />
            <span>IST Timezone</span>
            <span className="w-1 h-1 rounded-full bg-white/15" />
            <span>Grad 2027</span>
          </div>
        </div>
      </section>
    </>
  );
}
