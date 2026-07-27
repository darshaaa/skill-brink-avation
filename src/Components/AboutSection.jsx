import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Award, Users, ArrowRight } from "lucide-react";

const reasons = [
  {
    icon: Award,
    label: "Industry-led faculty",
    detail: "Trained by working airline professionals",
  },
  {
    icon: Users,
    label: "Placement support",
    detail: "Dedicated career desk from day one",
  },
];

// Partner logo image urls (Preserved your ImageKit uploads)
const partners = [
  {
    name: "Qatar Airways",
    url: "https://ik.imagekit.io/msjzpazaa/q1.webp?updatedAt=1784378797052",
  },
  { name: "Air India", url: "https://ik.imagekit.io/msjzpazaa/air.webp" },
  {
    name: "Air India SATS",
    url: "https://ik.imagekit.io/msjzpazaa/image_870x580_6915d3ec11cb4.webp",
  },
  { name: "IndiGo", url: "https://ik.imagekit.io/msjzpazaa/Indigo-Logo.webp" },
  {
    name: "Emirates",
    url: "https://ik.imagekit.io/msjzpazaa/Emirates-logo.webp",
  },
  {
    name: "Plaza Premium Group",
    url: "https://ik.imagekit.io/msjzpazaa/plaza-premium.webp",
  },
];

const infinitePartners = [...partners, ...partners, ...partners];

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] },
  }),
};

