import React, { useCallback } from "react";
import Particles from "react-tsparticles";
import { loadSlim } from "tsparticles-slim";

const Services = () => {
  // Updated Phone Number
  const whatsappNumber = "923060872492";

  const particlesInit = useCallback(async (engine) => {
    await loadSlim(engine);
  }, []);

  // Section 1: Technical Services
  const servicesList = [
    {
      icon: "💻",
      title: "Frontend Web Development",
      description: "Building fast, responsive, and pixel-perfect user interfaces using modern React.js, JavaScript (ES6+), and Tailwind CSS.",
      tags: ["React", "Tailwind CSS", "JavaScript", "HTML5/CSS3"]
    },
    {
      icon: "⚙️",
      title: "Full-Stack Development",
      description: "Complete end-to-end web application development connecting dynamic frontends with secure backend logic and databases.",
      tags: ["REST APIs", "PHP / Node.js", "Full-Stack", "Databases"]
    },
    {
      icon: "🎨",
      title: "UI/UX & Web Replicas",
      description: "Transforming Figma designs or complex existing platforms into highly accurate, functional, and interactive web components.",
      tags: ["Figma to Code", "Responsive Design", "Modern UI"]
    },
    {
      icon: "⚡",
      title: "API Integration & Optimization",
      description: "Seamlessly connecting third-party services, RESTful APIs, and optimizing site performance for high-speed loading.",
      tags: ["RESTful APIs", "Performance", "Clean Code"]
    },
    {
      icon: "📱",
      title: "Responsive Web Design",
      description: "Ensuring your website looks flawless and operates smoothly across all device sizes, from mobile phones to high-res displays.",
      tags: ["Mobile-First", "Cross-Browser", "Flexbox/Grid"]
    },
    {
      icon: "🚀",
      title: "Deployment & Hosting",
      description: "Deploying web applications to modern cloud platforms like Vercel or Netlify with optimized build environments.",
      tags: ["Vercel", "Netlify", "Git/GitHub"]
    }
  ];

  // Section 2: Pricing Packages
  const pricingPackages = [
    {
      name: "Starter",
      price: "PKR 25,000",
      description: "Perfect for startups, freelancers, and small businesses looking for a professional online presence.",
      popular: false,
      features: [
        "3-5 Page Website",
        "Responsive Design",
        "Basic SEO Setup",
        "Contact Form",
        "Google Maps Integration",
        "WhatsApp Chat Button",
        "Social Media Integration",
        "SSL Certificate",
        "30 Days Free Support"
      ]
    },
    {
      name: "Professional",
      price: "PKR 60,000",
      description: "Ideal for growing businesses that need a custom, feature-rich, and SEO-optimized business website.",
      popular: true,
      features: [
        "Up to 10 Pages",
        "Custom UI/UX Design",
        "Fully Responsive Website",
        "Advanced SEO Optimization",
        "Blog Integration",
        "CMS Admin Panel",
        "Google Analytics Setup",
        "Speed Optimization",
        "Contact & Inquiry Forms",
        "SSL Certificate",
        "Social Media Integration",
        "3 Months Free Support"
      ]
    },
    {
      name: "Enterprise",
      price: "PKR 120,000",
      description: "Best for established businesses that require custom web applications, advanced functionality, and scalable digital solutions.",
      popular: false,
      features: [
        "Unlimited Pages",
        "Custom Website Development",
        "Admin Dashboard",
        "User Authentication",
        "Database Integration",
        "REST API Integration",
        "Advanced SEO Optimization",
        "Performance Optimization",
        "Enhanced Security",
        "Priority Technical Support",
        "Training & Documentation",
        "6 Months Free Support"
      ]
    }
  ];

  const handleOrderClick = (packageName, price) => {
    const text = `Hi, I am interested in ordering the *${packageName} Package* (${price}) for my project.`;
    const url = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(text)}`;
    window.open(url, "_blank");
  };

  return (
    <div className="relative min-h-screen bg-[#05070f] text-white overflow-hidden flex flex-col justify-center items-center px-6 lg:px-20 py-20 space-y-24">
      
      {/* Background Particles Animation */}
      <Particles
        id="services-tsparticles"
        init={particlesInit}
        className="absolute inset-0 z-0 pointer-events-auto"
        options={{
          background: { color: { value: "transparent" } },
          fpsLimit: 120,
          interactivity: {
            events: {
              onHover: { enable: true, mode: "bubble" },
            },
            modes: {
              bubble: { distance: 200, size: 6, opacity: 0.8 },
            },
          },
          particles: {
            color: { value: ["#38bdf8", "#a855f7", "#ec4899"] },
            move: {
              enable: true,
              speed: 0.7,
              direction: "top-right",
              random: true,
              outModes: { default: "out" },
            },
            number: {
              density: { enable: true, area: 800 },
              value: 80,
            },
            opacity: {
              value: { min: 0.1, max: 0.6 },
              animation: { enable: true, speed: 1 },
            },
            shape: { type: ["circle", "square"] },
            size: { value: { min: 1, max: 3 } },
          },
          detectRetina: true,
        }}
      />

      {/* Ambient Background Glows */}
      <div className="absolute top-1/3 left-10 w-96 h-96 bg-cyan-500/10 rounded-full blur-[140px] pointer-events-none animate-pulse" />
      <div className="absolute bottom-1/4 right-10 w-96 h-96 bg-purple-500/10 rounded-full blur-[140px] pointer-events-none animate-pulse" />

      {/* Main Container */}
      <div className="relative z-10 max-w-6xl w-full space-y-24">
        
        {/* ================= SECTION 1: SERVICES ================= */}
        <div className="space-y-12">
          <div className="text-center space-y-3">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-cyan-500/30 bg-cyan-500/10 backdrop-blur-md text-xs font-medium text-cyan-300">
              WHAT I OFFER
            </div>
            <h2 className="text-4xl sm:text-5xl font-extrabold tracking-tight">
              My Specialized <span className="bg-gradient-to-r from-cyan-400 via-sky-400 to-purple-400 bg-clip-text text-transparent">Services</span>
            </h2>
            <div className="w-20 h-1 bg-gradient-to-r from-cyan-500 to-purple-500 mx-auto rounded-full" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {servicesList.map((service, index) => (
              <div
                key={index}
                className="group relative bg-slate-900/40 border border-white/10 rounded-2xl p-6 backdrop-blur-xl flex flex-col justify-between hover:border-cyan-500/50 hover:shadow-xl hover:shadow-cyan-500/10 transition-all duration-300 hover:-translate-y-2"
              >
                <div className="space-y-4">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-cyan-500/20 to-purple-500/20 border border-white/10 flex items-center justify-center text-2xl group-hover:scale-110 transition-transform duration-300">
                    {service.icon}
                  </div>

                  <h3 className="text-xl font-bold text-white group-hover:text-cyan-400 transition-colors duration-300">
                    {service.title}
                  </h3>
                  <p className="text-slate-400 text-sm leading-relaxed">
                    {service.description}
                  </p>
                </div>

                <div className="pt-6 border-t border-white/5 flex flex-wrap gap-2 mt-4">
                  {service.tags.map((tag, idx) => (
                    <span
                      key={idx}
                      className="text-[11px] font-medium px-2.5 py-1 rounded-md bg-slate-800/60 border border-slate-700/60 text-slate-300"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* ================= SECTION 2: PRICING PACKAGES ================= */}
        <div className="space-y-12">
          <div className="text-center space-y-3">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-purple-500/30 bg-purple-500/10 backdrop-blur-md text-xs font-medium text-purple-300">
              PACKAGES & PRICING
            </div>
            <h2 className="text-4xl sm:text-5xl font-extrabold tracking-tight">
              Choose Your <span className="bg-gradient-to-r from-purple-400 via-pink-400 to-cyan-400 bg-clip-text text-transparent">Plan</span>
            </h2>
            <p className="text-slate-400 text-sm max-w-xl mx-auto">
              Transparent, professional pricing designed to scale with your project requirements.
            </p>
            <div className="w-20 h-1 bg-gradient-to-r from-purple-500 to-cyan-500 mx-auto rounded-full" />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch pt-6">
            {pricingPackages.map((pkg, index) => (
              <div
                key={index}
                className={`relative rounded-3xl p-8 flex flex-col justify-between backdrop-blur-xl transition-all duration-300 hover:-translate-y-2 ${
                  pkg.popular
                    ? "bg-slate-900/80 border-2 border-purple-500 shadow-2xl shadow-purple-500/20 lg:-translate-y-3"
                    : "bg-slate-900/40 border border-white/10 hover:border-cyan-500/40"
                }`}
              >
                {pkg.popular && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full bg-gradient-to-r from-purple-600 to-pink-600 text-white text-xs font-bold uppercase tracking-wider shadow-md">
                    Most Popular
                  </div>
                )}

                <div className="space-y-6">
                  <div className="text-center space-y-2 border-b border-white/10 pb-6">
                    <h3 className="text-2xl font-bold text-white">{pkg.name}</h3>
                    <div className="flex items-baseline justify-center gap-1">
                      <span className="text-xs font-semibold text-cyan-400">PKR</span>
                      <span className="text-4xl font-extrabold text-white">
                        {pkg.price.replace("PKR ", "")}
                      </span>
                    </div>
                    <p className="text-xs text-slate-400 leading-relaxed pt-2">
                      {pkg.description}
                    </p>
                  </div>

                  <ul className="space-y-3 text-sm">
                    {pkg.features.map((feature, idx) => (
                      <li key={idx} className="flex items-start gap-3 text-slate-300">
                        <span className="w-5 h-5 rounded-full bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center text-cyan-400 text-xs shrink-0 mt-0.5">
                          ✓
                        </span>
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-8 mt-6 border-t border-white/5">
                  <button
                    onClick={() => handleOrderClick(pkg.name, pkg.price)}
                    className="w-full py-3.5 rounded-xl bg-gradient-to-r from-purple-600 via-indigo-600 to-cyan-500 text-white font-semibold shadow-lg shadow-purple-500/25 hover:shadow-purple-500/40 hover:scale-[1.02] transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <span>Get Started via WhatsApp</span>
                    <span>🚀</span>
                  </button>
                </div>

              </div>
            ))}
          </div>
        </div>

      </div>

    </div>
  );
};

export default Services;