"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useEffect } from "react";

export default function Toast({ message, show, onClose, type = "success" }) {
  useEffect(() => {
    if (show) {
      const timer = setTimeout(onClose, 3000);
      return () => clearTimeout(timer);
    }
  }, [show, onClose]);

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          initial={{ opacity: 0, y: -50, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: -20, scale: 0.95 }}
          className="fixed top-8 left-1/2 -translate-x-1/2 z-[9999] pointer-events-none"
        >
          <div
            className={`
              px-6 py-4 rounded-2xl backdrop-blur-xl border
              ${
                type === "success"
                  ? "bg-green-500/20 border-green-500/30 text-green-300"
                  : "bg-accent/20 border-accent/30 text-accent"
              }
              shadow-[0_8px_32px_rgba(0,0,0,0.3)]
              flex items-center gap-3
            `}
          >
            {type === "success" ? (
              <svg
                className="w-5 h-5"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M5 13l4 4L19 7"
                />
              </svg>
            ) : (
              <svg
                className="w-5 h-5"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                />
              </svg>
            )}
            <span className="font-medium text-sm">{message}</span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
