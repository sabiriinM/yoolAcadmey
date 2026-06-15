import { useState, useEffect, useRef } from "react";
import { FaSearch, FaCalendar, FaClock, FaArrowRight, FaTimes, FaFire } from "react-icons/fa";
import { NavLink } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
/* ── Data ── */
const FEATURED = [
  { id: 1,  title: "Web Development",          category: "Programming", duration: "8 Weeks",  date: "May 20",  badge: "Hot",  image: "https://images.unsplash.com/photo-1547658719-da2b51169166?auto=format&fit=crop&w=600&q=80" },
  { id: 2,  title: "Graphic Design",            category: "Design",      duration: "12 Weeks", date: "June 15", badge: "",     image: "https://images.unsplash.com/photo-1561070791-2526d30994b5?auto=format&fit=crop&w=600&q=80" },
  { id: 3,  title: "Data Analytics",            category: "Data",        duration: "10 Weeks", date: "July 10", badge: "New",  image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=600&q=80" },
  { id: 4,  title: "Digital Marketing",         category: "Marketing",   duration: "8 Weeks",  date: "May 20",  badge: "",     image: "https://images.unsplash.com/photo-1611926653458-09294b3142bf?auto=format&fit=crop&w=600&q=80" },
];

const ALL = [
  { id: 1,  title: "Web Development",           category: "Programming", duration: "12 Weeks", date: "June 15", badge: "Hot",  image: "https://images.unsplash.com/photo-1547658719-da2b51169166?auto=format&fit=crop&w=600&q=80" },
  { id: 2,  title: "Data Analysis",             category: "Data",        duration: "12 Weeks", date: "June 15", badge: "New",  image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=600&q=80" },
  { id: 3,  title: "Graphic Design",            category: "Design",      duration: "10 Weeks", date: "July 10", badge: "",     image: "https://images.unsplash.com/photo-1561070791-2526d30994b5?auto=format&fit=crop&w=600&q=80" },
  { id: 4,  title: "Digital Marketing",         category: "Marketing",   duration: "12 Weeks", date: "June 15", badge: "",     image: "https://images.unsplash.com/photo-1611926653458-09294b3142bf?auto=format&fit=crop&w=600&q=80" },
  { id: 5,  title: "Monitoring & Evaluation",   category: "Management",  duration: "10 Weeks", date: "July 10", badge: "",     image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=600&q=80" },
  { id: 6,  title: "Entrepreneurship & Business", category: "Business",  duration: "8 Weeks",  date: "May 20",  badge: "New",  image: "https://images.unsplash.com/photo-1556761175-4b46a572b786?auto=format&fit=crop&w=600&q=80" },
  { id: 7,  title: "Research Methodology",      category: "Academic",    duration: "12 Weeks", date: "June 15", badge: "",     image: "https://images.unsplash.com/photo-1532619187608-e5375cab36aa?auto=format&fit=crop&w=600&q=80" },
  { id: 8,  title: "Video Editing",             category: "Design",      duration: "10 Weeks", date: "July 10", badge: "Hot",  image: "https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?auto=format&fit=crop&w=600&q=80" },
  { id: 9,  title: "Project Management",        category: "Management",  duration: "8 Weeks",  date: "May 20",  badge: "",     image: "https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=600&q=80" },
  { id: 10, title: "Content Creation",          category: "Marketing",   duration: "8 Weeks",  date: "May 20",  badge: "New",  image: "https://images.unsplash.com/photo-1493612276216-ee3925520721?auto=format&fit=crop&w=600&q=80" },
];

const CATEGORY_COLORS = {
  Programming: "bg-blue-100 text-blue-700 dark:bg-blue-900/40 dark:text-blue-300",
  Design:      "bg-violet-100 text-violet-700 dark:bg-violet-900/40 dark:text-violet-300",
  Data:        "bg-cyan-100 text-cyan-700 dark:bg-cyan-900/40 dark:text-cyan-300",
  Marketing:   "bg-orange-100 text-orange-700 dark:bg-orange-900/40 dark:text-orange-300",
  Management:  "bg-emerald-100 text-emerald-700 dark:bg-emerald-900/40 dark:text-emerald-300",
  Business:    "bg-amber-100 text-amber-700 dark:bg-amber-900/40 dark:text-amber-300",
  Academic:    "bg-rose-100 text-rose-700 dark:bg-rose-900/40 dark:text-rose-300",
};

/* ── Scroll-reveal hook ── */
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

/* ── Course Card ── */
function CourseCard({ course, index, visible }) {
  const catColor = CATEGORY_COLORS[course.category] || "bg-gray-100 text-gray-600 dark:bg-gray-700 dark:text-gray-300";

  return (
    <div
      className={`group relative bg-white dark:bg-gray-800 rounded-3xl overflow-hidden
                  border border-gray-100 dark:border-gray-700 shadow-sm hover:shadow-2xl
                  hover:-translate-y-2 transition-all duration-500
                  ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
      style={{ transitionDelay: `${index * 80}ms` }}
    >
      {/* Image */}
      <div className="relative h-52 overflow-hidden">
        <img
          src={course.image}
          alt={course.title}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-linear-to-t from-black/50 via-transparent to-transparent" />

        {/* Badge */}
        {course.badge && (
          <div className={`absolute top-3 left-3 flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-bold
            ${course.badge === "Hot" ? "bg-red-500 text-white" : "bg-emerald-500 text-white"}`}>
            {course.badge === "Hot" && <FaFire className="text-xs" />}
            {course.badge}
          </div>
        )}

        {/* Category chip */}
        <div className={`absolute bottom-3 left-3 px-3 py-1 rounded-full text-xs font-semibold ${catColor}`}>
          {course.category}
        </div>
      </div>

      {/* Body */}
      <div className="p-5">
        <h3 className="text-lg font-bold font-display text-gray-900 dark:text-white mb-4 leading-snug group-hover:text-primary dark:group-hover:text-primary/80 transition-colors duration-300">
          {course.title}
        </h3>

        {/* Meta */}
        <div className="flex items-center gap-4 text-sm text-gray-500 dark:text-gray-400 mb-5">
          <div className="flex items-center gap-1.5">
            <FaClock className="text-blue-500 text-xs" />
            {course.duration}
          </div>
          <div className="flex items-center gap-1.5">
            <FaCalendar className="text-blue-500 text-xs" />
            {course.date}
          </div>
        </div>

        {/* Enroll button */}
        <NavLink to="/contact">
          <button className="w-full flex items-center justify-center gap-2 py-2.5 rounded-xl font-semibold text-sm
                             bg-gray-50 dark:bg-gray-700 text-gray-800 dark:text-white border border-gray-200 dark:border-gray-600
                             group-hover:bg-primary group-hover:border-primary group-hover:text-white
                             transition-all duration-300">
            Enroll Now
            <FaArrowRight className="text-xs transition-transform duration-300 group-hover:translate-x-1" />
          </button>
        </NavLink>
      </div>
    </div>
  );
}

/* ── Main Page ── */
export default function Courses() {
  const [tab, setTab]       = useState("featured");
  const [query, setQuery]   = useState("");
  const [heroRef, heroVis]  = useReveal(0.05);
  const [gridRef, gridVis]  = useReveal(0.05);

  const base = tab === "featured" ? FEATURED : ALL;
  const displayed = base.filter(c =>
    c.title.toLowerCase().includes(query.toLowerCase()) ||
    c.category.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <>
      <Navbar />
  
    <div className="bg-white dark:bg-gray-900 min-h-screen transition-colors duration-300">

      {/* ══ HERO ══ */}
      <section
        ref={heroRef}
        className="relative overflow-hidden pt-32 pb-20 px-4 sm:px-6 lg:px-16
                   bg-linear-to-br from-blue-50 via-white to-indigo-50
                   dark:from-gray-800 dark:via-gray-900 dark:to-gray-800 transition-colors duration-300"
      >
        {/* Blobs */}
        <div className="pointer-events-none absolute -top-24 -right-24 w-96 h-96 rounded-full bg-blue-200/40 dark:bg-blue-900/20 blur-3xl" />
        <div className="pointer-events-none absolute bottom-0 left-0 w-72 h-72 rounded-full bg-indigo-200/30 dark:bg-indigo-900/10 blur-3xl" />

        <div className={`relative max-w-3xl transition-all duration-700 ${heroVis ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>

          {/* Badge */}
          <div className="inline-flex items-center gap-2 font-display bg-blue-100 dark:bg-blue-900/40 border border-blue-200 dark:border-blue-700 rounded-full px-4 py-1.5 mb-6">
            <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
            <span className="text-xs font-bold tracking-widest uppercase font-display text-primary dark:text-blue-400">Our Courses</span>
          </div>

          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-extrabold leading-[1.05] text-gray-900 dark:text-white mb-6">
            Master the Skills<br />
            of{" "}
            <span className="relative inline-block text-primary dark:text-blue-400">
              Tomorrow.
              <svg className="absolute -bottom-1 left-0 w-full" viewBox="0 0 300 10" xmlns="http://www.w3.org/2000/svg">
                <path d="M0 8 Q150 0 300 8" stroke="#3b82f6" strokeWidth="3" fill="none" strokeLinecap="round" />
              </svg>
            </span>
          </h1>

          <p className="text-gray-500 dark:text-gray-400 text-lg leading-relaxed mb-10">
            Explore our industry-standard curriculum designed to launch careers in the digital economy.
          </p>

          {/* Search bar */}
          <div className="relative flex items-center bg-white dark:bg-gray-800 rounded-2xl shadow-xl border border-gray-100 dark:border-gray-700 px-5 py-4 gap-4
                          focus-within:ring-2 focus-within:ring-blue-500/30 focus-within:border-blue-400 transition-all duration-200">
            <FaSearch className="text-gray-400 shrink-0 text-lg" />
            <input
              type="text"
              value={query}
              onChange={e => setQuery(e.target.value)}
              placeholder="Search courses, categories..."
              className="w-full outline-none bg-transparent text-gray-900 dark:text-white placeholder:text-gray-400"
            />
            {query && (
              <button onClick={() => setQuery("")} className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-200 transition-colors">
                <FaTimes />
              </button>
            )}
          </div>


        </div>


      </section>

      {/* ══ FILTER TABS + GRID ══ */}
      <section ref={gridRef} className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">

        {/* Tab buttons */}
        <div className={`flex flex-wrap gap-3 mb-10 transition-all duration-700 ${gridVis ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}`}>
          {[
            { key: "featured", label: "⭐ Featured Courses" },
            { key: "all",      label: "📚 All Courses" },
          ].map(({ key, label }) => (
            <button
              key={key}
              onClick={() => { setTab(key); setQuery(""); }}
              className={`px-6 py-2.5 rounded-full font-semibold text-sm transition-all duration-200 active:scale-95
                ${tab === key
                  ? "bg-primary text-white shadow-lg shadow-blue-500/30"
                  : "bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700"
                }`}
            >
              {label}
            </button>
          ))}

          {/* Course count */}
          <span className="ml-auto self-center text-sm text-gray-400 dark:text-gray-500">
            {displayed.length} course{displayed.length !== 1 ? "s" : ""} found
          </span>
        </div>

        {/* Grid */}
        {displayed.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {displayed.map((course, i) => (
              <CourseCard key={course.id} course={course} index={i} visible={gridVis} />
            ))}
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center py-24 text-center font-display">
            <div className="w-16 h-16 rounded-full bg-gray-100 dark:bg-gray-800 flex items-center justify-center mb-4">
              <FaSearch className="text-gray-400 text-xl" />
            </div>
            <h3 className="text-xl font-bold text-gray-700 dark:text-gray-300 mb-2">No courses found</h3>
            <p className="text-gray-400 dark:text-gray-500 text-sm">Try searching with different keywords.</p>
            <button onClick={() => setQuery("")} className="mt-5 px-5 py-2 bg-primary text-white rounded-full text-sm font-semibold hover:bg-primary/80 transition">
              Clear Search
            </button>
          </div>
        )}
      </section>

      {/* ══ BOTTOM CTA ══ */}
      <section className="px-4 sm:px-6 lg:px-8 pb-20">
        <div className="max-w-7xl mx-auto relative overflow-hidden bg-linear-to-br from-primary to-indigo-700 rounded-3xl p-10 sm:p-14 text-center">
          <div className="absolute inset-0 opacity-10 pointer-events-none"
            style={{ backgroundImage: "radial-gradient(circle, white 1px, transparent 1px)", backgroundSize: "24px 24px" }} />
          <div className="absolute -top-10 -left-10 w-48 h-48 rounded-full bg-white/10 blur-3xl pointer-events-none" />
          <div className="absolute -bottom-10 -right-10 w-48 h-48 rounded-full bg-indigo-400/20 blur-3xl pointer-events-none" />

          <div className="relative z-10">
            <p className="text-white/50 text-sm font-bold font-display uppercase tracking-widest mb-3">Ready to Begin?</p>
            <h2 className="text-2xl sm:text-3xl font-extrabold font-display text-white mb-4">
              Not sure which course to pick?
            </h2>
            <p className="text-white/70 max-w-lg mx-auto mb-8 font-display">
              Our advisors will help you choose the perfect path based on your goals and background.
            </p>
            <NavLink to="/contact">
              <button className="inline-flex items-center font-display gap-2 bg-white text-primary hover:bg-blue-50 active:scale-95 px-8 py-3.5 rounded-full font-bold text-sm transition-all duration-200 shadow-lg shadow-blue-900/30">
                Talk to an Advisor <FaArrowRight className="text-xs" />
              </button>
            </NavLink>
          </div>
        </div>
      </section>

    </div>
      </>
  );
}