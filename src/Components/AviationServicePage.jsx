import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Plane,
  GraduationCap,
  Briefcase,
  CheckCircle2,
  Download,
  ArrowRight,
  Globe,
  Award,
  Sparkles,
  Compass,
  Users,
  Building2,
  Check,
  BookOpen,
  HeartPulse,
  Wrench,
  ChevronDown,
} from "lucide-react";
import Navbar from "../Router/Navbar";
import PremiumFooterSection from "./PremiumFooterSection";

// Roles extracted from the content
const CAREER_ROLES = [
  {
    title: "Cabin Crew",
    desc: "Deliver primary in-flight safety, hospitality, passenger comfort, and flight procedures.",
    icon: <Users className="h-6 w-6 text-[#F2871A]" />,
  },
  {
    title: "Flight Steward",
    desc: "Ensure seamless onboard cabin service, passenger management, and safety protocols.",
    icon: <Users className="h-6 w-6 text-[#2E8BC0]" />,
  },
  {
    title: "Ground Duty Staff",
    desc: "Manage passenger ticketing, terminal operations, baggage handling, and gate coordination.",
    icon: <Building2 className="h-6 w-6 text-[#2E8BC0]" />,
  },
  {
    title: "Aircraft Maintenance Engineer",
    desc: "Inspect, maintain, and certify flight worthiness of critical flight instruments and systems.",
    icon: <Wrench className="h-6 w-6 text-[#F2871A]" />,
  },
];

// Top Recruiters from your text
const RECRUITERS = {
  domestic: [
    { name: "Vistara", color: "bg-purple-50 text-purple-900 border-purple-200" },
    { name: "SpiceJet", color: "bg-orange-50 text-orange-900 border-orange-200" },
    { name: "IndiGo", color: "bg-blue-50 text-blue-900 border-blue-200" },
    { name: "GoFirst Airline", color: "bg-sky-50 text-sky-900 border-sky-200" },
  ],
  international: [
    { name: "Etihad", color: "bg-emerald-50 text-emerald-900 border-emerald-200" },
    { name: "Emirates", color: "bg-red-50 text-red-900 border-red-200" },
    { name: "Qatar Airways", color: "bg-amber-50 text-amber-900 border-amber-200" },
    { name: "British Airways", color: "bg-indigo-50 text-indigo-900 border-indigo-200" },
  ],
};

// Key Pillars derived from the course content
const CURRICULUM_PILLARS = [
  {
    title: "Flight Instrument Maintenance",
    desc: "Learn to maintain and certify the flight worthiness of various flying instruments according to industry standards.",
    icon: <Wrench className="h-5 w-5 text-[#2E8BC0]" />,
  },
  {
    title: "Aviation & Tourism Hospitality",
    desc: "Gain a solid foundation in all facets of the tourism and hospitality industries and the global world of travel.",
    icon: <Globe className="h-5 w-5 text-[#F2871A]" />,
  },
  {
    title: "Health Care & Leadership",
    desc: "Acquire comprehensive knowledge of health care services and demonstrate resourceful leadership techniques.",
    icon: <HeartPulse className="h-5 w-5 text-[#2E8BC0]" />,
  },
  {
    title: "Marketing & Management Skills",
    desc: "Master strategic marketing management and planning skills tailored to various fields within the aviation industry.",
    icon: <BookOpen className="h-5 w-5 text-[#F2871A]" />,
  },
];

