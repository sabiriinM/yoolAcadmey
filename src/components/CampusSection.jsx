import { useEffect, useRef, useState } from "react";
import { FaArrowRight, FaMapMarkerAlt, FaUsers, FaLaptop } from "react-icons/fa";
import { NavLink } from "react-router-dom";

const images = [
  {
    src: "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=800&q=80",
    alt: "Main Office",
    label: "Main Campus",
    icon: FaMapMarkerAlt,
    span: "lg:col-span-1 lg:row-span-2",
    height: "h-64 lg:h-full",
  },
  {
    src: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=800&q=80",
    alt: "Students Collaborating",
    label: "Collaborative Space",
    icon: FaUsers,
    span: "lg:col-span-1 lg:row-span-1",
    height: "h-52 lg:h-full",
  },
  {
    src: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=800&q=80",
    alt: "Workstation",
    label: "Tech Lab",
    icon: FaLaptop,
    span: "lg:col-span-1 lg:row-span-1",
    height: "h-52 lg:h-full",
  },
];

export default function CampusSection() {
  const sectionRef = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { setVisible(true); observer.disconnect(); } },
      { threshold: 0.15 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="py-24 bg-gray-50 dark:bg-gray-900 transition-colors duration-300"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6">

        {/* Header */}
        <div className={`text-center mb-14 transition-all duration-700 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}`}>
          <div className="inline-flex items-center gap-2 bg-blue-50 dark:bg-blue-900/30 border border-blue-200 dark:border-primary rounded-full px-4 py-1.5 mb-5">
            <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
            <span className="text-xs font-bold tracking-widest uppercase text-primary dark:text-primary font-display">
              Our Campus
            </span>
          </div>
          <h2 className="text-4xl sm:text-5xl font-extrabold text-gray-900 dark:text-white">
            Inside{" "}
            <span className="text-primary dark:text-blue-400">Yool Academy</span>
          </h2>
          <p className="mt-4 text-gray-500 dark:text-gray-400 max-w-md mx-auto">
            A world-class learning environment designed to inspire innovation and collaboration.
          </p>
        </div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 lg:h-130">

          {images.map((img, i) => (
            <div
              key={i}
              className={`group relative overflow-hidden rounded-2xl ${img.span} ${img.height}
                          transition-all duration-700
                          ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
              style={{ transitionDelay: `${i * 120}ms` }}
            >
              {/* Image */}
              <img
                src={img.src}
                alt={img.alt}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />

              {/* Overlay */}
              <div className="absolute inset-0 bg-linear-to-t from-black/70 via-black/10 to-transparent opacity-80 group-hover:opacity-90 transition-opacity duration-300" />

              {/* Label chip */}
              <div className="absolute top-4 left-4 flex items-center gap-1.5 bg-white/20 backdrop-blur-sm border border-white/30 rounded-full px-3 py-1">
                <img.icon className="text-white text-xs" />
                <span className="text-white text-xs font-semibold font-display">{img.label}</span>
              </div>

              {/* Bottom text */}
              <div className="absolute bottom-4 left-4 right-4 translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
                <p className="text-white font-bold font-display text-lg leading-tight">{img.alt}</p>
              </div>
            </div>
          ))}

          {/* CTA Card */}
          <div
            className={`lg:col-span-2 relative overflow-hidden rounded-2xl bg-linear-to-br from-primary to-indigo-700
                        flex flex-col items-center justify-center p-10 text-white text-center
                        transition-all duration-700 min-h-45
                        ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
            style={{ transitionDelay: "360ms" }}
          >
            {/* Background decoration */}
            <div className="absolute -top-10 -right-10 w-48 h-48 rounded-full bg-white/10 blur-2xl pointer-events-none" />
            <div className="absolute -bottom-10 -left-10 w-48 h-48 rounded-full bg-indigo-400/20 blur-2xl pointer-events-none" />
            <div
              className="absolute inset-0 opacity-10 pointer-events-none"
              style={{
                backgroundImage: "radial-gradient(circle, white 1px, transparent 1px)",
                backgroundSize: "24px 24px",
              }}
            />

            {/* Content */}
            <div className="relative z-10">
              <p className="text-white/70 text-sm font-semibold uppercase tracking-widest mb-3 font-display">
                Next Cohort Starting Soon
              </p>
              <h3 className="text-2xl sm:text-3xl font-extrabold mb-2 font-display">
                Ready to Start Your Journey?
              </h3>
              <p className="text-white/70 text-sm mb-8 max-w-sm mx-auto first-letter:">
                Join thousands of graduates who transformed their careers with Yool Academy.
              </p>
              <NavLink to="/courses">
                <button className="group/btn inline-flex items-center gap-2 bg-white text-primary font-display hover:bg-blue-50 active:scale-95 px-8 py-3.5 rounded-full font-bold text-sm transition-all duration-200 shadow-lg shadow-blue-900/30">
                  Join The Cohort
                  <FaArrowRight className="text-xs transition-transform duration-200 group-hover/btn:translate-x-1" />
                </button>
              </NavLink>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}