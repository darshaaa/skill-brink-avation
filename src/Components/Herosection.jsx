import React from "react";
import { motion } from "framer-motion";
import Navbar from "../Router/Navbar";
import { Link } from "react-router-dom";

const MotionLink = motion(Link);

const riseUp = (delay = 0) => ({
  hidden: { opacity: 0, y: 22, filter: "blur(6px)" },
  visible: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { duration: 0.8, delay, ease: [0.16, 1, 0.3, 1] },
  },
});

const badgeVariants = (fromX = 0, delay = 0) => ({
  hidden: { opacity: 0, scale: 0.9, y: 10, x: fromX },
  visible: {
    opacity: 1,
    scale: 1,
    y: 0,
    x: 0,
    transition: { duration: 0.7, delay, ease: [0.16, 1, 0.3, 1] },
  },
});

export default function PremiumHeroSection() {
  return (
    <section className="relative w-full min-h-screen overflow-hidden font-sans select-none">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Kaushan+Script&family=Manrope:wght@400;600;700;800&display=swap');

        .font-script { font-family: 'Kaushan Script', cursive; }
        .font-body { font-family: 'Manrope', sans-serif; }

        @keyframes kenburns {
          0% { transform: scale(1); }
          100% { transform: scale(1.08); }
        }
        @keyframes glowPulse {
          0%, 100% { box-shadow: 0 0 0px rgba(239,127,26,0.0); }
          50% { box-shadow: 0 0 34px rgba(239,127,26,0.55); }
        }
        @keyframes bounceDown {
          0%, 100% { transform: translateY(0); opacity: 0.6; }
          50% { transform: translateY(8px); opacity: 1; }
        }
        @keyframes flyAcross {
          0% { transform: translate(-6px, 2px) rotate(0deg); opacity: 0; }
          15% { opacity: 1; }
          100% { transform: translate(10px, -10px) rotate(0deg); opacity: 1; }
        }
        .bg-kenburns { animation: kenburns 18s ease-in-out infinite alternate; }
        .cta-glow { animation: glowPulse 2.6s ease-in-out infinite; }
        .scroll-cue { animation: bounceDown 1.8s ease-in-out infinite; }
        .plane-fly { animation: flyAcross 2.4s ease-in-out infinite alternate; }
      `}</style>

      {/* ============ BACKGROUND IMAGE ============ */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        <img
          src="/Logo/banner.avif"
          alt=""
          className="bg-kenburns absolute inset-0 w-full h-full object-cover"
        />
        {/* Layered scrim: darker at top (for nav) and bottom (for text), clear-ish mid */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/15 to-black/70" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0B2338]/50 via-transparent to-transparent" />
      </div>

      <Navbar />

      {/* ============ CENTERED CONTENT STACK ============ */}
      <div className="relative top-20 md:top-30 z-10 w-full min-h-screen max-w-5xl mx-auto flex flex-col items-center justify-center text-center px-4 sm:px-8 pt-36 lg:pt-24 pb-14 gap-6 sm:gap-8">
        {/* Headline, one line, brush-script wordmark echoing the studio wall art */}
        <motion.h2
          initial="hidden"
          animate="visible"
          variants={riseUp(0.3)}
          className="font-script whitespace-nowrap text-4xl xs:text-5xl sm:text-6xl md:text-7xl lg:text-8xl leading-none flex items-center justify-center gap-2 sm:gap-3"
        >
          <span className="text-[#027CC4] md:text-9xl">
            Walk-In
          </span>

          <span className="text-[#D97923] md:text-9xl">
            Fly-Out
          </span>
        </motion.h2>

        {/* Description, centered */}
        <motion.p
          initial="hidden"
          animate="visible"
          variants={riseUp(0.55)}
          className="font-body text-sm sm:text-lg text-white/90 leading-relaxed max-w-xl drop-shadow-[0_2px_8px_rgba(0,0,0,0.4)]"
        >
          trains, prepares and places students into aviation, ,
          ground operations and cabin crew
        </motion.p>

        {/* CTA, centered */}
        <motion.div initial="hidden" animate="visible" variants={riseUp(0.75)}>
          <MotionLink
            to="/contact"
            whileHover={{
              scale: 1.06,
              boxShadow: "0 16px 34px rgba(239, 127, 26, 0.55)",
            }}
            whileTap={{ scale: 0.96 }}
            className="font-body cta-glow bg-gradient-to-r from-[#EF7F1A] to-[#E06F0B] text-white font-bold text-xs sm:text-sm tracking-wider uppercase px-9 py-4 rounded-full transition-shadow duration-300 flex items-center gap-2 group"
          >
            Begin Your Journey
            <motion.svg
              className="w-4 h-4"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth="2.5"
              animate={{ x: [0, 4, 0] }}
              transition={{
                duration: 1.6,
                repeat: Infinity,
                ease: "easeInOut",
                delay: 1.5,
              }}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M14 5l7 7m0 0l-7 7m7-7H3"
              />
            </motion.svg>
          </MotionLink>
        </motion.div>
      </div>

      {/* Scroll cue */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.6, duration: 0.8 }}
        className="absolute bottom-6 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-1"
      >
        <span className="font-body text-white/70 text-[9px] uppercase tracking-[0.3em] font-semibold">
          Scroll
        </span>
        <svg
          className="scroll-cue w-4 h-4 text-white/70"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth="2"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M19 9l-7 7-7-7"
          />
        </svg>
      </motion.div>
    </section>
  );
}
