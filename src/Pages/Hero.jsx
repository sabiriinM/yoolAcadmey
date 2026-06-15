import React, { useEffect, useRef } from "react";
import { FaCode, FaGraduationCap, FaStar } from "react-icons/fa";
import { NavLink } from "react-router-dom";
import Stats from "../components/Stats";
import Features from "../components/Features";
import Testimonial from "../components/Testimonials";
import CampusSection from "../components/CampusSection";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

export default function Home() {
  const heroRef = useRef(null);

  /* ── Parallax subtle effect on scroll ── */
  useEffect(() => {
    const onScroll = () => {
      if (!heroRef.current) return;
      const y = window.scrollY;
      heroRef.current.style.transform = `translateY(${y * 0.12}px)`;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
  
    <>
      <Navbar />
      {/* ══════════════════════════════════════
          HERO SECTION
      ══════════════════════════════════════ */}
      <section className="relative min-h-screen flex items-center overflow-hidden bg-white dark:bg-gray-900 transition-colors duration-300">

        {/* Decorative blobs */}
        <div className="pointer-events-none absolute inset-0 overflow-hidden">
          <div className="absolute -top-32 -left-32 w-120 h-120 rounded-full bg-blue-100 dark:bg-blue-900/30 blur-3xl opacity-60" />
          <div className="absolute bottom-0 right-0 w-90 h-90 rounded-full bg-indigo-100 dark:bg-indigo-900/20 blur-3xl opacity-50" />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 lg:py-32 grid lg:grid-cols-2 gap-12 lg:gap-20 items-center w-full">

          {/* ── Left Column ── */}
          <div className="animate-fade-in-up text-center lg:text-left">

            {/* Badge */}
            <div className="inline-flex items-center gap-2 bg-blue-50 dark:bg-blue-900/40 border border-blue-200 dark:border-blue-700 rounded-full px-4 py-1.5 mb-6">
              <FaStar className="text-primary text-xs" />
              <span className="text-xs font-semibold font-display tracking-widest text-primary dark:text-primary-400 uppercase">
                Elevating Tech Excellence
              </span>
            </div>

            {/* Heading */}
            <h1 className="text-4xl sm:text-4xl lg:text-5xl font-extrabold font-display leading-tight mb-6 text-gray-900 dark:text-white">
              Learn Skills That{" "}
              <span className="relative inline-block">
                <span className="text-primary dark:text-primary-400 ">Build</span>
                {/* Underline decoration */}
                <svg
                  className="absolute -bottom-1 left-0 w-full"
                  viewBox="0 0 200 8"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M0 6 Q100 0 200 6"
                    stroke="#1D96FF"
                    strokeWidth="3"
                    fill="none"
                    strokeLinecap="round"
                  />
                </svg>
              </span>{" "}
              Your Future
            </h1>

            <p className="text-gray-500 dark:text-gray-400 sm:text-lg leading-relaxed mb-10 max-w-lg mx-auto lg:mx-0 font-display">
              Master the most in-demand technologies with industry experts.
              Join Africa's premier digital academy and transform your career
              path today.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <NavLink to="/courses">
                <button className="w-full sm:w-auto bg-primary hover:bg-primary/90 active:scale-95 transition-all duration-200 text-white px-8 py-3.5 rounded-xl font-semibold font-display shadow-lg shadow-primary/30 hover:shadow-primary/50">
                  Explore Courses
                </button>
              </NavLink>
              <NavLink to="/contact">
                <button className="w-full sm:w-auto bg-gray-100 dark:bg-gray-700 dark:text-white text-gray-800 hover:bg-gray-200 dark:hover:bg-gray-600 active:scale-95 transition-all duration-200 px-8 py-3.5 rounded-xl font-semibold">
                  Contact Us
                </button>
              </NavLink>
            </div>

            {/* Social proof strip */}
            <div className="mt-10 flex items-center gap-4 justify-center lg:justify-start">
              <div className="flex -space-x-2">
                {["https://i.pravatar.cc/40?img=1","https://i.pravatar.cc/40?img=5","https://i.pravatar.cc/40?img=9","https://i.pravatar.cc/40?img=12"].map((src, i) => (
                  <img
                    key={i}
                    src={src}
                    alt=""
                    className="w-9 h-9 rounded-full border-2 border-white dark:border-gray-900 object-cover"
                  />
                ))}
              </div>
              <p className="text-sm text-gray-500 dark:text-gray-400">
                <span className="font-bold font-display text-gray-800 dark:text-white">2,400+</span> students enrolled
              </p>
            </div>
          </div>

          {/* ── Right Column ── */}
          <div ref={heroRef} className="relative will-change-transform">

            {/* Floating icons */}
            <div className="absolute -top-4 right-6 z-10 w-14 h-14 rounded-2xl bg-primary text-white flex items-center justify-center shadow-lg shadow-primary/40 animate-float">
              <FaCode className="text-xl" />
            </div>
            {/* <div className="absolute bottom-16 -left-4 z-10 w-12 h-12 rounded-2xl bg-indigo-500 text-white flex items-center justify-center shadow-lg shadow-indigo-500/40 animate-float-delayed">
              <FaGraduationCap className="text-xl" />
            </div> */}

            {/* Image frame */}
            <div className="relative rounded-3xl overflow-hidden ring-1 ring-black/5 dark:ring-white/10 shadow-2xl">
              <img
                src="https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=800&q=80"
                alt="Students learning"
                className="w-full h-105 sm:h-120 object-cover"
              />
              {/* Gradient overlay */}
              <div className="absolute inset-0 bg-linear-to-t from-black/40 via-transparent to-transparent" />
            </div>

            {/* Stats card — bottom left */}
            <div className="absolute left-4 bottom-6 z-10 bg-white dark:bg-gray-800 shadow-2xl rounded-2xl px-5 py-4 flex items-center gap-4 border border-gray-100 dark:border-gray-700 animate-float-delayed">
              <div className="w-10 h-10 rounded-full bg-blue-50 dark:bg-blue-900/40 flex items-center justify-center">
                <FaGraduationCap className="text-primary dark:text-blue-400 text-lg" />
              </div>
              <div>
                <p className="text-2xl font-extrabold text-primary dark:text-blue-400 leading-none">
                  98%
                </p>
                <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">
                  Placement Rate
                </p>
              </div>
            </div>

            {/* Rating card — top right inside */}
            <div className="absolute right-4 bottom-6 z-10 bg-white dark:bg-gray-800 shadow-2xl rounded-2xl px-4 py-3 flex items-center gap-2 border border-gray-100 dark:border-gray-700">
              <div className="flex gap-0.5">
                {[1,2,3,4,5].map(i => (
                  <FaStar key={i} className="text-yellow-400 text-xs" />
                ))}
              </div>
              <p className="text-sm font-bold text-gray-800 dark:text-white">4.9</p>
              <p className="text-xs text-gray-400">(800+)</p>
            </div>

          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════
          REST OF PAGE
      ══════════════════════════════════════ */}
      <Stats />
      <Features />
      <Testimonial />
      <CampusSection />

      {/* ── Keyframe animations (injected once) ── */}
      <style>{`
        @keyframes fade-in-up {
          from { opacity: 0; transform: translateY(28px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        @keyframes float {
          0%, 100% { transform: translateY(0px);  }
          50%       { transform: translateY(-8px); }
        }
        .animate-fade-in-up {
          animation: fade-in-up 0.7s ease both;
        }
        .animate-float {
          animation: float 3.5s ease-in-out infinite;
        }
        .animate-float-delayed {
          animation: float 3.5s ease-in-out 1.2s infinite;
        }
      `}</style>

      <Footer/>
    </>
  );
}