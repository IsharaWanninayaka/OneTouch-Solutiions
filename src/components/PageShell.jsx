import React, { useId } from "react";
import { useNavigate } from "react-router-dom";

const R = 24;
const B = R + 1;
const filletPaths = {
  tr: `M0,0 L${B},0 L${B},1 A${R},${R} 0 0 0 1,${B} L0,${B} Z`,
  tl: `M${B},0 L0,0 L0,${B} L1,${B} A${R},${R} 0 0 1 ${B},1 Z`,
  br: `M${B},0 L${R},0 A${R},${R} 0 0 1 0,${R} L0,${B} L${B},${B} Z`,
  bl: `M0,0 L1,0 A${R},${R} 0 0 0 ${B},${R} L${B},${B} L0,${B} Z`,
};

function Fillet({ at = "tr", style }) {
  return (
    <svg
      className="absolute pointer-events-none block"
      width={B}
      height={B}
      viewBox={`0 0 ${B} ${B}`}
      style={style}
      aria-hidden="true"
    >
      <path d={filletPaths[at]} fill="#ffffff" />
    </svg>
  );
}

/**
 * Framed dark-slate subpage hero matching the homepage Hero outer frame,
 * rounded left corners, wave backdrop, ambient glows, and bottom-right white Scroll notch.
 */
export function PageHero({
  breadcrumb,
  title,
  highlight,
  subtitle,
  children,
  rightSlot = null,
  scrollTarget = "#page-content",
  scrollLabel = "Explore more",
}) {
  const navigate = useNavigate();

  const handleScrollDown = () => {
    const el = document.querySelector(scrollTarget);
    if (el) {
      const y = el.getBoundingClientRect().top + window.scrollY - 24;
      window.scrollTo({ top: Math.max(0, y), behavior: "smooth" });
    } else {
      window.scrollBy({ top: window.innerHeight * 0.6, behavior: "smooth" });
    }
  };

  return (
    <div className="w-full relative bg-white pl-2.5 sm:pl-6 md:pl-8 lg:pl-10 pt-2.5 sm:pt-4 md:pt-4 pb-2.5 sm:pb-4 md:pb-6">
      <section className="relative pt-24 pb-14 sm:pt-28 sm:pb-16 md:pt-32 md:pb-20 bg-slate-950 text-white overflow-hidden rounded-tl-[26px] sm:rounded-tl-[40px] md:rounded-tl-[48px] rounded-bl-[26px] sm:rounded-bl-[40px] md:rounded-bl-[48px]">
        {/* Background Silk Wave Image */}
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-65 pointer-events-none"
          style={{ backgroundImage: "url('/images/hero-wave-bg.png')" }}
        />
        {/* Dark vignette gradient */}
        <div className="absolute inset-0 bg-gradient-to-b from-slate-950/60 via-slate-950/35 to-slate-950 pointer-events-none" />

        {/* Ambient Glow Orbs */}
        <div className="glow-orb w-[520px] h-[520px] bg-blue-600/15 top-0 left-1/4 -translate-x-1/2" />
        <div className="glow-orb w-[420px] h-[420px] bg-indigo-600/15 bottom-0 right-10" />

        <div className="container px-4 sm:px-6 md:px-10 lg:px-12 mx-auto relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className={rightSlot ? "lg:col-span-8 text-left" : "lg:col-span-10 text-left"}>
              {/* Breadcrumb */}
              <nav
                aria-label="Breadcrumb"
                className="inline-flex items-center gap-2 text-xs font-medium text-slate-300/80 mb-4 px-3.5 py-1.5 rounded-full bg-white/[0.06] border border-white/15 backdrop-blur-md"
              >
                <button
                  type="button"
                  onClick={() => navigate("/")}
                  className="hover:text-white transition-colors"
                >
                  Home
                </button>
                <span className="text-slate-500">/</span>
                <span className="text-sky-300 font-semibold">{breadcrumb}</span>
              </nav>

              <h1 className="text-[1.7rem] sm:text-4xl md:text-5xl lg:text-[50px] font-semibold tracking-[-0.03em] leading-[1.16] sm:leading-[1.14] mb-4 text-white max-w-3xl">
                {title}
                {highlight && <span className="gradient-text-animated">{highlight}</span>}
              </h1>

              {subtitle && (
                <p className="max-w-2xl text-base sm:text-lg text-slate-200/90 font-normal leading-relaxed">
                  {subtitle}
                </p>
              )}

              {children && <div className="mt-7">{children}</div>}
            </div>

            {rightSlot && (
              <div className="lg:col-span-4 flex justify-start lg:justify-end">
                {rightSlot}
              </div>
            )}
          </div>
        </div>

        {/* Bottom-Right White Organic Concave Notch (Matches Homepage Hero) */}
        <div className="absolute -bottom-[1px] -right-[1px] z-20 pointer-events-auto">
          <button
            type="button"
            onClick={handleScrollDown}
            className="relative bg-white transition-colors duration-200 w-32 sm:w-44 md:w-52 h-9 sm:h-11 md:h-12 rounded-tl-[18px] sm:rounded-tl-[20px] md:rounded-tl-[24px] flex items-center justify-center cursor-pointer group select-none focus:outline-none"
            title={scrollLabel}
          >
            <svg
              className="absolute bottom-0 -left-[20px] w-[21px] h-[21px] pointer-events-none block"
              viewBox="0 0 21 21"
              fill="none"
              aria-hidden="true"
            >
              <path d="M 21,0 L 20,0 A 20,20 0 0 1 0,20 L 0,21 L 21,21 Z" fill="#ffffff" />
            </svg>
            <svg
              className="absolute -top-[20px] right-0 w-[21px] h-[21px] pointer-events-none block"
              viewBox="0 0 21 21"
              fill="none"
              aria-hidden="true"
            >
              <path d="M 21,0 L 20,0 A 20,20 0 0 1 0,20 L 0,21 L 21,21 Z" fill="#ffffff" />
            </svg>

            <div className="flex items-center gap-1.5 text-blue-600 font-semibold text-xs sm:text-sm tracking-wide group-hover:text-blue-700 transition-colors">
              <span>{scrollLabel}</span>
              <i className="fas fa-chevron-down text-[10px] sm:text-xs transition-transform duration-300 group-hover:translate-y-0.5 text-blue-600" />
            </div>
          </button>
        </div>
      </section>
    </div>
  );
}

