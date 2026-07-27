import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ShieldCheck,
  CheckCircle2,
  Sparkles,
  Languages,
  ChevronDown,
  Download,
  BookOpen,
  UserCheck,
  Briefcase,
  Plane,
  Clock,
  ArrowRight,
  FileText,
  BadgeCheck,
  Award,
  Globe,
  Check,
  Laptop,
  Users,
  Compass,
  HeartHandshake,
  MonitorCheck,
  Truck,
} from "lucide-react";
import Navbar from "../Router/Navbar";
import PremiumFooterSection from "./PremiumFooterSection";

// Eligibility Criteria List
const ELIGIBILITY = [
  {
    title: "Age Limit",
    desc: "18 to 27 years to start a career in airport operations",
    icon: <Clock className="h-5 w-5 text-[#F2871A]" />,
  },
  {
    title: "Education Standard",
    desc: "Minimum 10+2 standard from a recognized board or university",
    icon: <BookOpen className="h-5 w-5 text-[#2E8BC0]" />,
  },
  {
    title: "Height & Physical",
    desc: "Girls: Minimum 155 cm | Weight strictly proportionate to BMI",
    icon: <UserCheck className="h-5 w-5 text-[#2E8BC0]" />,
  },
  {
    title: "Communication Skills",
    desc: "Good communication skills, fluency & clarity in English and Hindi",
    icon: <Languages className="h-5 w-5 text-[#F2871A]" />,
  },
  {
    title: "Personal Grooming",
    desc: "Well-groomed appearance with positive, open body language",
    icon: <Sparkles className="h-5 w-5 text-[#2E8BC0]" />,
  },
  {
    title: "Uniform Compliance",
    desc: "No tattoos should be visible while in standard uniform",
    icon: <ShieldCheck className="h-5 w-5 text-[#F2871A]" />,
  },
];

// 4 Core Specialization Pillars
const CORE_PILLARS = [
  {
    badge: "CORE MODULE 01",
    title: "Effective Communication",
    desc: "Designed to build flawless verbal skills in both English and Hindi. Interactive exercises focus on professional customer interaction and high-pressure aviation communication.",
    icon: <Languages className="h-6 w-6 text-[#F2871A]" />,
    bgGradient: "from-[#0E2340] via-[#142e52] to-[#0A1E3F]",
    highlight: "Bilingual Polish & Interaction Drills",
  },
  {
    badge: "CORE MODULE 02",
    title: "Life Skills & Leadership",
    desc: "Focuses on goal setting, leadership, overcoming procrastination, and building self-confidence, discipline, patience, and punctuality required for high-paying aviation roles.",
    icon: <Compass className="h-6 w-6 text-[#2E8BC0]" />,
    bgGradient: "from-[#102a4d] via-[#163866] to-[#0E2340]",
    highlight: "Discipline, Leadership & Confidence",
  },
  {
    badge: "CORE MODULE 03",
    title: "Customer Service & CRM",
    desc: "Delivers audio-visual enhanced training on passenger interaction and F&B hospitality basics, upholding the primary mission of world-class aviation customer care.",
    icon: <HeartHandshake className="h-6 w-6 text-[#F2871A]" />,
    bgGradient: "from-[#0A1E3F] via-[#122c50] to-[#0E2340]",
    highlight: "Passenger Care & Audio-Visual Drills",
  },
  {
    badge: "CORE MODULE 04",
    title: "Amadeus CRS Certification",
    desc: "Master industry-standard Air Travel, Reservation, Inventory & DCS software. Earn a globally recognized Amadeus certificate for check-in, boarding pass & baggage tag operations.",
    icon: <MonitorCheck className="h-6 w-6 text-[#2E8BC0]" />,
    bgGradient: "from-[#102a4d] via-[#142e52] to-[#0E2340]",
    highlight: "Global Airline DCS Certification",
  },
];

