import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Send,
  GraduationCap,
  Briefcase,
  CheckCircle2,
  BookOpen,
  Sparkles,
  PhoneCall,
  ShieldCheck,
  X,
  MapPin,
} from "lucide-react";

export default function LeadPopModal({ isOpen, onClose }) {
  const [selectedCourse, setSelectedCourse] = useState("aviation_cabin");
  const [submitted, setSubmitted] = useState(false);

  const initialFormState = {
    fullName: "",
    email: "",
    phone: "",
    location: "", // Added Location field
    qualification: "",
    age: "",
    companyName: "",
    designation: "",
    learningMode: "Classroom",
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

  const handleModalClose = () => {
    handleReset();
    if (onClose) onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
          {/* Backdrop Overlay */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={handleModalClose}
            className="fixed inset-0 bg-[#0E2340]/80 backdrop-blur-md"
          />

          {/* Modal Container */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            transition={{ type: "spring", duration: 0.4 }}
            className="relative w-full max-w-xl max-h-[90vh] overflow-y-auto rounded-3xl border border-white/20 bg-[#0E2340] p-6 sm:p-8 shadow-[0_25px_70px_rgba(0,0,0,0.7)] text-white z-10 [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden"
          >
            {/* Gradient Top Border Accent */}
            <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#2E8BC0] via-[#F2871A] to-[#2E8BC0] rounded-t-3xl" />

            {/* Close Button */}
            <button
              onClick={handleModalClose}
              className="absolute top-4 right-4 p-2 text-white/70 hover:text-white hover:bg-white/10 rounded-full transition-colors cursor-pointer"
              aria-label="Close modal"
            >
              <X className="h-5 w-5" />
            </button>

            {submitted ? (
              <div className="text-center py-10 space-y-4">
                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-emerald-500/20 text-emerald-400 border border-emerald-500/30">
                  <CheckCircle2 className="h-10 w-10" />
                </div>
                <h3 className="text-2xl font-bold text-white">
                  Application Received!
                </h3>
                <p className="text-xs text-white/80 max-w-xs mx-auto leading-relaxed">
                  Our Senior Career Counselor will contact you shortly to guide
                  you through the process.
                </p>
                <div className="flex gap-3 justify-center pt-2">
                  <button
                    onClick={handleReset}
                    className="rounded-full border border-white/20 bg-white/10 px-5 py-2 text-xs font-semibold text-white hover:bg-white/20 transition-all cursor-pointer"
                  >
                    Submit Another Query
                  </button>
                  <button
                    onClick={handleModalClose}
                    className="rounded-full bg-[#F2871A] px-5 py-2 text-xs font-bold text-white hover:bg-amber-600 transition-all cursor-pointer"
                  >
                    Close
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                {/* Header */}
                <div>
                  <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#F2871A]/20 border border-[#F2871A]/40 text-[#F2871A] text-[10px] font-bold uppercase tracking-wider mb-2">
                    <Sparkles className="h-3.5 w-3.5" /> Priority Admission
                  </div>
                  <h2 className="text-2xl font-bold text-white">
                    Book Free Career Counseling
                  </h2>
                  <p className="text-xs text-slate-300 mt-1">
                    Fill out this quick form to reserve your free guidance
                    session.
                  </p>
                </div>

                {/* SELECT COURSE */}
                <div>
                  <label className="block text-[10px] font-bold uppercase tracking-wider text-white/90 mb-1">
                    Select Program <span className="text-amber-300">*</span>
                  </label>
                  <select
                    value={selectedCourse}
                    onChange={(e) => setSelectedCourse(e.target.value)}
                    className="w-full rounded-xl border border-white/20 bg-[#0E2340] px-3 py-2.5 text-xs font-semibold text-white outline-none transition-all focus:border-[#F2871A] [&>option]:text-[#0E2340] [&>option]:bg-white"
                  >
                    <option value="aviation_cabin">
                      Diploma in Cabin Crew
                    </option>
                    <option value="aviation_ground">
                      Diploma in Ground Operations
                    </option>
                    <option value="general">
                      General Enquiry / Skill Programs
                    </option>
                  </select>
                </div>

                {/* COMMON FIELDS - ROW 1 */}
                <div className="grid gap-3 sm:grid-cols-2">
                  <div>
                    <label className="block text-[10px] font-semibold text-white/80 mb-1">
                      Full Name <span className="text-amber-300">*</span>
                    </label>
                    <input
                      type="text"
                      name="fullName"
                      required
                      value={formData.fullName}
                      onChange={handleInputChange}
                      placeholder="John Doe"
                      className="w-full rounded-xl border border-white/20 bg-white/10 px-3 py-2 text-xs text-white placeholder-white/40 outline-none transition-all focus:border-[#F2871A]"
                    />
                  </div>

                  <div>
                    <label className="block text-[10px] font-semibold text-white/80 mb-1">
                      Phone Number <span className="text-amber-300">*</span>
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      required
                      value={formData.phone}
                      onChange={handleInputChange}
                      placeholder="+91 XXXXX XXXXX"
                      className="w-full rounded-xl border border-white/20 bg-white/10 px-3 py-2 text-xs text-white placeholder-white/40 outline-none transition-all focus:border-[#F2871A]"
                    />
                  </div>
                </div>

                {/* COMMON FIELDS - ROW 2 (EMAIL & LOCATION) */}
                <div className="grid gap-3 sm:grid-cols-2">
                  <div>
                    <label className="block text-[10px] font-semibold text-white/80 mb-1">
                      Email Address <span className="text-amber-300">*</span>
                    </label>
                    <input
                      type="email"
                      name="email"
                      required
                      value={formData.email}
                      onChange={handleInputChange}
                      placeholder="johndoe@gmail.com"
                      className="w-full rounded-xl border border-white/20 bg-white/10 px-3 py-2 text-xs text-white placeholder-white/40 outline-none transition-all focus:border-[#F2871A]"
                    />
                  </div>

                  <div>
                    <label className="block text-[10px] font-semibold text-white/80 mb-1">
                      City / Place <span className="text-amber-300">*</span>
                    </label>
                    <input
                      type="text"
                      name="location"
                      required
                      value={formData.location}
                      onChange={handleInputChange}
                      placeholder="e.g. Mumbai, New Delhi"
                      className="w-full rounded-xl border border-white/20 bg-white/10 px-3 py-2 text-xs text-white placeholder-white/40 outline-none transition-all focus:border-[#F2871A]"
                    />
                  </div>
                </div>

                {/* DYNAMIC FIELDS */}
                <AnimatePresence mode="wait">
                  {selectedCourse.startsWith("aviation") && (
                    <motion.div
                      key="aviation"
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      className="space-y-3 pt-2 border-t border-white/15"
                    >
                      <div className="flex items-center gap-1.5 text-[10px] font-bold text-[#F2871A] uppercase tracking-wider">
                        <GraduationCap className="h-3.5 w-3.5" /> Qualification
                        & Age
                      </div>
                      <div className="grid gap-3 sm:grid-cols-2">
                        <select
                          name="qualification"
                          required
                          value={formData.qualification}
                          onChange={handleInputChange}
                          className="w-full rounded-xl border border-white/20 bg-[#0E2340] px-3 py-2 text-xs text-white outline-none focus:border-[#F2871A] [&>option]:text-[#0E2340] [&>option]:bg-white"
                        >
                          <option value="">Select Qualification</option>
                          <option value="12th Passed">Passed +2 / 12th</option>
                          <option value="12th Appearing">Appearing 12th</option>
                          <option value="Graduate">Graduate / Degree</option>
                        </select>
                        <input
                          type="number"
                          name="age"
                          required
                          placeholder="Age (Years)"
                          value={formData.age}
                          onChange={handleInputChange}
                          className="w-full rounded-xl border border-white/20 bg-white/10 px-3 py-2 text-xs text-white placeholder-white/40 outline-none focus:border-[#F2871A]"
                        />
                      </div>
                    </motion.div>
                  )}

                  {selectedCourse === "corporate" && (
                    <motion.div
                      key="corporate"
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      className="space-y-3 pt-2 border-t border-white/15"
                    >
                      <div className="flex items-center gap-1.5 text-[10px] font-bold text-[#7FCBFF] uppercase tracking-wider">
                        <Briefcase className="h-3.5 w-3.5" /> Corporate Details
                      </div>
                      <div className="grid gap-3 sm:grid-cols-2">
                        <input
                          type="text"
                          name="companyName"
                          required
                          placeholder="Company Name"
                          value={formData.companyName}
                          onChange={handleInputChange}
                          className="w-full rounded-xl border border-white/20 bg-white/10 px-3 py-2 text-xs text-white placeholder-white/40 outline-none focus:border-[#F2871A]"
                        />
                        <input
                          type="text"
                          name="designation"
                          required
                          placeholder="Designation"
                          value={formData.designation}
                          onChange={handleInputChange}
                          className="w-full rounded-xl border border-white/20 bg-white/10 px-3 py-2 text-xs text-white placeholder-white/40 outline-none focus:border-[#F2871A]"
                        />
                      </div>
                    </motion.div>
                  )}

                  {selectedCourse === "general" && (
                    <motion.div
                      key="general"
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      className="space-y-3 pt-2 border-t border-white/15"
                    >
                      <div className="flex items-center gap-1.5 text-[10px] font-bold text-white/80 uppercase tracking-wider">
                        <BookOpen className="h-3.5 w-3.5" /> Learning Mode
                      </div>
                      <select
                        name="learningMode"
                        value={formData.learningMode}
                        onChange={handleInputChange}
                        className="w-full rounded-xl border border-white/20 bg-[#0E2340] px-3 py-2 text-xs text-white outline-none focus:border-[#F2871A] [&>option]:text-[#0E2340] [&>option]:bg-white"
                      >
                        <option value="Classroom">Classroom / On-Campus</option>
                        <option value="Online">Online / Hybrid</option>
                      </select>
                    </motion.div>
                  )}
                </AnimatePresence>

                <button
                  type="submit"
                  className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#F2871A] to-[#e0770f] px-6 py-3 text-sm font-bold text-white shadow-[0_10px_26px_rgba(242,135,26,0.5)] hover:scale-[1.01] transition-all cursor-pointer mt-2"
                >
                  <Send className="h-4 w-4" /> Reserve Your Spot Now
                </button>

                {/* Trust Footer */}
                <div className="flex items-center justify-between text-[11px] text-slate-400 pt-2 border-t border-white/10">
                  <span className="flex items-center gap-1">
                    <ShieldCheck className="h-3.5 w-3.5 text-emerald-400" />{" "}
                    100% Confidential
                  </span>
                  <span>Instant Call Back</span>
                </div>
              </form>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