/**
 * Ice-blue (#f2f6ff) rounded section card with white notched top tab,
 * matching the Services2 "Our Services" section on the homepage.
 */
export function NotchedPanel({ tabLabel, children, className = "", showBottomNotch = false }) {
  return (
    <div className={`relative bg-[#f2f6ff] rounded-[28px] overflow-hidden ${className}`}>
      {tabLabel && (
        <div className="absolute -top-[1px] inset-x-0 z-10 select-none pointer-events-none">
          <div className="px-4 sm:px-10 lg:px-14">
            <div className="relative inline-flex items-center h-[48px] sm:h-[68px] px-5 sm:px-9 bg-white rounded-b-[20px] sm:rounded-b-[24px]">
              <span className="text-blue-600 font-semibold text-xs sm:text-sm tracking-wide">
                {tabLabel}
              </span>
              <Fillet at="tr" style={{ left: -R, top: 0 }} />
              <Fillet at="tl" style={{ left: "100%", top: 0 }} />
            </div>
          </div>
        </div>
      )}

      {showBottomNotch && (
        <div className="absolute -bottom-[1px] inset-x-0 z-10 hidden sm:block select-none pointer-events-none">
          <div className="px-6 sm:px-10 lg:px-14 flex justify-end">
            <div className="relative flex items-center justify-center h-[42px] w-[28%] min-w-[200px] bg-white rounded-t-[24px]">
              <Fillet at="br" style={{ left: -R, bottom: 0 }} />
              <Fillet at="bl" style={{ left: "100%", bottom: 0 }} />
            </div>
          </div>
        </div>
      )}

      <div className={`relative z-10 px-4 sm:px-10 lg:px-14 ${tabLabel ? "pt-16 sm:pt-24" : "pt-8 sm:pt-12"} pb-8 sm:pb-14`}>
        {children}
      </div>
    </div>
  );
}

