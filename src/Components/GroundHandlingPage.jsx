import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Plane,
  ShieldCheck,
  Award,
  Sparkles,
  ArrowRight,
  ChevronDown,
  Download,
  BookOpen,
  UserCheck,
  Languages,
  Clock,
  Check,
  FileText,
  PhoneCall,
  CheckCircle2,
  PackageCheck,
  Users,
} from "lucide-react";

import Navbar from "../Router/Navbar";
import PremiumFooterSection from "./PremiumFooterSection";
import PlacementGridSection from "./placementCards";
import InfiniteTestimonialMarquee from "./testimonials";
import { Link } from "react-router-dom";

// 1. ALL 4 DETAILED CURRICULUM MODULES
const MODULES_DATA = [
  {
    id: "ground-service",
    number: "01",
    title: "GROUND SERVICE OPERATIONS",
    subtitle: "Cargo Handling, Passenger Handling, Ramp Management & Grooming",
    icon: <PackageCheck className="h-5 w-5 text-orange-500" />,
    topics: [
      "Understanding the various departments of the airline and airport",
      "Cargo Handling procedures and documentation",
      "Passenger Handling standards and check-in workflows",
      "Ramp Management and turnaround coordination",
      "Grooming standards tailored for airport ground handling roles",
    ],
  },
  {
    id: "tourism-hospitality",
    number: "02",
    title: "TOURISM AND HOSPITALITY",
    subtitle: "Travel Planning, Bookings, Baggage Handling & Brand Promotion",
    icon: <Plane className="h-5 w-5 text-[#1e73be]" />,
    topics: [
      "Roles & responsibilities across the hotel and travel sector",
      "Managing a team of people",
      "Organizing travel plans and itineraries",
      "Making and managing bookings",
      "Baggage handling in a hospitality context",
      "Promoting your brand or company in the world market",
    ],
  },
  {
    id: "interview-skills",
    number: "03",
    title: "INTERVIEW HANDLING SKILLS",
    subtitle: "Public Speaking, Mock Interviews & Group Discussions",
    icon: <Award className="h-5 w-5 text-orange-500" />,
    topics: [
      "Facing and clearing all types of interviews and mock tests",
      "Public speaking practice",
      "Mock interview simulations",
      "Group discussion techniques",
      "Positive body language for interview success",
    ],
  },
  {
    id: "core-modules",
    number: "04",
    title: "CORE TRAINING MODULES",
    subtitle: "The Full Ground Handling Curriculum, Topic by Topic",
    icon: <BookOpen className="h-5 w-5 text-[#1e73be]" />,
    topics: [
      "Grooming",
      "Passenger Handling",
      "Baggage Handling",
      "Cargo and Mail",
      "Aircraft Handling and Loading",
      "Load Control",
      "Management and Safety",
      "Aircraft Movement Control",
      "Ground Handling Agreement",
      "Airport Handling Ground Support Equipment Specification",
      "Computer Basics",
    ],
  },
];

// 2. ELIGIBILITY CRITERIA MATRIX
const ELIGIBILITY = [
  {
    title: "Age Standard",
    desc: "Age between 18-27 years to start a career",
    badge: "Strict Requirement",
    icon: <Clock className="h-5 w-5 text-orange-500" />,
  },
  {
    title: "Educational Qualification",
    desc: "Minimum education qualification of 10+2, from a recognized board or university",
    badge: "10+2 Mandatory",
    icon: <BookOpen className="h-5 w-5 text-[#1e73be]" />,
  },
  {
    title: "Height & Physical Criteria",
    desc: "Minimum height 155 cms for girls, weight proportionate to BMI for boys",
    badge: "BMI Verified",
    icon: <UserCheck className="h-5 w-5 text-[#1e73be]" />,
  },
  {
    title: "Linguistic Fluency",
    desc: "Good communication skills, fluency, and clarity of speech in both English and Hindi",
    badge: "Bilingual Standard",
    icon: <Languages className="h-5 w-5 text-orange-500" />,
  },
  {
    title: "Grooming & Posture",
    desc: "Well-groomed appearance with positive body language",
    badge: "Airline Ready",
    icon: <Sparkles className="h-5 w-5 text-[#1e73be]" />,
  },
  {
    title: "Uniform Compliance",
    desc: "No tattoos should be visible while in uniform",
    badge: "Clean Aesthetics",
    icon: <ShieldCheck className="h-5 w-5 text-orange-500" />,
  },
];

