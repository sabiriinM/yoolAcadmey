import { useEffect, useRef, useState } from "react";
import { FaChevronLeft, FaChevronRight, FaStar } from "react-icons/fa";

const testimonials = [
  {
    quote:
      "Yool Academy didn't just teach me how to code; they taught me how to think like an engineer. Within three months of graduating, I landed a role at a global tech hub.",
    name: "Amara Okafor",
    role: "Software Engineer at FinTech Global",
    avatar: "https://i.pravatar.cc/150?u=amara",
    rating: 5,
  },
  {
    quote:
      "The mentorship program was a game-changer. My mentor had worked at Amazon and guided me step-by-step. I went from zero experience to a full-stack developer in six months.",
    name: "Fatima Al-Hassan",
    role: "Full-Stack Developer at TechBridge",
    avatar: "https://i.pravatar.cc/150?u=fatima",
    rating: 5,
  },
  {
    quote:
      "I tried many online courses before Yool Academy. None compared. The hands-on projects and real feedback from industry experts made all the difference in my career.",
    name: "Kwame Mensah",
    role: "UI/UX Designer at CreativeHub",
    avatar: "https://i.pravatar.cc/150?u=kwame",
    rating: 5,
  },
];

export default function Testimonial() {
  const [active, setActive] = useState(0);
  const [animating, setAnimating] = useState(false);
  const [direction, setDirection] = useState("right");
  const sectionRef = useRef(null);
  const [visible, setVisible] = useState(false);
  const autoRef = useRef(null);

  /* Scroll reveal */
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { setVisible(true); observer.disconnect(); } },
      { threshold: 0.2 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  /* Auto-advance */
  const startAuto = () => {
    clearInterval(autoRef.current);
    autoRef.current = setInterval(() => goTo("right"), 5000);
  };
  useEffect(() => { startAuto(); return () => clearInterval(autoRef.current); }, []);

  const goTo = (dir) => {
    if (animating) return;
    setDirection(dir);
    setAnimating(true);
    setTimeout(() => {
      setActive((prev) =>
        dir === "right"
          ? (prev + 1) % testimonials.length
          : (prev - 1 + testimonials.length) % testimonials.length
      );
      setAnimating(false);
    }, 300);
    startAuto();
  };

  const t = testimonials[active];

  return (
    <section
      ref={sectionRef}
      className="py-24 bg-white dark:bg-gray-900 transition-colors duration-300 overflow-hidden"
    >
      <div className="max-w-5xl mx-auto px-4 sm:px-6">

        {/* Header */}
        <div className={`text-center mb-14 transition-all duration-700 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}`}>
          <div className="inline-flex items-center gap-2 bg-blue-50 dark:bg-blue-900/30 border border-blue-200 dark:border-primary rounded-full px-4 py-1.5 mb-5">
            <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
            <span className="text-xs font-bold font-display tracking-widest uppercase text-primary dark:text-primary">
              Success Stories
            </span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold font-display text-gray-900 dark:text-white">
            What Our{" "}
            <span className="text-primary dark:text-primary font-display">Graduates</span>{" "}
            Say
          </h2>
        </div>

        {/* Card */}
        <div className={`transition-all duration-700 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}>
          <div className="relative bg-gray-50 dark:bg-gray-800 rounded-3xl p-8 sm:p-12 border border-gray-100 dark:border-gray-700 shadow-xl">

            {/* Big quote mark */}
            <div className="absolute top-8 right-8 text-blue-100 font-display dark:text-gray-700 select-none pointer-events-none">
              <svg width="72" height="72" viewBox="0 0 24 24" fill="currentColor">
                <path d="M14.017 21L14.017 18C14.017 16.8954 14.9124 16 16.017 16H19.017C19.5693 16 20.017 15.5523 20.017 15V9C20.017 8.44772 19.5693 8 19.017 8H16.017C14.9124 8 14.017 7.10457 14.017 6V3L22.017 3V15C22.017 18.3137 19.3307 21 16.017 21H14.017ZM2.01697 21L2.01697 18C2.01697 16.8954 2.9124 16 4.01697 16H7.01697C7.56925 16 8.01697 15.5523 8.01697 15V9C8.01697 8.44772 7.56925 8 7.01697 8H4.01697C2.9124 8 2.01697 7.10457 2.01697 6V3L10.017 3V15C10.017 18.3137 7.3307 21 4.01697 21H2.01697Z" />
              </svg>
            </div>

            {/* Stars */}
            <div className="flex gap-1 mb-6">
              {Array.from({ length: t.rating }).map((_, i) => (
                <FaStar key={i} className="text-yellow-400 text-sm" />
              ))}
            </div>

            {/* Quote text — animated */}
            <blockquote
              className={`text-xl sm:text-2xl font-medium font-display text-gray-700 dark:text-gray-200 leading-relaxed mb-10 relative z-10 transition-all duration-300 ${
                animating
                  ? direction === "right"
                    ? "opacity-0 -translate-x-4"
                    : "opacity-0 translate-x-4"
                  : "opacity-100 translate-x-0"
              }`}
            >
              "{t.quote}"
            </blockquote>

            {/* Author + Nav row */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6">

              {/* Author */}
              <div
                className={`flex items-center gap-4 transition-all duration-300 ${
                  animating ? "opacity-0 translate-y-2" : "opacity-100 translate-y-0"
                }`}
              >
                <div className="relative">
                  <img
                    src={t.avatar}
                    alt={t.name}
                    className="w-14 h-14 rounded-full object-cover ring-2 ring-primary ring-offset-2 dark:ring-offset-gray-800"
                  />
                  <span className="absolute -bottom-1 -right-1 w-4 h-4 rounded-full bg-green-400 border-2 border-white dark:border-gray-800" />
                </div>
                <div>
                  <h4 className="font-bold text-gray-900 dark:text-white font-display">{t.name}</h4>
                  <p className="text-sm text-gray-500 dark:text-gray-400 font-display">{t.role}</p>
                </div>
              </div>

              {/* Controls */}
              <div className="flex items-center gap-4">
                {/* Dots */}
                <div className="flex gap-2">
                  {testimonials.map((_, i) => (
                    <button
                      key={i}
                      onClick={() => { setDirection(i > active ? "right" : "left"); setActive(i); startAuto(); }}
                      className={`rounded-full transition-all duration-300 ${
                        i === active
                          ? "w-6 h-2 bg-primary"
                          : "w-2 h-2 bg-gray-300 dark:bg-gray-600 hover:bg-blue-400"
                      }`}
                    />
                  ))}
                </div>

                {/* Arrows */}
                <div className="flex gap-2">
                  <button
                    onClick={() => goTo("left")}
                    className="w-10 h-10 rounded-full border border-gray-200 dark:border-gray-600 hover:border-blue-500 hover:bg-blue-50 dark:hover:bg-blue-900/30 flex items-center justify-center text-gray-500 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 transition-all duration-200"
                  >
                    <FaChevronLeft className="text-xs" />
                  </button>
                  <button
                    onClick={() => goTo("right")}
                    className="w-10 h-10 rounded-full bg-primary hover:bg-primary/90 flex items-center justify-center text-white transition-all duration-200"
                  >
                    <FaChevronRight className="text-xs" />
                  </button>
                </div>
              </div>

            </div>
          </div>
        </div>

      </div>
    </section>
  );
}