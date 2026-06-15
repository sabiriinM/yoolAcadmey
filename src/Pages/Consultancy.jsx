import { useState, useEffect, useRef } from "react";
import { NavLink } from "react-router-dom";
import {
  FaLaptopCode, FaChartLine, FaUsers, FaDesktop,
  FaBuilding, FaArrowRight, FaCheckCircle, FaQuoteLeft,
} from "react-icons/fa";
import Footer from "../components/Footer";
import Navbar from "../components/Navbar";

/* ── Data ── */
const services = [
  {
    icon: FaLaptopCode,
    title: "Technology Consultancy",
    desc: "Expert guidance on digital infrastructure, AI systems, and cloud transformation tailored to your needs.",
    image: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=800&q=80",
    accent: "from-blue-500 to-indigo-600",
    bg: "bg-blue-50 dark:bg-blue-900/20",
    iconColor: "text-blue-600 dark:text-blue-400",
  },
  {
    icon: FaChartLine,
    title: "Business Consultancy",
    desc: "Optimizing business models, streamlining operations, and unlocking sustainable growth pathways.",
    image: null,
    accent: "from-violet-500 to-purple-600",
    bg: "bg-violet-50 dark:bg-violet-900/20",
    iconColor: "text-violet-600 dark:text-violet-400",
  },
  {
    icon: FaUsers,
    title: "Corporate Training",
    desc: "Professional team development programs designed to upskill your workforce for tomorrow's demands.",
    image: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=800&q=80",
    accent: "from-emerald-500 to-teal-500",
    bg: "bg-emerald-50 dark:bg-emerald-900/20",
    iconColor: "text-emerald-600 dark:text-emerald-400",
  },
  {
    icon: FaDesktop,
    title: "Digital Skills",
    desc: "Equip your team with future-ready skills, tools, and technologies to stay ahead of the curve.",
    image: null,
    accent: "from-orange-400 to-rose-500",
    bg: "bg-orange-50 dark:bg-orange-900/20",
    iconColor: "text-orange-500 dark:text-orange-400",
  },
  {
    icon: FaBuilding,
    title: "Organization Capacity",
    desc: "Building long-term business sustainability systems and governance frameworks for lasting impact.",
    image: null,
    accent: "from-cyan-500 to-blue-500",
    bg: "bg-cyan-50 dark:bg-cyan-900/20",
    iconColor: "text-cyan-600 dark:text-cyan-400",
  },
];

const stats = [
  { value: "500+", label: "Projects Delivered" },
  { value: "120%", label: "Efficiency Growth" },
  { value: "50K+", label: "Professionals Trained" },
];

const whyUs = [
  "Proven methodologies from global consultants",
  "Customized solutions for every organization",
  "End-to-end implementation support",
  "Measurable ROI from day one",
];

/* ── Scroll reveal ── */
function useReveal(threshold = 0.1) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) { setVisible(true); obs.disconnect(); } },
      { threshold }
    );
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);
  return [ref, visible];
}

