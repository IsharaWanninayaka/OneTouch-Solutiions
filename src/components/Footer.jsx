import React from "react";
import { useNavigate, useLocation } from "react-router-dom";

// Rounded-corner "fillets" that blend notches into the card/footer edge (2px bleed eliminates subpixel borders).
const R = 28;
const B = R + 2;
const filletPaths = {
  tr: `M0,0 L${B},0 L${B},2 A${R},${R} 0 0 0 2,${B} L0,${B} Z`,
  bl: `M0,0 L2,0 A${R},${R} 0 0 0 ${B},${R} L${B},${B} L0,${B} Z`,
  br: `M${B},0 L${R},0 A${R},${R} 0 0 1 0,${R} L0,${B} L${B},${B} Z`,
  tl: `M${B},0 L0,0 L0,${B} L2,${B} A${R},${R} 0 0 1 ${B},2 Z`,
};

function Fillet({ at = "tr", style, fill = "#ffffff" }) {
  return (
    <svg
      className="absolute pointer-events-none block"
      width={B}
      height={B}
      viewBox={`0 0 ${B} ${B}`}
      style={style}
      aria-hidden="true"
    >
      <path d={filletPaths[at]} fill={fill} />
    </svg>
  );
}

const linkClass =
  "text-slate-300/80 hover:text-sky-300 hover:translate-x-1 transition-all duration-200 text-left focus:outline-none focus-visible:text-sky-300 focus-visible:underline";

const socials = [
  {
    label: "Facebook",
    href: "https://www.facebook.com/profile.php?id=61582138145189&mibextid=LQQJ4d",
    icon: "fab fa-facebook-f",
    size: "text-2xl sm:text-[1.7rem]",
  },
  {
    label: "WhatsApp",
    href: "https://wa.me/94714698430",
    icon: "fab fa-whatsapp",
    size: "text-2xl sm:text-[1.85rem]",
  },
  {
    label: "Instagram",
    href: "https://www.instagram.com/ishar_a675?igsh=MTg2ZnBwemw4dDVuMA%3D%3D&utm_source=qr",
    icon: "fab fa-instagram",
    size: "text-2xl sm:text-[1.75rem]",
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/company/oone-touch-solutions/about/?viewAsMember=true",
    icon: "fab fa-linkedin-in",
    size: "text-2xl sm:text-[1.75rem]",
  },
  {
    label: "Twitter",
    href: "https://x.com/onetouchso88573?t=2Fmp880ebWi7aKWbXRCulA&s=08",
    icon: "fab fa-x-twitter",
    size: "text-2xl sm:text-[1.75rem]",
  },
];

const menuLinks = [
  { label: "Home", path: "/" },
  { label: "Company", path: "/more-about" },
  { label: "Services", path: "#services" },
  { label: "Careers", path: "/careers" },
  { label: "Insights & Blog", path: "/insights" },
];

const legalLinks = [
  { label: "Privacy Policy", path: "/privacy-policy" },
  { label: "Security Policy", path: "/security-policy" },
  { label: "Terms of Service", path: "/terms-of-service" },
  { label: "Legal Policy", path: "/legal-policy" },
];

const productLinks = [
  { label: "OneTouch Cloud", path: "/products/onetouch-cloud" },
  { label: "Microfinance Portal", path: "/products/microfinance-portal" },
  { label: "OneTouch Notify SMS", path: "/products/onetouch-notify-sms" },
  { label: "Pawning Management", path: "/products/pawning-management" },
  { label: "HRM System", path: "/products/hrm-system" },
  { label: "CRM Platform", path: "/products/crm-platform" },
];

