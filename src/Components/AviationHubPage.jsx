import { useRef } from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import {
  Users,
  PackageCheck,
  Plane,
  ArrowRight,
  CheckCircle2,
  Clock,
  Sparkles,
  Award,
} from "lucide-react";

// The full background image that includes the sky and the plane
const BG_IMAGE = "/Logo/ChatGPT Image Jul 18, 2026, 07_46_37 PM.avif";

const programs = [
  {
    icon: Users,
    title: "Aviation Cabin Crew Training",
    duration: "6 Months",
    mode: "Practical & Simulator",
    detail:
      "In-Flight Service • Grooming Standards • Safety & Emergency Procedures • Passenger Handling",
    image:
      "https://images.unsplash.com/photo-1774850833592-c68ba97d7cf0?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8N3x8Q2FiaW4lMjBDcmV3JTIwVHJhaW5pbmd8ZW58MHx8MHx8fDA%3D",
    path: "/courses/cabin-crew",
    badge: "Flight Operations",
  },
  {
    icon: PackageCheck,
    title: "Aviation Ground Operations",
    duration: "4 Months",
    mode: "On-Tarmac Training",
    detail:
      "Ramp Operations • Baggage & Cargo Handling • Marshalling • Safety Compliance",
    image:
      "https://plus.unsplash.com/premium_photo-1683120974716-23cd8cd5a3f2?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8ODV8fEF2aWF0aW9uJTIwR3JvdW5kJTIwSGFuZGxpbmd8ZW58MHx8MHx8fDA%3D",
    path: "/courses/ground-handling",
    badge: "Airport Operations",
  },
];

