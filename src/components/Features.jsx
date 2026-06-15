import { useEffect, useRef, useState } from "react";
import { FaUserTie, FaLaptopCode, FaGlobeAfrica } from "react-icons/fa";

const features = [
  {
    icon: FaUserTie,
    title: "Expert Mentorship",
    desc: "Learn directly from senior engineers and designers currently working at top global tech firms.",
    accent: "from-blue-500 to-indigo-500",
    light: "bg-blue-50 dark:bg-blue-900/20",
    iconColor: "text-blue-600 dark:text-blue-400",
  },
  {
    icon: FaLaptopCode,
    title: "Hands-on Projects",
    desc: "Build real-world applications and professional portfolios that stand out to recruiters immediately.",
    accent: "from-violet-500 to-purple-600",
    light: "bg-violet-50 dark:bg-violet-900/20",
    iconColor: "text-violet-600 dark:text-violet-400",
  },
  {
    icon: FaGlobeAfrica,
    title: "Global Community",
    desc: "Join a network of thousands of ambitious alumni across Africa and the global tech ecosystem.",
    accent: "from-emerald-500 to-teal-500",
    light: "bg-emerald-50 dark:bg-emerald-900/20",
    iconColor: "text-emerald-600 dark:text-emerald-400",
  },
];

function FeatureCard({ item, visible, index }) {
  const Icon = item.icon;

  return (
    <div
      className={`group relative bg-white dark:bg-gray-800 p-8 rounded-3xl border border-gray-100 dark:border-gray-700
                  shadow-sm hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 overflow-hidden
                  ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
      style={{ transitionDelay: `${index * 150}ms` }}
    >
      {/* Top gradient accent bar */}
      <div className={`absolute top-0 left-0 right-0 h-1 rounded-t-3xl bg-linear-to-r ${item.accent} scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left`} />

      {/* Corner decoration */}
      <div className={`absolute -top-8 -right-8 w-24 h-24 rounded-full bg-linear-to-br ${item.accent} opacity-10 group-hover:opacity-20 transition-opacity duration-300`} />

      {/* Icon */}
      <div className={`relative w-14 h-14 rounded-2xl ${item.light} flex items-center justify-center mb-6 transition-transform duration-300 group-hover:scale-110`}>
        <Icon className={`text-2xl ${item.iconColor}`} />
      </div>

      {/* Content */}
      <h3 className="text-xl font-bold font-display text-gray-900 dark:text-white mb-3 group-hover:text-primary dark:group-hover:text-blue-400 transition-colors duration-300">
        {item.title}
      </h3>

      <p className="text-gray-500 dark:text-gray-400 leading-relaxed text-sm">
        {item.desc}
      </p>

      {/* Learn more link */}
      <div className="mt-6 flex items-center gap-1.5 text-sm font-semibold text-primary font-display dark:text-blue-400 opacity-0 group-hover:opacity-100 transition-all duration-300 -translate-x-2 group-hover:translate-x-0">
        <span>Learn more</span>
        <span className="text-base">→</span>
      </div>
    </div>
  );
}

export default function Features() {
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
      <div className="max-w-6xl mx-auto px-4 sm:px-6">

        {/* Header */}
        <div className={`text-center mb-16 transition-all duration-700 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}`}>

          <div className="inline-flex items-center gap-2 bg-blue-50 dark:bg-blue-900/30 border border-blue-200 dark:border-primary rounded-full px-4 py-1.5 mb-5">
            <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
            <span className="text-xs font-bold font-display tracking-widest uppercase text-primary dark:text-blue-400">
              Our Edge
            </span>
          </div>

          <h2 className="text-4xl sm:text-5xl font-extrabold text-gray-900 dark:text-white mb-4 font-display">
            Why Choose{" "}
            <span className="text-primary dark:text-primary font-bold">Yool Academy?</span>
          </h2>

          <p className="text-gray-500 font-display dark:text-gray-400 max-w-xl mx-auto leading-relaxed">
            We provide the roadmap for your success in the digital economy.
          </p>
        </div>

        {/* Cards */}
        <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-6">
          {features.map((item, i) => (
            <FeatureCard key={i} item={item} visible={visible} index={i} />
          ))}
        </div>

      </div>
    </section>
  );
}