function FloatingPhoto({
  src,
  alt,
  className,
  rotate = 0,
  parallax = 0,
  floatDelay = 0,
  floatDuration = 5,
  revealDelay = 0,
  containerRef,
}) {
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], [parallax, -parallax]);

  return (
    <motion.div style={{ y }} className={className}>
      <motion.div
        initial={{ opacity: 0, y: 24, scale: 0.9, rotate: 0 }}
        whileInView={{ opacity: 1, y: 0, scale: 1, rotate }}
        viewport={{ once: true, margin: "-40px" }}
        transition={{
          duration: 0.7,
          delay: revealDelay,
          ease: [0.22, 1, 0.36, 1],
        }}
        className="w-full h-full"
      >
        <motion.div
          animate={{ y: [0, -8, 0] }}
          transition={{
            duration: floatDuration,
            delay: floatDelay,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          whileHover={{ scale: 1.04 }}
          className="w-full h-full rounded-[1.5rem] overflow-hidden bg-gray-100 shadow-[0_16px_34px_-10px_rgba(0,0,0,0.22)] ring-1 ring-black/5"
        >
          <img
            src={src}
            alt={alt}
            loading="lazy"
            className="w-full h-full object-cover"
          />
        </motion.div>
      </motion.div>
    </motion.div>
  );
}

export default function AboutService() {
  const containerRef = useRef(null);

  const photos = [
    {
      src: "https://images.unsplash.com/photo-1763641512143-fc097156951f?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTF8fGNhYmluJTIwY3Jld3xlbnwwfHwwfHx8MA%3D%3D",
      alt: "Aircraft tail livery on the runway",
    },
    {
      src: "https://images.unsplash.com/photo-1774852767820-c260ae3d2e93?w=800&auto=format&fit=crop&q=70&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8N3x8cGxhbmUlMjBjYWJpbiUyMHN0YWZmfGVufDB8fDB8fHww",
      alt: "Airline staff at the check-in counter",
    },
    {
      src: "https://images.unsplash.com/photo-1520437358207-323b43b50729?q=80&w=700&auto=format&fit=crop",
      alt: "Pilots in the cockpit",
    },
    {
      src: "https://images.unsplash.com/photo-1607517276128-6ce32ec9ad09?w=800&auto=format&fit=crop&q=70&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Nnx8Y2FiaW4lMjBjcmV3fGVufDB8fDB8fHww",
      alt: "Cabin crew trainee in uniform",
    },
  ];

  return (
    <section
      ref={containerRef}
      className="relative w-full bg-white overflow-hidden py-10 font-sans"
    >
      {/* Dotted background */}
      <div className="absolute inset-0 z-0 opacity-50 pointer-events-none bg-[radial-gradient(#d1d5db_1.5px,transparent_1.5px)] [background-size:28px_28px] [mask-image:radial-gradient(ellipse_at_center,black_35%,transparent_70%)]" />

      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 md:px-12">
        {/* ============ ─── OPTIMIZED INFINITE LOGO MARQUEE ─── ============ */}
        <div className="w-full flex flex-col lg:flex-row items-center gap-6 lg:gap-10 border-b border-gray-100 pb-10 mb-16 overflow-hidden">
          {/* Left Title Blocks */}
          <div className="shrink-0 flex flex-col text-center lg:text-left tracking-tighter">
            <span className="text-3xl sm:text-4xl md:text-5xl font-black uppercase text-[#f58634] leading-[0.95]">
              Recruitment
            </span>
          </div>

          {/* Running Track Container with snug flex layout */}
          <div className="relative flex-1 w-full overflow-hidden [mask-image:linear-gradient(to_right,transparent,white_6%,white_94%,transparent)]">
            <motion.div
              className="flex items-center gap-10 sm:gap-12 md:gap-14 w-max py-2"
              animate={{ x: [0, "-33.33%"] }}
              transition={{
                ease: "linear",
                duration: 26,
                repeat: Infinity,
              }}
            >
              {infinitePartners.map((partner, index) => (
                <div
                  key={index}
                  className="h-14 sm:h-18 md:h-22 flex items-center justify-center shrink-0 transition-transform duration-300 hover:scale-105"
                >
                  <img
                    src={partner.url}
                    alt={partner.name}
                    className="h-full w-auto max-w-[160px] sm:max-w-[200px] md:max-w-[240px] object-contain object-center"
                    onError={(e) => {
                      e.target.style.display = "none";
                    }}
                  />
                </div>
              ))}
            </motion.div>
          </div>
        </div>

        {/* ============ Collage + headline block ============ */}
        <div className="md:relative md:min-h-[600px] lg:min-h-[640px]">
          {/* Mobile / tablet collage */}
          <div className="md:hidden mb-9 sm:mb-11">
            <motion.div
              initial={{ opacity: 0, y: 20, scale: 0.97 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              className="relative aspect-[16/10] w-full max-w-md mx-auto rounded-2xl overflow-hidden bg-gray-100 shadow-[0_14px_32px_-12px_rgba(0,0,0,0.22)] ring-1 ring-black/5"
            >
              <img
                src={photos[2].src}
                alt={photos[2].alt}
                loading="lazy"
                className="absolute inset-0 w-full h-full object-cover"
              />
            </motion.div>

            <div className="grid grid-cols-3 gap-2.5 sm:gap-3 max-w-md mx-auto mt-2.5 sm:mt-3">
              {[photos[0], photos[1], photos[3]].map((item, i) => (
                <motion.div
                  key={item.alt}
                  initial={{ opacity: 0, y: 16, scale: 0.94 }}
                  whileInView={{ opacity: 1, y: 0, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{
                    duration: 0.55,
                    delay: 0.12 + i * 0.09,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="relative aspect-square rounded-xl overflow-hidden bg-gray-100 shadow-[0_8px_20px_-10px_rgba(0,0,0,0.2)] ring-1 ring-black/5"
                >
                  <img
                    src={item.src}
                    alt={item.alt}
                    loading="lazy"
                    className="absolute inset-0 w-full h-full object-cover"
                  />
                </motion.div>
              ))}
            </div>
          </div>

          {/* Desktop collage */}
          <FloatingPhoto
            containerRef={containerRef}
            src={photos[0].src}
            alt={photos[0].alt}
            className="hidden md:block absolute top-0 left-0 w-[9.5rem] h-[9.5rem] lg:w-44 lg:h-44"
            rotate={-3}
            parallax={18}
            floatDuration={5.5}
            revealDelay={0.05}
          />
          <FloatingPhoto
            containerRef={containerRef}
            src={photos[1].src}
            alt={photos[1].alt}
            className="hidden md:block absolute top-6 right-0 w-64 h-40 lg:w-72 lg:h-48"
            rotate={2}
            parallax={-22}
            floatDelay={0.6}
            floatDuration={6.5}
            revealDelay={0.15}
          />
          <FloatingPhoto
            containerRef={containerRef}
            src={photos[2].src}
            alt={photos[2].alt}
            className="hidden md:block absolute bottom-0 left-2 lg:left-4 w-72 h-44 lg:w-80 lg:h-52"
            rotate={-2}
            parallax={16}
            floatDelay={0.3}
            floatDuration={5.8}
            revealDelay={0.25}
          />
          <FloatingPhoto
            containerRef={containerRef}
            src={photos[3].src}
            alt={photos[3].alt}
            className="hidden md:block absolute bottom-3 right-6 lg:right-10 w-40 h-56 lg:w-48 lg:h-64"
            rotate={3}
            parallax={-14}
            floatDelay={0.9}
            floatDuration={6.2}
            revealDelay={0.35}
          />

          {/* Headline */}
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{
              duration: 0.7,
              delay: 0.25,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="relative md:absolute md:top-[27%] md:left-0 md:right-0 text-center max-w-[26rem] sm:max-w-[34rem] md:max-w-[47rem] mx-auto px-1"
          >
            <span className="text-[1.5rem] leading-[1.35] sm:text-[1.85rem] sm:leading-[1.4] md:text-[2.5rem] md:leading-[1.35] lg:text-[2.6rem] font-semibold tracking-tight">
              <p className="text-[1.5rem] leading-[1.35] sm:text-[1.85rem] sm:leading-[1.4] md:text-[2.5rem] md:leading-[1.35] lg:text-[2.6rem] font-semibold tracking-tight text-[#111]">
                <span className="text-[#027CC4] inline-flex items-center">
                  Skill
                  <ArrowRight className=" w-[0.8em] h-[0.8em] text-[#027CC4]" />
                </span>{" "}
                <span className="text-[#D97923] -ml-3">Brink</span> Academy strives to
                successfully prepare students for domestic and worldwide
                professions{" "}
                <span className="text-gray-400 font-medium">
                  through its network of facilities.
                </span>
              </p>
              
            </span>
          </motion.h2>
        </div>

        {/* ============ Four reasons ============ */}
        <div className="mt-12 sm:mt-16 md:mt-6">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            custom={0}
            className="flex items-center justify-center gap-3 mb-9 sm:mb-12"
          >
            <span className="hidden sm:block w-8 h-[2px] bg-[#f58634]" />
            <h3 className="text-base sm:text-xl md:text-[2rem] my-5 font-semibold text-[#111] tracking-tight text-center">
              Reasons students choose{" "}
              <span className="text-[#027CC4] inline-flex items-center">
                Skill
                <ArrowRight className="inline-block w-[0.8em] h-[0.8em] text-[#027CC4] translate-y-[1px]" />
              </span>{" "}
              <span className="text-[#D97923] -ml-3">Brink</span>
            </h3>
            <span className="hidden sm:block w-8 h-[2px] bg-[#f58634]" />
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-2 gap-3 sm:gap-4 md:gap-6 max-w-6xl mx-auto">
            {reasons.map((reason, i) => {
              const Icon = reason.icon;
              return (
                <motion.div
                  key={reason.label}
                  variants={fadeUp}
                  initial="hidden"
                  whileInView="show"
                  viewport={{ once: true }}
                  custom={1 + i}
                  whileHover={{ y: -3 }}
                  className="group flex flex-col items-center text-center rounded-xl border border-[#E3E9EF] bg-white p-5 sm:p-6 shadow-[0_1px_2px_rgba(11,31,51,0.04)] transition-all duration-300 hover:shadow-[0_12px_28px_-16px_rgba(11,31,51,0.16)] hover:border-[#0086C9]/25"
                >
                  <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-lg bg-[#0086C9]/[0.07] flex items-center justify-center mb-3 group-hover:bg-[#0086C9]/[0.12] transition-colors duration-300">
                    <Icon
                      size={20}
                      className="text-[#0086C9]"
                      strokeWidth={1.9}
                    />
                  </div>
                  <p className="font-display font-semibold text-[#0B1F33] text-sm sm:text-base leading-snug mb-1.5 tracking-tight">
                    {reason.label}
                  </p>
                  <p className="font-body text-[#8592A0] text-xs sm:text-sm leading-relaxed">
                    {reason.detail}
                  </p>

                  <div className="mt-3 h-px w-6 bg-[#0086C9]/30 group-hover:w-full group-hover:bg-gradient-to-r group-hover:from-[#0086C9] group-hover:to-[#F58634] transition-all duration-300" />
                </motion.div>
              );
            })}
          </div>

          {/* Brand mark trust signature */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            custom={5}
            className="flex items-center justify-center gap-2 mt-12 sm:mt-16"
          >
            <img
              src="/Logo/logo.avif"
              alt="Skill-Brink"
              width={120}
              height={28}
              className="h-20 sm:h-7 md:h-40 w-auto object-contain"
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
