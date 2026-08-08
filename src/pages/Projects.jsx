import React, { useState, useCallback } from "react";
import Particles from "react-tsparticles";
import { loadSlim } from "tsparticles-slim";

const Projects = () => {
  // Selected project state for modal
  const [selectedProject, setSelectedProject] = useState(null);

  const particlesInit = useCallback(async (engine) => {
    await loadSlim(engine);
  }, []);

  const projectsList = [
    {
      title: "Netflix Clone Web App",
      description: "A responsive Netflix UI replica built with modern frontend tools, featuring custom carousels, dynamic content grids, and realistic layout architecture.",
      tags: ["React.js", "Tailwind CSS", "JavaScript", "HTML5"],
      github: "https://github.com/ahsanalial8445-debug/netflix-website.git",
      demo: "#",
      image: "https://images.unsplash.com/photo-1574375927938-d5a98e8ffe85?auto=format&fit=crop&q=80&w=600"
    },
    {
      title: "API Store App (E-Commerce)",
      description: "Single Page Application (SPA) online store integrated with external REST APIs to dynamically fetch products, display categories, and handle state.",
      tags: ["React.js", "REST API", "Tailwind CSS", "State Management"],
      github: "https://github.com/ahsanalial8445-debug/react-fetch-api-store.git",
      demo: "#",
      image: "https://images.unsplash.com/photo-1472851294608-062f824d29cc?auto=format&fit=crop&q=80&w=600"
    },
    {
      title: "React Calculator App",
      description: "A fully functional digital calculator application supporting instant expression evaluation, clean error handling, and a sleek modern dark theme UI.",
      tags: ["React.js", "JavaScript", "Tailwind CSS", "CSS3"],
      github: "https://github.com/ahsanalial8445-debug/react-calculator.git",
      demo: "#",
      image: "https://images.unsplash.com/photo-1587145820266-a5951ee6f620?auto=format&fit=crop&q=80&w=600"
    },
    {
      title: "Modern Responsive Website",
      description: "A multi-section responsive web platform optimized for cross-device compatibility, mobile-first layouts, and smooth transition animations.",
      tags: ["HTML5", "CSS3", "JavaScript", "Responsive Design"],
      github: "https://github.com/ahsanalial8445-debug/website-.git",
      demo: "#",
      image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=600"
    },
    {
      title: "Amazon Homepage Replica",
      description: "High-fidelity frontend clone of Amazon featuring complex navigational headers, product grid showcases, and responsive hero banners.",
      tags: ["React.js", "Tailwind CSS", "Flexbox/Grid"],
      github: "https://github.com/ahsanalial8445-debug",
      demo: "#",
      image: "https://images.unsplash.com/photo-1523474253046-8cd2748b5fd2?auto=format&fit=crop&q=80&w=600"
    },
    {
      title: "Full-Stack Portfolio System",
      description: "Interactive personal developer portfolio featuring custom dynamic particle canvas animations, glassmorphic design cards, and clean routing.",
      tags: ["React.js", "tsparticles", "Tailwind CSS"],
      github: "https://github.com/ahsanalial8445-debug",
      demo: "#",
      image: "https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?auto=format&fit=crop&q=80&w=600"
    }
  ];

  return (
    <div id="projects" className="relative min-h-screen bg-[#05070f] text-white overflow-hidden flex flex-col justify-center items-center px-6 lg:px-20 py-20">
      
      {/* Background Animation */}
      <Particles
        id="projects-tsparticles"
        init={particlesInit}
        className="absolute inset-0 z-0 pointer-events-auto"
        options={{
          background: { color: { value: "transparent" } },
          fpsLimit: 120,
          interactivity: {
            events: { onHover: { enable: true, mode: "repulse" } },
            modes: { repulse: { distance: 120, duration: 0.4 } },
          },
          particles: {
            color: { value: ["#a855f7", "#38bdf8", "#ec4899"] },
            move: {
              enable: true,
              speed: 0.8,
              direction: "none",
              random: true,
              outModes: { default: "out" },
            },
            number: { density: { enable: true, area: 800 }, value: 90 },
            opacity: { value: { min: 0.1, max: 0.7 } },
            shape: { type: ["circle", "triangle"] },
            size: { value: { min: 1, max: 3 } },
          },
          detectRetina: true,
        }}
      />

      {/* Glow Effects */}
      <div className="absolute top-1/4 right-10 w-96 h-96 bg-purple-600/10 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-10 left-10 w-96 h-96 bg-cyan-600/10 rounded-full blur-[140px] pointer-events-none" />

      {/* Main Content */}
      <div className="relative z-10 max-w-6xl w-full space-y-12">
        
        {/* Header */}
        <div className="text-center space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-purple-500/30 bg-purple-500/10 backdrop-blur-md text-xs font-medium text-purple-300">
            MY RECENT WORKS
          </div>
          <h2 className="text-4xl sm:text-5xl font-extrabold tracking-tight">
            Featured <span className="bg-gradient-to-r from-purple-400 via-pink-400 to-cyan-400 bg-clip-text text-transparent">Projects</span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-purple-500 to-cyan-500 mx-auto rounded-full" />
        </div>

        {/* Project Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projectsList.map((project, index) => (
            <div
              key={index}
              onClick={() => setSelectedProject(project)}
              className="group cursor-pointer bg-slate-900/40 border border-white/10 rounded-2xl overflow-hidden backdrop-blur-xl flex flex-col justify-between hover:border-purple-500/50 hover:shadow-2xl hover:shadow-purple-500/10 transition-all duration-300 hover:-translate-y-2"
            >
              {/* Project Image Box */}
              <div className="relative h-48 overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#05070f] via-transparent to-transparent opacity-80" />
              </div>

              {/* Details Content */}
              <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                <div className="space-y-2">
                  <h3 className="text-xl font-bold text-white group-hover:text-cyan-400 transition-colors duration-300">
                    {project.title}
                  </h3>
                  <p className="text-slate-400 text-sm leading-relaxed line-clamp-3">
                    {project.description}
                  </p>
                </div>

                {/* Tech Tags */}
                <div className="flex flex-wrap gap-2 pt-2">
                  {project.tags.map((tag, idx) => (
                    <span
                      key={idx}
                      className="text-[10px] font-medium px-2.5 py-0.5 rounded-full bg-purple-500/10 border border-purple-500/20 text-purple-300"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Buttons */}
                <div className="pt-4 border-t border-white/5 flex gap-3">
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noreferrer"
                    onClick={(e) => e.stopPropagation()}
                    className="flex-1 py-2 rounded-lg border border-slate-700 bg-slate-800/50 text-center text-xs font-semibold text-slate-300 hover:bg-slate-700 hover:text-white transition-colors"
                  >
                    GitHub Repository
                  </a>
                  <a
                    href={project.demo}
                    target="_blank"
                    rel="noreferrer"
                    onClick={(e) => e.stopPropagation()}
                    className="px-3 py-2 rounded-lg bg-gradient-to-r from-purple-600 to-cyan-500 text-center text-xs font-semibold text-white hover:opacity-90 transition-opacity"
                  >
                    Live Demo
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>

      {/* Detail Modal / Popup */}
      {selectedProject && (
        <div 
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fadeIn"
          onClick={() => setSelectedProject(null)}
        >
          <div 
            className="relative w-full max-w-2xl bg-[#0b0f19] border border-purple-500/30 rounded-2xl overflow-hidden shadow-2xl text-white my-8 max-h-[90vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close Button */}
            <button
              onClick={() => setSelectedProject(null)}
              className="absolute top-4 right-4 z-10 w-9 h-9 rounded-full bg-black/60 hover:bg-purple-600 text-white flex items-center justify-center transition-colors border border-white/10"
            >
              ✕
            </button>

            {/* Modal Image Header */}
            <div className="relative h-60 sm:h-72 w-full">
              <img
                src={selectedProject.image}
                alt={selectedProject.title}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0b0f19] via-transparent to-transparent" />
            </div>

            {/* Modal Body */}
            <div className="p-6 sm:p-8 space-y-6">
              <h3 className="text-2xl sm:text-3xl font-extrabold bg-gradient-to-r from-purple-400 via-pink-400 to-cyan-400 bg-clip-text text-transparent">
                {selectedProject.title}
              </h3>

              <div className="space-y-2">
                <h4 className="text-xs font-semibold text-purple-400 uppercase tracking-wider">
                  Project Overview
                </h4>
                <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
                  {selectedProject.description}
                </p>
              </div>

              {/* Technologies */}
              <div className="space-y-2">
                <h4 className="text-xs font-semibold text-cyan-400 uppercase tracking-wider">
                  Technologies Used
                </h4>
                <div className="flex flex-wrap gap-2">
                  {selectedProject.tags.map((tag, idx) => (
                    <span
                      key={idx}
                      className="text-xs font-medium px-3 py-1 rounded-full bg-purple-500/10 border border-purple-500/20 text-purple-300"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              {/* Links */}
              <div className="flex gap-4 pt-4 border-t border-white/10">
                <a
                  href={selectedProject.github}
                  target="_blank"
                  rel="noreferrer"
                  className="flex-1 py-3 rounded-xl border border-slate-700 bg-slate-800/60 text-center text-sm font-semibold text-slate-200 hover:bg-slate-700 hover:text-white transition-colors"
                >
                  GitHub Repository
                </a>
                <a
                  href={selectedProject.demo}
                  target="_blank"
                  rel="noreferrer"
                  className="flex-1 py-3 rounded-xl bg-gradient-to-r from-purple-600 to-cyan-500 text-center text-sm font-semibold text-white hover:opacity-90 transition-opacity"
                >
                  Live Demo
                </a>
              </div>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};

export default Projects;