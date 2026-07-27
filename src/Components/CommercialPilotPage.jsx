import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ShieldCheck,
  CheckCircle2,
  Sparkles,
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
  GraduationCap,
  Calendar,
  DollarSign,
  Compass,
  Building2,
  PlaneTakeoff,
  Video,
  Home,
  CheckCircle,
} from "lucide-react";
import Navbar from "../Router/Navbar";
import PremiumFooterSection from "./PremiumFooterSection";

// Minimum Eligibility Criteria
const ELIGIBILITY = [
  {
    title: "Minimum Age",
    desc: "17+ years to start training (No upper age limit)",
    icon: <Clock className="h-5 w-5 text-[#F2871A]" />,
  },
  {
    title: "Educational Qualification",
    desc: "10+2 or 10+3 standard from a recognized board or university",
    icon: <GraduationCap className="h-5 w-5 text-[#2E8BC0]" />,
  },
  {
    title: "No Attempt Limits",
    desc: "There is no maximum limit on the number of attempts to clear exams",
    icon: <CheckCircle className="h-5 w-5 text-[#2E8BC0]" />,
  },
  {
    title: "Medical & Fitness",
    desc: "Basic aviation medical check requirement for pilot certification",
    icon: <UserCheck className="h-5 w-5 text-[#F2871A]" />,
  },
];

// Key Training Objectives
const OBJECTIVES = [
  {
    badge: "STEP 01",
    title: "DGCA Exam & Ground Prep",
    desc: "Comprehensive technical ground handling theory to prepare candidates for clearing DGCA prerequisite exams and working as airport technical ground handlers.",
    icon: <BookOpen className="h-6 w-6 text-[#F2871A]" />,
    highlight: "6 Months Online Ground Theory",
  },
  {
    badge: "STEP 02",
    title: "Canada Admission & Visa",
    desc: "Full guidance and assistance with IELTS preparation, Canadian VISA procurement, and guaranteed admission into top Canadian flying schools.",
    icon: <Globe className="h-6 w-6 text-[#2E8BC0]" />,
    highlight: "Visa & Admission Support",
  },
  {
    badge: "STEP 03",
    title: "Earn While You Learn",
    desc: "Dedicated support to secure part-time job opportunities during your practical flight training period in Canada to offset living expenses.",
    icon: <Briefcase className="h-6 w-6 text-[#F2871A]" />,
    highlight: "Part-Time Job Assistance",
  },
  {
    badge: "STEP 04",
    title: "Job Placement & CPL",
    desc: "Post-CPL completion placement assistance securing your first pilot role with an assured minimum starting salary of ₹2 Lakhs per month.",
    icon: <Award className="h-6 w-6 text-[#2E8BC0]" />,
    highlight: "Min ₹2 Lakhs/Month Salary",
  },
];

// Phase Breakdown Data
const PHASES_DATA = [
  {
    id: "phase1",
    number: "01",
    title: "Phase 1: Technical Ground Handling Course (Theory)",
    duration: "6 Months",
    location: "Online (Live & Recorded Sessions)",
    icon: <Video className="h-5 w-5 text-[#F2871A]" />,
    highlights: [
      "Online sessions delivered by experienced ex-pilots and industry specialists",
      "In-depth focus on technical aviation subjects required for DGCA exams",
      "Preparation to clear mandatory DGCA pilot prerequisite examinations",
      "Immediate eligibility to work as a Technical Ground Handler in airports upon passing",
    ],
  },
  {
    id: "phase2",
    number: "02",
    title: "Phase 2: Commercial Pilot Licence (CPL) Course",
    duration: "8 - 12 Months",
    location: "Canadian Flying School",
    icon: <PlaneTakeoff className="h-5 w-5 text-[#2E8BC0]" />,
    highlights: [
      "220 hours of practical flying classes conducted by licensed Canadian flight instructors",
      "Complete boarding and lodging facilities provided during the training period in Canada",
      "Assistance with securing part-time job opportunities during flight school tenure",
      "Job placement assistance post-course completion with a guaranteed minimum salary of ₹2 Lakhs/month",
    ],
  },
];