const Footer = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const handleNav = (path) => {
    if (path.startsWith("#")) {
      if (location.pathname === "/") {
        const element = document.querySelector(path);
        if (element) {
          const y = element.getBoundingClientRect().top + window.scrollY - 88;
          window.scrollTo({ top: Math.max(0, y), behavior: "smooth" });
        }
      } else {
        navigate("/", { state: { scrollTo: path } });
      }
    } else if (location.pathname === path) {
      window.scrollTo({ top: 0, behavior: "smooth" });
    } else {
      navigate(path);
    }
  };

  const renderLinks = (links) => (
    <ul className="space-y-3 text-sm">
      {links.map((item) => (
        <li key={item.label}>
          <button onClick={() => handleNav(item.path)} className={linkClass}>
            {item.label}
          </button>
        </li>
      ))}
    </ul>
  );

  return (
    <footer className="w-full text-slate-300 relative select-none bg-white pl-2.5 sm:pl-5 md:pl-7 lg:pl-8 pr-0 pt-2 sm:pt-3 md:pt-4 pb-2.5 sm:pb-5">
      <div className="relative w-full">
        {/* Framed footer card (overflow-hidden only clips the dark card, gradients, and watermark) */}
        <div
          className="relative w-full rounded-l-[28px] sm:rounded-l-[36px] rounded-r-none overflow-hidden"
          style={{
            background:
              "radial-gradient(130% 100% at 50% 0%, #0c1938 0%, #070e22 50%, #020617 100%)",
          }}
        >
          {/* Ambient top glow & neon line (starts smoothly after the top-left notch curve on desktop) */}
          <div className="hidden lg:block absolute top-0 left-[calc(42%+28px)] right-0 h-[1.5px] bg-gradient-to-r from-transparent via-sky-400/60 to-transparent shadow-[0_0_15px_rgba(56,189,248,0.4)] z-10" />
          <div className="absolute -top-24 left-[55%] w-96 h-48 bg-blue-600/10 blur-[95px] rounded-full pointer-events-none" />
          <div className="absolute -top-24 right-1/4 w-96 h-48 bg-sky-500/10 blur-[95px] rounded-full pointer-events-none" />

          {/* Luminous ridge line – only along the flat part of the notch bottom */}
          <div
            className="hidden lg:block absolute z-10 pointer-events-none"
            style={{
              top: "56px",
              left: "28px",
              width: "calc(42% - 56px)",
              height: "1px",
              background:
                "linear-gradient(90deg, rgba(56,189,248,0) 0%, rgba(56,189,248,0.5) 40%, rgba(56,189,248,0.6) 100%)",
              boxShadow: "0 0 10px rgba(56,189,248,0.4)",
            }}
          />



        {/* Main footer content */}
        <div className="container px-5 sm:px-8 md:px-10 mx-auto pt-12 sm:pt-20 lg:pt-24 pb-24 sm:pb-16 md:pb-12 relative z-10">
          {/* Top grid: brand + 3 menu columns */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-12 pb-12 border-b border-slate-800/80">
            {/* Left: headline, text, socials */}
            <div className="lg:col-span-5 space-y-5">
              <h3 className="text-2xl sm:text-[1.65rem] lg:text-[1.8rem] font-semibold text-white tracking-[-0.02em] leading-[1.28] max-w-md">
                Engineering reliable software, AI, and{" "}
                <span className="text-sky-400">IoT systems</span> for ambitious businesses.
              </h3>

              <p className="text-sm sm:text-[15px] text-slate-300/85 max-w-md leading-[1.7]">
                From custom web platforms and mobile applications to enterprise
                cloud architectures and connected hardware, we build scalable
                digital products engineered to perform.
              </p>

                <div className="flex items-center gap-4 sm:gap-6 pt-2 flex-wrap">
                  {socials.map((s) => (
                    <a
                      key={s.label}
                      href={s.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="min-w-[40px] min-h-[40px] flex items-center justify-center text-sky-400 hover:text-white transition-all duration-300 hover:scale-125 hover:drop-shadow-[0_0_12px_rgba(56,189,248,0.9)]"
                      aria-label={s.label}
                    >
                      <i className={`${s.icon} ${s.size}`}></i>
                    </a>
                  ))}
                </div>
              </div>

              {/* Right: navigation columns */}
              <div className="lg:col-span-7 grid grid-cols-2 sm:grid-cols-3 gap-8 sm:gap-6 lg:pl-6">
                <div>
                  <h4 className="text-xs font-bold text-sky-400 uppercase tracking-widest mb-5">
                    MENU
                  </h4>
                  {renderLinks(menuLinks)}
                </div>

                <div>
                  <h4 className="text-xs font-bold text-sky-400 uppercase tracking-widest mb-5">
                    LEGAL
                  </h4>
                  {renderLinks(legalLinks)}
                </div>

                <div className="col-span-2 sm:col-span-1">
                  <h4 className="text-xs font-bold text-sky-400 uppercase tracking-widest mb-5">
                    MORE PRODUCTS
                  </h4>
                  {renderLinks(productLinks)}
                </div>
              </div>
            </div>

            {/* Bottom line */}
            <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-slate-400 relative z-20 pr-0 sm:pr-64 md:pr-80">
              <p>© {new Date().getFullYear()} OneTouch Solutions. All rights reserved.</p>
              <div className="flex items-center gap-6">

              </div>
            </div>
          </div>

          {/* Giant background watermark */}
          <div
            className="absolute -bottom-3 sm:-bottom-6 md:-bottom-8 lg:-bottom-10 left-0 right-0 text-center pointer-events-none select-none overflow-hidden z-0"
            aria-hidden="true"
          >
            <span className="text-[13vw] sm:text-[12vw] md:text-[10.5vw] font-black uppercase text-white/[0.035] tracking-widest leading-none font-sans block whitespace-nowrap">
              ONETOUCH
            </span>
          </div>
        </div>

        {/* Top-left notch: outside overflow-hidden so 2px bleed covers dark card edge with zero thin border */}
        <div
          className="hidden lg:block absolute z-30 pointer-events-none select-none"
          style={{ top: "-2px", left: "-2px", width: "calc(42% + 2px)", height: "58px" }}
        >
          <div
            className="w-full h-full relative rounded-br-[28px]"
            style={{ backgroundColor: "#ffffff" }}
          >
            {/* Where the notch meets the top edge (right side) */}
            <Fillet
              at="tr"
              style={{ left: "calc(100% - 2px)", top: 0 }}
              fill="#ffffff"
            />
            {/* Where the notch meets the card's left edge (below) */}
            <Fillet
              at="tr"
              style={{ left: 0, top: "calc(100% - 2px)" }}
              fill="#ffffff"
            />
          </div>
        </div>

        {/* Bottom-Right Curved Notch with Official OneTouch Logo (outside overflow-hidden for seamless edges) */}
        <div
          className="absolute -bottom-[2px] -right-[2px] z-30 select-none pointer-events-auto"
        >
          <div
            className="h-[64px] sm:h-[76px] md:h-[80px] relative rounded-tl-[24px] sm:rounded-tl-[32px] flex items-center px-5 sm:px-8 md:px-10"
            style={{ backgroundColor: "#ffffff" }}
          >
            {/* Inverted fillet at the bottom-left where notch meets the card bottom edge */}
            <Fillet
              at="br"
              style={{ left: "-28px", bottom: 0 }}
              fill="#ffffff"
            />

            {/* Inverted fillet at the top-right where notch meets the card right edge */}
            <Fillet
              at="br"
              style={{ right: 0, top: "-28px" }}
              fill="#ffffff"
            />

            {/* Official OneTouch Logo inside the Notch */}
            <button
              onClick={() => handleNav("/")}
              className="inline-flex items-center cursor-pointer group focus:outline-none"
              title="OneTouch Solutions"
              aria-label="OneTouch Solutions Home"
            >
              <img
                src="/images/new-log_linkedin.png"
                alt="OneTouch Solutions"
                className="h-11 sm:h-16 md:h-[68px] w-auto object-contain transition-transform duration-300 group-hover:scale-105"
                onError={(e) => {
                  e.currentTarget.onerror = null;
                  e.currentTarget.src = "/images/onetouch-logo-transparent.png";
                }}
              />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;