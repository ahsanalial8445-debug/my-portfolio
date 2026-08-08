import React, { useCallback, useState, useEffect } from "react";
import Particles from "react-tsparticles";
import ahsan from "../assets/ahsan.jpeg";
import { loadSlim } from "tsparticles-slim";

// Extra sections ko import karen
import About from "./About";
import Services from "./Services";
import Projects from "./Projects";
import Experience from "./Experience";
import Contact from "./Contact";

// Typewriter Component only for Name
const Typewriter = ({ text, delay = 150, pause = 1500 }) => {
  const [currentText, setCurrentText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const timeout = setTimeout(() => {
      if (!isDeleting) {
        setCurrentText(text.substring(0, currentText.length + 1));
        if (currentText === text) {
          setTimeout(() => setIsDeleting(true), pause);
        }
      } else {
        setCurrentText(text.substring(0, currentText.length - 1));
        if (currentText === "") {
          setIsDeleting(false);
        }
      }
    }, isDeleting ? 70 : delay);

    return () => clearTimeout(timeout);
  }, [currentText, isDeleting, text, delay, pause]);

  return (
    <span>
      {currentText}
      <span className="animate-pulse text-cyan-400">|</span>
    </span>
  );
};

const Home = () => {
  const particlesInit = useCallback(async (engine) => {
    await loadSlim(engine);
  }, []);

  return (
    <div>
      {/* Hero / Main Section */}
      <div className="relative min-h-screen bg-[#05070f] text-white overflow-hidden flex items-center justify-center px-6 lg:px-20">
        
        {/* Interactive Particle Background */}
        <Particles
          id="tsparticles"
          init={particlesInit}
          className="absolute inset-0 z-0 pointer-events-auto"
          options={{
            background: { color: { value: "transparent" } },
            fpsLimit: 120,
            interactivity: {
              events: {
                onHover: { enable: true, mode: "grab" },
              },
              modes: {
                grab: { distance: 140, links: { opacity: 0.35, color: "#a855f7" } },
              },
            },
            particles: {
              color: { value: ["#ffffff", "#a855f7", "#38bdf8"] },
              links: {
                color: "#38bdf8",
                distance: 120,
                enable: false,
                opacity: 0.2,
                width: 1,
              },
              move: {
                enable: true,
                speed: 0.6,
                direction: "none",
                random: true,
                straight: false,
                outModes: { default: "out" },
              },
              number: {
                density: { enable: true, area: 800 },
                value: 110,
              },
              opacity: {
                value: { min: 0.1, max: 0.8 },
                animation: { enable: true, speed: 1.5, minimumValue: 0.1 },
              },
              shape: { type: ["circle", "square"] },
              size: { value: { min: 1, max: 3 } },
            },
            detectRetina: true,
          }}
        />

        {/* Animated Glowing Orbs */}
        <div className="absolute top-1/4 left-10 w-80 h-80 bg-purple-600/15 rounded-full blur-[120px] pointer-events-none animate-pulse" />
        <div className="absolute bottom-1/4 right-10 w-96 h-96 bg-cyan-500/15 rounded-full blur-[140px] pointer-events-none animate-pulse" />

        {/* Main Hero Container */}
        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center max-w-6xl w-full py-12">
          
          {/* Left Text Content */}
          <div className="lg:col-span-7 text-left space-y-6">
            
            {/* Status Badge */}
            <div className=" mt-10 inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-purple-500/30 bg-purple-500/10 backdrop-blur-md text-xs font-medium text-purple-300">
              <span className="w-2 h-2 rounded-full bg-cyan-400 animate-ping" />
              Available for New Projects
            </div>

            {/* Typing Animation ONLY on Name */}
            <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tight leading-tight min-h-[80px]">
              Hi, I'm{" "}
              <span className="bg-gradient-to-r from-purple-400 via-pink-400 to-cyan-400 bg-clip-text text-transparent">
                <Typewriter text="Ahsan Ali" delay={150} />
              </span>
            </h1>

            {/* Simple Static Text for Web Developer */}
            <p className="text-xl sm:text-2xl font-semibold text-slate-300">
              I am a <span className="text-cyan-400">Web Developer</span>
            </p>

            <p className="text-slate-400 text-base leading-relaxed max-w-xl">
              I turn ideas into <strong className="text-white">modern digital experiences</strong> with clean code, powerful functionality, and beautiful UI.
              Focused on <strong className="text-white">React.js and full-stack development</strong>, I build web solutions that are fast, scalable, and made to stand out.
            </p>

            {/* Action Buttons */}
            <div className="flex flex-wrap gap-4 pt-2">
            <a href="#projects">
  <button className="px-6 py-3 rounded-xl bg-gradient-to-r from-purple-600 to-indigo-600 text-white font-medium shadow-lg shadow-purple-500/25 hover:shadow-purple-500/40 hover:scale-105 transition-all duration-300">
    View My Work
  </button>
</a>
            <a href="/Ahsan_Ali_CV_v2.pdf" download="Ahsan_Ali_CV_v2.pdf">
  <button className="px-6 py-3 rounded-xl border border-slate-700 bg-slate-900/60 backdrop-blur-md text-slate-200 font-medium hover:bg-gradient-to-r hover:from-cyan-500 hover:to-pink-500 hover:text-white hover:border-transparent hover:shadow-lg hover:shadow-cyan-500/25 hover:scale-105 transition-all duration-300 flex items-center gap-2 cursor-pointer">
    <svg 
      className="w-5 h-5" 
      fill="none" 
      stroke="currentColor" 
      viewBox="0 0 24 24" 
      xmlns="http://www.w3.org/2000/svg"
    >
      <path 
        strokeLinecap="round" 
        strokeLinejoin="round" 
        strokeWidth="2" 
        d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" 
      />
    </svg>
    <span>Download CV</span>
  </button>
</a>
            </div>
          </div>

          {/* Right Glassmorphism Photo Wrapper */}
          <div className="lg:col-span-5 flex justify-center">
            <div className="relative group">
              
              {/* Image Outer Glow */}
              <div className="absolute -inset-1 bg-gradient-to-r from-purple-600 to-cyan-500 rounded-full blur-xl opacity-50 group-hover:opacity-80 transition duration-500" />
              
              {/* Image Frame */}
              <div className="relative w-64 h-64 sm:w-80 sm:h-80 rounded-full p-2 bg-slate-900/80 border border-white/10 backdrop-blur-xl overflow-hidden shadow-2xl">
                <img
                  src={ahsan}
                  alt="Profile"
                  className="w-full h-full object-cover rounded-full group-hover:scale-105 transition-transform duration-500"
                />
              </div>
            </div>
          </div>

        </div>

        {/* Scroll Down Indicator */}
        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-1 text-slate-400 text-xs tracking-widest uppercase opacity-70 hover:opacity-100 transition-opacity cursor-pointer">
          <span>Scroll</span>
          <span className="animate-bounce text-cyan-400">↓</span>
        </div>
      </div>

      {/* Other Sections for Home Page */}
      <About />
      <Services />
      <Projects />
      <Experience />
      <Contact />
    </div>
  );
};

export default Home;