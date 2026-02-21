"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import MagneticButton from "./MagneticButton";

const navLinks = [
  { label: "Home", href: "#hero" },
  { label: "About", href: "#about" },
  { label: "Work", href: "#work" },
  { label: "More", href: "#vibe" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <motion.nav
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className={`fixed top-6 left-1/2 -translate-x-1/2 z-50 transition-all duration-500 ${
        scrolled ? "w-[92%] md:w-[580px]" : "w-[95%] md:w-[640px]"
      }`}
    >
      <div className="glass rounded-full px-5 py-2.5 flex items-center justify-between">
        {/* Logo */}
        <Link
          href="#hero"
          className="font-serif italic font-bold text-lg tracking-tight hover:text-accent transition-colors"
        >
          KV.
        </Link>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-6 text-[13px] font-light text-secondary">
          {navLinks.map((l) => (
            <Link
              key={l.label}
              href={l.href}
              className="hover:text-primary transition-colors duration-300"
            >
              {l.label}
            </Link>
          ))}
        </div>

        {/* CTA */}
        <MagneticButton
          href="#contact"
          className="bg-primary text-black px-5 py-2 rounded-full font-semibold text-[11px] uppercase tracking-widest hover:bg-neutral-200 hover:shadow-lg transition-all duration-300 active:scale-95"
          strength={0.3}
        >
          Book a Call
        </MagneticButton>

        {/* Mobile toggle */}
        <button
          className="md:hidden ml-3 text-secondary"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Menu"
        >
          {mobileOpen ? (
            <svg width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M18 6 6 18M6 6l12 12"/></svg>
          ) : (
            <svg width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M4 6h16M4 12h16M4 18h16"/></svg>
          )}
        </button>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="glass rounded-2xl mt-2 p-4 flex flex-col gap-3 md:hidden text-sm">
          {navLinks.map((l) => (
            <Link
              key={l.label}
              href={l.href}
              className="text-secondary hover:text-primary transition py-1"
              onClick={() => setMobileOpen(false)}
            >
              {l.label}
            </Link>
          ))}
        </div>
      )}
    </motion.nav>
  );
}
