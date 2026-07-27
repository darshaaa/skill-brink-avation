import React from "react";
import { motion } from "framer-motion";
import { GraduationCap, ShieldCheck, Award } from "lucide-react";

/* ---------------------------------------------------------
   Token system
   Ink navy   #0B1F33   Brand blue  #0086C9   Brand orange #F58634
   Canvas     #F6F8FA   Slate text  #55677A   Hairline     #E3E9EF
   Display: Sora (technical, geometric — instrument-panel feel)
   Body:    Inter
   Utility: JetBrains Mono (flight-code eyebrows, tabular labels)
--------------------------------------------------------- */

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  show: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] },
  }),
};

const staggerContainer = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.15, delayChildren: 0.2 },
  },
};

export default function TrustAndPillars() {
  const pillars = [
    {
      code: "PHASE 01",
      label: "World-Class Training",
      icon: GraduationCap,
      body: "Industry-recognized certification programs led by seasoned aviation instructors.",
    },
    {
      code: "PHASE 02",
      label: "Corporate Readiness",
      icon: ShieldCheck,
      body: "A rigorous corporate-readiness curriculum, benchmarked against elite global airline and ground-handling standards.",
    },
  ];

  return (
    <section className="relative w-full bg-[#FCFDFF] py-24 px-4 sm:px-6 md:px-8 antialiased overflow-hidden">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Sora:wght@400;500;600;700;800&family=Inter:wght@400;500;600&family=JetBrains+Mono:wght@500;600&display=swap');
        .font-display { font-family: 'Sora', sans-serif; }
        .font-body { font-family: 'Inter', sans-serif; }
        .font-mono { font-family: 'JetBrains Mono', monospace; }
      `}</style>

      {/* Subtle background texture for depth without clutter */}
      <div className="absolute inset-0 z-0 pointer-events-none flex justify-center">
        <div className="w-full max-w-[1400px] h-full bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-[#0086C9]/[0.03] via-transparent to-transparent" />
      </div>

      <div className="max-w-6xl mx-auto flex flex-col items-center relative z-10">
        {/* ─── Header ─── */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-100px" }}
          className="text-center mb-16 max-w-3xl"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#0086C9]/10 border border-[#0086C9]/20 mb-6">
            <Award size={14} className="text-[#0086C9]" />
            <span className="font-mono text-[10px] tracking-[0.2em] text-[#0086C9] font-bold uppercase mt-px">
              Certified & Accredited
            </span>
          </div>
          <h1 className="font-display text-4xl md:text-5xl leading-[1.2] font-extrabold text-[#0B1F33] mb-6 tracking-tight">
            Setting the Standard in <br className="hidden md:block" />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#0086C9] to-[#005a87]">
              Aviation Excellence
            </span>
          </h1>
          <p className="font-body text-[#55677A] text-base md:text-lg leading-relaxed max-w-2xl mx-auto">
            Certified by global industry leaders, our methodology is engineered
            to guide you seamlessly From training directly into your career
          </p>
        </motion.div>

        {/* ─── Credentials Strip ─── */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="w-full max-w-5xl bg-white rounded-2xl border border-[#E3E9EF] shadow-sm mb-20 overflow-hidden"
        >
          <div className="flex flex-col md:flex-row items-center justify-between p-8 md:p-10 gap-10 md:gap-0">
            {/* Accreditation Header (Left) */}
            <div className="flex-1 text-center md:text-left md:pr-10">
              <h3 className="font-display text-2xl font-bold text-[#0B1F33] mb-2">
                Recognized by the Best
              </h3>
              <p className="font-body text-sm text-[#55677A] leading-relaxed">
                Our programs meet the rigorous compliance and quality standards
                required by international aviation authorities.
              </p>
            </div>

            <div className="hidden md:block w-px h-24 bg-gradient-to-b from-transparent via-[#E3E9EF] to-transparent mx-4" />
            <div className="md:hidden h-px w-full bg-[#E3E9EF]" />

            {/* Logos (Right) */}
            <div className="flex-[1.5] flex flex-col sm:flex-row items-center justify-center sm:justify-evenly gap-10 sm:gap-6 w-full">
              {/* ISO */}
              <div className="flex flex-col items-center">
                <div className="h-16 flex items-center justify-center mb-3">
                  <img
                    src="https://ik.imagekit.io/msjzpazaa/iso-21001-2018-blue.webp"
                    alt="ISO 21001:2018"
                    className="h-full w-auto object-contain"
                  />
                </div>
                <span className="font-mono text-[9px] tracking-widest text-[#8592A0] uppercase font-semibold">
                  ISO 9001:2015
                </span>
              </div>

              {/* NSDC */}
              <div className="flex flex-col items-center">
                <div className="h-16 flex items-center justify-center mb-3">
                  <img
                    src="https://ik.imagekit.io/msjzpazaa/Reception-Sticker-png-2048x714.webp"
                    alt="NSDC Logo"
                    className="h-full w-auto object-contain"
                  />
                </div>
                <span className="font-mono text-[9px] tracking-widest text-[#8592A0] uppercase font-semibold">
                  Govt. of India
                </span>
              </div>
            </div>
          </div>
        </motion.div>

        {/* ─── The Two Pillars ─── */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-50px" }}
          // Changed to grid-cols-2 and added max-w-4xl to prevent them from stretching too wide
          className="w-full max-w-4xl grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8"
        >
          {pillars.map((pillar, index) => {
            const Icon = pillar.icon;
            return (
              <motion.div
                key={index}
                custom={index}
                variants={fadeUp}
                className="group relative bg-white p-8 md:p-10 rounded-2xl border border-[#E3E9EF] hover:border-[#0086C9]/40 shadow-sm hover:shadow-[0_20px_40px_-15px_rgba(0,134,201,0.1)] transition-all duration-500 flex flex-col hover:-translate-y-1"
              >
                {/* Subtle top color bar */}
                <div className="absolute top-0 left-8 right-8 h-[2px] bg-gradient-to-r from-[#0086C9] to-[#F58634] opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-b-full" />

                <div className="flex flex-col mb-8">
                  <div className="w-14 h-14 rounded-xl bg-[#F6F8FA] border border-[#E3E9EF] flex items-center justify-center group-hover:bg-[#0086C9] group-hover:border-[#0086C9] transition-all duration-500 mb-6 shadow-sm">
                    <Icon
                      size={24}
                      className="text-[#0B1F33] group-hover:text-white transition-colors duration-500"
                      strokeWidth={1.5}
                    />
                  </div>
                  <span className="font-mono text-[10px] tracking-[0.15em] text-[#0086C9] font-bold mb-2">
                    {pillar.code}
                  </span>
                  <h3 className="font-display text-xl font-bold text-[#0B1F33] tracking-tight">
                    {pillar.label}
                  </h3>
                </div>

                <p className="font-body text-[#55677A] leading-relaxed text-sm">
                  {pillar.body}
                </p>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