export default function AviationHubPage() {
  const pageContainerRef = useRef(null);

  return (
    <div
      ref={pageContainerRef}
      className="w-full min-h-screen font-sans antialiased overflow-x-hidden flex flex-col bg-white"
    >
      {/* ============ 2. PLANE & STATS SECTION ============ */}
      <section className="relative w-full min-h-[auto] md:min-h-[800px] flex flex-col items-center bg-transparent z-10 py-12 md:py-0">
        <motion.div
          className="absolute inset-0 z-0 pointer-events-none flex justify-center items-start"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, ease: "easeOut" }}
        >
          <img
            src={BG_IMAGE}
            alt="Airplane View"
            className="w-full h-full object-cover object-top"
          />
        </motion.div>

        {/* Floating Cards Area */}
        <div className="relative w-full max-w-5xl flex-1 flex flex-col md:block items-center justify-center gap-4 px-4 md:px-0 mt-6 md:mt-20 z-20">
          {/* Card 1 */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative md:absolute md:top-[10%] md:left-[5%] lg:left-[10%] w-full max-w-[340px] md:w-[260px] lg:w-[280px] bg-white/95 backdrop-blur-xl border border-white/60 rounded-2xl p-5 lg:p-7 shadow-[0_20px_40px_-15px_rgba(0,0,0,0.3)] group hover:-translate-y-1 transition-transform duration-300"
          >
            <div className="absolute top-0 left-6 right-6 h-[2px] bg-gradient-to-r from-[#0086C9] to-[#F58634] opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-b-full" />
            <h3 className="font-serif text-[#0086C9] text-3xl sm:text-4xl lg:text-5xl font-bold mb-1 tracking-tight">
              10+{" "}
              <span className="text-base lg:text-lg font-sans font-bold text-[#0B1F33]">
                Years
              </span>
            </h3>
            <h4 className="text-[#0B1F33] text-sm lg:text-base font-bold mb-2">
              Industry trainers
            </h4>
            <p className="text-[#55677A] text-xs leading-relaxed font-medium">
              Every faculty member has spent a decade or more inside the
              industry they now teach — not academic theory once removed from
              the tarmac.
            </p>
          </motion.div>

          {/* Card 2 */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative md:absolute md:top-[35%] md:right-[5%] lg:right-[10%] w-full max-w-[340px] md:w-[260px] lg:w-[280px] bg-white/95 backdrop-blur-xl border border-white/60 rounded-2xl p-5 lg:p-7 shadow-[0_20px_40px_-15px_rgba(0,0,0,0.3)] group hover:-translate-y-1 transition-transform duration-300"
          >
            <div className="absolute top-0 left-6 right-6 h-[2px] bg-gradient-to-r from-[#0086C9] to-[#F58634] opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-b-full" />
            <h3 className="font-serif text-[#0086C9] text-2xl sm:text-3xl lg:text-4xl font-bold mb-2 tracking-tight">
              AASSC
            </h3>
            <h4 className="text-[#0B1F33] text-sm lg:text-base font-bold mb-2 leading-tight">
              Government-certified
            </h4>
            <p className="text-[#55677A] text-xs leading-relaxed font-medium">
              Earn an AASSC certification aligned with national skill standards,
              validating your practical knowledge and industry-ready
              competencies.
            </p>
          </motion.div>

          {/* Card 3 */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="relative md:absolute md:bottom-[10%] md:left-[8%] lg:left-[15%] w-full max-w-[340px] md:w-[260px] lg:w-[280px] bg-white/95 backdrop-blur-xl border border-white/60 rounded-2xl p-5 lg:p-7 shadow-[0_20px_40px_-15px_rgba(0,0,0,0.3)] group hover:-translate-y-1 transition-transform duration-300"
          >
            <div className="absolute top-0 left-6 right-6 h-[2px] bg-gradient-to-r from-[#0086C9] to-[#F58634] opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-b-full" />
            <h3 className="font-serif text-[#0086C9] text-3xl sm:text-4xl lg:text-5xl font-bold mb-1 tracking-tight">
              1st Job
            </h3>
            <h4 className="text-[#0B1F33] text-sm lg:text-base font-bold mb-2 leading-tight">
              Placement assistance
            </h4>
            <p className="text-[#55677A] text-xs leading-relaxed font-medium">
              Get dedicated placement support with interview preparation, career
              guidance, and connections to leading aviation employers.
            </p>
          </motion.div>
        </div>

        {/* Dotted Flight Path */}
        <div className="hidden md:block absolute -bottom-16 md:-bottom-24 left-1/2 -translate-x-1/2 z-20 w-[200px] h-[150px] pointer-events-none">
          <svg
            viewBox="0 0 200 150"
            fill="none"
            className="w-full h-full opacity-80"
          >
            <path
              d="M 100 0 C 100 60, 40 80, 100 150"
              stroke="white"
              strokeWidth="2"
              strokeDasharray="6 8"
              strokeLinecap="round"
            />
          </svg>
        </div>
      </section>

      {/* ============ 3. ENHANCED COURSES SECTION ============ */}
      <section className="relative w-full bg-[#39ABEA] pb-20 sm:pb-32 px-4 sm:px-8 lg:px-12 z-20 overflow-hidden">
        {/* Subtle Background Glow Spheres */}
        <div className="absolute top-1/3 left-10 w-72 h-72 bg-white/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-10 right-10 w-96 h-96 bg-amber-400/10 rounded-full blur-3xl pointer-events-none" />

        <div className="max-w-6xl mx-auto flex flex-col items-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12 sm:mb-16 mt-10 sm:mt-16"
          >
            <span className="inline-flex items-center gap-2 bg-white/15 backdrop-blur-md border border-white/30 text-white text-xs font-bold px-4 py-1.5 rounded-full uppercase tracking-wider mb-4 shadow-sm">
              <Sparkles className="w-3.5 h-3.5 text-[#EF7F1A]" /> Industry Ready
              Programs
            </span>
            <h2 className="font-serif italic text-white text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-normal tracking-wide drop-shadow-md">
              Runways into Aviation
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-10 w-full max-w-5xl">
            {programs.map((program, index) => {
              const Icon = program.icon;
              const moduleList = program.detail.split("•").map((s) => s.trim());

              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.15 }}
                  className="group relative bg-gradient-to-br from-white/25 via-white/15 to-white/10 backdrop-blur-2xl border border-white/40 rounded-[2rem] sm:rounded-[2.5rem] overflow-hidden shadow-[0_15px_35px_rgba(0,0,0,0.18)] hover:shadow-[0_25px_60px_rgba(0,0,0,0.3),0_0_40px_rgba(255,255,255,0.15)] flex flex-col justify-between hover:-translate-y-2 hover:border-white/70 transition-all duration-500"
                >
                  {/* Top Specular Edge Highlight */}
                  <div className="absolute inset-x-0 top-0 h-[1px] bg-gradient-to-r from-transparent via-white/80 to-transparent z-30" />

                  {/* Top Image Section */}
                  <div className="relative h-52 sm:h-64 w-full overflow-hidden">
                    <img
                      src={program.image}
                      alt={program.title}
                      className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 ease-out"
                    />

                    {/* Gradient Overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0d344d]/90 via-[#0d344d]/30 to-black/30" />

                    {/* Interactive Sheen Effect */}
                    <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-in-out pointer-events-none" />

                    {/* Header Floating Badges */}
                    <div className="absolute top-4 left-4 right-4 sm:top-5 sm:left-5 sm:right-5 flex justify-between items-center z-10">
                      <div className="bg-white/20 backdrop-blur-xl p-3 rounded-2xl shadow-lg border border-white/40 text-white group-hover:scale-110 group-hover:bg-white/30 transition-all duration-300">
                        <Icon
                          className="w-5 h-5 sm:w-6 sm:h-6"
                          strokeWidth={2.2}
                        />
                      </div>

                      <span className="inline-flex items-center gap-1.5 bg-[#EF7F1A] text-white text-[10px] sm:text-[11px] font-extrabold px-3.5 py-1.5 rounded-full shadow-lg tracking-wider uppercase border border-white/30">
                        <Award className="w-3.5 h-3.5" /> AASSC Certified
                      </span>
                    </div>

                    {/* Category Label & Duration Pill */}
                    <div className="absolute bottom-4 left-4 sm:bottom-5 sm:left-6 right-4 flex items-center justify-between z-10">
                      <span className="text-white text-[10px] sm:text-xs font-bold uppercase tracking-widest bg-black/40 backdrop-blur-md px-3 py-1 rounded-lg border border-white/20">
                        {program.badge}
                      </span>
                      <span className="inline-flex items-center gap-1 text-white/90 text-xs font-medium bg-white/20 backdrop-blur-md px-2.5 py-1 rounded-lg border border-white/20">
                        <Clock className="w-3 h-3 text-[#EF7F1A]" />{" "}
                        {program.duration}
                      </span>
                    </div>
                  </div>

                  {/* Glass Content Section */}
                  <div className="p-6 sm:p-8 flex flex-col flex-grow justify-between relative">
                    <div>
                      {/* Program Title */}
                      <h3 className="font-sans font-black text-white text-2xl sm:text-3xl tracking-tight leading-snug mb-4 drop-shadow-sm group-hover:text-amber-100 transition-colors">
                        {program.title}
                      </h3>

                      {/* Micro Spec Bar */}
                      <div className="flex items-center gap-3 text-xs text-white/80 font-medium mb-5 pb-4 border-b border-white/15">
                        <span className="text-amber-300 font-semibold">
                          {program.mode}
                        </span>
                        <span>•</span>
                        <span>1st Job Placement Support</span>
                      </div>

                      {/* Translucent Module Tags */}
                      <div className="flex flex-wrap gap-2 mb-8">
                        {moduleList.map((item, i) => (
                          <span
                            key={i}
                            className="inline-flex items-center gap-1.5 bg-white/10 backdrop-blur-md border border-white/20 text-white text-xs font-semibold px-3 py-1.5 rounded-xl transition-all duration-300 hover:bg-white/20 hover:border-white/40 hover:-translate-y-0.5"
                          >
                            <CheckCircle2 className="w-3.5 h-3.5 text-[#EF7F1A] shrink-0" />
                            {item}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Card Footer / Action */}
                    <div className="pt-4 sm:pt-5 border-t border-white/20 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 sm:gap-0 mt-auto">
                      <div className="flex flex-col">
                        <span className="text-[10px] font-bold text-white/60 uppercase tracking-widest">
                          Career Track
                        </span>
                        <span className="text-xs font-bold text-white tracking-wide">
                          Professional Certification
                        </span>
                      </div>

                      <Link
                        to={program.path}
                        className="inline-flex items-center justify-center gap-2 bg-gradient-to-r from-[#EF7F1A] via-[#f38c2b] to-[#F58634] hover:from-[#d96c0d] hover:to-[#EF7F1A] text-white text-xs sm:text-sm font-bold px-6 py-3 rounded-full shadow-lg hover:shadow-[0_10px_25px_rgba(239,127,26,0.5)] transition-all duration-300 group/btn w-full sm:w-auto"
                      >
                        <span>Enroll Now</span>
                        <ArrowRight
                          size={16}
                          className="transform group-hover/btn:translate-x-1 transition-transform duration-300"
                        />
                      </Link>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ============ 4. CERTIFICATIONS & AIRLINES ============ */}
      <section className="relative w-full bg-gradient-to-b from-[#39ABEA] via-[#cce7fa] to-white pt-6 pb-16 sm:pb-20 px-4 z-20 overflow-hidden">
        <div className="relative max-w-5xl mx-auto flex flex-col items-center pt-6 sm:pt-10">
          <div className="text-center mb-8 sm:mb-10 relative z-10">
            <p className="font-sans text-[10px] sm:text-[20px] font-bold tracking-wide text-slate-600 mb-1 uppercase">
              Our students now work across
            </p>
            <h3 className="font-sans font-black text-xl sm:text-3xl md:text-4xl tracking-tight">
              <span className="text-[#0c59a6]">India's </span>
              <span className="text-[#ef7f1a]">leading airlines</span>
            </h3>
          </div>

          <div className="w-full flex flex-wrap justify-center items-center gap-8 sm:gap-14 lg:gap-20 relative z-10 py-4">
            {[
              {
                name: "QATAR",
                sub: "AIRWAYS",
                color: "#8a1538",
                font: "font-serif",
                size: "text-2xl sm:text-3xl lg:text-4xl",
                subSize: "text-[10px] sm:text-xs lg:text-sm",
              },
              {
                name: "AIR INDIA",
                color: "#d1132a",
                font: "font-sans",
                size: "text-2xl sm:text-3xl lg:text-4xl",
                weight: "font-black tracking-tight",
              },
              {
                name: "PLAZA PREMIUM",
                sub: "GROUP",
                color: "#c8a13b",
                font: "font-sans",
                size: "text-base sm:text-lg lg:text-2xl",
                weight: "font-bold tracking-wide",
                subSize: "text-[9px] sm:text-[10px] lg:text-xs",
              },
              {
                name: "Emirates",
                color: "#b8232f",
                font: "font-serif",
                size: "text-3xl sm:text-4xl lg:text-5xl",
                style: { fontStyle: "italic" },
              },
              {
                name: "IndiGo",
                color: "#00194e",
                font: "font-sans",
                size: "text-2xl sm:text-3xl lg:text-4xl",
                weight: "font-black tracking-tight",
              },
            ].map((airline) => (
              <motion.div
                key={airline.name}
                whileHover={{ scale: 1.08 }}
                className="flex flex-col items-center justify-center transition-transform select-none cursor-default p-2"
              >
                <span
                  className={`${airline.font} ${airline.size} ${airline.weight || ""} leading-none block`}
                  style={{ color: airline.color, ...(airline.style || {}) }}
                >
                  {airline.name}
                </span>
                {airline.sub && (
                  <span
                    className={`font-sans ${airline.subSize || "text-xs"} tracking-[0.25em] uppercase font-bold mt-1.5 block opacity-90`}
                    style={{ color: airline.color }}
                  >
                    {airline.sub}
                  </span>
                )}
              </motion.div>
            ))}
          </div>

          <div className="hidden md:block absolute right-[-10%] sm:right-[5%] lg:right-[15%] top-[10%] w-[150px] h-[120px] pointer-events-none z-0">
            <svg
              viewBox="0 0 150 120"
              fill="none"
              className="w-full h-full opacity-60"
            >
              <path
                d="M 10 10 Q 140 10 130 110"
                stroke="#1e293b"
                strokeWidth="1.5"
                strokeDasharray="4 6"
                strokeLinecap="round"
              />
              <g transform="translate(122, 105) rotate(70)">
                <Plane size={14} fill="#1e293b" stroke="none" />
              </g>
            </svg>
          </div>
        </div>
      </section>
    </div>
  );
}
