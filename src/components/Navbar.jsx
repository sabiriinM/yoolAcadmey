import React, { useState, useEffect, useContext } from "react";
import { ThemeContext } from "../context/ThemeContext";
import { NavLink } from "react-router-dom";
import { FaBars, FaMoon, FaSun, FaTimes} from "react-icons/fa";
import imag from "../assets/logo.png";

const navLinks = [
  { name: "Home", path: "/" },
  { name: "About", path: "/about" },
  { name: "Courses", path: "/courses" },
  { name: "Consultancy", path: "/consultancy" },
  { name: "Gallery", path: "/gallery" },
  { name: "Blog", path: "/blog" },
];

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { theme, toggleTheme } = useContext(ThemeContext);

  // Shadow marka la scroll-gareeyaa
  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Menu xir marka screen size weynaan
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 768) setIsMenuOpen(false);
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const closeMenu = () => setIsMenuOpen(false);

  return (
    <>
      <header
        className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 bg-white dark:bg-gray-900 ${
          scrolled ? "shadow-md" : "shadow-sm"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 py-2 flex items-center justify-between">
          {/* Hamburger Icon — Mobile (bidix bidix ah, left) */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden text-2xl cursor-pointer text-base dark:text-white focus:outline-none"
            aria-label="Toggle menu"
          >
            {isMenuOpen ? <FaTimes /> : <FaBars />}
          </button>

          {/* Logo */}
          <div className="flex items-center gap-2">
            <img src={imag} alt="Yool Academy Logo" className="w-16 h-14" />
            <h1 className="text-2xl font-bold font-display text-base dark:text-white">
              <span className="text-primary">Yool</span> Academy
            </h1>
          </div>

          {/* Desktop Menu */}
          <nav className="hidden md:flex gap-6 text-sm font-medium">
            {navLinks.map(({ name, path }) => (
              <NavLink
                key={path}
                to={path}
                className={({ isActive }) =>
                  isActive
                    ? "text-primary border-b-2 border-blue-500 text-lg font-display pb-0.5 transition-all"
                    : "text-black dark:text-white hover:text-primary text-lg font-display transition-colors duration-200"
                }
              >
                {name}
              </NavLink>
            ))}
          </nav>

          {/* Right Side: Contact + Theme Toggle */}
          <div className="flex items-center gap-3">
            <NavLink to="/contact">
              <button className="hidden md:flex bg-primary hover:bg-primary/90 active:scale-95 text-white px-5 py-2 rounded-full text-sm font-medium font-display transition-all duration-200">
                Contact Us
              </button>
            </NavLink>

            {/* Dark Mode Toggle */}
            <button
              onClick={toggleTheme}
              className="p-2 rounded-full font-display bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600 transition-all duration-200"
              aria-label="Toggle theme"
            >
              {theme === "dark" ? (
                <FaSun className="w-5 h-5 text-yellow-400" />
              ) : (
                <FaMoon className="w-5 h-5 text-gray-700" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Menu — Animated Dropdown */}
        <div
          className={`md:hidden overflow-hidden transition-all duration-300 ease-in-out ${
            isMenuOpen ? "max-h-screen opacity-100" : "max-h-0 opacity-0"
          } bg-white dark:bg-gray-900 border-t border-gray-100 dark:border-gray-700`}
        >
          <nav className="flex flex-col px-6 pt-3 pb-2">
            {navLinks.map(({ name, path }) => (
              <NavLink
                key={path}
                to={path}
                onClick={closeMenu}
                className={({ isActive }) =>
                  `py-3 text-base font-medium border-b font-display border-gray-100 dark:border-gray-800 transition-colors duration-200 ${
                    isActive
                      ? "text-primary"
                      : "text-black dark:text-white hover:text-primary"
                  }`
                }
              >
                {name}
              </NavLink>
            ))}
          </nav>

          {/* Mobile Contact Button */}
          <div className="px-6 py-4">
            <NavLink to="/contact" onClick={closeMenu}>
              <button className="w-full bg-primary hover:bg-primary/90 active:scale-95 text-white py-2.5 rounded-full font-medium font-display transition-all duration-200">
                Contact Us
              </button>
            </NavLink>
          </div>
        </div>
      </header>

      {/* Overlay marka mobile menu furan yahay */}
      {isMenuOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/20 md:hidden"
          onClick={closeMenu}
        />
      )}
    </>
  );
}