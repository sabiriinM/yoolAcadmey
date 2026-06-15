import React, { useEffect, useRef, useState } from "react";
import { NavLink } from "react-router-dom";
import {
  FaFacebookF,
  FaTiktok,
  FaWhatsapp,
  FaEnvelope,
  FaCommentDots,
  FaArrowRight,
  FaCheckCircle,
} from "react-icons/fa";

const EXPLORE_LINKS = [
  { label: "Mission",    path: "/about#mission" },
  { label: "Values",     path: "/about#values"  },
  { label: "Curriculum", path: "/courses"        },
  { label: "FAQ",        path: "/faq"            },
];

const SUPPORT_LINKS = [
  { label: "Privacy Policy",   path: "/privacy" },
  { label: "Terms of Service", path: "/terms"   },
];

const SOCIAL_LINKS = [
  { href: "https://www.facebook.com/share/p/1DY1KccYhb/", icon: <FaFacebookF />, label: "Facebook", hover: "hover:bg-blue-600 hover:border-blue-600" },
  { href: "https://www.tiktok.com/@yoolacademy10",         icon: <FaTiktok />,    label: "TikTok",   hover: "hover:bg-gray-700 hover:border-gray-700 dark:hover:bg-gray-600" },
  { href: "https://wa.me/252617527288",                    icon: <FaWhatsapp />,  label: "WhatsApp", hover: "hover:bg-green-500 hover:border-green-500" },
  { href: "mailto:yoolacademy4@gmail.com",                 icon: <FaEnvelope />,  label: "Email",    hover: "hover:bg-red-500 hover:border-red-500" },
  { href: "#",                                             icon: <FaCommentDots />, label: "Chat",   hover: "hover:bg-blue-500 hover:border-blue-500" },
];

export default function Footer() {
  const footerRef = useRef(null);
  const [visible, setVisible]   = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [email, setEmail]       = useState("");

  /* Scroll reveal */
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { setVisible(true); observer.disconnect(); } },
      { threshold: 0.1 }
    );
    if (footerRef.current) observer.observe(footerRef.current);
    return () => observer.disconnect();
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email) return;
    setSubmitted(true);
    setEmail("");
    setTimeout(() => setSubmitted(false), 4000);
  };

  return (
    <footer
      ref={footerRef}
      className="bg-white dark:bg-gray-900 border-t border-gray-100 dark:border-gray-800 transition-colors duration-300"
    >
      {/* ── Main Grid ── */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12">

        {/* Brand */}
        <div
          className={`sm:col-span-2 lg:col-span-1 transition-all duration-700 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}`}
          style={{ transitionDelay: "0ms" }}
        >
          <NavLink to="/" className="inline-block mb-4">
            <h2 className="text-2xl font-extrabold text-gray-900 dark:text-white tracking-tight">
              <span className="text-blue-600">Yool</span> Academy
            </h2>
          </NavLink>

          <p className="text-gray-500 dark:text-gray-400 text-sm leading-relaxed max-w-xs">
            Empowering the next generation of tech leaders through precision-driven
            education and innovative learning frameworks.
          </p>

          {/* Social icons */}
          <div className="flex gap-2.5 mt-7">
            {SOCIAL_LINKS.map(({ href, icon, label, hover }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                className={`w-9 h-9 flex items-center justify-center rounded-full border border-gray-200 dark:border-gray-700
                            text-gray-500 dark:text-gray-400 hover:text-white
                            transition-all duration-200 active:scale-90 ${hover}`}
              >
                <span className="text-sm">{icon}</span>
              </a>
            ))}
          </div>
        </div>

        {/* Explore */}
        <div
          className={`transition-all duration-700 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}`}
          style={{ transitionDelay: "120ms" }}
        >
          <h3 className="text-xs font-bold uppercase tracking-widest text-gray-900 dark:text-white mb-5">
            Explore
          </h3>
          <ul className="space-y-3">
            {EXPLORE_LINKS.map(({ label, path }) => (
              <li key={label}>
                <NavLink
                  to={path}
                  className="group flex items-center gap-1.5 text-sm text-gray-500 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors duration-200"
                >
                  <span className="w-0 group-hover:w-3 overflow-hidden transition-all duration-200 text-blue-600">→</span>
                  {label}
                </NavLink>
              </li>
            ))}
          </ul>
        </div>

        {/* Support */}
        <div
          className={`transition-all duration-700 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}`}
          style={{ transitionDelay: "240ms" }}
        >
          <h3 className="text-xs font-bold uppercase tracking-widest text-gray-900 dark:text-white mb-5">
            Support
          </h3>
          <ul className="space-y-3">
            {SUPPORT_LINKS.map(({ label, path }) => (
              <li key={label}>
                <NavLink
                  to={path}
                  className="group flex items-center gap-1.5 text-sm text-gray-500 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors duration-200"
                >
                  <span className="w-0 group-hover:w-3 overflow-hidden transition-all duration-200 text-blue-600">→</span>
                  {label}
                </NavLink>
              </li>
            ))}
          </ul>

          {/* Contact info */}
          <div className="mt-8 space-y-2">
            <h3 className="text-xs font-bold uppercase tracking-widest text-gray-900 dark:text-white mb-3">
              Contact
            </h3>
            <a
              href="mailto:yoolacademy4@gmail.com"
              className="flex items-center gap-2 text-sm text-gray-500 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors duration-200"
            >
              <FaEnvelope className="text-xs shrink-0" />
              yoolacademy4@gmail.com
            </a>
            <a
              href="https://wa.me/252617527288"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-sm text-gray-500 dark:text-gray-400 hover:text-green-500 transition-colors duration-200"
            >
              <FaWhatsapp className="text-xs shrink-0" />
              +252 617 527 288
            </a>
          </div>
        </div>

        {/* Newsletter */}
        <div
          className={`transition-all duration-700 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}`}
          style={{ transitionDelay: "360ms" }}
        >
          <h3 className="text-xs font-bold uppercase tracking-widest text-gray-900 dark:text-white mb-5">
            Newsletter
          </h3>
          <p className="text-sm text-gray-500 dark:text-gray-400 mb-5 leading-relaxed">
            Stay updated with the latest tech news and course intakes.
          </p>

          {submitted ? (
            <div className="flex items-center gap-2 bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-700 rounded-xl px-4 py-3 text-sm text-green-700 dark:text-green-400">
              <FaCheckCircle />
              <span>You're subscribed!</span>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="flex rounded-xl overflow-hidden shadow-sm border border-gray-200 dark:border-gray-700 focus-within:border-blue-500 focus-within:ring-2 focus-within:ring-blue-500/20 transition-all duration-200">
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Your email address"
                className="w-full text-sm bg-white dark:bg-gray-800 text-gray-900 dark:text-white placeholder-gray-400 px-4 py-3 outline-none"
              />
              <button
                type="submit"
                aria-label="Subscribe"
                className="bg-blue-600 hover:bg-blue-700 active:bg-blue-800 px-4 flex items-center justify-center transition-colors duration-200 shrink-0"
              >
                <FaArrowRight className="text-white text-sm" />
              </button>
            </form>
          )}

          <p className="text-xs text-gray-400 dark:text-gray-600 mt-3">
            No spam. Unsubscribe at any time.
          </p>
        </div>
      </div>

      {/* ── Bottom bar ── */}
      <div className="border-t border-gray-100 dark:border-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-5 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-gray-400 dark:text-gray-600">
          <span>&copy; {new Date().getFullYear()} Yool Academy. All rights reserved.</span>
          <span>Built with ❤️ for future tech leaders.</span>
        </div>
      </div>
    </footer>
  );
}