export default function AviationServicePage() {
  return (
    <div className="bg-[#F8FAFC] text-[#0E2340] font-sans antialiased selection:bg-[#2E8BC0] selection:text-white">
      <Navbar />

      {/* HERO SECTION */}
      <section className="pt-24 sm:pt-28 md:pt-32 pb-8 sm:pb-12 px-4 sm:px-6 md:px-12 lg:px-16 max-w-7xl mx-auto">
        <div className="relative overflow-hidden rounded-3xl bg-[#0E2340] shadow-2xl">
          {/* Background Image Overlay */}
          <img
            src="https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?q=80&w=1600&auto=format&fit=crop"
            alt="Aviation Hospitality"
            className="absolute inset-0 h-full w-full object-cover object-center opacity-25 scale-105 transition-transform duration-1000 hover:scale-100"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0E2340] via-[#0E2340]/85 to-transparent" />

          {/* Background Ambient Lights */}
          <div className="absolute -top-20 -right-20 h-72 sm:h-96 w-72 sm:w-96 rounded-full bg-[#2E8BC0]/25 blur-3xl pointer-events-none" />
          <div className="absolute -bottom-20 -left-20 h-72 sm:h-96 w-72 sm:w-96 rounded-full bg-[#F2871A]/20 blur-3xl pointer-events-none" />

          {/* Watermark Plane Icon */}
          <Plane className="absolute -right-12 -bottom-12 h-64 sm:h-96 w-64 sm:w-96 text-white/[0.03] rotate-12 pointer-events-none" />

          {/* Content */}
          <div className="relative z-10 flex flex-col justify-between p-6 sm:p-10 md:p-14 lg:p-16">
            <div className="flex flex-wrap items-center gap-2.5 sm:gap-3">
              <span className="inline-flex items-center gap-1.5 sm:gap-2 rounded-full border border-[#F2871A]/40 bg-[#F2871A]/10 px-3.5 sm:px-4 py-1.5 text-xs font-bold tracking-wider sm:tracking-widest text-[#F2871A] backdrop-blur-md">
                <Sparkles className="h-3.5 sm:h-4 w-3.5 sm:w-4" /> DIPLOMA & PG DIPLOMA
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/10 px-3 sm:px-3.5 py-1.5 text-xs font-semibold text-slate-200 backdrop-blur-md">
                <Globe className="h-3.5 w-3.5 text-[#2E8BC0]" /> Aviation & Travel Management
              </span>
            </div>

            <div className="max-w-3xl mt-6 sm:mt-8">
              <p className="text-xs font-black uppercase tracking-[3px] text-[#2E8BC0] mb-2 sm:mb-3">
                AVIATION SERVICES & TRAINING
              </p>
              <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white leading-[1.15]">
                Diploma in Aviation <br className="hidden sm:inline" />
                <span className="text-[#F2871A]">Hospitality & Travel Management</span>
              </h1>
              <p className="mt-4 sm:mt-6 text-sm sm:text-base lg:text-lg leading-relaxed text-slate-300 font-normal">
                Learn, maintain, and certify flight worthiness of flight instruments while developing essential leadership, health care, and business management skills in the global aviation and tourism sectors.
              </p>
            </div>

            <div className="mt-8 sm:mt-10 flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 sm:gap-4">
              <a
                href="#brochure"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-[#F2871A] px-7 py-3.5 sm:py-4 text-sm font-bold text-white shadow-[0_0_20px_rgba(242,135,26,0.35)] transition-all duration-300 hover:bg-[#e0770f] hover:scale-[1.02]"
              >
                <Download className="h-4 w-4" /> DOWNLOAD SYLLABUS
              </a>
              <a
                href="#overview"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-white/20 bg-white/10 px-7 py-3.5 sm:py-4 text-sm font-semibold text-white backdrop-blur-md transition-all duration-300 hover:bg-white/20"
              >
                <span>EXPLORE PROGRAM</span>
                <ArrowRight className="h-4 w-4 text-[#2E8BC0]" />
              </a>
            </div>

            {/* Metrics Grid */}
            <div className="mt-10 sm:mt-12 grid grid-cols-2 gap-4 border-t border-white/10 pt-6 sm:pt-8 sm:grid-cols-4">
              <div>
                <div className="text-2xl sm:text-3xl font-black text-white">100%</div>
                <div className="text-xs text-slate-300 mt-1 font-medium">Industry Aligned</div>
              </div>
              <div>
                <div className="text-2xl sm:text-3xl font-black text-[#2E8BC0]">Global</div>
                <div className="text-xs text-slate-300 mt-1 font-medium">Airlines Network</div>
              </div>
              <div>
                <div className="text-2xl sm:text-3xl font-black text-[#F2871A]">+2 / Board</div>
                <div className="text-xs text-slate-300 mt-1 font-medium">Eligibility Criteria</div>
              </div>
              <div>
                <div className="text-2xl sm:text-3xl font-black text-white">Multi-Role</div>
                <div className="text-xs text-slate-300 mt-1 font-medium">Career Opportunities</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* OVERVIEW SECTION (Contains Exact Text) */}
      <section id="overview" className="py-12 sm:py-16 px-4 sm:px-6 md:px-12 lg:px-16 max-w-7xl mx-auto">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-7 space-y-4 sm:space-y-5">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#2E8BC0]/30 bg-[#2E8BC0]/10 px-3.5 py-1 text-xs font-bold uppercase tracking-widest text-[#2E8BC0]">
              <Compass className="h-3.5 w-3.5" /> OVERVIEW & COURSE DESCRIPTION
            </div>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#0E2340] tracking-tight leading-tight">
              Diploma in Aviation Hospitality and Travel Management
            </h2>
            <div className="space-y-4 text-slate-700 text-sm sm:text-base leading-relaxed font-normal">
              <p className="text-base sm:text-lg font-medium text-slate-800">
                Diploma in Aviation Hospitality and Travel Management course helps students to learn, maintain, and certify flight worthiness of flight instruments. This course focuses on developing talented aviation professionals trained in new technologies and business management skills.
              </p>
              <p>
                In this course, students study structured technologies as per the requirement of the Aviation Industry. Students also study the field of activity, maintenance of various flying instruments in Aviation.
              </p>
              <p>
                Students gain comprehensive knowledge of health care services, the skills to effectively apply this knowledge, and the ability to demonstrate resourceful leadership techniques. This course introduces students to the world of travel and provides a solid foundation in all facets of the tourism and hospitality industries. They will learn marketing management and planning skills and how to apply them to various fields within the industry.
              </p>
            </div>
          </div>

          {/* Side Focus Card */}
          <div className="lg:col-span-5">
            <div className="rounded-3xl border border-slate-200 bg-white p-6 sm:p-8 shadow-xl relative overflow-hidden">
              <div className="absolute top-0 right-0 h-32 w-32 rounded-full bg-[#2E8BC0]/10 blur-2xl pointer-events-none" />
              <h3 className="text-xl font-bold text-[#0E2340] mb-5 flex items-center gap-2.5">
                <CheckCircle2 className="h-5 w-5 text-[#F2871A]" /> Key Takeaways
              </h3>
              <ul className="space-y-3.5">
                {[
                  "Maintain and certify flight worthiness of flying instruments",
                  "Structured aviation technology training per industry norms",
                  "Comprehensive knowledge of health care services & application",
                  "Demonstrate resourceful leadership techniques",
                  "Solid foundation in tourism & hospitality industries",
                  "Marketing management and planning skills",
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

      {/* CURRICULUM PILLARS */}
      <section className="py-12 sm:py-16 px-4 sm:px-6 md:px-12 lg:px-16 max-w-7xl mx-auto">
        <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-12 space-y-2">
          <div className="text-xs font-bold tracking-widest uppercase text-[#2E8BC0]">
            PROGRAM HIGHLIGHTS
          </div>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#0E2340]">
            Core Learning Modules
          </h2>
          <p className="text-xs sm:text-sm text-slate-600">
            A comprehensive curriculum designed to build technical proficiency and managerial expertise.
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {CURRICULUM_PILLARS.map((pillar, idx) => (
            <div
              key={idx}
              className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm transition-all duration-300 hover:border-[#2E8BC0] hover:shadow-xl flex flex-col justify-between"
            >
              <div>
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#0E2340] text-white mb-5 shadow-md">
                  {pillar.icon}
                </div>
                <h3 className="font-bold text-[#0E2340] text-base mb-2">
                  {pillar.title}
                </h3>
                <p className="text-xs text-slate-600 leading-relaxed">
                  {pillar.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ELIGIBILITY CRITERIA (Contains Exact Text) */}
      <section className="py-12 sm:py-16 px-4 sm:px-6 md:px-12 lg:px-16 max-w-7xl mx-auto">
        <div className="rounded-3xl bg-gradient-to-br from-[#0E2340] via-[#142e52] to-[#0A1E3F] p-8 sm:p-12 text-white shadow-xl relative overflow-hidden">
          <div className="absolute top-0 right-0 h-64 w-64 rounded-full bg-[#2E8BC0]/20 blur-3xl pointer-events-none" />

          <div className="max-w-3xl space-y-6">
            <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/10 px-3.5 py-1 text-xs font-bold uppercase tracking-widest text-[#8FCBEE]">
              <GraduationCap className="h-4 w-4 text-[#F2871A]" /> ADMISSION REQUIREMENTS
            </div>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-white">
              Eligibility Criteria
            </h2>
            <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
              For the Diploma and PG Diploma in Aviation Hospitality and Travel Management course eligibility:
            </p>
            <div className="space-y-4 text-slate-200 text-sm sm:text-base leading-relaxed">
              <div className="flex items-start gap-3 bg-white/5 p-4 rounded-2xl border border-white/10">
                <CheckCircle2 className="h-5 w-5 text-[#F2871A] shrink-0 mt-0.5" />
                <div>
                  <strong className="text-white">Educational Qualification:</strong> Students have to complete their +2 examination or any equivalent examination from a recognized board.
                </div>
              </div>
              <div className="flex items-start gap-3 bg-white/5 p-4 rounded-2xl border border-white/10">
                <CheckCircle2 className="h-5 w-5 text-[#2E8BC0] shrink-0 mt-0.5" />
                <div>
                  <strong className="text-white">Appearing Candidates:</strong> Students who have attended the final test of their board can also opt for the course.
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CAREER PROSPECTS & RECRUITERS (Contains Exact Text) */}
      <section className="py-12 sm:py-16 px-4 sm:px-6 md:px-12 lg:px-16 max-w-7xl mx-auto">
        <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-12 space-y-3">
          <div className="text-xs font-bold tracking-widest uppercase text-[#2E8BC0]">
            FUTURE OPPORTUNITIES
          </div>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#0E2340]">
            Career Prospects
          </h2>
          <p className="text-sm sm:text-base text-slate-700 leading-relaxed font-normal">
            After completing the Diploma & PG Diploma in Aviation Hospitality and Travel Management course, candidates can find opportunities in the aviation sectors and other growing industries. These professionals may work in major positions like cabin crew, flight steward, ground duty staff, aircraft maintenance engineer, etc.
          </p>
        </div>

        {/* Roles Grid */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4 mb-12">
          {CAREER_ROLES.map((role, idx) => (
            <div
              key={idx}
              className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition-all duration-300 hover:border-[#F2871A] hover:shadow-lg"
            >
              <div className="p-3 rounded-xl bg-slate-50 w-fit mb-4 border border-slate-100">
                {role.icon}
              </div>
              <h3 className="font-bold text-[#0E2340] text-base mb-2">{role.title}</h3>
              <p className="text-xs text-slate-600 leading-relaxed">{role.desc}</p>
            </div>
          ))}
        </div>

        {/* Top Employers Section */}
        <div className="rounded-3xl border border-slate-200 bg-white p-6 sm:p-10 shadow-md">
          <h3 className="text-xl font-bold text-[#0E2340] mb-3 flex items-center gap-2">
            <Building2 className="h-5 w-5 text-[#2E8BC0]" /> Top Hiring Airlines
          </h3>
          <p className="text-xs sm:text-sm text-slate-600 mb-6">
            These graduates may get jobs in top companies like Vistara, SpiceJet, IndiGo, GoFirst airline etc, and international companies like Etihad, Emirates, Qatar Airways, British Airways etc.
          </p>

          <div className="space-y-6">
            <div>
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-3">
                Top Domestic Companies
              </h4>
              <div className="flex flex-wrap gap-3">
                {RECRUITERS.domestic.map((brand, i) => (
                  <span
                    key={i}
                    className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold border ${brand.color}`}
                  >
                    {brand.name}
                  </span>
                ))}
              </div>
            </div>

            <div className="border-t border-slate-100 pt-5">
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-3">
                Top International Companies
              </h4>
              <div className="flex flex-wrap gap-3">
                {RECRUITERS.international.map((brand, i) => (
                  <span
                    key={i}
                    className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold border ${brand.color}`}
                  >
                    {brand.name}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA / BROCHURE SECTION */}
      <section id="brochure" className="py-12 sm:py-16 px-4 sm:px-6 md:px-12 lg:px-16 max-w-7xl mx-auto">
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-[#0E2340] via-[#163866] to-[#0A1E3F] p-8 sm:p-12 md:p-16 text-center text-white shadow-2xl">
          <div className="relative z-10 max-w-2xl mx-auto space-y-5 sm:space-y-6">
            <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/10 px-4 py-1.5 text-xs font-bold tracking-widest text-[#8FCBEE] backdrop-blur-md">
              <Award className="h-4 w-4 text-[#F2871A]" /> START YOUR AVIATION CAREER
            </div>

            <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold tracking-tight leading-tight">
              Ready to Join the Aviation Industry?
            </h2>
            <p className="text-slate-300 text-xs sm:text-sm md:text-base leading-relaxed">
              Enrol in our Diploma in Aviation Hospitality and Travel Management program today. Get expert guidance, technical skills, and job readiness support.
            </p>

            <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3.5 sm:gap-4">
              <a
                href="/brochure/skill-brink-aviation.pdf"
                download
                className="inline-flex items-center justify-center gap-2 rounded-full bg-[#F2871A] px-8 py-4 text-sm font-bold text-white shadow-lg transition-all hover:bg-[#e0770f] hover:scale-105"
              >
                <Download className="h-4 w-4" /> DOWNLOAD COURSE BROCHURE
              </a>
              <a
                href="/contact"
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