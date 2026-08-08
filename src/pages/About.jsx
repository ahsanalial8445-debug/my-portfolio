

import React, { useCallback } from "react";
import Particles from "react-tsparticles";
import { loadSlim } from "tsparticles-slim";

const About = () => {
  // Constellation / Tech Mesh Network Background Animation
  const particlesInit = useCallback(async (engine) => {
    await loadSlim(engine);
  }, []);

  const stats = [
    { label: "Years Experience", value: "3+" },
    { label: "Projects Completed", value: "30+" },
    { label: "Happy Clients", value: "20+" },
    { label: "Code Quality", value: "99%" },
  ];

  const skills = [
    {
      category: "Frontend",
      icon: (
        <svg className="w-6 h-6 text-cyan-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
        </svg>
      ),
      items: ["React.js", "Next.js", "Tailwind CSS", "TypeScript", "Redux Toolkit"],
    },
    {
      category: "Backend",
      icon: (
        <svg className="w-6 h-6 text-purple-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 12h14M12 5l7 7-7 7" />
        </svg>
      ),
      items: ["Node.js", "Express.js", "REST APIs", "GraphQL", "JWT Auth"],
    },
    {
      category: "Database & DevOps",
      icon: (
        <svg className="w-6 h-6 text-pink-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 7v10c0 2.21 3.582 4 8 4s8-1.79 8-4V7M4 7c0 2.21 3.582 4 8 4s8-1.79 8-4M4 7c0-2.21 3.582-4 8-4s8 1.79 8 4" />
        </svg>
      ),
      items: ["MongoDB", "PostgreSQL", "Docker", "Git/GitHub", "Vercel / AWS"],
    },
  ];

  return (
    <section className="relative min-h-screen bg-[#05070f] text-white py-20 px-6 lg:px-20 overflow-hidden flex flex-col justify-center">
      
      {/* Network Mesh Background Particles (Connected Constellation Theme) */}
      <Particles
        id="tsparticles-about"
        init={particlesInit}
        className="absolute inset-0 z-0 pointer-events-none"
        options={{
          background: { color: { value: "transparent" } },
          fpsLimit: 120,
          particles: {
            color: { value: ["#38bdf8", "#a855f7", "#ec4899"] },
            links: {
              color: "#38bdf8",
              distance: 140,
              enable: true,
              opacity: 0.18,
              width: 1,
            },
            move: {
              enable: true,
              speed: 0.7,
              direction: "none",
              outModes: { default: "bounce" },
            },
            number: {
              density: { enable: true, area: 900 },
              value: 70,
            },
            opacity: { value: { min: 0.2, max: 0.6 } },
            shape: { type: "circle" },
            size: { value: { min: 1, max: 3 } },
          },
          detectRetina: true,
        }}
      />

      {/* Ambient Background Glows */}
      <div className="absolute top-1/3 -left-20 w-96 h-96 bg-purple-600/10 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-10 right-0 w-96 h-96 bg-cyan-500/10 rounded-full blur-[140px] pointer-events-none" />

      {/* Main Section Container */}
      <div className="relative z-10 max-w-6xl mx-auto w-full space-y-16">
        
        {/* Section Header */}
        <div className="text-center space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-cyan-500/30 bg-cyan-500/10 text-cyan-300 text-xs font-semibold uppercase tracking-widest">
            Get To Know Me
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight">
            About <span className="bg-gradient-to-r from-cyan-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">My Journey</span>
          </h2>
          <p className="text-slate-400 max-w-2xl mx-auto text-sm sm:text-base">
            Passionate about crafting digital experiences that seamlessly blend functionality with modern aesthetics.
          </p>
        </div>

        {/* Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* Bio Card */}
          <div className="lg:col-span-7 bg-slate-900/40 border border-white/10 backdrop-blur-xl rounded-3xl p-8 space-y-6 shadow-2xl relative overflow-hidden group hover:border-purple-500/30 transition-all duration-500">
            <div className="absolute top-0 right-0 w-32 h-32 bg-purple-500/10 rounded-full blur-2xl group-hover:bg-purple-500/20 transition-all" />
            
            <h3 className="text-2xl font-bold text-slate-100 flex items-center gap-3">
              <span className="w-3 h-3 rounded-full bg-cyan-400" />
              Who I Am & What I Do
            </h3>

            <p className="text-slate-300 leading-relaxed text-sm sm:text-base">
              Hello! I'm a passionate full-stack developer dedicated to building high-performance, responsive web applications. With a strong foundation in modern JavaScript frameworks and scalable backend systems, I transform complex ideas into intuitive software.
            </p>

            <p className="text-slate-400 leading-relaxed text-sm sm:text-base">
              Whether building slick user interfaces or optimizing backend architecture, my goal is always to deliver clean, maintainable code and exceptional user experiences.
            </p>

            {/* Quick Stats Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-4 border-t border-white/10">
              {stats.map((stat, idx) => (
                <div key={idx} className="text-center p-3 rounded-2xl bg-white/5 border border-white/5">
                  <div className="text-2xl sm:text-3xl font-extrabold text-cyan-400">{stat.value}</div>
                  <div className="text-xs text-slate-400 mt-1 font-medium">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Tech Stack / Skill Categories */}
          <div className="lg:col-span-5 flex flex-col justify-between gap-4">
            {skills.map((skillGroup, idx) => (
              <div
                key={idx}
                className="bg-slate-900/40 border border-white/10 backdrop-blur-xl rounded-2xl p-5 hover:border-cyan-500/40 hover:bg-slate-900/60 transition-all duration-300 shadow-xl group"
              >
                <div className="flex items-center gap-3 mb-3">
                  <div className="p-2 rounded-xl bg-white/5 border border-white/10 group-hover:scale-110 transition-transform">
                    {skillGroup.icon}
                  </div>
                  <h4 className="font-bold text-lg text-slate-200">{skillGroup.category}</h4>
                </div>

                <div className="flex flex-wrap gap-2">
                  {skillGroup.items.map((skill, sIdx) => (
                    <span
                      key={sIdx}
                      className="px-3 py-1 rounded-lg text-xs font-medium bg-slate-800/80 text-slate-300 border border-white/5 hover:border-cyan-400/50 hover:text-cyan-300 transition-colors"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>

        </div>

        {/* Bottom Banner Quote Card */}
        <div className="relative p-8 rounded-3xl bg-gradient-to-r from-purple-900/20 via-slate-900/50 to-cyan-900/20 border border-white/10 backdrop-blur-xl text-center space-y-3">
          <p className="text-lg sm:text-xl font-medium text-slate-200 italic">
            "Code is like humor. When you have to explain it, it’s bad."
          </p>
          <p className="text-xs text-cyan-400 uppercase tracking-widest font-semibold">— Cory House</p>
        </div>

      </div>
    </section>
  );
};

export default About;

