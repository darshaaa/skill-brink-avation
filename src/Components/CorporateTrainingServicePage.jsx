import React from "react";
import { motion } from "framer-motion";
import {
  Briefcase,
  Building2,
  CheckCircle2,
  Download,
  ArrowRight,
  Globe,
  Award,
  Sparkles,
  Compass,
  Users,
  Check,
  BookOpen,
  TrendingUp,
  Brain,
  Target,
  Zap,
  Activity,
  Layers,
  Heart,
} from "lucide-react";
import Navbar from "../Router/Navbar";
import PremiumFooterSection from "./PremiumFooterSection";

// Learning & Development Offerings extracted from content
const LANDD_PROGRAMS = [
  {
    title: "Annual Learning Cycles",
    desc: "Managing entire annual learning cycles tailored to organizational roadmaps and employee performance goals.",
    icon: <Layers className="h-6 w-6 text-[#2E8BC0]" />,
  },
  {
    title: "Leadership Development",
    desc: "Personalized coaching, psychometric testing, interactive workshops, and real-world action learning projects.",
    icon: <Brain className="h-6 w-6 text-[#F2871A]" />,
  },
  {
    title: "Customised Programs",
    desc: "Programs built around specific organizational scenarios and case studies drawn directly from learner experiences.",
    icon: <Target className="h-6 w-6 text-[#2E8BC0]" />,
  },
  {
    title: "Outbound Adventure Training",
    desc: "Experiential outdoor training designed to build team synergy, crisis adaptation, speed, and collaborative drive.",
    icon: <Zap className="h-6 w-6 text-[#F2871A]" />,
  },
  {
    title: "Yoga-Based Self & Leadership",
    desc: "Holistic self-development and stress management programs combining ancient yoga practices with leadership principles.",
    icon: <Heart className="h-6 w-6 text-[#2E8BC0]" />,
  },
];

// Key Industries explicitly mentioned in the text
const INDUSTRIES = [
  "Software Programming",
  "Hardware & Networking",
  "Finance & Accounting",
  "Hospitality",
  "Travel & Tourism",
  "Education",
  "Fashion",
  "Manufacturing",
  "Pharmaceuticals",
  "Infrastructure Management",
];

