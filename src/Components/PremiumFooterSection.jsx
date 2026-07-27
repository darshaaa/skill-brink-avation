import React from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";

// Create a motion-enabled Link component to keep framer-motion props
const MotionLink = motion(Link);

export default function PremiumFooterSection() {
  return (
    <section className="w-full bg-white pt-12 pb-6 px-4 sm:px-8 md:px-12 font-sans text-gray-800 antialiased">
      
      {/* ============ MAIN CALL-TO-ACTION TERMINAL BANNER ============ */}
      <div 
        className="relative w-full rounded-[2rem] overflow-hidden bg-cover bg-center min-h-[550px] md:min-h-[650px] flex flex-col justify-between p-6 sm:p-12 text-center shadow-2xl border border-gray-100"
        style={{ 
          backgroundImage: `linear-gradient(to bottom, rgba(15, 23, 42, 0.45), rgba(15, 23, 42, 0.85)), url('https://images.unsplash.com/photo-1436491865332-7a61a109cc05?w=1600&auto=format&fit=crop&q=80')` 
        }}
      >
        {/* Soft atmospheric window reflection overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-black/20 via-transparent to-black/20 pointer-events-none" />

        {/* Top CTA Content Hub */}
        <div className="relative z-10 max-w-3xl mx-auto pt-10 sm:pt-16 flex flex-col items-center">
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-normal text-white tracking-tight leading-none mb-4">
            Let's <span className="font-serif italic text-white font-light">Take Off</span> Together.
          </h2>
          
          <p className="text-white/80 text-sm sm:text-base max-w-xl font-light leading-relaxed mb-8">
            We are proud to offer top quality training courses teach life skills and corporate skills along with training and 1st Job placement assistance in airlines.
          </p>

          <MotionLink
            to="/contact"
            whileHover={{ scale: 1.04, boxShadow: "0px 20px 30px rgba(245, 134, 52, 0.3)" }}
            whileTap={{ scale: 0.97 }}
            className="inline-block bg-[#f58634] hover:bg-[#e07528] text-white font-semibold tracking-wide text-sm sm:text-base px-8 py-3.5 rounded-xl shadow-lg shadow-orange-600/20 transition-all duration-300"
          >
            Enquire Now
          </MotionLink>
        </div>

        {/* ============ FLOATING GLASSMORPHISM FOOTER CONTAINER ============ */}
        <div className="relative z-10 w-full max-w-6xl mx-auto bg-black/30 backdrop-blur-xl border border-white/15 rounded-[1.75rem] p-6 sm:p-8 lg:p-10 text-left grid grid-cols-1 md:grid-cols-12 gap-8 items-start mt-12 shadow-[0_25px_50px_-12px_rgba(0,0,0,0.5)]">
          
          {/* Column 1: Academy Identity */}
          <div className="md:col-span-4 flex flex-col gap-3">
            <div className="flex items-center gap-2">
              <div className="flex flex-col">
                <Link to="/">
                  <img src="/Logo/logo.avif" alt="Skill Brink Logo" className="h-auto max-w-[200px]" />
                </Link>
                <span className="text-[10px] md:px-20 font-bold text-white/50 tracking-widest uppercase mt-1">
                  TRAIN | PREPARE | PLACE
                </span>
              </div>
            </div>
          </div>

          {/* Column 2: Branches Location Stack */}
          <div className="md:col-span-5 grid grid-cols-1 sm:grid-cols-2 gap-6 text-white/90">
            {/* Head Office */}
            <div className="flex flex-col gap-1.5">
              <h4 className="text-xs font-bold uppercase tracking-wider text-[#f58634] flex items-center gap-1.5">
                <svg className="w-3.5 h-3.5 shrink-0 text-[#f58634]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
                Bengaluru (HQ)
              </h4>
              <p className="text-xs text-white/70 font-light leading-normal">
                35/20, First Floor, 11th Main Rd, 5th Block, Jayanagar, Bengaluru, Karnataka 560041
              </p>
            </div>

            {/* Mysuru Branch */}
            <div className="flex flex-col gap-1.5">
              <h4 className="text-xs font-bold uppercase tracking-wider text-white/90 flex items-center gap-1.5">
                <svg className="w-3.5 h-3.5 shrink-0 text-white/70" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
                Mysuru Branch
              </h4>
              <p className="text-xs text-white/70 font-light leading-normal">
                Scarlet Towers, 13/2, Temple Rd, Jayalakshmipuram, Mysuru, Karnataka 570012
              </p>
            </div>
          </div>

          {/* Column 3: Communication & Touch Channels */}
          <div className="md:col-span-3 flex flex-col gap-4 text-white/90">
            <div className="flex flex-col gap-2">
              <Link to="/contact" className="group flex items-center justify-between">
                <h4 className="text-xs font-bold uppercase tracking-wider text-white/90 group-hover:text-[#f58634] transition-colors">
                  Get In Touch
                </h4>
                <span className="text-[10px] text-[#f58634] opacity-0 group-hover:opacity-100 transition-opacity">
                  Contact Page &rarr;
                </span>
              </Link>
              
              <div className="flex flex-col gap-1 text-xs text-white/70 font-light">
                <a href="tel:+919731432324" className="hover:text-white transition-colors flex items-center gap-1.5">
                  <svg className="w-3 h-3 text-white/40" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.94.725l.548 2.2a1 1 0 01-.321.988l-1.305.98a10.582 10.582 0 004.872 4.872l.98-1.305a1 1 0 01.988-.321l2.2.548a1 1 0 01.725.94V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                  </svg>
                  +91 97314 32324
                </a>
                <a href="tel:+919380679590" className="hover:text-white transition-colors flex items-center gap-1.5 ml-[18px]">
                  +91 93806 79590
                </a>
              </div>

              <div className="flex flex-col gap-0.5 text-[11px] text-white/60 font-light mt-1">
                <a href="mailto:skill.brink012020@gmail.com" className="hover:text-white transition-colors flex items-center gap-1.5 truncate">
                  <svg className="w-3 h-3 text-white/40" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                  skill.brink012020@gmail.com
                </a>
                <a href="mailto:skill.brink122021mys@gmail.com" className="hover:text-white transition-colors flex items-center gap-1.5 truncate ml-[18px]">
                  skill.brink122021mys@gmail.com
                </a>
              </div>
            </div>

            {/* Social Connection Media Nodes (Inline Global SVGs) */}
            <div className="flex items-center gap-2.5 pt-1">
              {/* Instagram */}
              <a href="#" className="w-7 h-7 rounded-full border border-white/20 bg-white/5 flex items-center justify-center text-white/70 hover:bg-white hover:text-black hover:border-white transition-all duration-300">
                <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
                  <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
                </svg>
              </a>
              {/* Message / Chat Bubble */}
              <Link to="/contact" className="w-7 h-7 rounded-full border border-white/20 bg-white/5 flex items-center justify-center text-white/70 hover:bg-white hover:text-black hover:border-white transition-all duration-300">
                <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path>
                </svg>
              </Link>
              {/* Linkedin */}
              <a href="#" className="w-7 h-7 rounded-full border border-white/20 bg-white/5 flex items-center justify-center text-white/70 hover:bg-white hover:text-black hover:border-white transition-all duration-300">
                <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path>
                  <rect x="2" y="9" width="4" height="12"></rect>
                  <circle cx="4" cy="4" r="2"></circle>
                </svg>
              </a>
            </div>
          </div>

        </div>
      </div>

      {/* ============ EXTERNAL RUNWAY SIGN-OFF LINE ============ */}
      <div className="max-w-7xl mx-auto mt-6 flex flex-col sm:flex-row justify-between items-center gap-3 px-2 text-[11px] font-medium text-gray-400 tracking-wide">
        <p>
          Copyright &copy; {new Date().getFullYear()} &bull; Skill-Brink Aviation Academy. All rights reserved.
        </p>
        <p className="font-semibold text-gray-400">
          Professionally Developed By <span className="text-[#f58634]">Koworks</span>
        </p>
      </div>

    </section>
  );
}