// Full Syllabus Modules Breakdown
const MODULES_DATA = [
  {
    id: "grooming",
    number: "01",
    title: "Grooming & Professional Image",
    subtitle: "Skincare, Hairstyling, Corporate Etiquette & Personal Branding",
    icon: <Sparkles className="h-5 w-5 text-[#F2871A]" />,
    topics: [
      "Airport industry grooming standards and personal hygiene checklists",
      "Skincare routines, formal makeup application & professional hairstyles",
      "Corporate uniform wearing guidelines, posture, and poise",
      "Positive body language, micro-expressions, and professional etiquette",
    ],
  },
  {
    id: "airfield-operation",
    number: "02",
    title: "Airfield Operation",
    subtitle: "Runway Logistics, Gateways & Terminal Management",
    icon: <Plane className="h-5 w-5 text-[#2E8BC0]" />,
    topics: [
      "Fundamentals of airfield infrastructure, runways, taxiways, and aprons",
      "Managing passenger flows, terminal gateways, and gate assignments",
      "Coordination between airport operators, airlines, and ground crews",
      "Flight arrival/departure tracking and airfield movement monitoring",
    ],
  },
  {
    id: "airside-safety",
    number: "03",
    title: "Airside Safety",
    subtitle: "Hazard Identification, FOD Prevention & PPE Compliance",
    icon: <ShieldCheck className="h-5 w-5 text-[#F2871A]" />,
    topics: [
      "Airside Safety Management Systems (SMS) and hazard reporting",
      "Foreign Object Debris (FOD) prevention and airfield sweeping protocols",
      "Personal Protective Equipment (PPE) regulations in high-noise zones",
      "Safety zoning around aircraft engines, fueling areas, and moving GSE",
    ],
  },
  {
    id: "airport-security",
    number: "04",
    title: "Airport Security",
    subtitle: "BCAS Rules, Screening Standards & Access Control",
    icon: <Users className="h-5 w-5 text-[#2E8BC0]" />,
    topics: [
      "Introduction to aviation security standards (BCAS, ICAO, TSA guidelines)",
      "Passenger identity verification, baggage screening, and scanning protocols",
      "Airside entry permit issuance, access control, and security checkpoints",
      "Crisis management, handling suspicious items, and emergency response",
    ],
  },
  {
    id: "ramp-handling",
    number: "05",
    title: "Ramp Handling",
    subtitle: "Aircraft Marshalling, GSE Positioning & Cargo Operations",
    icon: <Truck className="h-5 w-5 text-[#F2871A]" />,
    topics: [
      "Aircraft marshalling signals and pushback tug operations",
      "Docking motorized/non-motorized Ground Support Equipment (GSE)",
      "Baggage and cargo loading/unloading in aircraft hold compartments",
      "Aircraft turnaround time (TAT) management and ramp safety clearance",
    ],
  },
  {
    id: "computer-basics",
    number: "06",
    title: "Computer Basics & Amadeus CRS",
    subtitle: "PC Fundamentals, Amadeus DCS Systems & Boarding Pass Issuance",
    icon: <Laptop className="h-5 w-5 text-[#2E8BC0]" />,
    topics: [
      "Basic computer operating systems and office software applications",
      "Hands-on training on Amadeus Computer Reservation System (CRS)",
      "Passenger check-in retrieval, seat allocation, and baggage tag printing",
      "Issuing digital boarding passes and managing Departure Control Systems (DCS)",
    ],
  },
];

