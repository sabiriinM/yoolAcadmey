import { useEffect, useRef, useState } from "react";
import { NavLink } from "react-router-dom";
import {
  FaGraduationCap, FaUsers, FaRocket, FaBriefcase,
  FaCertificate, FaLaptopCode, FaCheckCircle, FaArrowRight,
} from "react-icons/fa";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

/* ── Data ── */
const features = [
  { icon: FaGraduationCap, title: "Practical Learning",     desc: "Dive deep into hands-on labs and real-world simulations.",           color: "from-blue-500 to-indigo-500",   bg: "bg-blue-50 dark:bg-blue-900/20",   text: "text-blue-600 dark:text-blue-400" },
  { icon: FaUsers,         title: "Expert Trainers",        desc: "Learn from seasoned architects and industry experts.",                color: "from-violet-500 to-purple-600", bg: "bg-violet-50 dark:bg-violet-900/20", text: "text-violet-600 dark:text-violet-400" },
  { icon: FaRocket,        title: "Real Projects",          desc: "Build professional portfolio projects with real clients.",            color: "from-orange-400 to-rose-500",   bg: "bg-orange-50 dark:bg-orange-900/20", text: "text-orange-500 dark:text-orange-400" },
  { icon: FaBriefcase,     title: "Career-Focused Skills",  desc: "Gain practical skills demanded by employers worldwide.",              color: "from-emerald-500 to-teal-500",  bg: "bg-emerald-50 dark:bg-emerald-900/20", text: "text-emerald-600 dark:text-emerald-400" },
  { icon: FaCertificate,   title: "Certification",          desc: "Receive globally recognized certifications upon completion.",         color: "from-yellow-400 to-amber-500",  bg: "bg-yellow-50 dark:bg-yellow-900/20", text: "text-yellow-600 dark:text-yellow-500" },
  { icon: FaLaptopCode,    title: "Tech-Driven Education",  desc: "Modern infrastructure and tools for digital learning.",              color: "from-cyan-500 to-blue-500",     bg: "bg-cyan-50 dark:bg-cyan-900/20",   text: "text-cyan-600 dark:text-cyan-400" },
];

const values = [
  { title: "Excellence In Execution", desc: "Delivering perfection in every project and learning outcome." },
  { title: "Continuous Innovation",   desc: "Constant improvement, creativity, and adaptation to change." },
  { title: "Student Success First",   desc: "The growth and success of every learner is our top priority." },
];

/* ── Scroll-reveal hook ── */
function useReveal(threshold = 0.15) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) { setVisible(true); observer.disconnect(); } },
      { threshold }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [threshold]);
  return [ref, visible];
}

