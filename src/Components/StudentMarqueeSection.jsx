import React from "react";
import { Plane, Sparkles } from "lucide-react";

const placedStudents = [
  {
    name: "Syeda Haney Falak",
    airline: "Akasa Air",
    image: "/students/place-1.avif",
    brandColor: "#00194e",
  },
  {
    name: "Mamatha H M",
    airline: "Manque Gobal Airport Services",
    image: "/students/place-2.avif",
    brandColor: "#00194e",
  },
  {
    name: "Dhanuj Kumar",
    airline: "Air India SATS",
    image: "/students/place-3.avif",
    brandColor: "#00194e",
  },
  {
    name: "Preethi A N",
    airline: "Air India SATS",
    image: "/students/place-4.avif",
    brandColor: "#00194e",
  },
  {
    name: "Akshatha A",
    airline: "IndiGo",
    image: "/students/place-5.avif",
    brandColor: "#00194e",
  },
  {
    name: "Dhanajaya A H",
    airline: "SpiceJet",
    image: "/students/place-6.avif",
    brandColor: "#00194e",
  },
  {
    name: "Monish N",
    airline: "Air India SATS",
    image: "/students/place-7.avif",
    brandColor: "#00194e",
  },
  {
    name: "Abilash Immanuel",
    airline: "Celebi",
    image: "/students/place-8.avif",
    brandColor: "#00194e",
  },
  {
    name: "Kausalya S",
    airline: "Dufry",
    image: "/students/place-9.avif",
    brandColor: "#00194e",
  },
  {
    name: "Abhith",
    airline: "IndiGo",
    image: "/students/place-10.avif",
    brandColor: "#00194e",
  },
  {
    name: "Bharath G A",
    airline: "IndiGo",
    image: "/students/place-11.avif",
    brandColor: "#00194e",
  },
];