/* ── Service Card ── */
function ServiceCard({ s, index, visible }) {
  const Icon = s.icon;
  return (
    
    <div
      className={`group relative bg-white dark:bg-gray-800 rounded-3xl border border-gray-100 dark:border-gray-700
                  shadow-sm hover:shadow-2xl hover:-translate-y-2 overflow-hidden
                  transition-all duration-500
                  ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
      style={{ transitionDelay: `${index * 100}ms` }}
    >
      {/* Top accent bar */}
      <div className={`absolute top-0 left-0 right-0 h-1 bg-gradient-to-r ${s.accent} scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left`} />
      {/* Corner glow */}
      <div className={`absolute -top-8 -right-8 w-24 h-24 rounded-full bg-gradient-to-br ${s.accent} opacity-10 group-hover:opacity-20 transition-opacity duration-300`} />

      <div className="p-7">
        <div className={`w-12 h-12 rounded-2xl ${s.bg} flex items-center justify-center mb-5 transition-transform duration-300 group-hover:scale-110`}>
          <Icon className={`text-xl ${s.iconColor}`} />
        </div>
        <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors duration-300">
          {s.title}
        </h3>
        <p className="text-gray-500 dark:text-gray-400 text-sm leading-relaxed">
          {s.desc}
        </p>
      </div>

      {s.image && (
        <div className="overflow-hidden h-44">
          <img src={s.image} alt={s.title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
        </div>
      )}

      {/* Learn more */}
      <div className="px-7 py-4 border-t border-gray-50 dark:border-gray-700 flex items-center gap-1.5 text-sm font-bold text-blue-600 dark:text-blue-400 opacity-0 group-hover:opacity-100 transition-all duration-300 -translate-x-2 group-hover:translate-x-0">
        Learn more <FaArrowRight className="text-xs" />
      </div>
    </div>
  );
}

/* ── Main Page ── */
export default function Consultancy() {
  const [email, setEmail]       = useState("");
  const [sent, setSent]         = useState(false);
  const [heroRef,  heroVis]     = useReveal(0.05);
  const [servRef,  servVis]     = useReveal(0.05);
  const [statRef,  statVis]     = useReveal(0.1);
  const [ctaRef,   ctaVis]      = useReveal(0.1);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email) return;
    setSent(true);
    setEmail("");
    setTimeout(() => setSent(false), 4000);
  };

  return (
      <>
      <Navbar/>
    <div className="bg-white dark:bg-gray-900 min-h-screen transition-colors duration-300">

      {/* ══ HERO ══ */}
      <section
        ref={heroRef}
        className="relative overflow-hidden pt-32 pb-24 px-4 sm:px-6 lg:px-16
                   bg-gradient-to-br from-blue-50 via-white to-indigo-50
                   dark:from-gray-800 dark:via-gray-900 dark:to-gray-800 transition-colors duration-300"
      >
        <div className="pointer-events-none absolute -top-32 -right-32 w-[500px] h-[500px] rounded-full bg-blue-200/40 dark:bg-blue-900/20 blur-3xl" />
        <div className="pointer-events-none absolute bottom-0 -left-20 w-80 h-80 rounded-full bg-indigo-200/30 dark:bg-indigo-900/10 blur-3xl" />

        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-center">

          {/* Left */}
          <div className={`transition-all duration-700 ${heroVis ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
            <div className="inline-flex items-center gap-2 bg-blue-100 dark:bg-blue-900/40 border border-blue-200 dark:border-blue-700 rounded-full px-4 py-1.5 mb-6">
              <span className="w-1.5 h-1.5 rounded-full bg-blue-500 animate-pulse" />
              <span className="text-xs font-bold tracking-widest uppercase text-blue-600 dark:text-blue-400">Expert Advisory</span>
            </div>

            <h1 className="text-5xl sm:text-6xl font-extrabold leading-[1.05] text-gray-900 dark:text-white mb-6">
              Strategic Scaling<br />Through{" "}
              <span className="relative inline-block text-blue-600 dark:text-blue-400">
                Tech Excellence.
                <svg className="absolute -bottom-1 left-0 w-full" viewBox="0 0 400 10" xmlns="http://www.w3.org/2000/svg">
                  <path d="M0 8 Q200 0 400 8" stroke="#3b82f6" strokeWidth="3" fill="none" strokeLinecap="round" />
                </svg>
              </span>
            </h1>

            <p className="text-gray-500 dark:text-gray-400 text-lg leading-relaxed mb-8 max-w-lg">
              We partner with organizations to bridge the gap between human potential and technological advancement.
            </p>

            {/* Why us checklist */}
            <div className="space-y-3 mb-10">
              {whyUs.map((item, i) => (
                <div key={i} className="flex items-center gap-3">
                  <div className="w-5 h-5 rounded-full bg-blue-100 dark:bg-blue-900/40 flex items-center justify-center shrink-0">
                    <FaCheckCircle className="text-blue-500 text-xs" />
                  </div>
                  <p className="text-sm text-gray-600 dark:text-gray-400">{item}</p>
                </div>
              ))}
            </div>

            <div className="flex flex-wrap gap-4">
              <NavLink to="/contact">
                <button className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-700 active:scale-95 text-white px-7 py-3.5 rounded-xl font-semibold shadow-lg shadow-blue-500/30 transition-all duration-200">
                  Request Consultation <FaArrowRight className="text-sm" />
                </button>
              </NavLink>
              <button className="inline-flex items-center gap-2 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 hover:border-blue-500 hover:text-blue-600 dark:hover:text-blue-400 px-7 py-3.5 rounded-xl font-semibold transition-all duration-200">
                Our Methodology
              </button>
            </div>
          </div>

          {/* Right — Image */}
          <div className={`relative transition-all duration-700 delay-200 ${heroVis ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}>
            <div className="rounded-3xl overflow-hidden ring-1 ring-black/5 dark:ring-white/10 shadow-2xl">
              <img
                src="https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=800&q=80"
                className="w-full h-[420px] object-cover"
                alt="Consultancy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent rounded-3xl" />
            </div>

            {/* Floating quote card */}
            <div className="absolute -bottom-6 left-6 right-6 bg-white dark:bg-gray-800 rounded-2xl p-5 shadow-2xl border border-gray-100 dark:border-gray-700">
              <FaQuoteLeft className="text-blue-500 text-lg mb-2" />
              <p className="text-sm text-gray-600 dark:text-gray-300 italic leading-relaxed">
                "Yool transformed our entire digital infrastructure in under 3 months."
              </p>
              <div className="flex items-center gap-2 mt-3">
                <div className="w-7 h-7 rounded-full bg-blue-100 dark:bg-blue-900/40 flex items-center justify-center">
                  <FaUsers className="text-blue-500 text-xs" />
                </div>
                <p className="text-xs font-bold text-gray-900 dark:text-white">CEO, TechBridge Africa</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ══ SERVICES ══ */}
      <section ref={servRef} className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
        <div className={`text-center mb-14 transition-all duration-700 ${servVis ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}`}>
          <div className="inline-flex items-center gap-2 bg-blue-50 dark:bg-blue-900/30 border border-blue-200 dark:border-blue-700 rounded-full px-4 py-1.5 mb-5">
            <span className="w-1.5 h-1.5 rounded-full bg-blue-500 animate-pulse" />
            <span className="text-xs font-bold tracking-widest uppercase text-blue-600 dark:text-blue-400">What We Offer</span>
          </div>
          <h2 className="text-4xl sm:text-5xl font-extrabold text-gray-900 dark:text-white">
            Our Specialized{" "}
            <span className="text-blue-600 dark:text-blue-400">Services</span>
          </h2>
          <p className="text-gray-500 dark:text-gray-400 mt-4 max-w-md mx-auto">
            Tailored consulting solutions built around your organization's unique needs and goals.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((s, i) => (
            <ServiceCard key={i} s={s} index={i} visible={servVis} />
          ))}
        </div>
      </section>

      {/* ══ STATS ══ */}
      <section ref={statRef} className="px-4 sm:px-6 lg:px-8 pb-24">
        <div className={`max-w-5xl mx-auto transition-all duration-700 ${statVis ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
          <div className="relative overflow-hidden bg-gradient-to-br from-[#021a35] to-[#0a3060] dark:from-gray-800 dark:to-gray-750 rounded-3xl p-10 sm:p-14">
            <div className="absolute inset-0 pointer-events-none opacity-10" style={{ backgroundImage: "radial-gradient(circle, white 1px, transparent 1px)", backgroundSize: "28px 28px" }} />
            <div className="absolute -top-16 -left-16 w-64 h-64 rounded-full bg-blue-500/20 blur-3xl pointer-events-none" />
            <div className="absolute -bottom-16 -right-16 w-64 h-64 rounded-full bg-indigo-500/20 blur-3xl pointer-events-none" />

            <p className="text-center text-white/50 text-xs font-bold uppercase tracking-widest mb-10">Results That Speak</p>

            <div className="grid grid-cols-3 gap-6 text-center">
              {stats.map(({ value, label }, i) => (
                <div
                  key={i}
                  className={`transition-all duration-700 ${statVis ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}`}
                  style={{ transitionDelay: `${i * 150}ms` }}
                >
                  <h2 className="text-4xl sm:text-5xl font-extrabold text-white mb-2">{value}</h2>
                  <p className="text-white/50 text-sm">{label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ══ CTA ══ */}
      <section ref={ctaRef} className={`px-4 sm:px-6 lg:px-8 pb-24 transition-all duration-700 ${ctaVis ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
        <div className="max-w-7xl mx-auto relative overflow-hidden bg-gradient-to-br from-blue-600 to-indigo-700 rounded-3xl py-20 px-8 sm:px-14 text-center">
          <div className="absolute inset-0 pointer-events-none opacity-10" style={{ backgroundImage: "radial-gradient(circle, white 1px, transparent 1px)", backgroundSize: "28px 28px" }} />
          <div className="absolute -top-12 -left-12 w-56 h-56 rounded-full bg-white/10 blur-3xl pointer-events-none" />
          <div className="absolute -bottom-12 -right-12 w-56 h-56 rounded-full bg-indigo-400/20 blur-3xl pointer-events-none" />

          <div className="relative z-10">
            <div className="inline-flex items-center gap-2 bg-white/20 border border-white/30 rounded-full px-4 py-1.5 mb-6">
              <span className="text-xs font-bold tracking-widest uppercase text-white/80">Elevate Your Business</span>
            </div>
            <h2 className="text-3xl sm:text-5xl font-extrabold text-white mb-5">
              Ready to transform<br />your organization?
            </h2>
            <p className="text-white/70 max-w-lg mx-auto text-base leading-relaxed mb-10">
              Enter your business email and one of our senior consultants will reach out within 24 hours.
            </p>

            {sent ? (
              <div className="inline-flex items-center gap-2 bg-white/20 border border-white/30 rounded-full px-6 py-3 text-white font-semibold">
                <FaCheckCircle className="text-green-300" /> We'll be in touch soon!
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3 justify-center max-w-md mx-auto">
                <input
                  type="email"
                  required
                  value={email}
                  onChange={e => setEmail(e.target.value)}
                  placeholder="Enter your business email"
                  className="flex-1 px-5 py-3.5 rounded-xl text-sm bg-white/10 backdrop-blur-sm border border-white/30 text-white placeholder:text-white/50 outline-none focus:border-white/60 focus:ring-2 focus:ring-white/20 transition-all duration-200"
                />
                <button
                  type="submit"
                  className="inline-flex items-center justify-center gap-2 bg-white text-blue-700 hover:bg-blue-50 active:scale-95 px-7 py-3.5 rounded-xl font-bold text-sm transition-all duration-200 shadow-lg shadow-blue-900/30 whitespace-nowrap"
                >
                  Get Started <FaArrowRight className="text-xs" />
                </button>
              </form>
            )}
          </div>
        </div>
      </section>

    </div>

  
    <Footer/>
    </>
  );
}