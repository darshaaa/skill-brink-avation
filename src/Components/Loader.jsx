import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function AviationLoader({ onComplete }) {
  const [progress, setProgress] = useState(0);
  const [statusText, setStatusText] = useState("Clearing Runway...");

  // Simulate an ultra-smooth loading progression
  useEffect(() => {
    const timer = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(timer);
          // Optional trigger callback for when loading completes to switch states seamlessly
          if (onComplete) setTimeout(onComplete, 600);
          return 100;
        }

        // Dynamically update flight statuses based on progress milestones
        if (prev > 25 && prev <= 60) setStatusText("Powering Engines...");
        if (prev > 60 && prev <= 85)
          setStatusText("Stabilizing Cabin Pressure...");
        if (prev > 85) setStatusText("Ready for Takeoff!");

        // Random incremental hops for a realistic feeling loader
        const increment = Math.floor(Math.random() * 8) + 4;
        return Math.min(prev + increment, 100);
      });
    }, 180);

    return () => clearInterval(timer);
  }, [onComplete]);

  return (
    <div className="fixed inset-0 z-[9999] bg-gradient-to-b from-white via-[#F9FBFC] to-white flex flex-col justify-center items-center select-none overflow-hidden p-6">
      {/* ============ BACKGROUND RUNWAY EFFECTS ============ */}
      <div className="absolute inset-0 pointer-events-none opacity-[0.03] mix-blend-multiply flex justify-center">
        {/* Runway structural grid lines */}
        <div className="w-[1px] h-full bg-black/40 rotate-[15deg] translate-x-[-200px]" />
        <div className="w-[1px] h-full bg-black/40 rotate-[-15deg] translate-x-[200px]" />
      </div>

      {/* ============ MAIN ANIMATION CANVAS ============ */}
      <div className="relative w-full max-w-xl flex flex-col items-center">
        {/* 1. COMPOSITE FLYING AIRLINER */}
        <motion.div
          animate={{
            y: [-10, 10, -10], // Smooth natural aerodynamic atmospheric float
            scale: [0.97, 1, 0.97],
          }}
          transition={{
            duration: 4,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="relative w-[75vw] sm:w-[380px] h-auto mb-10 select-none pointer-events-none"
          style={{
            filter: "drop-shadow(0px 30px 40px rgba(0, 119, 194, 0.18))",
          }}
        >
          {/* Subtle Dynamic Thruster Light Behind the Jet */}
          <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-32 h-6 bg-[#0077C2]/20 blur-xl rounded-full animate-pulse" />

          <img
            src="/Logo/ChatGPT Image Jul 19, 2026, 09_57_19 AM-Photoroom.avif"
            alt="Skill-Brink Aviation Jet Loading"
            className="w-full h-auto object-contain brightness-[0.98]"
            width={780}
            height={420} // real intrinsic dimensions — prevents CLS too
            fetchpriority="high" // tells browser: fetch this first
            decoding="async"
          />
        </motion.div>

        {/* 2. LIVE PROGRESS DISPLAY NUMERAL */}
        <div className="flex items-baseline font-sans mb-3">
          <span className="text-5xl font-black tracking-tighter text-[#0077C2]">
            {progress}
          </span>
          <span className="text-xs font-bold text-[#F58220] tracking-widest uppercase ml-1">
            %
          </span>
        </div>

        {/* 3. PREMIUM MINIMALIST RUNWAY LOADING BAR */}
        <div className="w-48 sm:w-64 h-[4px] bg-gray-100 rounded-full overflow-hidden relative border border-gray-200/20 shadow-inner">
          <motion.div
            className="h-full bg-gradient-to-r from-[#0077C2] to-[#F58220] rounded-full"
            style={{ width: `${progress}%` }}
            transition={{ ease: "easeInOut" }}
          />
        </div>

        {/* 4. CHAMELEON FLIGHT CAPTION STATUS */}
        <div className="h-6 mt-4 flex items-center justify-center">
          <AnimatePresence mode="wait">
            <motion.p
              key={statusText}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.25, ease: "easeOut" }}
              className="text-[10px] sm:text-xs font-bold tracking-widest text-gray-400 uppercase text-center font-sans"
            >
              {statusText}
            </motion.p>
          </AnimatePresence>
        </div>
      </div>

      {/* ============ FOOTER SIGNATURE TETHER ============ */}
      <div className="absolute bottom-8 text-center pointer-events-none">
        <p className="text-[9px] font-black tracking-[0.25em] text-gray-300 uppercase">
          Skill-Brink Flight Operations
        </p>
      </div>
    </div>
  );
}
