import React from "react";

const Footer = () => {
  const currentYear = new Date().getFullYear();
  const userEmail = "ahsanalial8445@gmail.com";

  // Dynamic Email Handler (Opens Gmail web direct or mailto)
  const handleEmailClick = (e) => {
    e.preventDefault();
    const gmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${userEmail}`;
    
    // Open Gmail web client in new tab
    const newWindow = window.open(gmailUrl, "_blank", "noopener,noreferrer");
    
    // Fallback to standard mailto if popups are blocked or preferred
    if (!newWindow || newWindow.closed || typeof newWindow.closed === "undefined") {
      window.location.href = `mailto:${userEmail}`;
    }
  };

  return (
    <footer className="relative bg-[#03050c] text-slate-400 border-t border-white/10 overflow-hidden z-20">
      
      {/* Background Glow Effect - Pointer Events None strictly applied */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[500px] h-[150px] bg-purple-600/10 rounded-full blur-[120px] pointer-events-none z-0" />

      <div className="relative z-10 max-w-6xl mx-auto px-6 lg:px-20 py-12">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start justify-between">
          
          {/* Brand & Intro */}
          <div className="md:col-span-5 space-y-4">
            <h3 className="text-2xl font-extrabold tracking-tight text-white">
              <span className="bg-gradient-to-r from-purple-400 via-pink-400 to-cyan-400 bg-clip-text text-transparent">
                Ahsan Ali
              </span>
            </h3>
            <p className="text-sm text-slate-400 leading-relaxed max-w-sm">
              Frontend Web Developer crafting modern, responsive, and visually appealing web applications with clean code and smooth user interactions.
            </p>
          </div>

          {/* Quick Links */}
          <div className="md:col-span-3 space-y-3">
            <h4 className="text-sm font-semibold uppercase tracking-wider text-cyan-400">
              Quick Navigation
            </h4>
            <ul className="space-y-2 text-sm">
              {["Home", "About", "Services", "Projects", "Experience", "Contact"].map((item, index) => (
                <li key={index}>
                  <a
                    href={`#${item.toLowerCase()}`}
                    className="hover:text-cyan-400 transition-colors duration-200"
                  >
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Connect & GitHub */}
          <div className="md:col-span-4 space-y-3">
            <h4 className="text-sm font-semibold uppercase tracking-wider text-purple-400">
              Let's Connect
            </h4>
            <p className="text-xs text-slate-400">
              Open for freelance projects and job opportunities.
            </p>

            <div className="flex flex-wrap gap-3 pt-2">
              <a
                href="https://github.com/ahsanalial8445-debug"
                target="_blank"
                rel="noreferrer"
                className="px-4 py-2 rounded-xl bg-slate-900/80 border border-slate-700/80 text-xs font-medium text-slate-200 hover:border-cyan-400 hover:text-cyan-300 transition-all duration-300 flex items-center gap-2 cursor-pointer z-30"
              >
                <span>🌐 GitHub Profile</span>
              </a>

              {/* Fixed Email Link / Button */}
              <a
                href={`mailto:${userEmail}`}
                onClick={handleEmailClick}
                className="px-4 py-2 rounded-xl bg-slate-900/80 border border-slate-700/80 text-xs font-medium text-slate-200 hover:border-purple-400 hover:text-purple-300 transition-all duration-300 flex items-center gap-2 cursor-pointer z-30"
              >
                <span>📧 Send Email</span>
              </a>
            </div>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-6 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <p>© {currentYear} Ahsan Ali. All rights reserved.</p>
          <p className="flex items-center gap-1">
            Built with <span className="text-cyan-400 font-semibold">React JS</span> & <span className="text-purple-400 font-semibold">Tailwind CSS</span>
          </p>
        </div>
      </div>

    </footer>
  );
};

export default Footer;