export default function CorporateTrainingServicePage() {
  return (
    <div className="bg-[#F8FAFC] text-[#0E2340] font-sans antialiased selection:bg-[#2E8BC0] selection:text-white">
      <Navbar />

      {/* HERO SECTION */}
      <section className="pt-24 sm:pt-28 md:pt-32 pb-8 sm:pb-12 px-4 sm:px-6 md:px-12 lg:px-16 max-w-7xl mx-auto">
        <div className="relative overflow-hidden rounded-3xl bg-[#0E2340] shadow-2xl">
          {/* Background Image Overlay */}
          <img
            src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=1600&auto=format&fit=crop"
            alt="Corporate Training & Development"
            className="absolute inset-0 h-full w-full object-cover object-center opacity-20 scale-105 transition-transform duration-1000 hover:scale-100"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0E2340] via-[#0E2340]/85 to-transparent" />

          {/* Glow Orbs */}
          <div className="absolute -top-20 -right-20 h-72 sm:h-96 w-72 sm:w-96 rounded-full bg-[#2E8BC0]/25 blur-3xl pointer-events-none" />
          <div className="absolute -bottom-20 -left-20 h-72 sm:h-96 w-72 sm:w-96 rounded-full bg-[#F2871A]/20 blur-3xl pointer-events-none" />

          {/* Watermark Icon */}
          <Briefcase className="absolute -right-12 -bottom-12 h-64 sm:h-96 w-64 sm:w-96 text-white/[0.03] rotate-12 pointer-events-none" />

          {/* Content */}
          <div className="relative z-10 flex flex-col justify-between p-6 sm:p-10 md:p-14 lg:p-16">
            <div className="flex flex-wrap items-center gap-2.5 sm:gap-3">
              <span className="inline-flex items-center gap-1.5 sm:gap-2 rounded-full border border-[#F2871A]/40 bg-[#F2871A]/10 px-3.5 sm:px-4 py-1.5 text-xs font-bold tracking-wider sm:tracking-widest text-[#F2871A] backdrop-blur-md">
                <Sparkles className="h-3.5 sm:h-4 w-3.5 sm:w-4" /> CORPORATE SERVICES
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/10 px-3 sm:px-3.5 py-1.5 text-xs font-semibold text-slate-200 backdrop-blur-md">
                <Globe className="h-3.5 w-3.5 text-[#2E8BC0]" /> Learning & Development
              </span>
            </div>

            <div className="max-w-3xl mt-6 sm:mt-8">
              <p className="text-xs font-black uppercase tracking-[3px] text-[#2E8BC0] mb-2 sm:mb-3">
                STRATEGIC WORKFORCE SOLUTIONS
              </p>
              <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white leading-[1.15]">
                Corporate Training <br className="hidden sm:inline" />
                <span className="text-[#F2871A]">& Talent Development</span>
              </h1>
              <p className="mt-4 sm:mt-6 text-sm sm:text-base lg:text-lg leading-relaxed text-slate-300 font-normal">
                Bridge the gap between academic education and real-world performance requirements with customized learning programs, leadership coaching, and annual development cycles.
              </p>
            </div>

            <div className="mt-8 sm:mt-10 flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 sm:gap-4">
              <a
                href="#brochure"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-[#F2871A] px-7 py-3.5 sm:py-4 text-sm font-bold text-white shadow-[0_0_20px_rgba(242,135,26,0.35)] transition-all duration-300 hover:bg-[#e0770f] hover:scale-[1.02]"
              >
                <Download className="h-4 w-4" /> REQUEST CORPORATE PROPOSAL
              </a>
              <a
                href="#overview"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-white/20 bg-white/10 px-7 py-3.5 sm:py-4 text-sm font-semibold text-white backdrop-blur-md transition-all duration-300 hover:bg-white/20"
              >
                <span>EXPLORE OFFERINGS</span>
                <ArrowRight className="h-4 w-4 text-[#2E8BC0]" />
              </a>
            </div>

            {/* Metrics Grid */}
            <div className="mt-10 sm:mt-12 grid grid-cols-2 gap-4 border-t border-white/10 pt-6 sm:pt-8 sm:grid-cols-4">
              <div>
                <div className="text-2xl sm:text-3xl font-black text-white">Full Cycle</div>
                <div className="text-xs text-slate-300 mt-1 font-medium">L&D Management</div>
              </div>
              <div>
                <div className="text-2xl sm:text-3xl font-black text-[#2E8BC0]">Custom</div>
                <div className="text-xs text-slate-300 mt-1 font-medium">Case Studies & Scenarios</div>
              </div>
              <div>
                <div className="text-2xl sm:text-3xl font-black text-[#F2871A]">360°</div>
                <div className="text-xs text-slate-300 mt-1 font-medium">Psychometric & Outdoor</div>
              </div>
              <div>
                <div className="text-2xl sm:text-3xl font-black text-white">Adaptive</div>
                <div className="text-xs text-slate-300 mt-1 font-medium">Speed & Flexibility</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* OVERVIEW SECTION (Contains Exact Text) */}
      <section id="overview" className="py-12 sm:py-16 px-4 sm:px-6 md:px-12 lg:px-16 max-w-7xl mx-auto">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-7 space-y-4 sm:space-y-5">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#2E8BC0]/30 bg-[#2E8BC0]/10 px-3.5 py-1 text-xs font-bold uppercase tracking-widest text-[#2E8BC0]">
              <Compass className="h-3.5 w-3.5" /> OVERVIEW
            </div>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#0E2340] tracking-tight leading-tight">
              India’s Evolving Role in Global Business
            </h2>
            <div className="space-y-4 text-slate-700 text-sm sm:text-base leading-relaxed font-normal">
              <p className="text-base sm:text-lg font-medium text-slate-800">
                India has proved itself to be a valuable business center for multinational corporations across the globe; be it software programming, hardware & networking, finance & accounting, hospitality, travel & tourism, education, fashion, manufacturing, pharmaceuticals or infrastructure management, India plays an undeniably huge role in global terms.
              </p>
              <p>
                The quality of work done from India has seen a steady rise and we have moved from being mere messengers and assembly centers to core manufacturers and service providers.
              </p>
              <p>
                Naturally the opportunities have increased a great deal for job seekers, professionals, investors and entrepreneurs. The market is so young and dynamic at this point that many new enterprises are not even able to accurately define or quantify the volume of work and its prerequisites in advance making it a game of adaptation, flexibility, speed and drive.
              </p>
            </div>
          </div>

          {/* Key Industry Sectors Card */}
          <div className="lg:col-span-5">
            <div className="rounded-3xl border border-slate-200 bg-white p-6 sm:p-8 shadow-xl relative overflow-hidden">
              <div className="absolute top-0 right-0 h-32 w-32 rounded-full bg-[#2E8BC0]/10 blur-2xl pointer-events-none" />
              <h3 className="text-xl font-bold text-[#0E2340] mb-3 flex items-center gap-2.5">
                <Building2 className="h-5 w-5 text-[#F2871A]" /> Key Industry Domains
              </h3>
              <p className="text-xs text-slate-600 mb-5">
                Supporting corporate capability building across crucial global service and manufacturing verticals:
              </p>
              <div className="flex flex-wrap gap-2">
                {INDUSTRIES.map((ind, idx) => (
                  <span
                    key={idx}
                    className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-semibold text-[#0E2340]"
                  >
                    <Check className="h-3.5 w-3.5 text-[#2E8BC0]" />
                    {ind}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* MAIN FEATURES SECTION (Contains Exact Text) */}
      <section className="py-12 sm:py-16 px-4 sm:px-6 md:px-12 lg:px-16 max-w-7xl mx-auto">
        <div className="rounded-3xl bg-gradient-to-br from-[#0E2340] via-[#142e52] to-[#0A1E3F] p-8 sm:p-12 text-white shadow-xl relative overflow-hidden">
          <div className="absolute top-0 right-0 h-64 w-64 rounded-full bg-[#2E8BC0]/20 blur-3xl pointer-events-none" />

          <div className="max-w-4xl space-y-6">
            <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/10 px-3.5 py-1 text-xs font-bold uppercase tracking-widest text-[#8FCBEE]">
              <TrendingUp className="h-4 w-4 text-[#F2871A]" /> MAIN FEATURES
            </div>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-white">
              Bridging the Gap Between Education and On-the-Job Demands
            </h2>
            <div className="space-y-4 text-slate-200 text-sm sm:text-base leading-relaxed">
              <p className="text-base sm:text-lg font-medium text-slate-100">
                Corporate training companies play the very important role of bridging the gap between the education system and the on-the-job requirements.
              </p>
              <div className="rounded-2xl bg-white/5 p-5 border border-white/10 space-y-3">
                <div className="flex items-center gap-2 text-[#F2871A] font-bold text-sm sm:text-base">
                  <Brain className="h-5 w-5" /> The Performance Challenge:
                </div>
                <p className="text-slate-300 text-xs sm:text-sm leading-relaxed">
                  For example, an exemplary technical mind capable of highly evolved analysis due to interest and knowledge of a subject, may be completely incapable of presenting this analysis to another. This could be due to lack of communication skills or presentation skills or mere language skills. On several occasions, this inability could be due to a mere mind block that isn’t fuelled by any plausible reason.
                </p>
              </div>
              <p className="text-slate-200 font-semibold text-base sm:text-lg">
                Corporate training comes to the rescue of the individual and the organisation.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* LEARNING AND DEVELOPMENT SECTION (Contains Exact Text) */}
      <section className="py-12 sm:py-16 px-4 sm:px-6 md:px-12 lg:px-16 max-w-7xl mx-auto">
        <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-12 space-y-2">
          <div className="text-xs font-bold tracking-widest uppercase text-[#2E8BC0]">
            OUR CORE CAPABILITIES
          </div>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#0E2340]">
            Learning And Development
          </h2>
          <p className="text-xs sm:text-sm text-slate-600">
            Comprehensive corporate training solutions designed to foster leadership, personal wellness, and operational efficiency.
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {LANDD_PROGRAMS.map((prog, idx) => (
            <div
              key={idx}
              className="rounded-3xl border border-slate-200 bg-white p-6 sm:p-8 shadow-sm transition-all duration-300 hover:border-[#2E8BC0] hover:shadow-xl flex flex-col justify-between"
            >
              <div>
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#0E2340] text-white mb-5 shadow-md">
                  {prog.icon}
                </div>
                <h3 className="font-bold text-[#0E2340] text-lg mb-2">
                  {prog.title}
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  {prog.desc}
                </p>
              </div>
            </div>
          ))}

          {/* Quick Summary Card */}
          <div className="rounded-3xl border border-[#F2871A]/30 bg-gradient-to-br from-[#F2871A]/5 to-[#2E8BC0]/5 p-6 sm:p-8 shadow-sm flex flex-col justify-between">
            <div>
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#F2871A] text-white mb-5 shadow-md">
                <Award className="h-6 w-6" />
              </div>
              <h3 className="font-bold text-[#0E2340] text-lg mb-2">
                Tailored Organizational Impact
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                Empowering teams with the speed, adaptation, and clarity needed in today’s fast-moving market through holistic development frameworks.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA / CONSULTATION SECTION */}
      <section id="brochure" className="py-12 sm:py-16 px-4 sm:px-6 md:px-12 lg:px-16 max-w-7xl mx-auto">
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-[#0E2340] via-[#163866] to-[#0A1E3F] p-8 sm:p-12 md:p-16 text-center text-white shadow-2xl">
          <div className="relative z-10 max-w-2xl mx-auto space-y-5 sm:space-y-6">
            <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/10 px-4 py-1.5 text-xs font-bold tracking-widest text-[#8FCBEE] backdrop-blur-md">
              <Award className="h-4 w-4 text-[#F2871A]" /> TRANSFORM YOUR WORKFORCE
            </div>

            <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold tracking-tight leading-tight">
              Ready to Empower Your Organization?
            </h2>
            <p className="text-slate-300 text-xs sm:text-sm md:text-base leading-relaxed">
              Partner with us to design customized corporate training cycles, leadership coaching, and skill-building initiatives for your employees.
            </p>

            <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3.5 sm:gap-4">
              <a
                href="/contact"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-[#F2871A] px-8 py-4 text-sm font-bold text-white shadow-lg transition-all hover:bg-[#e0770f] hover:scale-105"
              >
                BOOK A CORPORATE CONSULTATION
              </a>
              <a
                href="/brochure/corporate-training.pdf"
                download
                className="inline-flex items-center justify-center gap-2 rounded-full border border-white/20 bg-white/10 px-8 py-4 text-sm font-bold text-white backdrop-blur-md transition-all hover:bg-white/20"
              >
                <Download className="h-4 w-4" /> DOWNLOAD L&D BROCHURE
              </a>
            </div>
          </div>
        </div>
      </section>

      <PremiumFooterSection />
    </div>
  );
}