/* ── Feature Card ── */
function FeatureCard({ item, visible, index }) {
  const Icon = item.icon;
  return (
    <div
      className={`group relative bg-white dark:bg-gray-900 p-8 rounded-3xl border border-gray-100 dark:border-gray-700
                  shadow-sm hover:shadow-2xl hover:-translate-y-2 overflow-hidden transition-all duration-500
                  ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
      style={{ transitionDelay: `${index * 100}ms` }}
    >
      {/* Top accent */}
      <div className={`absolute top-0 left-0 right-0 h-1 bg-linear-to-r ${item.color} scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left rounded-t-3xl`} />
      {/* Corner glow */}
      <div className={`absolute -top-6 -right-6 w-20 h-20 rounded-full bg-linear-to-br ${item.color} opacity-10 group-hover:opacity-20 transition-opacity duration-300`} />

      <div className={`w-12 h-12 rounded-2xl ${item.bg} flex items-center justify-center mb-5 transition-transform duration-300 group-hover:scale-110`}>
        <Icon className={`text-xl ${item.text}`} />
      </div>
      <h3 className="font-bold text-lg text-gray-900 dark:text-white mb-2 group-hover:text-primary dark:group-hover:text-primary/80 font-display transition-colors duration-300">{item.title}</h3>
      <p className="text-gray-500 dark:text-gray-400 text-sm leading-relaxed">{item.desc}</p>
    </div>
  );
}

export default function AboutContent() {
  const [heroRef,   heroVisible]   = useReveal(0.1);
  const [mvRef,     mvVisible]     = useReveal(0.15);
  const [featRef,   featVisible]   = useReveal(0.1);
  const [valRef,    valVisible]    = useReveal(0.15);

  return (
    <>
    <Navbar/>
    <div className="bg-white dark:bg-gray-900 transition-colors duration-300">

      {/* ══════════════ HERO ══════════════ */}
      <section
        ref={heroRef}
        className="relative overflow-hidden bg-linear-to-br from-blue-50 via-white to-indigo-50 dark:from-gray-800 dark:via-gray-900 dark:to-gray-800 pt-32 pb-20 px-4 sm:px-6 lg:px-20 transition-colors duration-300"
      >
        {/* Decorative blob */}
        <div className="pointer-events-none absolute -top-24 -right-24 w-96 h-96 rounded-full bg-blue-100 dark:bg-blue-900/20 blur-3xl opacity-60" />

        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-12 items-center">
          {/* Left */}
          <div className={`transition-all duration-700 ${heroVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
            <div className="inline-flex items-center gap-2 bg-blue-100 dark:bg-blue-900/40 border border-blue-200 dark:border-primary rounded-full px-4 py-1.5 mb-6">
              <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
              <span className="text-xs font-bold tracking-widest uppercase text-primary dark:text-primary font-display">About Our Academy</span>
            </div>

            <h1 className="text-4xl sm:text-5xl font-extrabold leading-tight text-gray-900 dark:text-white mb-6">
              Redefining<br />
              <span className="text-primary dark:text-primary font-display">Tech Education.</span>
            </h1>

            <p className="text-gray-500 dark:text-gray-400 text-lg leading-relaxed mb-10 max-w-lg">
              Yool Academy is a premier institution at the intersection of innovation and education — shaping the next generation of Africa's tech leaders.
            </p>

            <div className="flex flex-wrap gap-4">
              <NavLink to="/courses">
                <button className="inline-flex items-center gap-2 bg-primary font-display hover:bg-primary/90 active:scale-95 text-white px-7 py-3.5 rounded-xl font-semibold shadow-lg shadow-blue-500/30 transition-all duration-200">
                  Explore Curriculum <FaArrowRight className="text-sm" />
                </button>
              </NavLink>
              <button className="inline-flex items-center gap-2 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 hover:border-primary hover:text-primary dark:hover:text-primary px-7 py-3.5 rounded-xl font-semibold transition-all duration-200">
                Our Story
              </button>
            </div>
          </div>

          {/* Right — Image */}
          <div className={`relative transition-all duration-700 delay-200 ${heroVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}>
            <div className="rounded-3xl overflow-hidden ring-1 ring-black/5 dark:ring-white/10 shadow-2xl">
              <img
                src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=800&q=80"
                alt="Students collaborating"
                className="w-full h-95 object-cover"
              />
              <div className="absolute inset-0 bg-linear-to-t from-black/30 via-transparent to-transparent rounded-3xl" />
            </div>

            {/* Stat card */}
            <div className="absolute bottom-5 left-5 bg-white dark:bg-gray-800 shadow-2xl rounded-2xl px-5 py-4 flex items-center gap-4 border border-gray-100 dark:border-gray-700">
              <div className="w-10 h-10 rounded-full bg-blue-50 dark:bg-blue-900/40 flex items-center justify-center">
                <FaGraduationCap className="text-primary dark:text-primary/80 text-lg" />
              </div>
              <div>
                <p className="text-2xl font-extrabold font-display text-primary dark:text-primary/80 leading-none">500+</p>
                <p className="text-xs text-gray-500 font-display dark:text-gray-400 mt-0.5">Graduates</p>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* ══════════════ MISSION + VISION ══════════════ */}
      <section
        ref={mvRef}
        className="py-24 px-4 sm:px-6 lg:px-20 font-display bg-white dark:bg-gray-900 transition-colors duration-300"
      >
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-start">
          {/* Mission */}
          <div className={`transition-all duration-700 ${mvVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
            <div className="inline-flex items-center gap-2 bg-blue-50 dark:bg-blue-900/30 border border-blue-200 dark:border-blue-700 rounded-full px-4 py-1.5 mb-6">
              <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
              <span className="text-xs font-bold tracking-widest uppercase text-primary dark:text-primary/80">Our Mission</span>
            </div>
            <h2 className="text-4xl font-extrabold text-gray-900 dark:text-white mb-4">Bridging Learning & Technology</h2>
            <p className="text-gray-500 dark:text-gray-400 leading-relaxed">
              To bridge the gap between traditional learning and modern technology — equipping students with the skills, mindset, and confidence to thrive in a digital world.
            </p>
          </div>

          {/* Vision */}
          <div className={`transition-all duration-700 delay-150 ${mvVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
            <div className="inline-flex items-center gap-2 bg-blue-50 dark:bg-blue-900/30 border border-blue-200 dark:border-blue-700 rounded-full px-4 py-1.5 mb-6">
              <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
              <span className="text-xs font-bold font-display tracking-widest uppercase text-primary dark:text-primary/80">Our Vision</span>
            </div>
            <h2 className="text-4xl font-extrabold text-gray-900 dark:text-white mb-4">A Global Benchmark</h2>
            <p className="text-gray-500 dark:text-gray-400 leading-relaxed">
              To become a global benchmark for technical excellence — recognized as Africa's leading academy producing world-class engineers, designers, and innovators.
            </p>
          </div>

        </div>

      </section>

      {/* ══════════════ FEATURES ══════════════ */}
      <section
        ref={featRef}
        className="bg-gray-50 dark:bg-gray-800 py-24 px-4 sm:px-6 lg:px-20 transition-colors duration-300"
      >
        <div className="max-w-7xl mx-auto">
          <div className={`text-center mb-14 transition-all duration-700 ${featVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}`}>
            <div className="inline-flex items-center gap-2 bg-blue-50 dark:bg-blue-900/30 border border-blue-200 dark:border-blue-700 rounded-full px-4 py-1.5 mb-5">
              <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
              <span className="text-xs font-bold tracking-widest uppercase text-primary dark:text-primary/80">Why Yool Academy</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 dark:text-white">
              Education Designed for the{" "}
              <span className="text-primary dark:text-primary/80">Future</span>
            </h2>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((item, i) => (
              <FeatureCard key={i} item={item} visible={featVisible} index={i} />
            ))}
          </div>

        </div>

      </section>

      {/* ══════════════ CORE VALUES ══════════════ */}
      <section
        ref={valRef}
        className="py-24 px-4 sm:px-6 lg:px-20 bg-white dark:bg-gray-900 transition-colors duration-300"
      >
        <div className={`max-w-7xl mx-auto transition-all duration-700 ${valVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
          <div className="relative overflow-hidden bg-linear-to-br from-[#021a35] to-[#0a3060] dark:from-gray-800 dark:to-gray-750 rounded-4xl p-10 sm:p-14">

            {/* Background dots */}
            <div className="absolute inset-0 pointer-events-none opacity-10"
              style={{ backgroundImage: "radial-gradient(circle, white 1px, transparent 1px)", backgroundSize: "28px 28px" }} />
            <div className="absolute -top-16 -left-16 w-64 h-64 rounded-full bg-primary/20 blur-3xl pointer-events-none" />
            <div className="absolute -bottom-16 -right-16 w-64 h-64 rounded-full bg-primary/20 blur-3xl pointer-events-none" />

            <div className="relative z-10 grid lg:grid-cols-2 gap-12 items-center">
              {/* Values list */}
              <div>
                <div className="inline-flex items-center gap-2 bg-white/10 border border-white/20 rounded-full px-4 py-1.5 mb-7">
                  <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
                  <span className="text-xs font-bold tracking-widest uppercase text-white/70">Core Values</span>
                </div>
                <h2 className="text-white text-4xl sm:text-5xl font-extrabold mb-10 leading-tight">
                  What We<br />Stand For
                </h2>

                <div className="space-y-7">
                  {values.map((v, i) => (
                    <div
                      key={i}
                      className={`flex gap-4 transition-all duration-700 ${valVisible ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-6"}`}
                      style={{ transitionDelay: `${200 + i * 120}ms` }}
                    >
                      <div className="w-8 h-8 rounded-full bg-primary/30 border border-primary/40 flex items-center justify-center shrink-0 mt-0.5">
                        <FaCheckCircle className="text-primary text-sm" />
                      </div>
                      <div>
                        <h3 className="font-bold font-display text-base mb-1">{v.title}</h3>
                        <p className="text-gray-400 text-sm leading-relaxed">{v.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Image */}
              <div className={`transition-all duration-700 delay-300 ${valVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
                <div className="rounded-3xl overflow-hidden ring-1 ring-white/10 shadow-2xl">
                  <img
                    src="https://images.unsplash.com/photo-1517048676732-d65bc937f952?auto=format&fit=crop&w=800&q=80"
                    alt="Team meeting"
                    className="h-90 w-full object-cover"
                  />

                </div>

              </div>

            </div>



          </div>


        </div>

      </section>


    </div>
    <Footer/>
  </>

  );
}