import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  MapPin,
  Phone,
  Send,
  Building2,
  GraduationCap,
  Briefcase,
  CheckCircle2,
  BookOpen,
} from "lucide-react";
import Navbar from "../Router/Navbar";
import PremiumFooterSection from "./PremiumFooterSection";

const BENGALURU_ADDRESS =
  "#1573, 39th F Cross Rd, Kottapalya, 4th T Block East, Jayanagara 9th Block, Jayanagar, Bengaluru, Karnataka 560041";
const MYSURU_ADDRESS =
  "#13/2, Scarlet Towers, Opp to St. Joseph's First Grade College, Temple Rd, VV Mahalla, Jayalakshmi Puram, Mysuru, Karnataka – 570012";

const BENGALURU_MAP_SRC = `https://maps.google.com/maps?q=${encodeURIComponent(
  BENGALURU_ADDRESS,
)}&t=&z=15&ie=UTF8&iwloc=&output=embed`;

const MYSURU_MAP_SRC = `https://maps.google.com/maps?q=${encodeURIComponent(
  MYSURU_ADDRESS,
)}&t=&z=15&ie=UTF8&iwloc=&output=embed`;

export default function ContactUsPage() {
  const [selectedCourse, setSelectedCourse] = useState("aviation_cabin");
  const [submitted, setSubmitted] = useState(false);

  // Form State
  const initialFormState = {
    fullName: "",
    email: "",
    phone: "",
    location: "", // Added location field
    qualification: "",
    age: "",
    heightCm: "",
    preferredBranch: "Bengaluru",
    companyName: "",
    designation: "",
    teamSize: "",
    trainingFocus: "",
    highestEdu: "",
    learningMode: "Classroom",
    message: "",
  };

  const [formData, setFormData] = useState(initialFormState);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const handleReset = () => {
    setSubmitted(false);
    setFormData(initialFormState);
  };

  return (
    <div className="bg-[#F8FAFC] text-[#0E2340] font-sans antialiased selection:bg-[#2E8BC0] selection:text-white min-h-screen flex flex-col justify-between">
      <div>
        <Navbar />

        {/* ============ HERO: GLASS FORM OVER PHOTO ============ */}
        <section className="relative w-full min-h-[calc(100vh-80px)] flex items-center pt-28 pb-16 lg:py-20 overflow-hidden">
          {/* Background photo */}
          <div className="absolute inset-0 z-0 overflow-hidden">
            <img
              src="/students/contactus.png"
              alt="Cabin crew aboard an aircraft"
              className="h-full w-full object-cover object-center"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[#0E2340]/90 via-[#0E2340]/60 to-[#0E2340]/30" />
          </div>

          {/* Main Content Grid */}
          <div className="relative md:left-20 z-20 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              {/* Form Column */}
              <div className="lg:col-span-6 xl:col-span-5">
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, ease: "easeOut" }}
                  className="relative rounded-3xl border border-white/25 bg-white/10 p-5 sm:p-6 shadow-[0_30px_80px_rgba(0,0,0,0.4)] backdrop-blur-2xl max-h-[80vh] overflow-y-auto [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden"
                >
                  <div className="absolute top-0 left-0 right-0 h-[1.5px] bg-gradient-to-r from-transparent via-white/70 to-transparent opacity-80" />

                  {submitted ? (
                    <div className="text-center py-8 space-y-4">
                      <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-emerald-500/20 text-emerald-400 border border-emerald-500/30">
                        <CheckCircle2 className="h-8 w-8" />
                      </div>
                      <h3 className="text-2xl font-bold text-white">
                        Thank You!
                      </h3>
                      <p className="text-xs text-white/80 max-w-xs mx-auto leading-relaxed">
                        Your enquiry has been submitted successfully. Our team
                        will get back to you shortly.
                      </p>
                      <button
                        onClick={handleReset}
                        className="mt-4 rounded-full bg-white px-6 py-2.5 text-xs font-bold text-[#0E2340] transition-all hover:bg-white/90 shadow-md cursor-pointer"
                      >
                        Submit Another Inquiry
                      </button>
                    </div>
                  ) : (
                    <form onSubmit={handleSubmit} className="space-y-3.5">
                      <div>
                        <h2 className="font-serif text-2xl sm:text-3xl text-white leading-tight">
                          Submit Queries
                        </h2>
                        <p className="text-xs text-white/70 mt-1">
                          Select your course or inquiry type to view required
                          details.
                        </p>
                      </div>

                      {/* COURSE / INQUIRY SELECTION DROPDOWN */}
                      <div>
                        <label className="block text-[10px] font-bold uppercase tracking-wider text-white/90 mb-1">
                          Query Regarding{" "}
                          <span className="text-amber-300">*</span>
                        </label>
                        <select
                          value={selectedCourse}
                          onChange={(e) => setSelectedCourse(e.target.value)}
                          className="w-full rounded-xl border border-white/25 bg-white/15 px-3 py-2 text-xs font-semibold text-white outline-none transition-all focus:border-white/60 focus:bg-white/20 [&>option]:text-[#0E2340] [&>option]:bg-white"
                        >
                          <option value="aviation_cabin">
                            Diploma in Cabin Crew
                          </option>
                          <option value="aviation_ground">
                            Diploma in Ground Operations
                          </option>
                          <option value="general">
                            General Enquiry / Other Skill Programs
                          </option>
                        </select>
                      </div>

                      {/* COMMON FIELDS */}
                      <div className="grid gap-3 sm:grid-cols-2">
                        <div>
                          <label className="block text-[10px] font-semibold text-white/80 mb-1">
                            Name <span className="text-amber-300">*</span>
                          </label>
                          <input
                            type="text"
                            name="fullName"
                            required
                            value={formData.fullName}
                            onChange={handleInputChange}
                            placeholder="John Doe"
                            className="w-full rounded-xl border border-white/25 bg-white/10 px-3 py-2 text-xs text-white placeholder-white/50 outline-none transition-all focus:border-white/60 focus:bg-white/15"
                          />
                        </div>

                        <div>
                          <label className="block text-[10px] font-semibold text-white/80 mb-1">
                            Phone <span className="text-amber-300">*</span>
                          </label>
                          <input
                            type="tel"
                            name="phone"
                            required
                            value={formData.phone}
                            onChange={handleInputChange}
                            placeholder="+91 XXXXX XXXXX"
                            className="w-full rounded-xl border border-white/25 bg-white/10 px-3 py-2 text-xs text-white placeholder-white/50 outline-none transition-all focus:border-white/60 focus:bg-white/15"
                          />
                        </div>
                      </div>

                      <div className="grid gap-3 sm:grid-cols-2">
                        <div>
                          <label className="block text-[10px] font-semibold text-white/80 mb-1">
                            Email <span className="text-amber-300">*</span>
                          </label>
                          <input
                            type="email"
                            name="email"
                            required
                            value={formData.email}
                            onChange={handleInputChange}
                            placeholder="eg. johndoe@gmail.com"
                            className="w-full rounded-xl border border-white/25 bg-white/10 px-3 py-2 text-xs text-white placeholder-white/50 outline-none transition-all focus:border-white/60 focus:bg-white/15"
                          />
                        </div>

                        <div>
                          <label className="block text-[10px] font-semibold text-white/80 mb-1">
                            Your Location / City{" "}
                            <span className="text-amber-300">*</span>
                          </label>
                          <input
                            type="text"
                            name="location"
                            required
                            value={formData.location}
                            onChange={handleInputChange}
                            placeholder="e.g. Bengaluru, Karnataka"
                            className="w-full rounded-xl border border-white/25 bg-white/10 px-3 py-2 text-xs text-white placeholder-white/50 outline-none transition-all focus:border-white/60 focus:bg-white/15"
                          />
                        </div>
                      </div>

                      {/* DYNAMIC FIELDS SPECIFIC TO SELECTED COURSE */}
                      <AnimatePresence mode="wait">
                        {/* 1. AVIATION SPECIFIC FIELDS */}
                        {selectedCourse.startsWith("aviation") && (
                          <motion.div
                            key="aviation-fields"
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: "auto" }}
                            exit={{ opacity: 0, height: 0 }}
                            transition={{ duration: 0.3 }}
                            className="space-y-3 pt-3 border-t border-white/15 overflow-hidden"
                          >
                            <div className="flex items-center gap-1.5 text-[10px] font-bold text-[#F2871A] uppercase tracking-wider">
                              <GraduationCap className="h-3.5 w-3.5" /> Aviation
                              Course Prerequisites
                            </div>

                            <div className="grid gap-3 sm:grid-cols-2">
                              <div>
                                <label className="block text-[10px] font-semibold text-white/80 mb-1">
                                  Qualification Status{" "}
                                  <span className="text-amber-300">*</span>
                                </label>
                                <select
                                  name="qualification"
                                  required
                                  value={formData.qualification}
                                  onChange={handleInputChange}
                                  className="w-full rounded-xl border border-white/25 bg-white/10 px-3 py-2 text-xs text-white outline-none transition-all focus:border-white/60 [&>option]:text-[#0E2340] [&>option]:bg-white"
                                >
                                  <option value="">Select Qualification</option>
                                  <option value="12th Passed">
                                    Passed +2 / 12th Standard
                                  </option>
                                  <option value="12th Appearing">
                                    Appearing for 12th Exams
                                  </option>
                                  <option value="Graduate">
                                    Graduate / Degree Holder
                                  </option>
                                </select>
                              </div>

                              <div>
                                <label className="block text-[10px] font-semibold text-white/80 mb-1">
                                  Age (Years){" "}
                                  <span className="text-amber-300">*</span>
                                </label>
                                <input
                                  type="number"
                                  name="age"
                                  required
                                  placeholder="e.g. 19"
                                  value={formData.age}
                                  onChange={handleInputChange}
                                  className="w-full rounded-xl border border-white/25 bg-white/10 px-3 py-2 text-xs text-white placeholder-white/50 outline-none transition-all focus:border-white/60"
                                />
                              </div>
                            </div>

                            <div className="grid gap-3 sm:grid-cols-2">
                              <div>
                                <label className="block text-[10px] font-semibold text-white/80 mb-1">
                                  Height (in cm)
                                </label>
                                <input
                                  type="number"
                                  name="heightCm"
                                  placeholder="e.g. 165"
                                  value={formData.heightCm}
                                  onChange={handleInputChange}
                                  className="w-full rounded-xl border border-white/25 bg-white/10 px-3 py-2 text-xs text-white placeholder-white/50 outline-none transition-all focus:border-white/60"
                                />
                              </div>

                              <div>
                                <label className="block text-[10px] font-semibold text-white/80 mb-1">
                                  Preferred Campus Location
                                </label>
                                <select
                                  name="preferredBranch"
                                  value={formData.preferredBranch}
                                  onChange={handleInputChange}
                                  className="w-full rounded-xl border border-white/25 bg-white/10 px-3 py-2 text-xs text-white outline-none transition-all focus:border-white/60 [&>option]:text-[#0E2340] [&>option]:bg-white"
                                >
                                  <option value="Bengaluru">
                                    Bengaluru Branch
                                  </option>
                                  <option value="Mysuru">Mysuru Branch</option>
                                </select>
                              </div>
                            </div>
                          </motion.div>
                        )}

                        {/* 2. CORPORATE TRAINING SPECIFIC FIELDS */}
                        {selectedCourse === "corporate" && (
                          <motion.div
                            key="corporate-fields"
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: "auto" }}
                            exit={{ opacity: 0, height: 0 }}
                            transition={{ duration: 0.3 }}
                            className="space-y-3 pt-3 border-t border-white/15 overflow-hidden"
                          >
                            <div className="flex items-center gap-1.5 text-[10px] font-bold text-[#7FCBFF] uppercase tracking-wider">
                              <Briefcase className="h-3.5 w-3.5" /> Corporate
                              Organization Details
                            </div>

                            <div className="grid gap-3 sm:grid-cols-2">
                              <div>
                                <label className="block text-[10px] font-semibold text-white/80 mb-1">
                                  Company / Organization{" "}
                                  <span className="text-amber-300">*</span>
                                </label>
                                <input
                                  type="text"
                                  name="companyName"
                                  required
                                  placeholder="e.g. Acme Tech"
                                  value={formData.companyName}
                                  onChange={handleInputChange}
                                  className="w-full rounded-xl border border-white/25 bg-white/10 px-3 py-2 text-xs text-white placeholder-white/50 outline-none transition-all focus:border-white/60"
                                />
                              </div>

                              <div>
                                <label className="block text-[10px] font-semibold text-white/80 mb-1">
                                  Your Designation{" "}
                                  <span className="text-amber-300">*</span>
                                </label>
                                <input
                                  type="text"
                                  name="designation"
                                  required
                                  placeholder="e.g. HR Manager"
                                  value={formData.designation}
                                  onChange={handleInputChange}
                                  className="w-full rounded-xl border border-white/25 bg-white/10 px-3 py-2 text-xs text-white placeholder-white/50 outline-none transition-all focus:border-white/60"
                                />
                              </div>
                            </div>

                            <div className="grid gap-3 sm:grid-cols-2">
                              <div>
                                <label className="block text-[10px] font-semibold text-white/80 mb-1">
                                  Estimated Team Size
                                </label>
                                <select
                                  name="teamSize"
                                  value={formData.teamSize}
                                  onChange={handleInputChange}
                                  className="w-full rounded-xl border border-white/25 bg-white/10 px-3 py-2 text-xs text-white outline-none transition-all focus:border-white/60 [&>option]:text-[#0E2340] [&>option]:bg-white"
                                >
                                  <option value="">Select Team Size</option>
                                  <option value="1-15">1 - 15 Employees</option>
                                  <option value="16-50">
                                    16 - 50 Employees
                                  </option>
                                  <option value="50+">50+ Employees</option>
                                </select>
                              </div>

                              <div>
                                <label className="block text-[10px] font-semibold text-white/80 mb-1">
                                  Primary Training Focus
                                </label>
                                <select
                                  name="trainingFocus"
                                  value={formData.trainingFocus}
                                  onChange={handleInputChange}
                                  className="w-full rounded-xl border border-white/25 bg-white/10 px-3 py-2 text-xs text-white outline-none transition-all focus:border-white/60 [&>option]:text-[#0E2340] [&>option]:bg-white"
                                >
                                  <option value="Leadership & Psychometrics">
                                    Leadership & Psychometrics
                                  </option>
                                  <option value="Annual Learning Cycles">
                                    Annual Learning Cycles
                                  </option>
                                  <option value="Outbound Adventure Training">
                                    Outbound Adventure Training
                                  </option>
                                  <option value="Yoga & Wellness Leadership">
                                    Yoga & Wellness Leadership
                                  </option>
                                  <option value="Custom Scenario Training">
                                    Customized Case Studies
                                  </option>
                                </select>
                              </div>
                            </div>
                          </motion.div>
                        )}

                        {/* 3. GENERAL / OTHER FIELDS */}
                        {selectedCourse === "general" && (
                          <motion.div
                            key="general-fields"
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: "auto" }}
                            exit={{ opacity: 0, height: 0 }}
                            transition={{ duration: 0.3 }}
                            className="space-y-3 pt-3 border-t border-white/15 overflow-hidden"
                          >
                            <div className="flex items-center gap-1.5 text-[10px] font-bold text-white/80 uppercase tracking-wider">
                              <BookOpen className="h-3.5 w-3.5" /> General
                              Preferences
                            </div>

                            <div className="grid gap-3 sm:grid-cols-2">
                              <div>
                                <label className="block text-[10px] font-semibold text-white/80 mb-1">
                                  Highest Qualification
                                </label>
                                <input
                                  type="text"
                                  name="highestEdu"
                                  placeholder="e.g. B.Com, B.Tech, 12th"
                                  value={formData.highestEdu}
                                  onChange={handleInputChange}
                                  className="w-full rounded-xl border border-white/25 bg-white/10 px-3 py-2 text-xs text-white placeholder-white/50 outline-none transition-all focus:border-white/60"
                                />
                              </div>

                              <div>
                                <label className="block text-[10px] font-semibold text-white/80 mb-1">
                                  Preferred Mode
                                </label>
                                <select
                                  name="learningMode"
                                  value={formData.learningMode}
                                  onChange={handleInputChange}
                                  className="w-full rounded-xl border border-white/25 bg-white/10 px-3 py-2 text-xs text-white outline-none transition-all focus:border-white/60 [&>option]:text-[#0E2340] [&>option]:bg-white"
                                >
                                  <option value="Classroom">
                                    Classroom / On-Campus
                                  </option>
                                  <option value="Online">
                                    Online / Hybrid
                                  </option>
                                </select>
                              </div>
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>

                      {/* MESSAGE / COMMENTS FIELD */}
                      <div>
                        <label className="block text-[10px] font-semibold text-white/80 mb-1">
                          Additional Message / Questions
                        </label>
                        <textarea
                          name="message"
                          rows={2}
                          value={formData.message}
                          onChange={handleInputChange}
                          placeholder="Type your message here..."
                          className="w-full rounded-xl border border-white/25 bg-white/10 px-3 py-2 text-xs text-white placeholder-white/50 outline-none transition-all focus:border-white/60 focus:bg-white/15 resize-none"
                        />
                      </div>

                      <button
                        type="submit"
                        className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#F2871A] to-[#e0770f] px-6 py-2.5 text-xs font-bold text-white shadow-[0_10px_26px_rgba(242,135,26,0.45)] transition-all duration-300 hover:scale-[1.02] hover:shadow-[0_12px_28px_rgba(242,135,26,0.6)] cursor-pointer"
                      >
                        <Send className="h-3.5 w-3.5" /> Book Your Career
                        Consultation
                      </button>
                    </form>
                  )}
                </motion.div>
              </div>

              {/* Title Column */}
              <div className="lg:col-span-6 xl:col-span-7 lg:text-right">
                <motion.h1
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.8, ease: "easeOut" }}
                  className="font-serif text-4xl sm:text-5xl xl:text-6xl text-white leading-tight tracking-tight drop-shadow-[0_4px_20px_rgba(0,0,0,0.6)]"
                >
                  Connect with us
                </motion.h1>
              </div>
            </div>
          </div>
        </section>

        {/* ============ BRANCHES + PHONE + MAPS ============ */}
        <section className="py-16 sm:py-20 px-4 sm:px-6 md:px-12 lg:px-16 max-w-7xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-12 space-y-2">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#2E8BC0]/30 bg-[#2E8BC0]/10 px-3.5 py-1 text-xs font-bold tracking-widest text-[#2E8BC0] uppercase">
              <MapPin className="h-3.5 w-3.5" /> Find Us
            </span>
            <h2 className="text-2xl sm:text-4xl font-extrabold text-[#0E2340] tracking-tight">
              Visit Our Campuses
            </h2>
          </div>

          <div className="grid gap-6 lg:grid-cols-12 items-start mb-10">
            {/* Quick Contact Numbers */}
            <div className="lg:col-span-4 rounded-3xl border border-slate-200 bg-white p-6 sm:p-8 shadow-sm hover:shadow-md transition-shadow">
              <div className="flex items-center gap-3 mb-4">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#F2871A]/10 text-[#F2871A]">
                  <Phone className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="font-bold text-[#0E2340] text-lg">
                    Connect With Us
                  </h3>
                  <p className="text-xs text-slate-500">
                    Call our admissions & support team directly
                  </p>
                </div>
              </div>

              <div className="space-y-2.5 pt-2 border-t border-slate-100">
                {[ "+91 93806 79590", "+91 97314 32324"].map(
                  (phone, i) => (
                    <a
                      key={i}
                      href={`tel:${phone.replace(/\s+/g, "")}`}
                      className="flex items-center justify-between p-3 rounded-xl bg-slate-50 hover:bg-[#2E8BC0]/10 hover:text-[#2E8BC0] transition-colors font-semibold text-sm text-[#0E2340]"
                    >
                      <span>{phone}</span>
                      <Phone className="h-4 w-4 text-[#2E8BC0]" />
                    </a>
                  ),
                )}
              </div>
            </div>

            {/* Bengaluru Branch */}
            <div className="lg:col-span-4 rounded-3xl border border-slate-200 bg-white p-6 sm:p-8 shadow-sm hover:shadow-md transition-shadow overflow-hidden">
              <div className="flex items-start gap-3 mb-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#0E2340] text-white">
                  <Building2 className="h-5 w-5" />
                </div>
                <div>
                  <span className="text-xs font-bold uppercase text-[#2E8BC0] tracking-wider">
                    HEAD OFFICE
                  </span>
                  <h3 className="font-bold text-[#0E2340] text-lg">
                    Bengaluru Branch
                  </h3>
                </div>
              </div>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mt-2 mb-4">
                {BENGALURU_ADDRESS}
              </p>
              <div className="rounded-2xl overflow-hidden border border-slate-100 aspect-[4/3]">
                <iframe
                  title="Skill-Brink Bengaluru Branch Map"
                  src={BENGALURU_MAP_SRC}
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            </div>

            {/* Mysuru Branch */}
            <div className="lg:col-span-4 rounded-3xl border border-slate-200 bg-white p-6 sm:p-8 shadow-sm hover:shadow-md transition-shadow overflow-hidden">
              <div className="flex items-start gap-3 mb-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#0E2340] text-white">
                  <Building2 className="h-5 w-5" />
                </div>
                <div>
                  <span className="text-xs font-bold uppercase text-[#F2871A] tracking-wider">
                    REGIONAL CAMPUS
                  </span>
                  <h3 className="font-bold text-[#0E2340] text-lg">
                    Mysuru Branch
                  </h3>
                </div>
              </div>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mt-2 mb-4">
                {MYSURU_ADDRESS}
              </p>
              <div className="rounded-2xl overflow-hidden border border-slate-100 aspect-[4/3]">
                <iframe
                  title="Skill-Brink Mysuru Branch Map"
                  src={MYSURU_MAP_SRC}
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            </div>
          </div>
        </section>
      </div>

      <PremiumFooterSection />
    </div>
  );
}
