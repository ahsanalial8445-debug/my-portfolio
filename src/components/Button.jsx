import React from "react";

const Button = () => {
  const phoneNumber = "923060872492";
  const defaultMessage = "Hi, I visited your website and would like to contact you.";

  const handleWhatsAppClick = () => {
    const url = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(defaultMessage)}`;
    window.open(url, "_blank", "noopener,noreferrer");
  };

  return (
    <div className="fixed bottom-6 right-6 z-50 flex items-center justify-center">
      {/* Outer Pulse Effect */}
      <span className="absolute inline-flex h-14 w-14 animate-ping rounded-full bg-emerald-500 opacity-75" />

      {/* Main Floating WhatsApp Button */}
      <button
        onClick={handleWhatsAppClick}
        aria-label="Chat on WhatsApp"
        className="relative flex items-center justify-center w-14 h-14 bg-[#25D366] hover:bg-[#20ba5a] text-white rounded-full shadow-2xl shadow-emerald-500/40 transform hover:scale-110 active:scale-95 transition-all duration-300 group cursor-pointer"
      >
        {/* WhatsApp Icon */}
        <svg
          className="w-8 h-8 fill-current"
          viewBox="0 0 24 24"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path d="M12.012 2c-5.506 0-9.989 4.478-9.99 9.984a9.964 9.964 0 001.333 4.993L2 22l5.233-1.237a9.92 9.92 0 004.779 1.217h.004c5.505 0 9.988-4.478 9.989-9.985 0-2.669-1.037-5.176-2.922-7.062A9.925 9.925 0 0012.012 2zm5.835 14.124c-.244.688-1.217 1.32-1.996 1.488-.535.114-1.234.205-3.585-.767-3.01-1.245-4.949-4.321-5.1-4.521-.148-.2-1.228-1.635-1.228-3.118 0-1.483.774-2.213 1.048-2.513.273-.3.596-.375.795-.375.199 0 .398.002.571.01.185.008.435-.07.68.518.245.589.845 2.062.919 2.212.075.15.124.325.025.525-.099.2-.149.325-.298.5-.15.175-.315.392-.45.525-.15.15-.306.314-.132.613.174.3 0.775 1.28 1.662 2.07 1.14 1.017 2.1 1.332 2.399 1.482.3.15.474.125.649-.075.175-.2.748-.873.947-1.173.199-.3.398-.25.672-.15.274.1.1.748 1.848.872 2.148.125.3.125.575.075.825z" />
        </svg>

        {/* Hover Tooltip */}
        <span className="absolute right-16 px-3 py-1.5 bg-slate-900 text-white text-xs font-medium rounded-lg whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none shadow-lg border border-slate-700">
          Chat with us
        </span>
      </button>
    </div>
  );
};

export default Button;
