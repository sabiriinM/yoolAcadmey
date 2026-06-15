import { useState, useEffect, useRef } from "react";
import { FaArrowRight, FaSearch, FaTimes, FaCheckCircle, FaClock, FaTag } from "react-icons/fa";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

/* ── Data ── */
const CATEGORIES = ["All Posts", "Technology", "Announcements", "Learning Tips", "Course Updates"];

const blogs = [
  {
    title: "Scaling Enterprise Architectures with Node.js",
    category: "Technology",
    date: "May 12, 2024",
    read: "6 min read",
    excerpt: "Discover how leading companies are leveraging Node.js to build resilient, high-performance backend systems.",
    image: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=800&q=80",
  },
  {
    title: "Yool Academy Opens New Tech Hub in Mogadishu",
    category: "Announcements",
    date: "May 10, 2024",
    read: "3 min read",
    excerpt: "We're excited to announce the opening of our brand-new state-of-the-art campus facility.",
    image: "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=800&q=80",
  },
  {
    title: "Mastering Cloud Computing: A Practical Guide",
    category: "Learning Tips",
    date: "May 05, 2024",
    read: "8 min read",
    excerpt: "From AWS to Azure, learn the cloud fundamentals every modern developer needs to know.",
    image: "https://images.unsplash.com/photo-1573164713714-d95e436ab8d6?auto=format&fit=crop&w=800&q=80",
  },
  {
    title: "Updated DevOps Curriculum Now Live",
    category: "Course Updates",
    date: "April 28, 2024",
    read: "4 min read",
    excerpt: "Our revamped DevOps track now includes CI/CD pipelines, Docker, Kubernetes, and more.",
    image: "https://images.unsplash.com/photo-1516321497487-e288fb19713f?auto=format&fit=crop&w=800&q=80",
  },
  {
    title: "Sustainable Tech: Building Eco-Friendly Apps",
    category: "Technology",
    date: "April 22, 2024",
    read: "5 min read",
    excerpt: "How developers can write greener code and reduce the carbon footprint of digital products.",
    image: "https://images.unsplash.com/photo-1496171367470-9ed9a91ea931?auto=format&fit=crop&w=800&q=80",
  },
];

const CATEGORY_COLORS = {
  Technology:    "bg-blue-100 text-blue-700 dark:bg-blue-900/40 dark:text-blue-300",
  Announcements: "bg-emerald-100 text-emerald-700 dark:bg-emerald-900/40 dark:text-emerald-300",
  "Learning Tips": "bg-violet-100 text-violet-700 dark:bg-violet-900/40 dark:text-violet-300",
  "Course Updates": "bg-orange-100 text-orange-700 dark:bg-orange-900/40 dark:text-orange-300",
};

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