// 3. COURSE HIGHLIGHTS
const COURSE_HIGHLIGHTS = [
  "Understand the principles of aviation, passenger handling & airport management",
  "Improve your presentation & communication skills",
  "Learn various makeup techniques & hairstyles",
  "Be job-ready with mock interview sessions",
  "Quickly complete the course using the fast-track option",
  "Get 1st Job placement assistance",
  "Gain job-skills for careers in Indian & international airlines",
];

export default function GroundHandlingPage({
  italicCategory = "DIPLOMA IN",
  mainTitle = "Airport Ground Operations",
  description = "The Airport Ground Operations diploma covering cargo handling, passenger handling, ramp management and airport ground support — with expert training in Bangalore and an airport internship.",
  onEnrollClick = () => {},
}) {
  const [openModule, setOpenModule] = useState("ground-service");

  const toggleModule = (id) => {
    setOpenModule(openModule === id ? null : id);
  };

  return (
    <div className="bg-[#F8FAFC] text-slate-900 font-sans antialiased selection:bg-[#1e73be] selection:text-white overflow-hidden">
      <Navbar />

      {/* ================= SECTION 1: HERO SECTION ================= */}
      <section className="relative min-h-screen w-full overflow-hidden flex items-center justify-center pt-20 pb-12 lg:py-0">
        {/* Background Aircraft Image */}
        <div className="absolute inset-0 z-0 overflow-hidden">
          <motion.img
            initial={{ scale: 1.08, opacity: 0.8 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 1.2, ease: "easeOut" }}
            src="/students/groundhandling.png"
            alt={mainTitle}
            className="h-full w-full object-cover object-center filter brightness-90 contrast-[1.05]"
          />
        </div>

        {/* Main Content Overlay Area */}
        <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
          <div className="relative max-w-xl">
            {/* Ambient Background Glow */}
            <div className="absolute -inset-4 rounded-[3rem] bg-gradient-to-tr from-orange-500/20 via-sky-500/20 to-transparent blur-3xl opacity-70 pointer-events-none" />

            {/* Glassmorphic Asymmetric Container */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="relative overflow-hidden rounded-[2.5rem] rounded-tr-[5rem] border border-white/60 bg-white/35 p-7 sm:p-11 shadow-[0_30px_80px_rgba(0,0,0,0.35)] backdrop-blur-2xl ring-1 ring-white/40"
            >
              {/* Top Border Light Highlight */}
              <div className="absolute top-0 left-0 right-0 h-[1.5px] bg-gradient-to-r from-transparent via-white to-transparent opacity-80" />

              {/* Dotted Flight Arc SVG Animation */}
              <div className="absolute top-4 right-4 sm:top-6 sm:right-6 w-36 h-36 pointer-events-none">
                <svg
                  className="w-full h-full overflow-visible"
                  viewBox="0 0 120 120"
                  fill="none"
                >
                  <path
                    d="M 15 110 Q 65 75 105 15"
                    stroke="url(#orangeGlow)"
                    strokeWidth="2.5"
                    strokeDasharray="5 5"
                    fill="none"
                  />
                  <defs>
                    <linearGradient
                      id="orangeGlow"
                      x1="0%"
                      y1="100%"
                      x2="100%"
                      y2="0%"
                    >
                      <stop offset="0%" stopColor="#F97316" stopOpacity="0.3" />
                      <stop offset="100%" stopColor="#EA580C" stopOpacity="1" />
                    </linearGradient>
                  </defs>
                </svg>

                {/* Smooth Gliding Plane Animation */}
                <motion.div
                  animate={{
                    x: [0, 88],
                    y: [0, -92],
                    opacity: [0, 1, 1, 0],
                  }}
                  transition={{
                    duration: 3.5,
                    repeat: Infinity,
                    ease: "easeInOut",
                    repeatDelay: 0.5,
                  }}
                  className="absolute top-[88px] left-[12px] text-orange-500 drop-shadow-[0_0_8px_rgba(249,115,22,0.8)]"
                >
                  <Plane className="h-4 w-4 rotate-[42deg] fill-orange-500 text-orange-500" />
                </motion.div>
              </div>

              {/* Placement Badge Pill */}
              <div className="inline-flex items-center gap-2 rounded-full border border-white/50 bg-white/40 px-3.5 py-1 text-[11px] font-extrabold uppercase tracking-widest text-slate-800 backdrop-blur-md shadow-2xs mb-3">
                <Sparkles className="h-3 w-3 text-orange-500" />
                <span>1st Job Placement Assistance</span>
              </div>

              {/* Title & Subtitle Stack */}
              <div className="space-y-1 relative z-10">
                <span className="font-serif italic text-3xl sm:text-4xl lg:text-5xl text-[#186cb7] tracking-wide block font-normal drop-shadow-2xs">
                  {italicCategory}
                </span>
                <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl text-slate-950 font-bold leading-[1.06] tracking-tight">
                  {mainTitle}
                </h1>

                <p className="text-slate-800/95 text-xs sm:text-sm font-medium leading-relaxed pt-3 max-w-md">
                  {description}
                </p>
              </div>

              {/* Glossy Orange Enrollment Button */}
              <div className="pt-7 relative z-10">
                <Link
                  to="/contact"
                  className="group relative overflow-hidden inline-flex items-center justify-center gap-3 rounded-2xl bg-gradient-to-r from-orange-500 via-amber-500 to-orange-600 px-8 py-4 text-sm font-bold text-white shadow-[0_12px_28px_rgba(249,115,22,0.45)] border border-white/30 transition-all duration-300 hover:scale-[1.03] hover:shadow-[0_18px_35px_rgba(249,115,22,0.6)] active:scale-95 cursor-pointer"
                >
                  <span className="absolute inset-0 w-full h-full bg-gradient-to-r from-transparent via-white/30 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-in-out" />
                  <span className="relative z-10 tracking-wide">
                    Enroll in This Program
                  </span>
                  <ArrowRight className="h-4 w-4 relative z-10 transition-transform duration-300 group-hover:translate-x-1" />
                </Link>
              </div>

              {/* Bottom Scroll Indicator */}
              <div className="mt-7 flex items-center gap-2 text-[10px] font-black uppercase tracking-[2.5px] text-slate-700">
                <motion.span
                  animate={{ width: ["20px", "32px", "20px"] }}
                  transition={{
                    duration: 2,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                  className="h-[2px] bg-orange-500 rounded-full inline-block"
                />
                <span>SCROLL TO BOARD</span>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ================= SECTION 2: PROGRAM OVERVIEW ================= */}
      <section className="py-16 sm:py-20 px-4 sm:px-6 md:px-12 lg:px-16 max-w-7xl mx-auto">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#1e73be]/30 bg-[#1e73be]/10 px-3.5 py-1 text-xs font-bold uppercase tracking-widest text-[#1e73be]">
              <PackageCheck className="h-3.5 w-3.5 text-orange-500" /> About the
              Program
            </div>
            <h2 className="text-2xl sm:text-4xl font-extrabold text-slate-900 tracking-tight leading-tight">
              Your Runway Into a Ground Operations Career
            </h2>
            <p className="text-base sm:text-lg leading-relaxed text-slate-700 font-medium">
              Have you passed the 12th standard? Do you want to build a
              rewarding career in the aviation sector? This Diploma in Airport
              Ground Operations course — also known as Diploma in Ground Staff
              Training, Diploma in Airport Ground Staff Training, or Diploma in
              Ground Staff Operations — shares the same course content across
              all these names.
            </p>
            <p className="text-xs sm:text-sm leading-relaxed text-slate-600 bg-orange-500/10 border-l-4 border-orange-500 p-4 rounded-r-xl">
              <strong className="text-slate-900">12-Month Diploma:</strong>{" "}
              Classroom training is held at our Bangalore & Mysuru office, paired with an
              airport internship based on availability.
            </p>
          </div>

          <div className="lg:col-span-5">
            <div className="relative w-full max-w-xl mx-auto lg:max-w-none rounded-3xl overflow-hidden border border-slate-200 bg-white p-3 shadow-xl">
              <video
                src="https://res.cloudinary.com/dnr4pvgzd/video/upload/v1785081863/hi_i_need_like_this_video_for_i4dsl7.mp4"
                autoPlay
                loop
                muted
                playsInline
                className="rounded-2xl h-[520px] sm:h-[620px] lg:h-[620px] w-full object-cover"
              />
              <div className="absolute bottom-6 left-6 right-6 bg-slate-950/80 backdrop-blur-md p-4 rounded-xl text-white border border-white/20 z-10">
                <div className="text-xs font-bold uppercase tracking-wider text-orange-400">
                  Career Guarantee
                </div>
                <div className="text-sm font-semibold mt-0.5">
                  Placement Assistance Provided
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================= SECTION 3: 4 MODULES OVERLAY ================= */}
      <section className="relative min-h-screen w-full flex items-center justify-center py-20 px-4 sm:px-6 md:px-12 overflow-hidden bg-sky-500">
        {/* Background Image shifted to center airplane */}
        <div className="absolute inset-0 z-0">
          <img
            src="/students/planecrew.png"
            alt="Aviation Background with Clouds and Aircraft"
            className="w-full h-full object-cover object-[center_80%] sm:object-bottom"
          />
        </div>

        {/* Section Content Overlay */}
        <div className="relative z-10 w-full max-w-6xl mx-auto py-8">
          {/* HEADER SECTION & FLIGHT PATH ARC */}
          <div className="relative flex justify-between items-start mb-8 md:mb-12">
            <div className="space-y-1">
              <h2 className="font-serif italic text-3xl sm:text-5xl md:text-6xl text-white font-semibold leading-tight drop-shadow-md">
                Four modules, one job-
              </h2>
              <h2 className="font-serif text-3xl sm:text-5xl md:text-6xl text-white font-semibold leading-tight drop-shadow-md">
                <span className="italic">ready</span>{" "}
                <span className="font-sans font-extrabold tracking-tight">
                  skillset.
                </span>
              </h2>
            </div>

            {/* Top-Right Dashed Orange Flight Path */}
            <div className="relative w-32 h-24 sm:w-44 sm:h-32 pointer-events-none hidden sm:block">
              <svg
                className="w-full h-full overflow-visible"
                viewBox="0 0 160 100"
                fill="none"
              >
                <path
                  d="M 10 90 Q 90 40 150 10"
                  stroke="#e06b24"
                  strokeWidth="2.5"
                  strokeDasharray="6 6"
                  fill="none"
                />
              </svg>
              <div className="absolute -top-2 -right-1 text-[#e06b24]">
                <Plane className="h-6 w-6 rotate-45 fill-[#e06b24]" />
              </div>
            </div>
          </div>

          {/* 4 HIGH-CONTRAST FROSTED GLASS CARDS */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-y-8 gap-x-12 lg:gap-x-28 items-start my-6 max-w-5xl mx-auto">
            {/* CARD 1 */}
            <div className="w-full max-w-sm justify-self-center md:justify-self-end rounded-2xl bg-white/85 backdrop-blur-xl border border-white/90 p-6 sm:p-7 text-slate-900 shadow-[0_15px_35px_rgba(0,0,0,0.12)] transition-all hover:bg-white/95 hover:shadow-2xl">
              <h3 className="font-serif text-2xl sm:text-3xl leading-tight mb-2 text-[#0b4d8c] font-bold drop-shadow-2xs">
                <span className="italic font-normal text-[#1e73be]">Ramp</span>
                <br />
                Operations
              </h3>
              <p className="text-xs sm:text-sm leading-relaxed text-slate-800 font-semibold tracking-wide">
                Aircraft turnaround procedures, ramp safety zones, ground
                support equipment, and coordination with the flight crew.
              </p>
            </div>

            {/* CARD 2 */}
            <div className="w-full max-w-sm justify-self-center md:justify-self-start md:mt-20 rounded-2xl bg-white/85 backdrop-blur-xl border border-white/90 p-6 sm:p-7 text-slate-900 shadow-[0_15px_35px_rgba(0,0,0,0.12)] transition-all hover:bg-white/95 hover:shadow-2xl">
              <h3 className="font-serif text-2xl sm:text-3xl leading-tight mb-2 text-[#0b4d8c] font-bold drop-shadow-2xs">
                <span className="italic font-normal text-[#1e73be]">
                  Baggage &amp;
                </span>
                <br />
                Cargo
                <br />
                <span className="italic font-normal text-[#1e73be]">
                  Operations
                </span>
              </h3>
              <p className="text-xs sm:text-sm leading-relaxed text-slate-800 font-semibold tracking-wide">
                Cargo and mail Operations, aircraft loading procedures, load
                control, and airport ground support equipment specification.
              </p>
            </div>

            {/* CARD 3 */}
            <div className="w-full max-w-sm justify-self-center md:justify-self-end md:-mt-8 rounded-2xl bg-white/85 backdrop-blur-xl border border-white/90 p-6 sm:p-7 text-slate-900 shadow-[0_15px_35px_rgba(0,0,0,0.12)] transition-all hover:bg-white/95 hover:shadow-2xl">
              <h3 className="font-serif text-2xl sm:text-3xl leading-tight mb-2 text-[#0b4d8c] font-bold drop-shadow-2xs">
                <span className="italic font-normal text-[#1e73be]">
                  Marshalling
                </span>
                <br />
                &amp; Signals
              </h3>
              <p className="text-xs sm:text-sm leading-relaxed text-slate-800 font-semibold tracking-wide">
                Standard marshalling signals, aircraft docking guidance, and
                communication protocols used airside.
              </p>
            </div>

            {/* CARD 4 */}
            <div className="w-full max-w-sm justify-self-center md:justify-self-start md:mt-12 rounded-2xl bg-white/85 backdrop-blur-xl border border-white/90 p-6 sm:p-7 text-slate-900 shadow-[0_15px_35px_rgba(0,0,0,0.12)] transition-all hover:bg-white/95 hover:shadow-2xl">
              <h3 className="font-serif text-2xl sm:text-3xl leading-tight mb-2 text-[#0b4d8c] font-bold drop-shadow-2xs">
                <span className="italic font-normal text-[#1e73be]">
                  Safety &amp;
                </span>
                <br />
                Compliance
              </h3>
              <p className="text-xs sm:text-sm leading-relaxed text-slate-800 font-semibold tracking-wide">
                Ground Operations agreements, aircraft movement control,
                management and safety protocols, and emergency response basics.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ================= SECTION 4: ELIGIBILITY CRITERIA GRID ================= */}
      <section className="py-16 sm:py-20 px-4 sm:px-6 md:px-12 lg:px-16 max-w-7xl mx-auto bg-slate-100/80 rounded-3xl my-8">
        <div className="text-center max-w-2xl mx-auto mb-12 space-y-2">
          <div className="text-xs font-bold tracking-widest uppercase text-[#1e73be]">
            ADMISSION REQUIREMENTS
          </div>
          <h2 className="text-2xl sm:text-4xl font-extrabold text-slate-900">
            Eligibility Criteria
          </h2>
          <p className="text-xs sm:text-sm text-slate-600">
            Check your age, physical standards, and education qualifications to
            qualify for airline hiring.
          </p>
        </div>

        <div className="grid gap-4 sm:gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {ELIGIBILITY.map((item, idx) => (
            <div
              key={idx}
              className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition-all duration-300 hover:border-[#1e73be] hover:shadow-md"
            >
              <div className="flex items-start gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#1e73be]/10 border border-[#1e73be]/20">
                  {item.icon}
                </div>
                <div>
                  <h3 className="font-bold text-slate-900 text-base">
                    {item.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 mt-1 leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              </div>
              <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between">
                <span className="text-[10px] font-extrabold tracking-wider text-[#1e73be] uppercase bg-slate-100 px-2.5 py-1 rounded-md">
                  {item.badge}
                </span>
                <Check className="h-4 w-4 text-emerald-500" />
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ================= SECTION 5: COURSE HIGHLIGHTS ================= */}
      <section className="py-16 sm:py-20 px-4 sm:px-6 md:px-12 lg:px-16 max-w-7xl mx-auto">
        <div className="text-center max-w-2xl mx-auto mb-12 space-y-2">
          <div className="text-xs font-bold tracking-widest uppercase text-[#1e73be]">
            COURSE HIGHLIGHTS
          </div>
          <h2 className="text-2xl sm:text-4xl font-extrabold text-slate-900">
            Everything You Need to Be Airport-Ready
          </h2>
          <p className="text-xs sm:text-sm text-slate-600">
            From aviation principles to interview-ready polish — here's what the
            diploma covers, start to finish.
          </p>
        </div>

        <div className="grid gap-3 sm:gap-4 sm:grid-cols-2 max-w-4xl mx-auto">
          {COURSE_HIGHLIGHTS.map((item, idx) => (
            <div
              key={idx}
              className="flex items-start gap-3 bg-white border border-slate-200 rounded-xl p-4 shadow-sm transition-all duration-300 hover:border-[#1e73be]/40 hover:shadow-md"
            >
              <CheckCircle2 className="h-5 w-5 text-emerald-500 shrink-0 mt-0.5" />
              <span className="text-sm text-slate-700 font-medium leading-relaxed">
                {item}
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* ================= SECTION 6: DETAILED ACCORDION SYLLABUS ================= */}
      <section className="py-16 sm:py-20 px-4 sm:px-6 md:px-12 lg:px-16 max-w-7xl mx-auto">
        <div className="text-center max-w-2xl mx-auto mb-12 space-y-2">
          <div className="text-xs font-bold tracking-widest uppercase text-[#1e73be]">
            COMPLETE SYLLABUS
          </div>
          <h2 className="text-2xl sm:text-4xl font-extrabold text-slate-900">
            Full Ground Handling Curriculum
          </h2>
          <p className="text-xs sm:text-sm text-slate-600">
            Click any module to inspect all topics, practical exercises, and
            ground handling procedures.
          </p>
        </div>

        <div className="space-y-4 max-w-4xl mx-auto">
          {MODULES_DATA.map((module) => {
            const isOpen = openModule === module.id;
            return (
              <div
                key={module.id}
                className={`overflow-hidden rounded-2xl border transition-all duration-300 ${
                  isOpen
                    ? "border-orange-500 bg-white shadow-lg ring-1 ring-orange-500/20"
                    : "border-slate-200 bg-white hover:border-[#1e73be]/50 hover:shadow-md"
                }`}
              >
                <button
                  onClick={() => toggleModule(module.id)}
                  className="flex w-full items-center justify-between p-4 sm:p-5 text-left transition-colors cursor-pointer"
                >
                  <div className="flex items-center gap-3.5 sm:gap-4">
                    <span
                      className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl text-sm font-black transition-colors ${
                        isOpen
                          ? "bg-orange-500 text-white"
                          : "bg-slate-900 text-orange-400"
                      }`}
                    >
                      {module.number}
                    </span>
                    <div>
                      <div className="flex items-center gap-2">
                        {module.icon}
                        <h3 className="text-base sm:text-lg font-bold text-slate-900">
                          {module.title}
                        </h3>
                      </div>
                      <p className="text-xs text-slate-500 mt-0.5 hidden sm:block">
                        {module.subtitle}
                      </p>
                    </div>
                  </div>
                  <ChevronDown
                    className={`h-5 w-5 text-slate-400 transition-transform duration-300 shrink-0 ${
                      isOpen ? "rotate-180 text-orange-500" : ""
                    }`}
                  />
                </button>

                <AnimatePresence>
                  {isOpen && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.25, ease: "easeInOut" }}
                    >
                      <div className="border-t border-slate-100 bg-slate-50/80 p-5 sm:p-6">
                        <ul className="grid gap-3 sm:grid-cols-2">
                          {module.topics.map((topic, idx) => (
                            <li
                              key={idx}
                              className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-700 bg-white p-3 rounded-xl border border-slate-200/60 shadow-2xs"
                            >
                              <span className="h-2 w-2 rounded-full bg-orange-500 shrink-0 mt-1.5" />
                              <span className="leading-relaxed font-medium">
                                {topic}
                              </span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </section>

      <PlacementGridSection />

      <section className="py-10 sm:py-16 md:py-20 px-4 sm:px-6 md:px-12 lg:px-16 mx-auto">
        {/* Outer Container with mobile-optimized border radius & padding */}
        <div className="relative overflow-hidden rounded-3xl sm:rounded-[2.5rem] bg-gradient-to-br from-[#08223d] via-[#0d3b66] to-[#14538e] p-5 sm:p-10 lg:p-14 shadow-2xl border border-white/15">
          {/* Mobile-sized Background Blurs (smaller dimensions to prevent iOS scroll bugs) */}
          <div className="absolute top-0 right-0 -mt-10 -mr-10 h-48 w-48 sm:h-80 sm:w-80 rounded-full bg-orange-500/25 blur-2xl pointer-events-none" />
          <div className="absolute bottom-0 left-0 -mb-10 -ml-10 h-48 w-48 sm:h-80 sm:w-80 rounded-full bg-sky-400/20 blur-2xl pointer-events-none" />
          <div className="absolute inset-0 bg-[radial-gradient(rgba(255,255,255,0.06)_1px,transparent_1px)] [background-size:18px_18px] pointer-events-none" />

          <div className="relative z-10 grid lg:grid-cols-12 gap-6 sm:gap-8 lg:gap-12 items-center">
            {/* LEFT COLUMN: Content & Features */}
            <div className="lg:col-span-7 space-y-4 sm:space-y-6 text-left">
              {/* Top Badge */}
              <div className="inline-flex items-center gap-1.5 rounded-full border border-orange-400/30 bg-orange-500/10 px-3 py-1 text-[11px] sm:text-xs font-bold tracking-wider text-orange-400 backdrop-blur-md">
                <Sparkles className="h-3.5 w-3.5 shrink-0" />
                <span>OFFICIAL ACADEMY PROSPECTUS</span>
              </div>

              {/* Mobile Responsive Headline */}
              <h2 className="text-2xl sm:text-4xl lg:text-5xl font-serif font-bold text-white leading-tight tracking-tight">
                Start Your Airport Ground Operations Career With{" "}
                <span className="bg-gradient-to-r from-orange-400 to-amber-300 bg-clip-text text-transparent">
                  Complete Clarity
                </span>
              </h2>

              {/* Paragraph */}
              <p className="text-sky-100/90 text-xs sm:text-base leading-relaxed font-normal">
                Get full details about batch schedules, fee structures, 1st Job
                placement support, hostel facilities, and airline partner
                interview preparation.
              </p>

              {/* Feature List: Single column on small mobile, 3-column on tablet/desktop */}
              <div className="flex flex-col sm:grid sm:grid-cols-3 gap-2.5 pt-1 sm:pt-2">
                {[
                  "Instant PDF Access",
                  "100% Fee Breakdown",
                  "Airline Hiring List",
                ].map((text, idx) => (
                  <div
                    key={idx}
                    className="flex items-center gap-2.5 bg-white/10 backdrop-blur-md border border-white/15 rounded-xl px-3 py-2.5 text-xs text-white font-medium shadow-xs"
                  >
                    <CheckCircle2 className="h-4 w-4 text-emerald-400 shrink-0" />
                    <span className="truncate">{text}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* RIGHT COLUMN: Mobile Glass Action Card */}
            <div className="lg:col-span-5 pt-2 lg:pt-0">
              <div className="relative rounded-2xl sm:rounded-3xl bg-white/10 border border-white/20 p-5 sm:p-8 backdrop-blur-xl shadow-xl space-y-4 sm:space-y-5 text-center">
                {/* Card Header & Icon */}
                <div className="flex flex-col items-center">
                  <div className="flex items-center justify-center h-12 w-12 sm:h-16 sm:w-16 rounded-2xl bg-gradient-to-tr from-orange-500 to-amber-400 text-white shadow-md shadow-orange-500/20 mb-3">
                    <FileText className="h-6 w-6 sm:h-8 sm:w-8" />
                  </div>

                  <h3 className="text-lg sm:text-xl font-bold text-white">
                    Skill Brink Brochure
                  </h3>

                  {/* File Metadata Pill for Mobile */}
                  <div className="inline-flex items-center gap-1.5 text-[11px] font-medium text-sky-200 mt-1.5 bg-white/10 px-2.5 py-0.5 rounded-full border border-white/10">
                    <span>PDF</span>
                    <span>•</span>
                    <span>3.4 MB</span>
                    <span>•</span>
                    <span>Updated 2026</span>
                  </div>
                </div>

                {/* Action Buttons (Full width with large tap targets) */}
                <div className="space-y-2.5 pt-1">
                  <a
                    href="#download"
                    className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-orange-500 via-amber-500 to-orange-600 px-5 py-3.5 text-sm font-bold text-white shadow-lg shadow-orange-500/25 transition-all active:scale-[0.98]"
                  >
                    <Download className="h-4 w-4 shrink-0" />
                    <span>Download Prospectus</span>
                    <ArrowRight className="h-4 w-4 shrink-0 opacity-70" />
                  </a>

                  <a
                    href="/contact"
                    className="w-full inline-flex items-center justify-center gap-2 rounded-xl border border-white/20 bg-white/10 px-5 py-3 text-sm font-semibold text-white backdrop-blur-md transition-all active:scale-[0.98]"
                  >
                    <PhoneCall className="h-4 w-4 text-sky-300 shrink-0" />
                    <span>Book Free Counselling</span>
                  </a>
                </div>

                {/* Trust Badge */}
                <div className="flex items-center justify-center gap-1 text-[11px] text-sky-200/80 pt-1">
                  <ShieldCheck className="h-3.5 w-3.5 text-emerald-400 shrink-0" />
                  <span>Instant direct download. No spam.</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <InfiniteTestimonialMarquee />
      {/* FOOTER */}
      <PremiumFooterSection />
    </div>
  );
}
