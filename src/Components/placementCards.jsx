import { useRef } from "react";
import { Plane } from "lucide-react";

const stats = [
  {
    value: "10+ YRS",
    label: "Average trainer industry experience",
    color: "text-[#EF7F1A]",
  },
  { value: "1st", label: "Job Placement assistance", color: "text-[#EF7F1A]" },
];

const placementCards = [
  {
    tagline: "SUCCESS SPOTLIGHT",
    studentName: "Bhuvana R",
    studentImg: "/students/s1.avif",
    companyName: "IndiGo Airlines",
    accentColor: "from-[#3B9BD1]/20 via-[#3B9BD1]/5 to-transparent",
    badgeColor: "bg-[#3B9BD1]/10 text-[#3B9BD1] border-[#3B9BD1]/20",
  },
  {
    tagline: "SUCCESS SPOTLIGHT",
    studentName: "Nandeeshwar",
    studentImg: "/students/s2.avif",
    companyName: "Kochi Int. Airport",
    accentColor: "from-[#EF7F1A]/20 via-[#EF7F1A]/5 to-transparent",
    badgeColor: "bg-[#EF7F1A]/10 text-[#EF7F1A] border-[#EF7F1A]/20",
  },
  {
    tagline: "SUCCESS SPOTLIGHT",
    studentName: "Tejaswini G S",
    studentImg: "/students/s3.avif",
    companyName: "IndiGo Airlines",
    accentColor: "from-[#3B9BD1]/20 via-[#3B9BD1]/5 to-transparent",
    badgeColor: "bg-[#3B9BD1]/10 text-[#3B9BD1] border-[#3B9BD1]/20",
  },
  {
    tagline: "SUCCESS SPOTLIGHT",
    studentName: "Arun Kumar",
    studentImg: "/students/s4.avif",
    companyName: "Trivandrum Airport",
    accentColor: "from-[#0F4C81]/20 via-[#0F4C81]/5 to-transparent",
    badgeColor: "bg-[#0F4C81]/10 text-[#0F4C81] border-[#0F4C81]/20",
  },
  {
    tagline: "SUCCESS SPOTLIGHT",
    studentName: "Darshan",
    studentImg: "/students/s5.avif",
    companyName: "Kochi Int. Airport",
    accentColor: "from-[#EF7F1A]/20 via-[#EF7F1A]/5 to-transparent",
    badgeColor: "bg-[#EF7F1A]/10 text-[#EF7F1A] border-[#EF7F1A]/20",
  },
  {
    tagline: "SUCCESS SPOTLIGHT",
    studentName: "Shahanaz Kousar",
    studentImg: "/students/s6.avif",
    companyName: "Kochi Int. Airport",
    accentColor: "from-[#EF7F1A]/20 via-[#EF7F1A]/5 to-transparent",
    badgeColor: "bg-[#EF7F1A]/10 text-[#EF7F1A] border-[#EF7F1A]/20",
  },
  {
    tagline: "SUCCESS SPOTLIGHT",
    studentName: "Hemanth",
    studentImg: "/students/s7.avif",
    companyName: "Trivandrum Airport",
    accentColor: "from-[#0F4C81]/20 via-[#0F4C81]/5 to-transparent",
    badgeColor: "bg-[#0F4C81]/10 text-[#0F4C81] border-[#0F4C81]/20",
  },
  {
    tagline: "SUCCESS SPOTLIGHT",
    studentName: "Neha Krishna",
    studentImg: "/students/s8.avif",
    companyName: "Air India SATS",
    accentColor: "from-[#D71920]/20 via-[#D71920]/5 to-transparent",
    badgeColor: "bg-[#D71920]/10 text-[#D71920] border-[#D71920]/20",
  },
  {
    tagline: "SUCCESS SPOTLIGHT",
    studentName: "Madhu Chowdary",
    studentImg: "/students/s9.avif",
    companyName: "Trivandrum Airport",
    accentColor: "from-[#0F4C81]/20 via-[#0F4C81]/5 to-transparent",
    badgeColor: "bg-[#0F4C81]/10 text-[#0F4C81] border-[#0F4C81]/20",
  },
  {
    tagline: "SUCCESS SPOTLIGHT",
    studentName: "Harsha C M",
    studentImg: "/students/s10.avif",
    companyName: "IndiGo Airlines",
    accentColor: "from-[#3B9BD1]/20 via-[#3B9BD1]/5 to-transparent",
    badgeColor: "bg-[#3B9BD1]/10 text-[#3B9BD1] border-[#3B9BD1]/20",
  },
  {
    tagline: "SUCCESS SPOTLIGHT",
    studentName: "Chaithra",
    studentImg: "/students/s11.avif",
    companyName: "IndiGo Airlines",
    accentColor: "from-[#3B9BD1]/20 via-[#3B9BD1]/5 to-transparent",
    badgeColor: "bg-[#3B9BD1]/10 text-[#3B9BD1] border-[#3B9BD1]/20",
  },
  {
    tagline: "SUCCESS SPOTLIGHT",
    studentName: "Ujwal K R",
    studentImg: "/students/s12.avif",
    companyName: "Air India SATS",
    accentColor: "from-[#D71920]/20 via-[#D71920]/5 to-transparent",
    badgeColor: "bg-[#D71920]/10 text-[#D71920] border-[#D71920]/20",
  },
];

