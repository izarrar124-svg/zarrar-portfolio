"use client";

import { motion, useReducedMotion } from "framer-motion";
import { useEffect, useState } from "react";

export function HeroBackground() {
  const reduceMotion = useReducedMotion();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const animate = mounted && !reduceMotion;

  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_60%_at_50%_-10%,rgba(77,150,255,0.22),transparent_55%)]" />
      <div className="absolute inset-0 ambient-grid opacity-40" />
      <div className="absolute inset-0 ambient-noise" />
      <div className="absolute -top-24 left-1/2 h-[36rem] w-[36rem] -translate-x-1/2 rounded-full bg-[radial-gradient(circle,rgba(77,150,255,0.28),transparent_68%)] blur-3xl" />
      <div className="absolute top-24 -right-20 h-80 w-80 rounded-full bg-[radial-gradient(circle,rgba(77,150,255,0.14),transparent_70%)] blur-3xl" />
      <div className="absolute bottom-[-10%] left-[-5%] h-96 w-96 rounded-full bg-[radial-gradient(circle,rgba(77,150,255,0.1),transparent_70%)] blur-3xl" />

      {animate ? (
        <>
          <motion.div
            className="absolute left-[10%] top-[24%] h-2 w-2 rounded-full bg-accent/70"
            animate={{ y: [0, -18, 0], opacity: [0.3, 1, 0.3] }}
            transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
          />
          <motion.div
            className="absolute right-[16%] top-[32%] h-1.5 w-1.5 rounded-full bg-accent/55"
            animate={{ y: [0, 14, 0], opacity: [0.2, 0.85, 0.2] }}
            transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
          />
          <motion.div
            className="absolute bottom-[20%] left-[40%] h-1 w-1 rounded-full bg-accent/45"
            animate={{ y: [0, -12, 0], opacity: [0.15, 0.7, 0.15] }}
            transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
          />
          <motion.div
            className="absolute right-[28%] bottom-[30%] h-1.5 w-1.5 rounded-full bg-accent/40"
            animate={{ x: [0, 10, 0], opacity: [0.2, 0.65, 0.2] }}
            transition={{ duration: 11, repeat: Infinity, ease: "easeInOut" }}
          />
          <svg
            className="absolute inset-0 h-full w-full opacity-[0.18]"
            viewBox="0 0 1200 800"
            fill="none"
          >
            <motion.path
              d="M80 220C240 140 360 280 520 230C680 180 760 90 920 130C1040 160 1120 250 1180 340"
              stroke="url(#hero-line)"
              strokeWidth="1.2"
              initial={{ pathLength: 0.15, opacity: 0.2 }}
              animate={{ pathLength: [0.15, 1, 0.15], opacity: [0.18, 0.5, 0.18] }}
              transition={{ duration: 16, repeat: Infinity, ease: "easeInOut" }}
            />
            <motion.path
              d="M40 560C200 480 340 600 500 540C660 470 780 620 940 560C1060 510 1130 430 1190 360"
              stroke="url(#hero-line)"
              strokeWidth="1"
              initial={{ pathLength: 0.12, opacity: 0.15 }}
              animate={{ pathLength: [0.12, 1, 0.12], opacity: [0.12, 0.4, 0.12] }}
              transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
            />
            <motion.circle
              cx="920"
              cy="180"
              r="90"
              stroke="url(#hero-line)"
              strokeWidth="0.8"
              opacity="0.25"
              animate={{ rotate: 360 }}
              transition={{ duration: 48, repeat: Infinity, ease: "linear" }}
              style={{ transformOrigin: "920px 180px" }}
            />
            <defs>
              <linearGradient id="hero-line" x1="0" y1="0" x2="1" y2="1">
                <stop stopColor="var(--accent)" stopOpacity="0" />
                <stop offset="0.5" stopColor="var(--accent-hover)" stopOpacity="1" />
                <stop offset="1" stopColor="var(--accent)" stopOpacity="0" />
              </linearGradient>
            </defs>
          </svg>
        </>
      ) : null}
    </div>
  );
}