export default function AirportOperationsPage() {
  const [openModule, setOpenModule] = useState("grooming");

  const toggleModule = (id) => {
    setOpenModule(openModule === id ? null : id);
  };

  return (
    <div className="bg-[#F8FAFC] text-[#0E2340] font-sans antialiased selection:bg-[#2E8BC0] selection:text-white">
      <Navbar />

      {/* HERO SECTION */}
      <section className="pt-24 sm:pt-28 md:pt-32 pb-8 sm:pb-12 px-4 sm:px-6 md:px-12 lg:px-16 max-w-7xl mx-auto">
        <div className="relative overflow-hidden rounded-3xl bg-[#0E2340] shadow-2xl">
          {/* Background Image with Gradient Mask */}
          <img
            src="https://images.unsplash.com/photo-1530521954074-e64f6810b32d?q=80&w=1600&auto=format&fit=crop"
            alt="Airport Operations"
            className="absolute inset-0 h-full w-full object-cover object-center opacity-25 scale-105 transition-transform duration-1000 hover:scale-100"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0E2340] via-[#0E2340]/85 to-transparent" />

          {/* Glowing Ambient Light Spheres */}
          <div className="absolute -top-20 -right-20 h-72 sm:h-96 w-72 sm:w-96 rounded-full bg-[#2E8BC0]/25 blur-3xl pointer-events-none" />
          <div className="absolute -bottom-20 -left-20 h-72 sm:h-96 w-72 sm:w-96 rounded-full bg-[#F2871A]/20 blur-3xl pointer-events-none" />

          {/* Subtle Watermark Icon */}
          <Plane className="absolute -right-12 -bottom-12 h-64 sm:h-96 w-64 sm:w-96 text-white/[0.03] rotate-12 pointer-events-none" />

          {/* Hero Content */}
          <div className="relative z-10 flex flex-col justify-between p-6 sm:p-10 md:p-14 lg:p-16">
            {/* Top Badges */}
            <div className="flex flex-wrap items-center gap-2.5 sm:gap-3">
              <span className="inline-flex items-center gap-1.5 sm:gap-2 rounded-full border border-[#F2871A]/40 bg-[#F2871A]/10 px-3.5 sm:px-4 py-1.5 text-xs font-bold tracking-wider sm:tracking-widest text-[#F2871A] backdrop-blur-md">
                <BadgeCheck className="h-3.5 sm:h-4 w-3.5 sm:w-4" /> 100% PLACEMENT ASSISTANCE
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/10 px-3 sm:px-3.5 py-1.5 text-xs font-semibold text-slate-200 backdrop-blur-md">
                <Award className="h-3.5 w-3.5 text-[#2E8BC0]" /> Advanced Diploma Certification
              </span>
            </div>

            {/* Title & Description */}
            <div className="max-w-3xl mt-6 sm:mt-8">
              <p className="text-xs font-black uppercase tracking-[3px] text-[#2E8BC0] mb-2 sm:mb-3">
                CAREER IN AVIATION & AIRPORT MANAGEMENT
              </p>
              <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white leading-[1.15]">
                Advanced Diploma in <br className="hidden sm:inline" />
                <span className="text-[#F2871A]">Aviation Airport Operations</span>
              </h1>
              <p className="mt-4 sm:mt-6 text-sm sm:text-base lg:text-lg leading-relaxed text-slate-300 font-normal">
                Airport operations encompass all processes that ensure a seamless passenger journey—from customer service and security screening to airfield safety, gateway operations, and Amadeus CRS ticketing.
              </p>
            </div>

            {/* Action Buttons */}
            <div className="mt-8 sm:mt-10 flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 sm:gap-4">
              <a
                href="#brochure"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-[#F2871A] px-7 py-3.5 sm:py-4 text-sm font-bold text-white shadow-[0_0_20px_rgba(242,135,26,0.35)] transition-all duration-300 hover:bg-[#e0770f] hover:scale-[1.02]"
              >
                <Download className="h-4 w-4" /> DOWNLOAD BROCHURE
              </a>
              <a
                href="#curriculum"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-white/20 bg-white/10 px-7 py-3.5 sm:py-4 text-sm font-semibold text-white backdrop-blur-md transition-all duration-300 hover:bg-white/20"
              >
                <span>EXPLORE SYLLABUS</span>
                <ArrowRight className="h-4 w-4 text-[#2E8BC0]" />
              </a>
            </div>

            {/* Quick Metrics Drawer */}
            <div className="mt-10 sm:mt-12 grid grid-cols-2 gap-4 border-t border-white/10 pt-6 sm:pt-8 sm:grid-cols-4">
              <div>
                <div className="text-2xl sm:text-3xl font-black text-white">100%</div>
                <div className="text-xs text-slate-300 mt-1 font-medium">Placement Support</div>
              </div>
              <div>
                <div className="text-2xl sm:text-3xl font-black text-[#2E8BC0]">18 - 27</div>
                <div className="text-xs text-slate-300 mt-1 font-medium">Eligible Age Bracket</div>
              </div>
              <div>
                <div className="text-2xl sm:text-3xl font-black text-[#F2871A]">Amadeus</div>
                <div className="text-xs text-slate-300 mt-1 font-medium">Global Certification</div>
              </div>
              <div>
                <div className="text-2xl sm:text-3xl font-black text-white">Airport</div>
                <div className="text-xs text-slate-300 mt-1 font-medium">Airside & Ramp Ops</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* OVERVIEW / ROLE & HIGHLIGHTS */}
      <section className="py-12 sm:py-16 px-4 sm:px-6 md:px-12 lg:px-16 max-w-7xl mx-auto">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-7 space-y-4 sm:space-y-5">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#2E8BC0]/30 bg-[#2E8BC0]/10 px-3.5 py-1 text-xs font-bold uppercase tracking-widest text-[#2E8BC0]">
              <Globe className="h-3.5 w-3.5" /> Program Overview
            </div>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#0E2340] tracking-tight leading-tight">
              Mastering the Complex Ecosystem of Modern Airports
            </h2>
            <p className="text-base sm:text-lg leading-relaxed text-slate-700 font-medium">
              If you fly frequently, you know that every airport is different. Beyond passenger amenities, top-tier airports stand out due to efficient, flawless operations.
            </p>
            <p className="text-sm sm:text-base leading-relaxed text-slate-600">
              Airport operations encompass all processes involved in an airport to ensure every traveler's experience runs smoothly. This includes airport customer service, security standards, gateway operators, ramp management, and computerized departure control systems.
            </p>
          </div>

          {/* Key Highlights Box */}
          <div className="lg:col-span-5">
            <div className="rounded-3xl border border-slate-200 bg-white p-6 sm:p-8 shadow-xl relative overflow-hidden">
              <div className="absolute top-0 right-0 h-32 w-32 rounded-full bg-[#2E8BC0]/10 blur-2xl pointer-events-none" />
              <h3 className="text-xl font-bold text-[#0E2340] mb-5 flex items-center gap-2.5">
                <CheckCircle2 className="h-5 w-5 text-[#F2871A]" /> Why Choose This Program?
              </h3>
              <ul className="space-y-3.5">
                {[
                  "Official Amadeus CRS software training with worldwide recognized certificate",
                  "Audio-visual enhanced customer relationship & hospitality training",
                  "In-depth focus on life skills, goal setting & leadership development",
                  "Comprehensive airfield safety, ramp handling & security coverage",
                  "1st Job placement assistance across major airlines & international airports",
                ].map((item, idx) => (
                  <li key={idx} className="flex items-start gap-3 text-xs sm:text-sm text-slate-700">
                    <div className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#2E8BC0]/15 text-[#2E8BC0] mt-0.5">
                      <Check className="h-3.5 w-3.5" />
                    </div>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* ELIGIBILITY CRITERIA */}
      <section className="py-12 sm:py-16 px-4 sm:px-6 md:px-12 lg:px-16 max-w-7xl mx-auto">
        <div className="rounded-3xl bg-gradient-to-br from-slate-100 via-slate-50 to-white border border-slate-200/80 p-6 sm:p-10 md:p-12 shadow-sm">
          <div className="text-center max-w-2xl mx-auto mb-8 sm:mb-10 space-y-2">
            <div className="text-xs font-bold tracking-widest uppercase text-[#2E8BC0]">
              ENTRY REQUIREMENTS
            </div>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#0E2340]">
              Eligibility Criteria
            </h2>
            <p className="text-xs sm:text-sm text-slate-600">
              Ensure you meet the standard airline and airport entry requirements before applying.
            </p>
          </div>

          <div className="grid gap-4 sm:gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {ELIGIBILITY.map((item, idx) => (
              <div
                key={idx}
                className="flex items-start gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition-all duration-300 hover:border-[#2E8BC0] hover:shadow-md"
              >
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#2E8BC0]/10 border border-[#2E8BC0]/20">
                  {item.icon}
                </div>
                <div>
                  <h3 className="font-bold text-[#0E2340] text-base">{item.title}</h3>
                  <p className="text-xs sm:text-sm text-slate-600 mt-1 leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4 SIGNATURE CORE PILLARS */}
      <section className="py-12 sm:py-16 px-4 sm:px-6 md:px-12 lg:px-16 max-w-7xl mx-auto">
        <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-12 space-y-2">
          <div className="text-xs font-bold tracking-widest uppercase text-[#2E8BC0]">
            SPECIALIZED OPERATIONAL SKILLS
          </div>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#0E2340]">
            Key Learning Pillars
          </h2>
          <p className="text-xs sm:text-sm text-slate-600">
            Four specialized skill sets designed to make you industry-ready for airport management.
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {CORE_PILLARS.map((pillar, idx) => (
            <div
              key={idx}
              className={`rounded-3xl bg-gradient-to-b ${pillar.bgGradient} p-6 text-white shadow-xl flex flex-col justify-between transition-all duration-300 hover:-translate-y-1.5 hover:shadow-2xl`}
            >
              <div>
                <div className="flex items-center justify-between mb-5">
                  <span className="text-[10px] font-black tracking-widest text-[#8FCBEE] uppercase bg-white/10 px-2.5 py-1 rounded-full border border-white/10">
                    {pillar.badge}
                  </span>
                  <div className="p-2 rounded-xl bg-white/5 border border-white/10">
                    {pillar.icon}
                  </div>
                </div>
                <h3 className="text-lg font-bold mb-2.5 text-white">{pillar.title}</h3>
                <p className="text-xs leading-relaxed text-slate-300">{pillar.desc}</p>
              </div>

              <div className="mt-6 pt-4 border-t border-white/10 text-xs text-slate-400 font-medium">
                Focus: <span className="text-[#F2871A] font-semibold">{pillar.highlight}</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CURRICULUM MODULES (ACCORDION) */}
      <section id="curriculum" className="py-12 sm:py-16 px-4 sm:px-6 md:px-12 lg:px-16 max-w-7xl mx-auto">
        <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-12 space-y-2">
          <div className="text-xs font-bold tracking-widest uppercase text-[#2E8BC0]">
            COURSE STRUCTURE
          </div>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#0E2340]">
            Detailed Training Modules
          </h2>
          <p className="text-xs sm:text-sm text-slate-600">
            Click on any module to explore the core topics covered in this advanced program.
          </p>
        </div>

        <div className="space-y-3.5 max-w-4xl mx-auto">
          {MODULES_DATA.map((module) => {
            const isOpen = openModule === module.id;
            return (
              <div
                key={module.id}
                className={`overflow-hidden rounded-2xl border transition-all duration-300 ${
                  isOpen
                    ? "border-[#F2871A] bg-white shadow-lg"
                    : "border-slate-200 bg-white hover:border-[#2E8BC0]/50 hover:shadow-md"
                }`}
              >
                <button
                  onClick={() => toggleModule(module.id)}
                  className="flex w-full items-center justify-between p-4 sm:p-5 text-left transition-colors"
                >
                  <div className="flex items-center gap-3.5 sm:gap-4">
                    <span
                      className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl text-sm font-extrabold transition-colors ${
                        isOpen
                          ? "bg-[#F2871A] text-white"
                          : "bg-[#0E2340] text-[#F2871A]"
                      }`}
                    >
                      {module.number}
                    </span>
                    <div>
                      <div className="flex items-center gap-2">
                        {module.icon}
                        <h3 className="text-base sm:text-lg font-bold text-[#0E2340]">
                          {module.title}
                        </h3>
                      </div>
                      <p className="text-xs text-slate-500 mt-0.5 hidden sm:block">
                        {module.subtitle}
                      </p>
                    </div>
                  </div>
                  <ChevronDown
                    className={`h-5 w-5 text-slate-400 transition-transform duration-300 shrink-0 ml-2 ${
                      isOpen ? "rotate-180 text-[#F2871A]" : ""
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
                              className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-700"
                            >
                              <span className="h-1.5 w-1.5 rounded-full bg-[#F2871A] shrink-0 mt-2" />
                              <span className="leading-relaxed">{topic}</span>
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

      {/* DOWNLOAD BROCHURE / CTA */}
      <section id="brochure" className="py-12 sm:py-16 px-4 sm:px-6 md:px-12 lg:px-16 max-w-7xl mx-auto">
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-[#0E2340] via-[#163866] to-[#0A1E3F] p-8 sm:p-12 md:p-16 text-center text-white shadow-2xl">
          {/* Decorative Glow Orbs */}
          <div className="absolute -top-24 -right-24 h-80 w-80 rounded-full bg-[#2E8BC0]/20 blur-3xl pointer-events-none" />
          <div className="absolute -bottom-24 -left-24 h-80 w-80 rounded-full bg-[#F2871A]/20 blur-3xl pointer-events-none" />

          <div className="relative z-10 max-w-2xl mx-auto space-y-5 sm:space-y-6">
            <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/10 px-4 py-1.5 text-xs font-bold tracking-widest text-[#8FCBEE] backdrop-blur-md">
              <FileText className="h-4 w-4 text-[#F2871A]" /> SKILL BRINK BROCHURE
            </div>

            <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold tracking-tight leading-tight">
              Download Airport Operations Prospectus
            </h2>
            <p className="text-slate-300 text-xs sm:text-sm md:text-base leading-relaxed">
              Download the official Skill Brink syllabus brochure for details on fee structures, Amadeus certification, batch schedules, and placement records.
            </p>

            <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3.5 sm:gap-4">
              <a
                href="/brochure/skill-brink-airport-operations.pdf"
                download
                className="inline-flex items-center justify-center gap-2 rounded-full bg-[#F2871A] px-8 py-4 text-sm font-bold text-white shadow-lg transition-all hover:bg-[#e0770f] hover:scale-105"
              >
                <Download className="h-4 w-4" /> DOWNLOAD BROCHURE
              </a>
              <a
                href="#contact"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-white/20 bg-white/10 px-8 py-4 text-sm font-bold text-white backdrop-blur-md transition-all hover:bg-white/20"
              >
                APPLY FOR COUNSELLING
              </a>
            </div>
          </div>
        </div>
      </section>

      <PremiumFooterSection />
    </div>
  );
}