import React, { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();

  // Handle Navbar background change on scroll
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Home", path: "/" },
    { name: "About", path: "/about" },
    { name: "Services", path: "/services" },
    { name: "Projects", path: "/projects" },
    { name: "Experience", path: "/experience" },
  ];

  return (
    <nav
      className={`fixed top-0 left-0 z-50 w-full transition-all duration-500 ${
        scrolled
          ? "border-b border-indigo-500/20 bg-slate-950/80 backdrop-blur-xl shadow-lg shadow-indigo-500/5 py-3"
          : "border-b border-slate-800/60 bg-slate-950/50 backdrop-blur-md py-4 "
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 lg:px-8">
        
        {/* Animated Logo */}
        <Link
          to="/"
          className="group relative flex items-center gap-1.5 text-2xl font-extrabold tracking-tight"
        >
          <span className="text-white transition-all duration-300 group-hover:text-indigo-200">
            Ahsan
          </span>

          <span className="bg-gradient-to-r from-indigo-400 via-violet-400 to-purple-400 bg-clip-text text-transparent transition-all duration-300 group-hover:from-indigo-300 group-hover:to-pink-400">
            .Dev
          </span>

          {/* Logo Dot Pulse */}
          <span className="absolute -top-1 -right-2 h-2 w-2 rounded-full bg-indigo-400 animate-ping opacity-75" />
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden items-center gap-8 md:flex">
          {navLinks.map((link, index) => {
            const isActive = location.pathname === link.path;
            return (
              <Link
                key={index}
                to={link.path}
                className={`relative py-1 text-sm font-medium transition-colors duration-300 ${
                  isActive ? "text-indigo-400" : "text-slate-300 hover:text-white"
                }`}
              >
                {link.name}

                {/* Animated Bottom Line */}
                <span
                  className={`absolute bottom-0 left-0 h-[2px] w-full bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 transition-transform duration-300 ease-out origin-left ${
                    isActive ? "scale-x-100" : "scale-x-0 hover:scale-x-100"
                  }`}
                />
              </Link>
            );
          })}

          {/* Glowing Animated CTA Button */}
          <Link
            to="/contact"
            className="relative group overflow-hidden rounded-full p-[1px] font-semibold text-sm transition-all duration-300 hover:scale-105 active:scale-95 hover:shadow-[0_0_25px_rgba(99,102,241,0.5)]"
          >
            {/* Spinning Gradient Border */}
            <span className="absolute inset-0 bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 rounded-full animate-pulse" />

            <span className="relative block rounded-full bg-slate-950 px-5 py-2 text-indigo-300 transition-all duration-300 group-hover:bg-transparent group-hover:text-white">
              Contact Me
            </span>
          </Link>
        </div>

        {/* Mobile Hamburger Button */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-label="Toggle Navigation"
          className="relative rounded-xl border border-slate-800 bg-slate-900/60 p-2.5 text-slate-300 transition-all hover:border-indigo-500 hover:text-white md:hidden"
        >
          <div className="w-6 h-5 flex flex-col justify-between items-center">
            <span
              className={`h-0.5 w-full bg-current transition-all duration-300 origin-left ${
                mobileMenuOpen ? "rotate-45 translate-x-1" : ""
              }`}
            />
            <span
              className={`h-0.5 w-full bg-current transition-all duration-300 ${
                mobileMenuOpen ? "opacity-0" : ""
              }`}
            />
            <span
              className={`h-0.5 w-full bg-current transition-all duration-300 origin-left ${
                mobileMenuOpen ? "-rotate-45 translate-x-1" : ""
              }`}
            />
          </div>
        </button>
      </div>

      {/* Mobile Drawer Menu */}
      <div
        className={`md:hidden overflow-hidden transition-all duration-500 ease-in-out border-b border-indigo-500/20 bg-slate-950/95 backdrop-blur-2xl ${
          mobileMenuOpen ? "max-h-96 opacity-100 py-6" : "max-h-0 opacity-0 py-0"
        }`}
      >
        <div className="flex flex-col gap-4 px-6">
          {navLinks.map((link, index) => (
            <Link
              key={index}
              to={link.path}
              onClick={() => setMobileMenuOpen(false)}
              className="text-base font-medium text-slate-300 hover:text-indigo-400 transition-colors py-1"
            >
              {link.name}
            </Link>
          ))}

          <Link
            to="/contact"
            onClick={() => setMobileMenuOpen(false)}
            className="mt-2 text-center rounded-xl bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 py-3 text-sm font-semibold text-white shadow-lg shadow-indigo-500/30 active:scale-95"
          >
            Contact Me
          </Link>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;