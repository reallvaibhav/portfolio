"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";

export default function AnimatedBackground() {
  const [windowHeight, setWindowHeight] = useState(1000);
  const [mousePosition, setMousePosition] = useState({ x: 50, y: 50 });

  useEffect(() => {
    setWindowHeight(window.innerHeight);
    
    const handleResize = () => {
      setWindowHeight(window.innerHeight);
    };
    
    let rafId;
    const handleMouseMove = (e) => {
      if (rafId) {
        cancelAnimationFrame(rafId);
      }
      
      rafId = requestAnimationFrame(() => {
        setMousePosition({
          x: (e.clientX / window.innerWidth) * 100,
          y: (e.clientY / window.innerHeight) * 100,
        });
      });
    };
    
    window.addEventListener('resize', handleResize);
    window.addEventListener('mousemove', handleMouseMove);
    return () => {
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('mousemove', handleMouseMove);
      if (rafId) {
        cancelAnimationFrame(rafId);
      }
    };
  }, []);

  return (
    <>
      {/* Film Grain Texture */}
      <div 
        className="fixed top-0 left-0 w-full h-full pointer-events-none z-[1] opacity-[0.03] mix-blend-overlay"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 400 400' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`,
        }}
      />

      {/* Rotating Light Rays */}
      <motion.div
        className="fixed top-1/2 left-1/2 w-[200%] h-[200%] pointer-events-none z-[-4]"
        style={{
          transform: 'translate(-50%, -50%)',
          background: 'conic-gradient(from 0deg, transparent 0deg, rgba(255, 32, 32, 0.03) 45deg, transparent 90deg, transparent 180deg, rgba(59, 130, 246, 0.03) 225deg, transparent 270deg)',
        }}
        animate={{
          rotate: [0, 360],
        }}
        transition={{
          duration: 120,
          repeat: Infinity,
          ease: "linear",
        }}
      />

      {/* Aurora Wave Effect */}
      <motion.div
        className="fixed top-0 left-0 w-full h-full pointer-events-none z-[-3]"
        style={{
          background: 'linear-gradient(180deg, rgba(139, 92, 246, 0.05) 0%, transparent 40%, transparent 60%, rgba(6, 182, 212, 0.05) 100%)',
        }}
        animate={{
          opacity: [0.3, 0.6, 0.3],
          scaleY: [1, 1.1, 1],
        }}
        transition={{
          duration: 15,
          repeat: Infinity,
          ease: [0.45, 0, 0.55, 1],
        }}
      />

      {/* Pulsing Rings */}
      {[...Array(3)].map((_, i) => (
        <motion.div
          key={`ring-${i}`}
          className="fixed top-1/2 left-1/2 pointer-events-none z-[-3]"
          style={{
            width: '300px',
            height: '300px',
            marginLeft: '-150px',
            marginTop: '-150px',
            borderRadius: '50%',
            border: '1px solid rgba(255, 255, 255, 0.03)',
          }}
          animate={{
            scale: [1, 3 + i * 0.5, 1],
            opacity: [0.5, 0, 0.5],
          }}
          transition={{
            duration: 8 + i * 2,
            repeat: Infinity,
            delay: i * 2.5,
            ease: [0.4, 0, 0.2, 1],
          }}
        />
      ))}

      {/* Animated Gradient Orbs */}
      <motion.div
        className="fixed top-0 left-0 w-full h-full pointer-events-none z-[-2]"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1 }}
      >
        {/* Red Glow - Moving */}
        <motion.div
          className="absolute w-[700px] h-[700px] rounded-full bg-accent/[0.25] blur-[140px]"
          animate={{
            x: ["-25%", "25%", "-25%"],
            y: ["0%", "30%", "0%"],
            scale: [1, 1.2, 1],
          }}
          transition={{
            duration: 28,
            repeat: Infinity,
            ease: [0.45, 0, 0.55, 1],
          }}
          style={{ top: "20%", left: "10%" }}
        />

        {/* Blue Glow - Moving */}
        <motion.div
          className="absolute w-[600px] h-[600px] rounded-full bg-blue-500/[0.18] blur-[120px]"
          animate={{
            x: ["20%", "-20%", "20%"],
            y: ["0%", "-20%", "0%"],
            scale: [1, 1.3, 1],
          }}
          transition={{
            duration: 32,
            repeat: Infinity,
            ease: [0.4, 0, 0.6, 1],
          }}
          style={{ top: "60%", right: "10%" }}
        />

        {/* Purple Glow - Moving */}
        <motion.div
          className="absolute w-[550px] h-[550px] rounded-full bg-purple-500/[0.15] blur-[110px]"
          animate={{
            x: ["-15%", "15%", "-15%"],
            y: ["15%", "-15%", "15%"],
            scale: [1.1, 1, 1.1],
          }}
          transition={{
            duration: 26,
            repeat: Infinity,
            ease: [0.42, 0, 0.58, 1],
          }}
          style={{ bottom: "10%", left: "50%" }}
        />

        {/* White Glow - Subtle */}
        <motion.div
          className="absolute w-[500px] h-[500px] rounded-full bg-white/[0.08] blur-[100px]"
          animate={{
            scale: [1, 1.15, 1],
            opacity: [0.08, 0.12, 0.08],
          }}
          transition={{
            duration: 22,
            repeat: Infinity,
            ease: [0.37, 0, 0.63, 1],
          }}
          style={{ top: "40%", left: "40%" }}
        />

        {/* Orange Glow - Top Right */}
        <motion.div
          className="absolute w-[550px] h-[550px] rounded-full bg-orange-500/[0.12] blur-[110px]"
          animate={{
            x: ["-10%", "10%", "-10%"],
            y: ["-10%", "10%", "-10%"],
            scale: [1, 1.25, 1],
          }}
          transition={{
            duration: 30,
            repeat: Infinity,
            ease: [0.43, 0, 0.57, 1],
          }}
          style={{ top: "5%", right: "5%" }}
        />

        {/* Cyan Glow - Bottom Left */}
        <motion.div
          className="absolute w-[500px] h-[500px] rounded-full bg-cyan-500/[0.1] blur-[100px]"
          animate={{
            x: ["15%", "-15%", "15%"],
            y: ["-15%", "15%", "-15%"],
            scale: [1.1, 1, 1.1],
          }}
          transition={{
            duration: 24,
            repeat: Infinity,
            ease: [0.46, 0, 0.54, 1],
          }}
          style={{ bottom: "5%", left: "5%" }}
        />
      </motion.div>

      {/* Floating Particles with Mouse Interaction */}
      <div className="fixed top-0 left-0 w-full h-full pointer-events-none z-[-1] overflow-hidden">
        {[...Array(60)].map((_, i) => {
          const delay = i * 0.15;
          const duration = 12 + Math.random() * 18;
          const size = 2 + Math.random() * 8;
          const startX = Math.random() * 100;
          const startY = Math.random() * 100;
          
          // Variety of particle behaviors
          const followsMouse = i % 6 === 0;
          const glows = i % 10 === 0;
          const mouseInfluence = followsMouse ? 0.008 : 0.003;
          
          // Color variety
          const colors = [
            'rgba(255, 255, 255, 0.4)',
            'rgba(255, 32, 32, 0.3)',
            'rgba(59, 130, 246, 0.3)',
            'rgba(168, 85, 247, 0.3)',
          ];
          const color = colors[i % colors.length];
          
          return (
            <motion.div
              key={i}
              className="absolute rounded-full"
              style={{
                width: `${size}px`,
                height: `${size}px`,
                left: `${startX}%`,
                top: `${startY}%`,
                background: color,
                boxShadow: glows ? `0 0 ${size * 3}px ${color}` : `0 0 ${size * 1.5}px rgba(255,255,255,0.2)`,
              }}
              animate={{
                y: [0, -120 - Math.random() * 250, 0],
                x: [
                  0, 
                  Math.random() * 60 - 30 + (mousePosition.x - 50) * mouseInfluence, 
                  0
                ],
                opacity: [0, followsMouse ? 0.9 : glows ? 0.7 : 0.6, 0],
                scale: [0, followsMouse ? 1.3 : glows ? 1.5 : 1.1, 0],
              }}
              transition={{
                duration,
                repeat: Infinity,
                delay,
                ease: [0.45, 0, 0.55, 1],
              }}
            />
          );
        })}
      </div>

      {/* Animated Grid Pattern */}
      <motion.div 
        className="fixed top-0 left-0 w-full h-full pointer-events-none z-[-3]"
        style={{
          backgroundImage: `
            linear-gradient(rgba(255, 255, 255, 0.03) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255, 255, 255, 0.03) 1px, transparent 1px)
          `,
          backgroundSize: '80px 80px',
        }}
        animate={{
          opacity: [0.05, 0.08, 0.05],
          backgroundPosition: ['0px 0px', '80px 80px', '0px 0px'],
        }}
        transition={{
          duration: 60,
          repeat: Infinity,
          ease: [0.45, 0, 0.55, 1],
        }}
      />

      {/* Animated Scanline Effect */}
      <motion.div
        className="fixed top-0 left-0 w-full h-[3px] bg-gradient-to-r from-transparent via-accent/50 to-transparent pointer-events-none z-[-1] shadow-[0_0_20px_rgba(255,32,32,0.4)]"
        animate={{
          y: [0, windowHeight, 0],
        }}
        transition={{
          duration: 12,
          repeat: Infinity,
          ease: [0.5, 0, 0.5, 1],
        }}
      />

      {/* Floating Orbs - Depth Layer */}
      {[...Array(5)].map((_, i) => (
        <motion.div
          key={`orb-${i}`}
          className="fixed pointer-events-none z-[-2]"
          style={{
            width: `${100 + i * 30}px`,
            height: `${100 + i * 30}px`,
            borderRadius: '50%',
            background: `radial-gradient(circle, rgba(255, 255, 255, 0.05) 0%, transparent 70%)`,
            left: `${20 + i * 15}%`,
            top: `${10 + i * 20}%`,
          }}
          animate={{
            y: [0, -50 - i * 10, 0],
            x: [0, 30 - i * 10, 0],
            scale: [1, 1.1 + i * 0.05, 1],
            opacity: [0.3, 0.6, 0.3],
          }}
          transition={{
            duration: 20 + i * 5,
            repeat: Infinity,
            ease: [0.45, 0, 0.55, 1],
          }}
        />
      ))}

      {/* Vignette Effect */}
      <div 
        className="fixed top-0 left-0 w-full h-full pointer-events-none z-[-1]"
        style={{
          background: 'radial-gradient(ellipse at center, transparent 0%, transparent 35%, rgba(0,0,0,0.3) 65%, rgba(0,0,0,0.85) 100%)',
        }}
      />

      {/* Dynamic Spotlight Effect */}
      <motion.div
        className="fixed top-0 left-0 w-full h-full pointer-events-none z-[-1]"
        animate={{
          background: [
            `radial-gradient(circle at ${mousePosition.x}% ${mousePosition.y}%, rgba(255, 255, 255, 0.02) 0%, transparent 50%)`,
            `radial-gradient(circle at ${mousePosition.x}% ${mousePosition.y}%, rgba(255, 255, 255, 0.04) 0%, transparent 50%)`,
            `radial-gradient(circle at ${mousePosition.x}% ${mousePosition.y}%, rgba(255, 255, 255, 0.02) 0%, transparent 50%)`,
          ],
        }}
        transition={{
          duration: 2,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />
    </>
  );
}