/* ── Blog Card ── */
function BlogCard({ blog, index, visible }) {
  const chipColor = CATEGORY_COLORS[blog.category] || "bg-gray-100 text-gray-600";
  return (
    <div
      className={`group bg-white dark:bg-gray-800 rounded-3xl overflow-hidden border border-gray-100 dark:border-gray-700
                  shadow-sm hover:shadow-2xl hover:-translate-y-2 transition-all duration-500
                  ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
      style={{ transitionDelay: `${index * 90}ms` }}
    >
      {/* Image */}
      <div className="relative h-52 overflow-hidden">
        <img src={blog.image} alt={blog.title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
        <div className={`absolute top-3 left-3 px-3 py-1 rounded-full text-xs font-bold ${chipColor}`}>{blog.category}</div>
      </div>

      {/* Body */}
      <div className="p-6">
        <div className="flex items-center gap-3 text-xs text-gray-400 dark:text-gray-500 mb-3">
          <span className="flex items-center gap-1"><FaClock className="text-xs" />{blog.read}</span>
          <span>·</span>
          <span>{blog.date}</span>
        </div>
        <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2 leading-snug group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors duration-300">
          {blog.title}
        </h3>
        <p className="text-sm text-gray-500 dark:text-gray-400 leading-relaxed mb-5">{blog.excerpt}</p>
        <div className="flex items-center gap-1.5 text-sm font-bold text-blue-600 dark:text-blue-400 opacity-0 group-hover:opacity-100 -translate-x-1 group-hover:translate-x-0 transition-all duration-300">
          Read More <FaArrowRight className="text-xs transition-transform duration-200 group-hover:translate-x-1" />
        </div>
      </div>
    </div>
  );
}

/* ── Main ── */
export default function Blog() {
  const [activeTab, setActiveTab] = useState("All Posts");
  const [query, setQuery]         = useState("");
  const [email, setEmail]         = useState("");
  const [sent, setSent]           = useState(false);
  const [page, setPage]           = useState(1);

  const [heroRef,  heroVis]  = useReveal(0.05);
  const [gridRef,  gridVis]  = useReveal(0.05);

  const filtered = blogs.filter(b => {
    const matchTab = activeTab === "All Posts" || b.category === activeTab;
    const matchQ   = b.title.toLowerCase().includes(query.toLowerCase()) || b.category.toLowerCase().includes(query.toLowerCase());
    return matchTab && matchQ;
  });

  const handleSub = (e) => {
    e.preventDefault();
    if (!email) return;
    setSent(true); setEmail("");
    setTimeout(() => setSent(false), 4000);
  };

  return (

    <>
      <Navbar />

    <div className="bg-white dark:bg-gray-900 min-h-screen transition-colors duration-300">

      {/* ══ HERO ══ */}
      <section
        ref={heroRef}
        className="relative overflow-hidden pt-32 pb-24 px-4 sm:px-6 lg:px-16
                   bg-gradient-to-br from-gray-50 via-white to-blue-50
                   dark:from-gray-800 dark:via-gray-900 dark:to-gray-800 transition-colors duration-300"
      >
        <div className="pointer-events-none absolute -top-32 -right-32 w-[480px] h-[480px] rounded-full bg-blue-100/60 dark:bg-blue-900/20 blur-3xl" />
        <div className="pointer-events-none absolute bottom-0 -left-20 w-80 h-80 rounded-full bg-indigo-100/40 dark:bg-indigo-900/10 blur-3xl" />

        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-center">

          {/* Left */}
          <div className={`transition-all duration-700 ${heroVis ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
            <div className="inline-flex items-center gap-2 bg-blue-100 dark:bg-blue-900/40 border border-blue-200 dark:border-blue-700 rounded-full px-4 py-1.5 mb-6">
              <span className="w-1.5 h-1.5 rounded-full bg-blue-500 animate-pulse" />
              <span className="text-xs font-bold tracking-widest uppercase text-blue-600 dark:text-blue-400">Academy Updates</span>
            </div>

            <h1 className="text-5xl sm:text-6xl font-extrabold leading-[1.05] text-gray-900 dark:text-white mb-6">
              Perspectives on<br />
              <span className="relative inline-block text-blue-600 dark:text-blue-400">
                Tech Excellence.
                <svg className="absolute -bottom-1 left-0 w-full" viewBox="0 0 380 10" xmlns="http://www.w3.org/2000/svg">
                  <path d="M0 8 Q190 0 380 8" stroke="#3b82f6" strokeWidth="3" fill="none" strokeLinecap="round" />
                </svg>
              </span>
            </h1>

            <p className="text-gray-500 dark:text-gray-400 text-lg leading-relaxed mb-8 max-w-lg">
              Explore the latest announcements, deep dives into modern curricula, and expert technology articles from Yool Academy.
            </p>

            <div className="flex gap-6 text-sm">
              <div className="flex items-center gap-2 text-gray-600 dark:text-gray-400">
                <span className="text-blue-500">↗</span> Latest Innovations
              </div>
              <div className="flex items-center gap-2 text-gray-600 dark:text-gray-400">
                <span className="text-blue-500">✦</span> Course Insights
              </div>
            </div>
          </div>

          {/* Right — Featured card */}
          <div className={`transition-all duration-700 delay-200 ${heroVis ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}>
            <div className="group bg-white dark:bg-gray-800 rounded-3xl overflow-hidden border border-gray-100 dark:border-gray-700 shadow-2xl hover:shadow-3xl transition-shadow duration-300">
              <div className="relative h-56 overflow-hidden">
                <img
                  src="https://images.unsplash.com/photo-1515879218367-8466d910aaa4?auto=format&fit=crop&w=1000&q=80"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  alt="Featured"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                <div className="absolute top-4 left-4 bg-blue-600 text-white text-xs font-bold px-3 py-1 rounded-full">Featured</div>
              </div>
              <div className="p-7">
                <div className="flex items-center gap-2 text-xs text-gray-400 dark:text-gray-500 mb-3">
                  <FaClock className="text-xs" /> 10 min read · June 1, 2024
                </div>
                <h2 className="text-2xl font-extrabold text-gray-900 dark:text-white mb-3 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors duration-300">
                  The Future of AI in Modern Education
                </h2>
                <p className="text-sm text-gray-500 dark:text-gray-400 leading-relaxed mb-5">
                  How we are integrating generative models and AI-powered tools into our new curriculum.
                </p>
                <button className="inline-flex items-center gap-2 text-sm font-bold text-blue-600 dark:text-blue-400 group-hover:gap-3 transition-all duration-200">
                  Read Feature Article <FaArrowRight className="text-xs" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ══ FILTER + GRID ══ */}
      <section ref={gridRef} className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">

        {/* Filter row */}
        <div className={`flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-10 transition-all duration-700 ${gridVis ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}`}>

          {/* Category tabs */}
          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map(cat => (
              <button
                key={cat}
                onClick={() => { setActiveTab(cat); setQuery(""); setPage(1); }}
                className={`px-5 py-2 rounded-full text-sm font-semibold transition-all duration-200 active:scale-95
                  ${activeTab === cat
                    ? "bg-blue-600 text-white shadow-lg shadow-blue-500/30"
                    : "bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700"
                  }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Search */}
          <div className="relative flex items-center bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl px-4 py-2.5 gap-3 focus-within:border-blue-500 focus-within:ring-2 focus-within:ring-blue-500/20 transition-all duration-200 w-full sm:w-72">
            <FaSearch className="text-gray-400 text-sm shrink-0" />
            <input
              type="text"
              value={query}
              onChange={e => setQuery(e.target.value)}
              placeholder="Search articles..."
              className="w-full outline-none bg-transparent text-sm text-gray-900 dark:text-white placeholder:text-gray-400"
            />
            {query && (
              <button onClick={() => setQuery("")} className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-200">
                <FaTimes className="text-xs" />
              </button>
            )}
          </div>
        </div>

        {/* Count */}
        <p className={`text-sm text-gray-400 dark:text-gray-500 mb-6 transition-all duration-500 ${gridVis ? "opacity-100" : "opacity-0"}`}>
          {filtered.length} article{filtered.length !== 1 ? "s" : ""} found
        </p>

        {/* Grid */}
        {filtered.length > 0 ? (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((blog, i) => (
              <BlogCard key={i} blog={blog} index={i} visible={gridVis} />
            ))}

            {/* Subscribe card — always last */}
            <div
              className={`relative overflow-hidden bg-gradient-to-br from-blue-600 to-indigo-700 rounded-3xl p-8 flex flex-col justify-between
                          transition-all duration-500 ${gridVis ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
              style={{ transitionDelay: `${filtered.length * 90}ms` }}
            >
              <div className="absolute inset-0 pointer-events-none opacity-10" style={{ backgroundImage: "radial-gradient(circle, white 1px, transparent 1px)", backgroundSize: "24px 24px" }} />
              <div className="absolute -top-10 -right-10 w-40 h-40 rounded-full bg-white/10 blur-2xl pointer-events-none" />

              <div className="relative z-10">
                <div className="inline-flex items-center gap-2 bg-white/20 border border-white/30 rounded-full px-3 py-1 mb-5">
                  <span className="text-xs font-bold text-white/80 uppercase tracking-wider">Newsletter</span>
                </div>
                <h2 className="text-3xl font-extrabold text-white leading-tight mb-3">
                  Join the<br />Academy Circle
                </h2>
                <p className="text-white/70 text-sm leading-relaxed mb-7">
                  Get the latest insights, course updates, and tech articles delivered directly to your inbox.
                </p>

                {sent ? (
                  <div className="flex items-center gap-2 text-white font-semibold text-sm">
                    <FaCheckCircle className="text-green-300" /> Subscribed!
                  </div>
                ) : (
                  <form onSubmit={handleSub} className="flex flex-col gap-3">
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={e => setEmail(e.target.value)}
                      placeholder="Your email address"
                      className="px-4 py-3 rounded-xl text-sm bg-white/10 border border-white/30 text-white placeholder:text-white/50 outline-none focus:border-white/60 transition-all"
                    />
                    <button type="submit" className="bg-white text-blue-700 hover:bg-blue-50 active:scale-95 py-3 rounded-xl font-bold text-sm transition-all duration-200">
                      Subscribe Now
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center py-24 text-center">
            <div className="w-16 h-16 rounded-full bg-gray-100 dark:bg-gray-800 flex items-center justify-center mb-4">
              <FaSearch className="text-gray-400 text-xl" />
            </div>
            <h3 className="text-xl font-bold text-gray-700 dark:text-gray-300 mb-2">No articles found</h3>
            <p className="text-gray-400 text-sm mb-5">Try a different keyword or category.</p>
            <button onClick={() => { setQuery(""); setActiveTab("All Posts"); }} className="px-5 py-2 bg-blue-600 text-white rounded-full text-sm font-semibold hover:bg-blue-700 transition">
              Clear Filters
            </button>
          </div>
        )}

        {/* Pagination */}
        {filtered.length > 0 && (
          <div className={`flex justify-center gap-2 mt-14 transition-all duration-700 ${gridVis ? "opacity-100" : "opacity-0"}`}>
            {["‹", "1", "2", "3", "›"].map((p, i) => (
              <button
                key={i}
                onClick={() => typeof p === "string" && !isNaN(p) && setPage(Number(p))}
                className={`w-10 h-10 rounded-xl text-sm font-semibold transition-all duration-200 active:scale-95
                  ${p === String(page)
                    ? "bg-blue-600 text-white shadow-lg shadow-blue-500/30"
                    : "bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700 border border-gray-200 dark:border-gray-700"
                  }`}
              >
                {p}
              </button>
            ))}
          </div>
        )}
      </section>

    </div>

    <Footer/>
    </>
  );
}