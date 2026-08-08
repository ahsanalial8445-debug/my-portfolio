import React, { useCallback } from "react";
import Particles from "react-tsparticles";
import { loadSlim } from "tsparticles-slim";

const Experience = () => {
  const particlesInit = useCallback(async (engine) => {
    await loadSlim(engine);
  }, []);

  const experiences = [
    {
      role: "Frontend Web Developer (Intern)",
      company: "Software House / Tech Startup",
      duration: "3 Months",
      type: "Internship / Practical Work",
      description:
        "Worked on developing clean, responsive, and interactive web user interfaces using HTML, CSS, Tailwind CSS, JavaScript, and React JS. Focused on UI component architecture, API integration, and performance optimization.",
      skills: ["React JS", "Tailwind CSS", "JavaScript", "HTML5 & CSS3", "REST APIs", "Git/GitHub"],
      highlights: [
        "Built responsive UI components and Web application clones.",
        "Integrated dynamic REST APIs into Single Page Applications (SPAs).",
        "Collaborated on code optimization and cross-browser compatibility.",
      ],
    },
    {
      role: "Frontend Web Developer",
      company: "Self-Employed / Personal Projects",
      duration: "Ongoing",
      type: "Hands-on Practice",
      description:
        "Designed and deployed multiple frontend applications including e-commerce API stores, web clones, and interactive calculators hosted on cloud platforms like Vercel.",
      skills: ["React JS", "Vite", "Component State Management", "Tailwind CSS"],
      highlights: [
        "Deployed functional React applications with zero production runtime errors.",
        "Created modular CSS utility setups for rapid UI development.",
      ],
    },
  ];

  return (
    <div className="relative min-h-screen bg-[#05070f] text-white overflow-hidden flex flex-col justify-center items-center px-6 lg:px-20 py-20">
      
      {/* Background Particles Animation */}
      <Particles
        id="experience-tsparticles"
        init={particlesInit}
        className="absolute inset-0 z-0 pointer-events-auto"
        options={{
          background: { color: { value: "transparent" } },
          fpsLimit: 120,
          interactivity: {
            events: { onHover: { enable: true, mode: "grab" } },
            modes: { grab: { distance: 140, links: { opacity: 0.4, color: "#38bdf8" } } },
          },
          particles: {
            color: { value: ["#38bdf8", "#a855f7", "#34d399"] },
            move: {
              enable: true,
              speed: 0.6,
              direction: "top",
              random: true,
              outModes: { default: "out" },
            },
            number: { density: { enable: true, area: 800 }, value: 70 },
            opacity: { value: { min: 0.1, max: 0.7 } },
            shape: { type: ["circle", "square"] },
            size: { value: { min: 1, max: 3 } },
          },
          detectRetina: true,
        }}
      />

      {/* Ambient Background Glows */}
      <div className="absolute top-1/3 left-10 w-96 h-96 bg-cyan-600/10 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-10 right-10 w-96 h-96 bg-purple-600/10 rounded-full blur-[140px] pointer-events-none" />

      {/* Main Container */}
      <div className="relative z-10 max-w-4xl w-full space-y-12">
        
        {/* Header */}
        <div className="text-center space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-cyan-500/30 bg-cyan-500/10 backdrop-blur-md text-xs font-medium text-cyan-300">
            MY JOURNEY
          </div>
          <h2 className="text-4xl sm:text-5xl font-extrabold tracking-tight">
            Work <span className="bg-gradient-to-r from-cyan-400 via-sky-400 to-purple-400 bg-clip-text text-transparent">Experience</span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-cyan-500 to-purple-500 mx-auto rounded-full" />
        </div>

        {/* Timeline Layout */}
        <div className="relative border-l-2 border-slate-800 ml-4 md:ml-32 space-y-10">
          {experiences.map((exp, index) => (
            <div key={index} className="relative pl-6 md:pl-8 group">
              
              {/* Timeline Indicator Dot */}
              <div className="absolute -left-[9px] top-1.5 w-4 h-4 rounded-full bg-slate-900 border-2 border-cyan-400 group-hover:bg-cyan-400 group-hover:scale-125 transition-all duration-300 shadow-md shadow-cyan-500/50" />

              {/* Experience Card */}
              <div className="bg-slate-900/40 border border-white/10 rounded-2xl p-6 backdrop-blur-xl space-y-4 hover:border-cyan-500/40 transition-all duration-300 hover:shadow-xl hover:shadow-cyan-500/10">
                
                {/* Role & Duration Header */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-white/5 pb-4">
                  <div>
                    <h3 className="text-xl font-bold text-white group-hover:text-cyan-400 transition-colors">
                      {exp.role}
                    </h3>
                    <p className="text-sm text-cyan-300 font-medium">{exp.company}</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-xs px-3 py-1 rounded-full bg-purple-500/10 border border-purple-500/20 text-purple-300 font-medium">
                      {exp.duration}
                    </span>
                    <span className="text-xs px-3 py-1 rounded-full bg-slate-800 border border-slate-700 text-slate-300">
                      {exp.type}
                    </span>
                  </div>
                </div>

                {/* Description */}
                <p className="text-slate-300 text-sm leading-relaxed">
                  {exp.description}
                </p>

                {/* Key Achievements Bullet Points */}
                <ul className="space-y-1.5 text-xs text-slate-400 list-disc list-inside">
                  {exp.highlights.map((point, idx) => (
                    <li key={idx} className="marker:text-cyan-400">
                      {point}
                    </li>
                  ))}
                </ul>

                {/* Tech Badges */}
                <div className="pt-3 flex flex-wrap gap-2">
                  {exp.skills.map((skill, idx) => (
                    <span
                      key={idx}
                      className="text-[11px] font-medium px-2.5 py-1 rounded-md bg-slate-800/80 border border-slate-700 text-slate-300"
                    >
                      {skill}
                    </span>
                  ))}
                </div>

              </div>
            </div>
          ))}
        </div>

      </div>

    </div>
  );
};

export default Experience;