/**
 * White/blue-gradient SVG S-curve notch card matching Contact.jsx & GetQuote.jsx.
 */
export function BlueNotchCard({ notchLabel, children, className = "" }) {
  const uid = useId().replace(/:/g, "");
  const gradId = `blueNotchGrad-${uid}`;
  const maskId = `blueNotchMask-${uid}`;

  return (
    <div
      className={`relative z-10 w-full ${className}`}
      style={{
        filter:
          "drop-shadow(0 20px 45px rgba(37, 99, 235, 0.08)) drop-shadow(0 4px 12px rgba(15, 23, 42, 0.04))",
      }}
    >
      <svg
        className="absolute inset-0 w-full h-full pointer-events-none z-0"
        style={{ overflow: "visible" }}
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id={gradId} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#ffffff" />
            <stop offset="50%" stopColor="#f4f8ff" stopOpacity="0.95" />
            <stop offset="100%" stopColor="#ffffff" />
          </linearGradient>
          <mask id={maskId} maskUnits="userSpaceOnUse" x="0" y="0" width="4000" height="6000">
            <rect x="0" y="0" width="4000" height="6000" fill="white" />
            <path
              className="hidden sm:block"
              d="M -20,-20 L 220,-20 L 220,1 A 28,28 0 0 0 192,28 A 28,28 0 0 1 164,56 L 28,56 A 28,28 0 0 0 1,84 L -20,84 Z"
              fill="black"
            />
            <path
              className="block sm:hidden"
              d="M -20,-20 L 176,-20 L 176,1 A 24,24 0 0 0 152,24 A 24,24 0 0 1 128,48 L 24,48 A 24,24 0 0 0 1,72 L -20,72 Z"
              fill="black"
            />
          </mask>
        </defs>

        <rect
          className="hidden sm:block"
          x="1"
          y="1"
          style={{ width: "calc(100% - 2px)", height: "calc(100% - 2px)" }}
          rx="36"
          ry="36"
          fill={`url(#${gradId})`}
          stroke="#2563eb"
          strokeWidth="2"
          mask={`url(#${maskId})`}
        />
        <path
          className="hidden sm:block"
          d="M 1,84 A 28,28 0 0 1 28,56 L 164,56 A 28,28 0 0 0 192,28 A 28,28 0 0 1 220,1"
          stroke="#2563eb"
          strokeWidth="2"
          fill="none"
        />

        <rect
          className="block sm:hidden"
          x="1"
          y="1"
          style={{ width: "calc(100% - 2px)", height: "calc(100% - 2px)" }}
          rx="28"
          ry="28"
          fill={`url(#${gradId})`}
          stroke="#2563eb"
          strokeWidth="2"
          mask={`url(#${maskId})`}
        />
        <path
          className="block sm:hidden"
          d="M 1,72 A 24,24 0 0 1 24,48 L 128,48 A 24,24 0 0 0 152,24 A 24,24 0 0 1 176,1"
          stroke="#2563eb"
          strokeWidth="2"
          fill="none"
        />
      </svg>

      {notchLabel && (
        <div className="absolute top-0 left-0 w-[176px] sm:w-[220px] h-[48px] sm:h-[56px] flex items-center justify-center z-10 pointer-events-none px-4">
          <span className="text-slate-900 font-bold text-xs sm:text-sm tracking-wide truncate">
            {notchLabel}
          </span>
        </div>
      )}

      <div className="relative z-10 px-5 pb-6 sm:px-10 sm:pb-10 md:px-12 md:pb-12 pt-20 sm:pt-24">
        {children}
      </div>
    </div>
  );
}
