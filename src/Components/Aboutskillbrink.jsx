import React, { useState } from "react";
import Navbar from "../Router/Navbar";
import PremiumFooterSection from "./PremiumFooterSection";
import InfiniteTestimonialMarquee from "./testimonials";

export default function RefinedAboutSection() {
  const [isVideoOpen, setIsVideoOpen] = useState(false);
  const [activeVideoUrl, setActiveVideoUrl] = useState("");

  const openVideoModal = (url) => {
    setActiveVideoUrl(url);
    setIsVideoOpen(true);
  };

  return (
    <div className="bg-[#FAF9F6] text-slate-800 font-sans antialiased selection:bg-[#0072CE] selection:text-white">
      <Navbar />

      {/* ========================================================================= */}
      {/* 1. HERO SECTION WITH VIDEO BANNER & OVERLAY */}
      {/* ========================================================================= */}
      <section className="relative top-20 pt-12 pb-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        {/* Top Header Badge & Title */}
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-4">
          <h1 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold text-slate-900 tracking-tight leading-none">
            Empowering Your <br className="hidden sm:inline" />
            <span className="bg-gradient-to-r from-[#0072CE] via-blue-600 to-[#F26A1B] bg-clip-text text-transparent">
              Aviation Dreams
            </span>
          </h1>

          <p className="text-base sm:text-lg text-slate-600 font-normal max-w-2xl mx-auto leading-relaxed">
            Aviation training in Mysuru & Bengaluru. We bridge the gap between
            aspiration and corporate flight operations with dedicated 1st job
            placement support.
          </p>
        </div>

        {/* Featured Video / Image Hero Card */}
        <div className="relative rounded-3xl overflow-hidden shadow-2xl bg-slate-900 border border-slate-200 group">
          <div className="relative h-[380px] sm:h-[500px] md:h-[580px] w-full">
            {/* Background Thumbnail Image */}
            <img
              src="/students/aboutus.webp"
              alt="Skill-Brink Aviation Campus"
              className="w-full h-full object-cover object-center filter brightness-90 group-hover:scale-105 transition-transform duration-700 ease-out"
            />
            {/* Gradient Overlay */}
            {/* <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/30 to-transparent" /> */}

            {/* Floating Play Button for Video */}
            <div className="absolute inset-0 flex flex-col items-center justify-center text-center p-6">
              <button
                onClick={() =>
                  openVideoModal("https://www.youtube.com/embed/dQw4w9WgXcQ")
                } // Replace with your video URL
                className="group/btn relative flex items-center justify-center w-20 h-20 sm:w-24 sm:h-24 rounded-full bg-white/90 backdrop-blur-md shadow-2xl hover:bg-[#F26A1B] hover:text-white transition-all duration-300 transform hover:scale-110"
                aria-label="Play Overview Video"
              >
                <svg
                  className="w-8 h-8 sm:w-10 sm:h-10 text-[#0072CE] group-hover/btn:text-white translate-x-0.5 transition-colors"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M8 5v14l11-7z" />
                </svg>
              </button>
              <span className="mt-4 text-xs sm:text-sm font-semibold tracking-wider text-white uppercase bg-slate-900/60 backdrop-blur-md px-4 py-1.5 rounded-full border border-white/20">
                Watch Academy Reel (1:30)
              </span>
            </div>

            {/* Bottom Floating Stats Bar */}
            <div className="absolute bottom-6 inset-x-6 hidden sm:flex items-center justify-between bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl p-4 sm:p-6 text-white">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-[#0072CE] flex items-center justify-center text-white font-bold text-xl shadow-lg">
                  ✈
                </div>
                <div>
                  <h4 className="font-bold text-sm sm:text-base">
                    Aviation Standard Training
                  </h4>
                  <p className="text-xs text-slate-200">
                    Mysuru & Bengaluru Centers
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-8">
                <div>
                  <div className="text-2xl font-black text-[#F26A1B]">
                    1st Job
                  </div>
                  <div className="text-[11px] uppercase tracking-wider text-slate-300">
                    Placement Support
                  </div>
                </div>
                <div className="h-8 w-px bg-white/20" />
                <div>
                  <div className="text-2xl font-black text-white">50+</div>
                  <div className="text-[11px] uppercase tracking-wider text-slate-300">
                    Airlines Placed
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 2. OUR STORY & GROWTH STATS SECTION */}
      {/* ========================================================================= */}
      <section className="py-16 bg-white border-y border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Left Image Stack */}
            <div className="lg:col-span-6 relative">
              <div className="relative rounded-3xl overflow-hidden shadow-xl border border-slate-100">
                <img
                  src="/students/abouts1.png"
                  alt="Aviation Students in Training"
                  className="w-full h-[400px] sm:h-[480px] object-cover"
                />
              </div>
              
            </div>

            {/* Right Story Content */}
            <div className="lg:col-span-6 space-y-6">
              <span className="text-xs font-bold uppercase tracking-widest text-[#F26A1B] bg-[#F26A1B]/10 px-3.5 py-1.5 rounded-full border border-[#F26A1B]/20">
                Our Trajectory
              </span>

              <h2 className="text-3xl sm:text-5xl font-extrabold text-slate-900 tracking-tight leading-tight">
                From Vision to <br />
                <span className="text-[#0072CE]">Industry Leader</span>
              </h2>

              <p className="text-sm sm:text-base text-slate-600 leading-relaxed font-normal">
                Founded in January 2020 with just 3 dedicated trainers and 15
                ambitious students, Skill-Brink Academy has rapidly scaled to
                become a premier aviation hub. Today, we operate 2
                state-of-the-art centers powered by 25+ industry experts, having
                successfully placed over 50+ students in leading international
                and domestic airlines.
              </p>

              {/* High Impact Stat Cards Grid */}
              <div className="grid grid-cols-3 gap-4 pt-4">
                <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200/80 text-center">
                  <div className="text-2xl sm:text-3xl font-black text-[#0072CE]">
                    2
                  </div>
                  <div className="text-xs font-medium text-slate-500 mt-1">
                    Prime Campuses
                  </div>
                </div>
                <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200/80 text-center">
                  <div className="text-2xl sm:text-3xl font-black text-[#F26A1B]">
                    10+
                  </div>
                  <div className="text-xs font-medium text-slate-500 mt-1">
                    Years Experienced Trainers
                  </div>
                </div>
                <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200/80 text-center">
                  <div className="text-2xl sm:text-3xl font-black text-[#0072CE]">
                    50+
                  </div>
                  <div className="text-xs font-medium text-slate-500 mt-1">
                    Placements
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

    

      {/* ========================================================================= */}
      {/* 4. VISION, MISSION & ELIGIBILITY PILLARS (UPDATED LIGHT & FRESH COLOR SCHEME) */}
      {/* ========================================================================= */}
      <section className="py-20 bg-[#FAF9F6] border-y border-blue-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-xs font-bold uppercase tracking-widest text-[#0072CE] bg-[#0072CE]/10 px-3.5 py-1.5 rounded-full">
              Foundation & Standards
            </span>
            <h2 className="text-3xl sm:text-5xl font-extrabold text-slate-900 tracking-tight mt-3">
              Our Core Pillars
            </h2>
            <p className="text-slate-600 text-sm mt-3">
              Guided by high operational standards and a commitment to real
              career delivery.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Vision Card */}
            <div className="bg-white border border-slate-200/90 rounded-3xl p-8 shadow-sm hover:shadow-xl hover:border-[#0072CE] transition-all duration-300 flex flex-col justify-between">
              <div className="space-y-4">
                <div className="w-12 h-12 rounded-2xl bg-[#0072CE]/10 text-[#0072CE] flex items-center justify-center font-bold text-xl">
                  🎯
                </div>
                <h3 className="text-2xl font-bold text-slate-900">
                  Our Vision
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed font-normal">
                  To empower regional talent by providing international-grade
                  aviation training and molding candidates into top-tier airline
                  professionals.
                </p>
              </div>
            </div>

            {/* Mission Card */}
            <div className="bg-white border border-slate-200/90 rounded-3xl p-8 shadow-sm hover:shadow-xl hover:border-[#F26A1B] transition-all duration-300 flex flex-col justify-between">
              <div className="space-y-4">
                <div className="w-12 h-12 rounded-2xl bg-[#F26A1B]/10 text-[#F26A1B] flex items-center justify-center font-bold text-xl">
                  🚀
                </div>
                <h3 className="text-2xl font-bold text-slate-900">
                  Our Mission
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed font-normal">
                  To be South India's benchmark academy through relentless
                  placement efforts, uncompromising course quality, and direct
                  airline recruitment alignment.
                </p>
              </div>
            </div>

            {/* Eligibility Criteria */}
            <div className="bg-gradient-to-br from-[#0072CE] to-blue-800 rounded-3xl p-8 text-white flex flex-col justify-between shadow-xl">
              <div className="space-y-4">
                <div className="w-12 h-12 rounded-2xl bg-white/20 backdrop-blur-md flex items-center justify-center font-bold text-xl">
                  📋
                </div>
                <h3 className="text-2xl font-bold">Eligibility Criteria</h3>
                <ul className="text-xs sm:text-sm space-y-3 text-blue-100 font-light">
                  <li className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-[#F26A1B]" />
                    Age: 18+ Years Minimum
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-[#F26A1B]" />
                    10+2 / Undergrad / Graduate / Post-Grad
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-[#F26A1B]" />
                    Selection via Assessment & Personal Interview
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 5. WHY CHOOSE US (UPDATED WITH "1ST JOB PLACEMENT") */}
      {/* ========================================================================= */}
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-xs font-bold uppercase tracking-widest text-[#F26A1B] block mb-2">
            The Skill-Brink Advantage
          </span>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-slate-900 tracking-tight">
            Why Train With Us?
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {/* Item 1 */}
          <div className="p-8 rounded-3xl bg-white border border-slate-200/80 shadow-sm hover:shadow-xl transition-all duration-300">
            <div className="w-10 h-10 rounded-xl bg-blue-50 text-[#0072CE] font-bold flex items-center justify-center mb-6">
              01
            </div>
            <h3 className="text-xl font-bold text-slate-900 mb-2">
              Most Affordable Tuition
            </h3>
            <p className="text-sm text-slate-600 font-light leading-relaxed">
              Premium tier aviation training engineered to be accessible without
              compromising standards or equipment.
            </p>
          </div>

          {/* Item 2 - UPDATED TO 1ST JOB PLACEMENT */}
          <div className="p-8 rounded-3xl bg-white border border-slate-200/80 shadow-sm hover:shadow-xl transition-all duration-300">
            <div className="w-10 h-10 rounded-xl bg-orange-50 text-[#F26A1B] font-bold flex items-center justify-center mb-6">
              02
            </div>
            <h3 className="text-xl font-bold text-slate-900 mb-2">
              1st Job Placement Support
            </h3>
            <p className="text-sm text-slate-600 font-light leading-relaxed">
              Dedicated career cell focused on preparing candidates for their
              first job opportunity in leading airlines.
            </p>
          </div>

          {/* Item 3 */}
          <div className="p-8 rounded-3xl bg-white border border-slate-200/80 shadow-sm hover:shadow-xl transition-all duration-300">
            <div className="w-10 h-10 rounded-xl bg-blue-50 text-[#0072CE] font-bold flex items-center justify-center mb-6">
              03
            </div>
            <h3 className="text-xl font-bold text-slate-900 mb-2">
              10+ Yrs Experienced Trainers
            </h3>
            <p className="text-sm text-slate-600 font-light leading-relaxed">
              Learn directly from retired cabin seniors, airport operational
              heads, and aviation specialists.
            </p>
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* VIDEO POPUP MODAL */}
      {/* ========================================================================= */}
      {isVideoOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 backdrop-blur-md p-4">
          <div className="relative w-full max-w-4xl bg-black rounded-3xl overflow-hidden shadow-2xl">
            <button
              onClick={() => setIsVideoOpen(false)}
              className="absolute top-4 right-4 z-10 w-10 h-10 rounded-full bg-white/20 hover:bg-white text-white hover:text-slate-900 flex items-center justify-center font-bold text-lg transition-colors"
            >
              ✕
            </button>
            <div className="relative pt-[56.25%]">
              <iframe
                className="absolute inset-0 w-full h-full"
                src={activeVideoUrl}
                title="Skill-Brink Overview Video"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            </div>
          </div>
        </div>
      )}
      <InfiniteTestimonialMarquee/>
      <PremiumFooterSection />
    </div>
  );
}