export default function PlacementGridSection() {
  const containerRef = useRef(null);

  return (
    <section
      className="relative w-full bg-white py-12 px-4 sm:px-6 lg:px-8 font-sans"
      ref={containerRef}
    >
      {/* Main Gradient Blue Wrapper - Changed from max-w-[1200px] to w-full */}
      <div className="relative w-full mx-auto bg-gradient-to-br from-[#4ea9e6] to-[#1a5198] rounded-[2.5rem] p-8 md:p-12 overflow-hidden shadow-xl">
        {/* Decorative Airplane Swoosh Background */}
        <div className="absolute top-[10%] left-[-10%] w-[80%] h-[70%] pointer-events-none z-0">
          <svg viewBox="0 0 600 400" className="w-full h-full">
            <path
              d="M-50 400 C 150 350, 300 250, 500 100"
              fill="none"
              stroke="#e0f2fe"
              strokeWidth="60"
              strokeLinecap="round"
              className="opacity-70 drop-shadow-md"
            />
          </svg>
          <div className="absolute top-[15%] left-[78%] text-white -rotate-45">
            <Plane size={36} fill="white" strokeWidth={0} />
          </div>
        </div>

        {/* ============ HEADER SECTION ============ */}
        <div className="relative z-10 flex flex-col lg:flex-row justify-between items-start mb-16 gap-8">
          {/* Left: Headline */}
          <div className="lg:w-1/2 pt-4">
            <h2 className="text-white text-4xl md:text-[2.75rem] font-serif leading-[1.1] tracking-tight">
              From training to
              <br />
              takeoff.
            </h2>
          </div>

          {/* Right: Paragraph & Stats Card */}
          <div className="lg:w-1/2 flex flex-col items-start lg:items-end z-20">
            <p className="text-white text-[10px] md:text-[11px] font-medium text-left lg:text-right leading-relaxed max-w-[340px] mb-6 drop-shadow-md">
              Our students now work across India's leading airlines and airport
              services — IndiGo, Air India, Air India SATS, Akasa Air, SpiceJet,
              Celebi and Duty Free among them.
            </p>

            {/* White Stats Box */}
            <div className="bg-white rounded-xl p-4 md:p-5 shadow-lg flex justify-between items-center w-full max-w-[400px] divide-x divide-slate-200">
              {stats.map((stat, i) => (
                <div
                  key={i}
                  className="flex-1 px-2 text-center first:pl-0 last:pr-0"
                >
                  <span
                    className={`block text-xl md:text-2xl font-black mb-1 ${stat.color}`}
                  >
                    {stat.value}
                  </span>
                  <span className="block text-[8px] md:text-[9px] text-slate-700 font-bold tracking-wider leading-snug">
                    {stat.label}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* ============ CARDS GRID ============ */}
        {/* Added xl:grid-cols-4 to accommodate the full width beautifully */}
        <div className="relative z-20 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 lg:gap-8 mb-10">
          {/* Removed .slice(0, 3) to show all items */}
          {placementCards.map((card, index) => (
            <div
              key={index}
              className="relative w-full h-[400px] md:h-[440px] bg-white rounded-2xl overflow-visible shadow-xl flex flex-col group"
            >
              {/* Top Image Area (Dark Blue + Sky) */}
              <div className="relative flex-1 bg-[#153B75] rounded-t-2xl flex flex-col items-center justify-end overflow-hidden border-2 border-white border-b-0">
                {/* Sky/Airplane Background Image Layer */}
                <div
                  className="absolute inset-0 bg-cover bg-center opacity-60 mix-blend-screen"
                  style={{
                    backgroundImage:
                      "url('https://images.unsplash.com/photo-1436491865332-7a61a109cc05?q=80&w=800&auto=format&fit=crop')",
                  }}
                />

                {/* Top Tiny Subtitle */}
                <div className="absolute top-6 inset-x-0 flex justify-center z-20">
                  <p className="text-white text-[8px] md:text-[9px] font-semibold tracking-[0.15em] uppercase text-center leading-relaxed opacity-90">
                    From skills to success — <br />
                    Get placed with confidence
                  </p>
                </div>

                {/* Giant PLACED Text */}
                <div className="absolute top-[45%] -translate-y-1/2 inset-x-0 flex justify-center z-10 pointer-events-none">
                  <span className="text-[5.5rem] md:text-[6.5rem] font-black text-[#F8CD34] tracking-tighter transform scale-y-[1.4] drop-shadow-lg opacity-90">
                    PLACED
                  </span>
                </div>

                {/* Student Cutout */}
                <img
                  src={card.studentImg}
                  alt={card.studentName}
                  className="relative z-20 h-[85%] w-auto object-contain object-bottom drop-shadow-xl translate-y-2 transition-transform duration-300 group-hover:scale-105"
                />
              </div>

              {/* Bottom White Footer Area */}
              <div className="relative h-[70px] bg-white rounded-b-2xl w-full z-30 px-5 flex items-center justify-between border-2 border-white border-t-0">
                {/* Placed At Details */}
                <div className="flex flex-col pt-1">
                  <span className="text-[8px] font-bold text-slate-800 tracking-wide mb-0.5">
                    Placed at
                  </span>
                  <div className="flex items-center">
                    <span className="text-[13px] font-black text-[#153B75] tracking-tight">
                      {card.companyName}
                    </span>
                    <Plane
                      size={12}
                      className="text-[#153B75] rotate-45 ml-1"
                    />
                  </div>
                </div>
              </div>

              {/* Floating Yellow Button (Overlapping the boundary) */}
              <button className="absolute bottom-[54px] right-4 z-40 bg-[#F8CD34] hover:bg-[#e3b825] transition-colors text-black text-[11px] font-bold px-4 py-2 rounded shadow-md whitespace-nowrap">
                Start Your Career
              </button>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
