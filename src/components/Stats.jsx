import { useEffect, useRef, useState } from "react";
import { FaUserGraduate, FaBookOpen, FaHandshake, FaTrophy } from "react-icons/fa";

const stats = [
  { number: 5000, suffix: "+", text: "Graduates", icon: FaUserGraduate },
  { number: 50,   suffix: "+", text: "Courses",   icon: FaBookOpen },
  { number: 120,  suffix: "+", text: "Partners",  icon: FaHandshake },
  { number: 15000, suffix: "",  text: "Awards",   icon: FaTrophy },
];

/* ── Count-up hook ── */
function useCountUp(target, duration = 1800, active = false) {
  const [count, setCount] = useState(0);
  useEffect(() => {
    if (!active) return;
    let start = 0;
    const step = Math.ceil(target / (duration / 16));
    const timer = setInterval(() => {
      start += step;
      if (start >= target) { setCount(target); clearInterval(timer); }
      else setCount(start);
    }, 16);
    return () => clearInterval(timer);
  }, [active, target, duration]);
  return count;
}

/* ── Single stat card ── */
function StatCard({ item, active, index }) {
  const count = useCountUp(item.number, 1600, active);
  const Icon = item.icon;

  /* Format: 15000 → 15K */
  const formatted =
    count >= 1000 ? `${(count / 1000).toFixed(count % 1000 === 0 ? 0 : 1)}K` : count;

  return (
    <div
      className="group relative flex flex-col items-center gap-3 px-6 py-8 rounded-2xl
                 bg-white/10 hover:bg-white/20 border border-white/20 hover:border-white/40
                 transition-all duration-300 hover:-translate-y-1"
      style={{ animationDelay: `${index * 120}ms` }}
    >
      {/* Icon */}
      <div className="w-12 h-12 rounded-xl bg-white/20 group-hover:bg-white/30 flex items-center justify-center transition-colors duration-300">
        <Icon className="text-white text-xl" />
      </div>

      {/* Number */}
      <h2 className="text-4xl sm:text-5xl font-extrabold text-white leading-none tracking-tight">
        {formatted}{item.suffix}
      </h2>

      {/* Label */}
      <p className="text-sm font-semibold uppercase tracking-widest text-white/70 group-hover:text-white/90 transition-colors duration-300">
        {item.text}
      </p>

      {/* Bottom accent line */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-10 h-0.5 rounded-full bg-white/40 group-hover:w-20 transition-all duration-300" />
    </div>
  );
}

/* ── Main Section ── */
export default function Stats() {
  const sectionRef = useRef(null);
  const [visible, setVisible] = useState(false);

  /* Start animation when section enters viewport */
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { setVisible(true); observer.disconnect(); } },
      { threshold: 0.3 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative overflow-hidden bg-primary dark:bg-gray-800 py-20 transition-colors duration-300"
    >
      {/* Background decoration */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -top-20 -left-20 w-72 h-72 rounded-full bg-white/5 blur-3xl" />
        <div className="absolute -bottom-20 -right-20 w-72 h-72 rounded-full bg-white/5 blur-3xl" />
        {/* Subtle grid pattern */}
        <div
          className="absolute inset-0 opacity-5"
          style={{
            backgroundImage: "radial-gradient(circle, white 1px, transparent 1px)",
            backgroundSize: "32px 32px",
          }}
        />
      </div>

      <div className="relative max-w-6xl mx-auto px-4 sm:px-6">
        {/* Section label */}
        <p className="text-center text-xs font-bold tracking-[0.25em] uppercase text-white font-display mb-10">
          Our Impact in Numbers
        </p>

        {/* Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 text-xs font-display">
          {stats.map((item, i) => (
            <StatCard key={i} item={item} active={visible} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}