export default function StudentMarqueeSection() {
  return (
    <section className="relative w-full bg-slate-50 py-16 md:py-24 overflow-hidden font-sans">
      {/* Ambient Background Elements */}
      <div className="absolute inset-0 z-0 opacity-[0.03] bg-[linear-gradient(to_right,#000_1px,transparent_1px),linear-gradient(to_bottom,#000_1px,transparent_1px)] bg-[size:2rem_2rem] md:bg-[size:3rem_3rem]" />
      <div className="absolute -top-20 -left-20 md:-top-40 md:-left-40 w-64 md:w-96 h-64 md:h-96 bg-blue-400/20 rounded-full blur-[80px] md:blur-[100px] z-0 pointer-events-none" />
      <div className="absolute -bottom-20 -right-20 md:-bottom-40 md:-right-40 w-64 md:w-96 h-64 md:h-96 bg-orange-400/20 rounded-full blur-[80px] md:blur-[100px] z-0 pointer-events-none" />

      {/* Inline styles for marquee */}
      <style>
        {`
          @keyframes scroll-left {
            0% { transform: translateX(0); }
            100% { transform: translateX(-50%); }
          }
          .animate-marquee {
            display: flex;
            width: max-content;
            animation: scroll-left 45s linear infinite;
          }
          .animate-marquee:hover {
            animation-play-state: paused;
          }
          
          /* Slightly faster on mobile due to smaller screen width */
          @media (max-width: 768px) {
            .animate-marquee {
              animation: scroll-left 35s linear infinite;
            }
          }
        `}
      </style>

      {/* Section Header */}
      <div className="relative z-10 text-center mb-10 md:mb-16 px-4 flex flex-col items-center">
        <div className="inline-flex items-center gap-1.5 md:gap-2 bg-white border border-slate-200 shadow-sm rounded-full px-3 md:px-4 py-1.5 mb-3 md:mb-4">
          <Sparkles size={12} className="text-[#EF7F1A] md:w-3.5 md:h-3.5" />
          <span className="text-[10px] md:text-xs font-bold tracking-[0.2em] uppercase text-slate-600">
            Alumni Success
          </span>
        </div>
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-slate-900 tracking-tight uppercase">
          Recent{" "}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#EF7F1A] to-[#f59e0b]">
            Placements
          </span>
        </h2>
        <p className="text-sm md:text-base text-slate-500 mt-2 md:mt-3 font-medium tracking-wide max-w-sm md:max-w-lg mx-auto">
          Watch our graduates take flight and build successful careers across
          the global aviation industry.
        </p>
      </div>

      {/* Marquee Container */}
      <div className="relative z-10 w-full flex overflow-x-hidden group py-4">
       

        {/* Scrolling Track */}
        <div className="animate-marquee items-center">
          {[...placedStudents, ...placedStudents].map((student, index) => (
            <div
              key={index}
              className="relative w-[260px] md:w-[320px] mx-3 md:mx-4 shrink-0 bg-white rounded-[1.5rem] md:rounded-[2rem] shadow-[0_8px_30px_-10px_rgba(0,0,0,0.08)] md:shadow-[0_10px_40px_-10px_rgba(0,0,0,0.08)] hover:shadow-[0_20px_50px_-10px_rgba(15,32,90,0.15)] border border-slate-100 flex flex-col overflow-hidden transition-all duration-500 hover:-translate-y-2 md:hover:-translate-y-3 cursor-pointer group/card"
            >
              {/* Top Image Section - Shorter on mobile */}
              <div
                className="relative h-60 md:h-72 w-full overflow-hidden transition-colors duration-500"
                style={{ backgroundColor: student.brandColor }}
              >
                {/* Decorative Overlay Gradients */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-white/10 z-0" />
                <div className="absolute inset-0 opacity-30 bg-[radial-gradient(circle_at_top_right,rgba(255,255,255,0.4)_0,transparent_60%)] z-0" />

                {/* Background "PLACED" Typography */}
                <span className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-5xl md:text-7xl font-black text-white/10 tracking-tighter pointer-events-none uppercase transform scale-y-125 group-hover/card:scale-110 group-hover/card:text-white/20 transition-all duration-700 z-0">
                  PLACED
                </span>

                {/* Student Portrait - Object top to preserve faces */}
                <img
                  src={student.image}
                  alt={student.name}
                  loading="lazy"
                  className="absolute inset-0 z-10 w-full h-full object-cover object-top transition-transform duration-500 ease-out group-hover/card:scale-[1.05]"
                />
              </div>

              {/* Bottom Info Section */}
              <div className="relative px-5 pb-5 pt-6 md:px-6 md:pb-6 md:pt-8 flex flex-col items-center text-center bg-white z-20">
                {/* Floating Selection Badge */}
                <div className="absolute -top-3 md:-top-4 left-1/2 -translate-x-1/2 bg-gradient-to-r from-[#EF7F1A] to-[#f59e0b] text-white text-[9px] md:text-[10px] font-bold uppercase tracking-widest py-1 md:py-1.5 px-3 md:px-4 rounded-full shadow-lg border border-white/20 whitespace-nowrap">
                  Selected
                </div>

                {/* Student Name */}
                <h4 className="text-xl md:text-[1.35rem] font-black text-slate-800 tracking-tight leading-none mb-3 md:mb-4 group-hover/card:text-[#153B75] transition-colors duration-300">
                  {student.name}
                </h4>

                {/* Airline Tag */}
                <div className="flex items-center justify-center gap-1.5 md:gap-2 w-full bg-slate-50 hover:bg-[#153B75]/5 px-3 py-2 md:px-4 md:py-2.5 rounded-xl border border-slate-100 transition-colors duration-300">
                  <Plane
                    size={14}
                    className="text-[#EF7F1A] rotate-45 shrink-0 md:w-4 md:h-4"
                  />
                  <span className="text-xs md:text-sm font-bold text-[#153B75] tracking-wide truncate">
                    {student.airline}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
