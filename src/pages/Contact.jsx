import React, { useCallback, useState } from "react";
import Particles from "react-tsparticles";
import { loadSlim } from "tsparticles-slim";

const Contact = () => {
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });

  // Apna WhatsApp number yahan likhein (Country Code ke sath, bina '+' sign ke)
  // Example: "923001234567"
  const whatsappNumber = "923060872492";

  const particlesInit = useCallback(async (engine) => {
    await loadSlim(engine);
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();

    // WhatsApp Message Format
    const formattedText = `*New Portfolio Message!*%0A%0A*Name:* ${formData.name}%0A*Email:* ${formData.email}%0A*Message:* ${formData.message}`;
    
    // Direct WhatsApp API Link
    const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${formattedText}`;

    // Redirect user to WhatsApp
    window.open(whatsappUrl, "_blank");

    setFormData({ name: "", email: "", message: "" });
  };

  return (
    <div className="relative min-h-screen bg-[#05070f] text-white overflow-hidden flex flex-col justify-center items-center px-6 lg:px-20 py-20">
      
      {/* High-Impression Interactive Constellation Particles */}
      <Particles
        id="contact-tsparticles"
        init={particlesInit}
        className="absolute inset-0 z-0 pointer-events-auto"
        options={{
          background: { color: { value: "transparent" } },
          fpsLimit: 120,
          interactivity: {
            events: {
              onHover: { enable: true, mode: "grab" },
              onClick: { enable: true, mode: "push" },
            },
            modes: {
              grab: { distance: 180, links: { opacity: 0.6, color: "#a855f7" } },
              push: { quantity: 4 },
            },
          },
          particles: {
            color: { value: ["#a855f7", "#38bdf8", "#ec4899"] },
            links: {
              color: "#a855f7",
              distance: 130,
              enable: true,
              opacity: 0.3,
              width: 1,
            },
            move: {
              enable: true,
              speed: 1,
              direction: "none",
              random: true,
              outModes: { default: "bounce" },
            },
            number: { density: { enable: true, area: 800 }, value: 85 },
            opacity: { value: { min: 0.2, max: 0.8 } },
            shape: { type: "circle" },
            size: { value: { min: 1, max: 3.5 } },
          },
          detectRetina: true,
        }}
      />

      {/* Ambient Background Glows */}
      <div className="absolute top-1/4 left-10 w-96 h-96 bg-purple-600/15 rounded-full blur-[140px] pointer-events-none animate-pulse" />
      <div className="absolute bottom-1/4 right-10 w-96 h-96 bg-cyan-500/15 rounded-full blur-[140px] pointer-events-none animate-pulse" />

      {/* Main Content */}
      <div className="relative z-10 max-w-6xl w-full space-y-12">
        
        {/* Header */}
        <div className="text-center space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-purple-500/30 bg-purple-500/10 backdrop-blur-md text-xs font-medium text-purple-300">
            LET'S CONNECT
          </div>
          <h2 className="text-4xl sm:text-5xl font-extrabold tracking-tight">
            Contact <span className="bg-gradient-to-r from-purple-400 via-pink-400 to-cyan-400 bg-clip-text text-transparent">Me</span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-purple-500 to-cyan-500 mx-auto rounded-full" />
        </div>

        {/* Grid Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
          
          {/* Left Side: Contact Information */}
          <div className="lg:col-span-5 bg-slate-900/40 border border-white/10 rounded-3xl p-8 backdrop-blur-xl flex flex-col justify-between space-y-8 hover:border-purple-500/40 transition-all duration-300">
            <div className="space-y-4">
              <h3 className="text-2xl font-bold text-white">Get In Touch</h3>
              <p className="text-slate-400 text-sm leading-relaxed">
                Have a project idea, web application request, or collaboration opportunity? Feel free to reach out directly via WhatsApp or Email.
              </p>
            </div>

            {/* Info Items */}
            <div className="space-y-6">
              
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-2xl bg-purple-500/10 border border-purple-500/20 flex items-center justify-center text-cyan-400 text-xl">
                  📧
                </div>
                <div>
                  <p className="text-xs text-slate-400 uppercase font-semibold">Email</p>
                  <a href="mailto:ahsanalial8445@gmail.com" className="text-sm font-medium text-slate-200 hover:text-cyan-400 transition-colors">
                    ahsanalial8445@gmail.com
                  </a>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-2xl bg-green-500/10 border border-green-500/20 flex items-center justify-center text-green-400 text-xl">
                  💬
                </div>
                <div>
                  <p className="text-xs text-slate-400 uppercase font-semibold">WhatsApp Direct</p>
                  <a 
                    href={`https://wa.me/${whatsappNumber}`} 
                    target="_blank" 
                    rel="noreferrer" 
                    className="text-sm font-medium text-slate-200 hover:text-green-400 transition-colors"
                  >
                    Send Direct Message
                  </a>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-2xl bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center text-cyan-400 text-xl">
                  🌐
                </div>
                <div>
                  <p className="text-xs text-slate-400 uppercase font-semibold">GitHub</p>
                  <a href="https://github.com/ahsanalial8445-debug" target="_blank" rel="noreferrer" className="text-sm font-medium text-slate-200 hover:text-cyan-400 transition-colors">
                    github.com/ahsanalial8445-debug
                  </a>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-2xl bg-purple-500/10 border border-purple-500/20 flex items-center justify-center text-cyan-400 text-xl">
                  📍
                </div>
                <div>
                  <p className="text-xs text-slate-400 uppercase font-semibold">Location</p>
                  <p className="text-sm font-medium text-slate-200">Sahiwal, Pakistan</p>
                </div>
              </div>

            </div>

            {/* Social Pill */}
            <div className="pt-4 border-t border-white/10 text-xs text-slate-400">
              Available for Full-time roles & Freelance Projects.
            </div>
          </div>

          {/* Right Side: Interactive Form */}
          <div className="lg:col-span-7 bg-slate-900/40 border border-white/10 rounded-3xl p-8 backdrop-blur-xl hover:border-cyan-500/40 transition-all duration-300">
            <form onSubmit={handleSubmit} className="space-y-6">
              
              <div className="space-y-2">
                <label className="text-xs font-semibold uppercase text-slate-300">Your Name</label>
                <input
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="Enter your name"
                  className="w-full px-4 py-3 rounded-xl bg-slate-800/50 border border-slate-700/80 text-white placeholder-slate-500 focus:outline-none focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400 transition-all"
                />
              </div>

              <div className="space-y-2">
                <label className="text-xs font-semibold uppercase text-slate-300">Your Email</label>
                <input
                  type="email"
                  required
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  placeholder="Enter your email address"
                  className="w-full px-4 py-3 rounded-xl bg-slate-800/50 border border-slate-700/80 text-white placeholder-slate-500 focus:outline-none focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400 transition-all"
                />
              </div>

              <div className="space-y-2">
                <label className="text-xs font-semibold uppercase text-slate-300">Message</label>
                <textarea
                  rows="4"
                  required
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  placeholder="Type your message here..."
                  className="w-full px-4 py-3 rounded-xl bg-slate-800/50 border border-slate-700/80 text-white placeholder-slate-500 focus:outline-none focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400 transition-all resize-none"
                />
              </div>

              <button
                type="submit"
                className="w-full py-3.5 rounded-xl bg-gradient-to-r from-purple-600 via-indigo-600 to-cyan-500 text-white font-semibold shadow-lg shadow-purple-500/25 hover:shadow-purple-500/40 hover:scale-[1.01] transition-all duration-300 flex items-center justify-center gap-2"
              >
                <span>Send via WhatsApp</span>
                <span>🚀</span>
              </button>

            </form>
          </div>

        </div>

      </div>

    </div>
  );
};

export default Contact;