export default function CommercialPilotPage() {
  const [openPhase, setOpenPhase] = useState("phase1");

  const togglePhase = (id) => {
    setOpenPhase(openPhase === id ? null : id);
  };

  return (
    <div className="bg-[#F8FAFC] text-[#0E2340] font-sans antialiased selection:bg-[#2E8BC0] selection:text-white">
      <Navbar />

      {/* HERO SECTION */}
      <section className="pt-24 sm:pt-28 md:pt-32 pb-8 sm:pb-12 px-4 sm:px-6 md:px-12 lg:px-16 max-w-7xl mx-auto">
        <div className="relative overflow-hidden rounded-3xl bg-[#0E2340] shadow-2xl">
          {/* Background Image with Gradient Overlay */}
          <img
            src="https://images.unsplash.com/photo-1508672019048-805479767513?q=80&w=1600&auto=format&fit=crop"
            alt="Commercial Pilot Cockpit"
            className="absolute inset-0 h-full w-full object-cover object-center opacity-25 scale-105 transition-transform duration-1000 hover:scale-100"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0E2340] via-[#0E2340]/85 to-transparent" />

          {/* Ambient Lighting Spheres */}
          <div className="absolute -top-20 -right-20 h-72 sm:h-96 w-72 sm:w-96 rounded-full bg-[#2E8BC0]/25 blur-3xl pointer-events-none" />
          <div className="absolute -bottom-20 -left-20 h-72 sm:h-96 w-72 sm:w-96 rounded-full bg-[#F2871A]/20 blur-3xl pointer-events-none" />

          {/* Watermark Icon */}
          <Plane className="absolute -right-12 -bottom-12 h-64 sm:h-96 w-64 sm:w-96 text-white/[0.03] rotate-12 pointer-events-none" />

          {/* Hero Content */}
          <div className="relative z-10 flex flex-col justify-between p-6 sm:p-10 md:p-14 lg:p-16">
            {/* Badges */}
            <div className="flex flex-wrap items-center gap-2.5 sm:gap-3">
              <span className="inline-flex items-center gap-1.5 sm:gap-2 rounded-full border border-[#F2871A]/40 bg-[#F2871A]/10 px-3.5 sm:px-4 py-1.5 text-xs font-bold tracking-wider sm:tracking-widest text-[#F2871A] backdrop-blur-md">
                <BadgeCheck className="h-3.5 sm:h-4 w-3.5 sm:w-4" /> JOB
                PLACEMENT ASSISTANCE
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/10 px-3 sm:px-3.5 py-1.5 text-xs font-semibold text-slate-200 backdrop-blur-md">
                <Globe className="h-3.5 w-3.5 text-[#2E8BC0]" /> Practical
                Training in Canada
              </span>
            </div>

            {/* Title & Subtitle */}
            <div className="max-w-3xl mt-6 sm:mt-8">
              <p className="text-xs font-black uppercase tracking-[3px] text-[#2E8BC0] mb-2 sm:mb-3">
                BECOME A CERTIFIED AVIATOR
              </p>
              <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white leading-[1.15]">
                Commercial Pilot Licence <br className="hidden sm:inline" />
                <span className="text-[#F2871A]">(CPL) in Canada</span>
              </h1>
              <p className="mt-4 sm:mt-6 text-sm sm:text-base lg:text-lg leading-relaxed text-slate-300 font-normal">
                Earn your CPL with guaranteed DGCA ground prep, 220 hours of
                flying time in Canada, boarding/lodging support, part-time job
                assistance, and assured placement support with a starting salary
                of ₹2 Lakhs/month.
              </p>
            </div>

            {/* Actions */}
            <div className="mt-8 sm:mt-10 flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 sm:gap-4">
              <a
                href="#brochure"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-[#F2871A] px-7 py-3.5 sm:py-4 text-sm font-bold text-white shadow-[0_0_20px_rgba(242,135,26,0.35)] transition-all duration-300 hover:bg-[#e0770f] hover:scale-[1.02]"
              >
                <Download className="h-4 w-4" /> DOWNLOAD BROCHURE
              </a>
              <a
                href="#structure"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-white/20 bg-white/10 px-7 py-3.5 sm:py-4 text-sm font-semibold text-white backdrop-blur-md transition-all duration-300 hover:bg-white/20"
              >
                <span>EXPLORE COURSE PHASES</span>
                <ArrowRight className="h-4 w-4 text-[#2E8BC0]" />
              </a>
            </div>

            {/* Quick Metrics */}
            <div className="mt-10 sm:mt-12 grid grid-cols-2 gap-4 border-t border-white/10 pt-6 sm:pt-8 sm:grid-cols-4">
              <div>
                <div className="text-2xl sm:text-3xl font-black text-white">
                  220 Hours
                </div>
                <div className="text-xs text-slate-300 mt-1 font-medium">
                  Practical Flying Time
                </div>
              </div>
              <div>
                <div className="text-2xl sm:text-3xl font-black text-[#2E8BC0]">
                  Canada
                </div>
                <div className="text-xs text-slate-300 mt-1 font-medium">
                  Flight School Campus
                </div>
              </div>
              <div>
                <div className="text-2xl sm:text-3xl font-black text-[#F2871A]">
                  ₹2 L/Mo
                </div>
                <div className="text-xs text-slate-300 mt-1 font-medium">
                  Assured Min Placement
                </div>
              </div>
              <div>
                <div className="text-2xl sm:text-3xl font-black text-white">
                  Ex-Pilots
                </div>
                <div className="text-xs text-slate-300 mt-1 font-medium">
                  Live Theory Instructors
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* OVERVIEW & HIGHLIGHTS */}
      <section className="py-12 sm:py-16 px-4 sm:px-6 md:px-12 lg:px-16 max-w-7xl mx-auto">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-7 space-y-4 sm:space-y-5">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#2E8BC0]/30 bg-[#2E8BC0]/10 px-3.5 py-1 text-xs font-bold uppercase tracking-widest text-[#2E8BC0]">
              <Compass className="h-3.5 w-3.5" /> Comprehensive Flying Pathway
            </div>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#0E2340] tracking-tight leading-tight">
              Your Fast-Track Pathway to Commercial Aviation
            </h2>
            <p className="text-base sm:text-lg leading-relaxed text-slate-700 font-medium">
              Take to the skies with a streamlined program bridging technical
              DGCA ground theory in India with world-class flight training in
              Canadian flying schools.
            </p>
            <p className="text-sm sm:text-base leading-relaxed text-slate-600">
              Our end-to-end program ensures complete support through IELTS
              prep, VISA procurement, airport technical ground roles post-DGCA
              exams, part-time job placement during training in Canada, and
              final airline placement with competitive remuneration.
            </p>
          </div>

          {/* Highlights Card */}
          <div className="lg:col-span-5">
            <div className="rounded-3xl border border-slate-200 bg-white p-6 sm:p-8 shadow-xl relative overflow-hidden">
              <div className="absolute top-0 right-0 h-32 w-32 rounded-full bg-[#2E8BC0]/10 blur-2xl pointer-events-none" />
              <h3 className="text-xl font-bold text-[#0E2340] mb-5 flex items-center gap-2.5">
                <CheckCircle2 className="h-5 w-5 text-[#F2871A]" /> Program
                Advantages
              </h3>
              <ul className="space-y-3.5">
                {[
                  "Prerequisite DGCA ground theory online led by Ex-Pilots",
                  "Guaranteed assistance for IELTS, VISA & Canadian flight school admission",
                  "220 hours of logged flight experience in Canada",
                  "Boarding & lodging facilities included during practical flight period",
                  "Part-time job support in Canada to manage living expenses",
                  "First job placement support with starting salary of ₹2 Lakhs/month",
                ].map((item, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-3 text-xs sm:text-sm text-slate-700"
                  >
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

      {/* MINIMUM CRITERIA */}
      <section className="py-12 sm:py-16 px-4 sm:px-6 md:px-12 lg:px-16 max-w-7xl mx-auto">
        <div className="rounded-3xl bg-gradient-to-br from-slate-100 via-slate-50 to-white border border-slate-200/80 p-6 sm:p-10 md:p-12 shadow-sm">
          <div className="text-center max-w-2xl mx-auto mb-8 sm:mb-10 space-y-2">
            <div className="text-xs font-bold tracking-widest uppercase text-[#2E8BC0]">
              CANDIDATE PREREQUISITES
            </div>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#0E2340]">
              Minimum Eligibility Criteria
            </h2>
            <p className="text-xs sm:text-sm text-slate-600">
              Accessible entry standards designed to welcome passionate aspiring
              pilots.
            </p>
          </div>

          <div className="grid gap-4 sm:gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {ELIGIBILITY.map((item, idx) => (
              <div
                key={idx}
                className="flex flex-col items-start gap-3 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition-all duration-300 hover:border-[#2E8BC0] hover:shadow-md"
              >
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#2E8BC0]/10 border border-[#2E8BC0]/20">
                  {item.icon}
                </div>
                <div>
                  <h3 className="font-bold text-[#0E2340] text-base">
                    {item.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 mt-1 leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4 TRAINING OBJECTIVES PILLARS */}
      <section className="py-12 sm:py-16 px-4 sm:px-6 md:px-12 lg:px-16 max-w-7xl mx-auto">
        <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-12 space-y-2">
          <div className="text-xs font-bold tracking-widest uppercase text-[#2E8BC0]">
            END-TO-END PILOT ROADMAP
          </div>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#0E2340]">
            Core Training Objectives
          </h2>
          <p className="text-xs sm:text-sm text-slate-600">
            Four key pillars designed to transform candidates into licensed
            commercial pilots.
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {OBJECTIVES.map((obj, idx) => (
            <div
              key={idx}
              className="rounded-3xl bg-gradient-to-b from-[#0E2340] via-[#142e52] to-[#0A1E3F] p-6 text-white shadow-xl flex flex-col justify-between transition-all duration-300 hover:-translate-y-1.5 hover:shadow-2xl"
            >
              <div>
                <div className="flex items-center justify-between mb-5">
                  <span className="text-[10px] font-black tracking-widest text-[#8FCBEE] uppercase bg-white/10 px-2.5 py-1 rounded-full border border-white/10">
                    {obj.badge}
                  </span>
                  <div className="p-2 rounded-xl bg-white/5 border border-white/10">
                    {obj.icon}
                  </div>
                </div>
                <h3 className="text-lg font-bold mb-2.5 text-white">
                  {obj.title}
                </h3>
                <p className="text-xs leading-relaxed text-slate-300">
                  {obj.desc}
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-white/10 text-xs text-slate-400 font-medium">
                Focus:{" "}
                <span className="text-[#F2871A] font-semibold">
                  {obj.highlight}
                </span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* COURSE FORMAT & DURATION BREAKDOWN */}
      <section
        id="structure"
        className="py-12 sm:py-16 px-4 sm:px-6 md:px-12 lg:px-16 max-w-7xl mx-auto"
      >
        <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-12 space-y-2">
          <div className="text-xs font-bold tracking-widest uppercase text-[#2E8BC0]">
            CURRICULUM BREAKDOWN
          </div>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#0E2340]">
            Format & Duration
          </h2>
          <p className="text-xs sm:text-sm text-slate-600">
            Explore the structured 2-phase learning model for DGCA ground exams
            and Canadian flight training.
          </p>
        </div>

        <div className="space-y-4 max-w-4xl mx-auto">
          {PHASES_DATA.map((phase) => {
            const isOpen = openPhase === phase.id;
            return (
              <div
                key={phase.id}
                className={`overflow-hidden rounded-2xl border transition-all duration-300 ${
                  isOpen
                    ? "border-[#F2871A] bg-white shadow-lg"
                    : "border-slate-200 bg-white hover:border-[#2E8BC0]/50 hover:shadow-md"
                }`}
              >
                <button
                  onClick={() => togglePhase(phase.id)}
                  className="flex w-full items-center justify-between p-5 text-left transition-colors"
                >
                  <div className="flex items-center gap-4">
                    <span
                      className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl text-base font-extrabold transition-colors ${
                        isOpen
                          ? "bg-[#F2871A] text-white"
                          : "bg-[#0E2340] text-[#F2871A]"
                      }`}
                    >
                      {phase.number}
                    </span>
                    <div>
                      <div className="flex items-center gap-2">
                        {phase.icon}
                        <h3 className="text-base sm:text-lg font-bold text-[#0E2340]">
                          {phase.title}
                        </h3>
                      </div>
                      <div className="flex items-center gap-3 mt-1 text-xs text-slate-500 font-medium">
                        <span className="flex items-center gap-1">
                          <Clock className="h-3.5 w-3.5 text-[#2E8BC0]" />{" "}
                          {phase.duration}
                        </span>
                        <span>•</span>
                        <span className="flex items-center gap-1">
                          <Globe className="h-3.5 w-3.5 text-[#F2871A]" />{" "}
                          {phase.location}
                        </span>
                      </div>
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
                          {phase.highlights.map((item, idx) => (
                            <li
                              key={idx}
                              className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-700"
                            >
                              <span className="h-1.5 w-1.5 rounded-full bg-[#F2871A] shrink-0 mt-2" />
                              <span className="leading-relaxed">{item}</span>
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

      {/* SALARY & PLACEMENT ASSURANCE HIGHLIGHT BOX */}
      <section className="py-8 px-4 sm:px-6 md:px-12 lg:px-16 max-w-7xl mx-auto">
        <div className="rounded-3xl bg-gradient-to-r from-[#0E2340] via-[#142e52] to-[#0E2340] p-6 sm:p-10 text-white shadow-xl flex flex-col md:flex-row items-center justify-between gap-6 border border-white/10">
          <div className="space-y-2 text-center md:text-left">
            <div className="inline-flex items-center gap-2 rounded-full bg-[#F2871A]/20 px-3 py-1 text-xs font-bold text-[#F2871A] border border-[#F2871A]/30">
              <DollarSign className="h-4 w-4" /> CAREER REMUNERATION
            </div>
            <h3 className="text-xl sm:text-2xl font-extrabold text-white">
              First Job Placement Assistance Assured
            </h3>
            <p className="text-xs sm:text-sm text-slate-300 max-w-2xl">
              Once candidates clear their practical flight exams and secure
              their Commercial Pilot Licence (CPL), we provide dedicated job
              placement assistance starting at a minimum salary of ₹2 Lakhs per
              month.
            </p>
          </div>
          <div className="shrink-0">
            <a
              href="#brochure"
              className="inline-flex items-center gap-2 rounded-full bg-[#F2871A] px-6 py-3.5 text-xs sm:text-sm font-bold text-white shadow-md transition-transform hover:scale-105"
            >
              ENQUIRE FOR DETAILS
            </a>
          </div>
        </div>
      </section>

      {/* DOWNLOAD BROCHURE / CTA */}
      <section
        id="brochure"
        className="py-12 sm:py-16 px-4 sm:px-6 md:px-12 lg:px-16 max-w-7xl mx-auto"
      >
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-[#0E2340] via-[#163866] to-[#0A1E3F] p-8 sm:p-12 md:p-16 text-center text-white shadow-2xl">
          {/* Decorative Glow Orbs */}
          <div className="absolute -top-24 -right-24 h-80 w-80 rounded-full bg-[#2E8BC0]/20 blur-3xl pointer-events-none" />
          <div className="absolute -bottom-24 -left-24 h-80 w-80 rounded-full bg-[#F2871A]/20 blur-3xl pointer-events-none" />

          <div className="relative z-10 max-w-2xl mx-auto space-y-5 sm:space-y-6">
            <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/10 px-4 py-1.5 text-xs font-bold tracking-widest text-[#8FCBEE] backdrop-blur-md">
              <FileText className="h-4 w-4 text-[#F2871A]" /> CPL CANADA
              PROSPECTUS
            </div>

            <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold tracking-tight leading-tight">
              Download the Commercial Pilot Program Guide
            </h2>
            <p className="text-slate-300 text-xs sm:text-sm md:text-base leading-relaxed">
              Download the official Skill Brink CPL prospectus for details on
              Canadian flight academy partnerships, fee breakdowns, VISA
              guidance, and post-CPL placement records.
            </p>

            <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3.5 sm:gap-4">
              <a
                href="/brochure/skill-brink-cpl-canada.pdf"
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
