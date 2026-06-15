import { useState, useEffect, useRef } from "react";
import { FaTimes, FaChevronLeft, FaChevronRight, FaExpand, FaArrowRight } from "react-icons/fa";
import { NavLink } from "react-router-dom";
import Footer from "../components/Footer";
import Navbar from "../components/Navbar";

const CATEGORIES = ["All Moments", "Computer Labs", "Creative Workspaces", "Presentations", "Students"];

const galleryImages = [
  { src: "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=800&q=80", cat: "Creative Workspaces", label: "Main Campus Hall" },
  { src: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=800&q=80", cat: "Students",            label: "Team Collaboration" },
  { src: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=800&q=80", cat: "Computer Labs",       label: "Tech Lab Session" },
  { src: "https://images.unsplash.com/photo-1524178232363-1fb2b075b655?auto=format&fit=crop&w=800&q=80", cat: "Presentations",       label: "Student Presentation" },
  { src: "https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&w=800&q=80", cat: "Students",            label: "Group Learning" },
  { src: "https://images.unsplash.com/photo-1517048676732-d65bc937f952?auto=format&fit=crop&w=800&q=80", cat: "Presentations",       label: "Workshop Session" },
  { src: "https://images.unsplash.com/photo-1593642632559-0c6d3fc62b89?auto=format&fit=crop&w=800&q=80", cat: "Computer Labs",       label: "Coding Bootcamp" },
  { src: "https://images.unsplash.com/photo-1573164713988-8665fc963095?auto=format&fit=crop&w=800&q=80", cat: "Students",            label: "Graduation Day" },
  { src: "https://images.unsplash.com/photo-1560472354-b33ff0c44a43?auto=format&fit=crop&w=800&q=80", cat: "Creative Workspaces",   label: "Design Studio" },
];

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

function Lightbox({ images, index, onClose, onPrev, onNext }) {
  useEffect(() => {
    const handler = (e) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowLeft") onPrev();
      if (e.key === "ArrowRight") onNext();
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [onClose, onPrev, onNext]);

  const img = images[index];
  return (
    <div className="fixed inset-0 z-50 bg-black/90 backdrop-blur-sm flex items-center justify-center p-4" onClick={onClose}>
      <button onClick={onClose} className="absolute top-5 right-5 w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white transition-colors">
        <FaTimes />
      </button>
      <div className="absolute top-5 left-1/2 -translate-x-1/2 text-white/60 text-sm font-medium">
        {index + 1} / {images.length}
      </div>
      <button onClick={(e) => { e.stopPropagation(); onPrev(); }} className="absolute left-4 sm:left-8 w-11 h-11 rounded-full bg-white/10 hover:bg-white/25 flex items-center justify-center text-white transition-colors">
        <FaChevronLeft />
      </button>
      <div className="relative max-w-5xl w-full" onClick={(e) => e.stopPropagation()}>
        <img src={img.src} alt={img.label} className="w-full max-h-[80vh] object-contain rounded-2xl" />
        <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent rounded-b-2xl px-6 py-5">
          <p className="text-white font-bold text-lg">{img.label}</p>
          <p className="text-white/60 text-sm">{img.cat}</p>
        </div>
      </div>
      <button onClick={(e) => { e.stopPropagation(); onNext(); }} className="absolute right-4 sm:right-8 w-11 h-11 rounded-full bg-white/10 hover:bg-white/25 flex items-center justify-center text-white transition-colors">
        <FaChevronRight />
      </button>
    </div>
  );
}

export default function Gallery() {
  const [activeTab, setActiveTab]     = useState("All Moments");
  const [lightboxIdx, setLightboxIdx] = useState(null);
  const [heroRef,  heroVis]  = useReveal(0.05);
  const [gridRef,  gridVis]  = useReveal(0.05);
  const [ctaRef,   ctaVis]   = useReveal(0.1);

  const filtered = activeTab === "All Moments"
    ? galleryImages
    : galleryImages.filter(img => img.cat === activeTab);

  const openLightbox  = (i) => setLightboxIdx(i);
  const closeLightbox = ()  => setLightboxIdx(null);
  const prevImage     = ()  => setLightboxIdx(i => (i - 1 + filtered.length) % filtered.length);
  const nextImage     = ()  => setLightboxIdx(i => (i + 1) % filtered.length);

  return (
    <>
    <Navbar/>
    <div className="bg-white dark:bg-gray-900 min-h-screen transition-colors duration-300">

      {/* HERO */}
      <section
        ref={heroRef}
        className="relative overflow-hidden pt-32 pb-20 px-4 sm:px-6 lg:px-16
                   bg-gradient-to-br from-gray-50 via-white to-blue-50
                   dark:from-gray-800 dark:via-gray-900 dark:to-gray-800 transition-colors duration-300"
      >
        <div className="pointer-events-none absolute -top-32 -right-32 w-[480px] h-[480px] rounded-full bg-blue-100/60 dark:bg-blue-900/20 blur-3xl" />
        <div className="pointer-events-none absolute bottom-0 left-0 w-72 h-72 rounded-full bg-indigo-100/40 dark:bg-indigo-900/10 blur-3xl" />

        <div className={`relative max-w-4xl transition-all duration-700 ${heroVis ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
          <div className="inline-flex items-center gap-2 bg-blue-100 dark:bg-blue-900/40 border border-blue-200 dark:border-blue-700 rounded-full px-4 py-1.5 mb-6">
            <span className="w-1.5 h-1.5 rounded-full bg-blue-500 animate-pulse" />
            <span className="text-xs font-bold tracking-widest uppercase text-blue-600 dark:text-blue-400">Visual Excellence</span>
          </div>

          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-extrabold leading-[1.05] text-gray-900 dark:text-white mb-6">
            Our Creative<br />
            <span className="relative inline-block text-blue-600 dark:text-blue-400">
              Ecosystem.
              <svg className="absolute -bottom-1 left-0 w-full" viewBox="0 0 300 10" xmlns="http://www.w3.org/2000/svg">
                <path d="M0 8 Q150 0 300 8" stroke="#3b82f6" strokeWidth="3" fill="none" strokeLinecap="round" />
              </svg>
            </span>
          </h1>

          <p className="text-gray-500 dark:text-gray-400 text-lg leading-relaxed max-w-2xl">
            Explore the heartbeat of Yool Academy. From our state-of-the-art computer labs to collaborative
            creative workspaces — witness the transformation of students into industry leaders.
          </p>

          <div className="flex flex-wrap gap-8 mt-10">
            {[["9+", "Gallery Photos"], ["5", "Campus Spaces"], ["500+", "Alumni Stories"]].map(([num, label]) => (
              <div key={label}>
                <p className="text-2xl font-extrabold text-blue-600 dark:text-blue-400">{num}</p>
                <p className="text-sm text-gray-500 dark:text-gray-400">{label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FILTER + GRID */}
      <section ref={gridRef} className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className={`flex flex-wrap gap-3 mb-10 transition-all duration-700 ${gridVis ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}`}>
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveTab(cat)}
              className={`px-5 py-2.5 rounded-full text-sm font-semibold transition-all duration-200 active:scale-95
                ${activeTab === cat
                  ? "bg-blue-600 text-white shadow-lg shadow-blue-500/30"
                  : "bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700"
                }`}
            >
              {cat}
            </button>
          ))}
          <span className="ml-auto self-center text-sm text-gray-400 dark:text-gray-500">
            {filtered.length} photo{filtered.length !== 1 ? "s" : ""}
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {filtered.map((img, i) => (
            <div
              key={i}
              onClick={() => openLightbox(i)}
              className={`group relative overflow-hidden rounded-3xl cursor-pointer
                          border border-gray-100 dark:border-gray-700 shadow-sm hover:shadow-2xl
                          transition-all duration-500 hover:-translate-y-1
                          ${gridVis ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}
                          ${i === 3 ? "lg:col-span-2" : ""}`}
              style={{ transitionDelay: `${i * 80}ms` }}
            >
              <img
                src={img.src}
                alt={img.label}
                className={`w-full object-cover transition-transform duration-700 group-hover:scale-110 ${i === 3 ? "h-72" : "h-64"}`}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              <div className="absolute top-4 right-4 w-9 h-9 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center text-white opacity-0 group-hover:opacity-100 transition-all duration-300 scale-75 group-hover:scale-100">
                <FaExpand className="text-xs" />
              </div>
              <div className="absolute top-4 left-4 bg-white/20 backdrop-blur-sm border border-white/30 rounded-full px-3 py-1 opacity-0 group-hover:opacity-100 transition-all duration-300">
                <span className="text-white text-xs font-semibold">{img.cat}</span>
              </div>
              <div className="absolute bottom-4 left-4 right-4 translate-y-3 group-hover:translate-y-0 transition-transform duration-300 opacity-0 group-hover:opacity-100">
                <p className="text-white font-bold text-base">{img.label}</p>
              </div>
            </div>
          ))}
        </div>

        {filtered.length === 0 && (
          <div className="flex flex-col items-center justify-center py-24 text-center">
            <p className="text-gray-400 text-lg">No photos in this category yet.</p>
          </div>
        )}
      </section>

      {/* CTA */}
      <section
        ref={ctaRef}
        className={`px-4 sm:px-6 lg:px-8 pb-20 transition-all duration-700 ${ctaVis ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
      >
        <div className="max-w-7xl mx-auto relative overflow-hidden bg-gradient-to-br from-blue-600 to-indigo-700 rounded-3xl py-20 px-8 sm:px-14 text-center">
          <div className="absolute inset-0 pointer-events-none opacity-10" style={{ backgroundImage: "radial-gradient(circle, white 1px, transparent 1px)", backgroundSize: "28px 28px" }} />
          <div className="absolute -top-12 -left-12 w-56 h-56 rounded-full bg-white/10 blur-3xl pointer-events-none" />
          <div className="absolute -bottom-12 -right-12 w-56 h-56 rounded-full bg-indigo-400/20 blur-3xl pointer-events-none" />
          <div className="relative z-10">
            <p className="text-white/60 text-xs font-bold uppercase tracking-widest mb-4">See It In Person</p>
            <h2 className="text-3xl sm:text-5xl font-extrabold text-white mb-5">Experience it firsthand.</h2>
            <p className="text-white/70 max-w-xl mx-auto text-base leading-relaxed mb-10">
              Schedule a campus tour to see our facilities and meet the innovators of tomorrow.
            </p>
            <NavLink to="/contact">
              <button className="inline-flex items-center gap-2 bg-white text-blue-700 hover:bg-blue-50 active:scale-95 px-10 py-4 rounded-full font-bold text-sm transition-all duration-200 shadow-lg shadow-blue-900/30">
                Book a Campus Tour <FaArrowRight className="text-xs" />
              </button>
            </NavLink>
          </div>
        </div>
      </section>

      {lightboxIdx !== null && (
        <Lightbox images={filtered} index={lightboxIdx} onClose={closeLightbox} onPrev={prevImage} onNext={nextImage} />
      )}
    </div>
    <Footer/>
    </>
  );
}