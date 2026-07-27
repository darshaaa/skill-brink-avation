import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, ChevronDown } from "lucide-react";

// Courses Submenu Items
const COURSES = [
  { label: "Diploma in Aviation Cabin Crew Training", href: "/courses/cabin-crew" },
  { label: "Diploma in Aviation Ground Operations", href: "/courses/ground-handling" },
  // { label: "Diploma in Aviation Airport Operations", href: "/courses/airport-operations" },
  // { label: "Commercial Pilot License", href: "/courses/commercial-pilot" },
];

// Services Submenu Items
// const SERVICES = [
//   { label: "Aviation", href: "/services/aviation" },
//   { label: "Corporate Training", href: "/services/corporate-training" },
// ];

// Main Navigation Links Structure
const LINKS = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/aboutus" },
  { label: "Courses", href: "#", hasDropdown: true, dropdownItems: COURSES },
  { label: "Contact Us", href: "/contact" },
];

export default function Navbar() {
  const [active, setActive] = useState("Home");
  const [hovered, setHovered] = useState(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  
  // Track open dropdowns by label name (e.g., "Courses" or "Our Services")
  const [desktopDropdownOpen, setDesktopDropdownOpen] = useState(null);
  const [mobileDropdownOpen, setMobileDropdownOpen] = useState(null);

  const toggleMobileDropdown = (label) => {
    setMobileDropdownOpen((prev) => (prev === label ? null : label));
  };

  return (
    <motion.header
      initial={{ y: -32, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
      className="fixed top-0 left-0 right-0 z-50"
    >
      <div className="mx-auto flex items-center justify-between px-4 py-4 sm:px-6 sm:py-5 md:px-10 lg:px-12">
        {/* Logo */}
        <motion.a
          href="/"
          initial={{ opacity: 0, y: -12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="flex items-center gap-2 select-none"
        >
          <img
            src="/Logo/logo.avif"
            alt="Skill-Brink Logo"
            width={140}
            height={36}
            className="h-16 sm:h-12 md:h-20 w-auto object-contain"
          />
        </motion.a>

        {/* Desktop Pill Navigation */}
        <nav
          className="relative hidden items-center gap-1 rounded-full border border-black/5 bg-white/85 px-3 py-2 shadow-[0_8px_30px_-12px_rgba(10,30,63,0.2)] backdrop-blur-md md:flex"
          onMouseLeave={() => {
            setHovered(null);
            setDesktopDropdownOpen(null);
          }}
        >
          {LINKS.map((link) => {
            const isLit = hovered ? hovered === link.label : active === link.label;

            if (link.hasDropdown) {
              const isDropdownOpen = desktopDropdownOpen === link.label;

              return (
                <div
                  key={link.label}
                  className="relative"
                  onMouseEnter={() => {
                    setHovered(link.label);
                    setDesktopDropdownOpen(link.label);
                  }}
                >
                  <button
                    onClick={() => {
                      setActive(link.label);
                      setDesktopDropdownOpen(isDropdownOpen ? null : link.label);
                    }}
                    className="relative flex items-center gap-1.5 rounded-full px-5 py-2.5 text-sm font-semibold text-[#0A1E3F] transition-colors"
                  >
                    {isLit && (
                      <motion.span
                        layoutId="runway-light"
                        className="absolute inset-0 rounded-full bg-[#0A1E3F]"
                        transition={{ type: "spring", stiffness: 420, damping: 34 }}
                      />
                    )}
                    <span
                      className={`relative z-10 flex items-center gap-1 transition-colors duration-200 ${
                        isLit ? "text-white" : "text-[#0A1E3F]"
                      }`}
                    >
                      {link.label}
                      <ChevronDown
                        size={15}
                        className={`transition-transform duration-200 ${
                          isDropdownOpen ? "rotate-180" : ""
                        }`}
                      />
                    </span>
                  </button>

                  {/* Desktop Dropdown Popover */}
                  <AnimatePresence>
                    {isDropdownOpen && (
                      <motion.div
                        initial={{ opacity: 0, y: 10, scale: 0.96 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 10, scale: 0.96 }}
                        transition={{ duration: 0.2, ease: "easeOut" }}
                        className="absolute left-0 top-full mt-2 w-64 overflow-hidden rounded-2xl border border-slate-200/80 bg-white/95 p-2 shadow-2xl backdrop-blur-xl"
                      >
                        <div className="flex flex-col gap-1">
                          {link.dropdownItems?.map((item) => (
                            <a
                              key={item.label}
                              href={item.href}
                              onClick={() => {
                                setActive(link.label);
                                setDesktopDropdownOpen(null);
                              }}
                              className="group flex items-center justify-between rounded-xl px-3.5 py-2.5 text-xs font-semibold text-[#0A1E3F] transition-all hover:bg-[#0A1E3F] hover:text-white"
                            >
                              <span>{item.label}</span>
                              <span className="h-1.5 w-1.5 rounded-full bg-[#F2871A] opacity-0 transition-opacity group-hover:opacity-100" />
                            </a>
                          ))}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            }

            return (
              <a
                key={link.label}
                href={link.href}
                onMouseEnter={() => setHovered(link.label)}
                onClick={() => setActive(link.label)}
                className="relative rounded-full px-5 py-2.5 text-sm font-semibold text-[#0A1E3F] transition-colors"
              >
                {isLit && (
                  <motion.span
                    layoutId="runway-light"
                    className="absolute inset-0 rounded-full bg-[#0A1E3F]"
                    transition={{ type: "spring", stiffness: 420, damping: 34 }}
                  />
                )}
                <span
                  className={`relative z-10 transition-colors duration-200 ${
                    isLit ? "text-white" : "text-[#0A1E3F]"
                  }`}
                >
                  {link.label}
                </span>
              </a>
            );
          })}
        </nav>

        {/* Mobile Toggle Button */}
        <button
          onClick={() => setMobileOpen((v) => !v)}
          aria-label="Toggle menu"
          aria-expanded={mobileOpen}
          className="relative z-50 flex h-11 w-11 items-center justify-center rounded-full border border-black/5 bg-white/90 text-[#0A1E3F] shadow-md backdrop-blur-md md:hidden"
        >
          <AnimatePresence mode="wait" initial={false}>
            <motion.span
              key={mobileOpen ? "close" : "open"}
              initial={{ rotate: -45, opacity: 0 }}
              animate={{ rotate: 0, opacity: 1 }}
              exit={{ rotate: 45, opacity: 0 }}
              transition={{ duration: 0.2, ease: "easeOut" }}
              className="flex items-center justify-center"
            >
              {mobileOpen ? <X size={20} /> : <Menu size={20} />}
            </motion.span>
          </AnimatePresence>
        </button>
      </div>

      {/* Mobile Drawer & Backdrop */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
              onClick={() => setMobileOpen(false)}
              className="fixed inset-0 z-40 bg-black/30 backdrop-blur-sm md:hidden"
            />

            <motion.nav
              initial={{ y: -12, opacity: 0, scale: 0.98 }}
              animate={{ y: 0, opacity: 1, scale: 1 }}
              exit={{ y: -12, opacity: 0, scale: 0.98 }}
              transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
              className="fixed left-4 right-4 top-[4.5rem] z-50 max-h-[80vh] overflow-y-auto rounded-3xl border border-slate-200/80 bg-white/95 p-3 shadow-2xl backdrop-blur-2xl md:hidden"
            >
              <div className="flex flex-col gap-1">
                {LINKS.map((link, i) => {
                  if (link.hasDropdown) {
                    const isMobileDropdownOpen = mobileDropdownOpen === link.label;

                    return (
                      <div key={link.label} className="flex flex-col">
                        <button
                          onClick={() => toggleMobileDropdown(link.label)}
                          className={`flex items-center justify-between rounded-2xl px-4 py-3.5 text-base font-semibold transition-colors ${
                            active === link.label
                              ? "bg-[#0A1E3F] text-white"
                              : "text-[#0A1E3F] hover:bg-slate-100"
                          }`}
                        >
                          <span>{link.label}</span>
                          <ChevronDown
                            size={18}
                            className={`transition-transform duration-200 ${
                              isMobileDropdownOpen ? "rotate-180" : ""
                            }`}
                          />
                        </button>

                        {/* Mobile Accordion Dropdown */}
                        <AnimatePresence>
                          {isMobileDropdownOpen && (
                            <motion.div
                              initial={{ opacity: 0, height: 0 }}
                              animate={{ opacity: 1, height: "auto" }}
                              exit={{ opacity: 0, height: 0 }}
                              transition={{ duration: 0.2 }}
                              className="ml-3 my-1 flex flex-col gap-1 border-l-2 border-[#F2871A]/40 pl-3 overflow-hidden"
                            >
                              {link.dropdownItems?.map((item) => (
                                <a
                                  key={item.label}
                                  href={item.href}
                                  onClick={() => {
                                    setActive(link.label);
                                    setMobileOpen(false);
                                  }}
                                  className="rounded-xl px-3 py-2.5 text-xs font-semibold text-[#0A1E3F] hover:bg-[#0A1E3F]/5 transition-colors"
                                >
                                  {item.label}
                                </a>
                              ))}
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>
                    );
                  }

                  return (
                    <motion.a
                      key={link.label}
                      href={link.href}
                      initial={{ x: -12, opacity: 0 }}
                      animate={{ x: 0, opacity: 1 }}
                      transition={{ delay: 0.05 * i, duration: 0.25 }}
                      onClick={() => {
                        setActive(link.label);
                        setMobileOpen(false);
                      }}
                      className={`flex items-center justify-between rounded-2xl px-4 py-3.5 text-base font-semibold transition-colors ${
                        active === link.label
                          ? "bg-[#0A1E3F] text-white"
                          : "text-[#0A1E3F] hover:bg-slate-100"
                      }`}
                    >
                      {link.label}
                      {active === link.label && (
                        <span className="h-2 w-2 rounded-full bg-[#F2871A]" />
                      )}
                    </motion.a>
                  );
                })}
              </div>
            </motion.nav>
          </>
        )}
      </AnimatePresence>
    </motion.header>
  );
}