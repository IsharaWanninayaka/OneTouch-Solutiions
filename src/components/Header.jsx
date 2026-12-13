import React, { useState, useEffect, useRef, useCallback } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import Logo from "./Logo";

const NAV_ITEMS = [
  { label: "Services", target: "#services", type: "section" },
  { label: "About Us", target: "#about", type: "section", activeRoutes: ["/more-about"] },
  { label: "Insights", target: "/insights", type: "route", activePrefixes: ["/insights"] },
  { label: "Contact", target: "#contact", type: "section" },
];

function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isWhiteMenuOpen, setIsWhiteMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("");
  const [scrollDirection, setScrollDirection] = useState("idle");
  const [isAtTop, setIsAtTop] = useState(true);

  const isAtTopRef = useRef(true);
  const scrollDirRef = useRef("idle");
  const activeSectionRef = useRef("");

  const navigate = useNavigate();
  const location = useLocation();

  // Close mobile drawers whenever route changes or Escape is pressed
  useEffect(() => {
    setIsMenuOpen(false);
    setIsWhiteMenuOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    if (!isMenuOpen && !isWhiteMenuOpen) return;
    const handleKeyDown = (e) => {
      if (e.key === "Escape") {
        setIsMenuOpen(false);
        setIsWhiteMenuOpen(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isMenuOpen, isWhiteMenuOpen]);

  // Track scroll position for active section & scroll direction / top status
  useEffect(() => {
    let lastScrollY = window.scrollY;
    let ticking = false;

    const sectionList = [
      { id: "services", target: "#services" },
      { id: "services2", target: "#services" },
      { id: "about", target: "#about" },
      { id: "contact", target: "#contact" },
    ];

    const handleScroll = () => {
      const currentScrollY = window.scrollY;

      // 1. Detect if at top of page (0 to 120px threshold)
      let nextIsAtTop = isAtTopRef.current;
      let nextDir = scrollDirRef.current;

      if (currentScrollY < 120) {
        nextIsAtTop = true;
        nextDir = "idle";
      } else {
        nextIsAtTop = false;
        if (Math.abs(currentScrollY - lastScrollY) > 6) {
          nextDir = currentScrollY > lastScrollY ? "down" : "up";
        }
      }

      if (nextIsAtTop !== isAtTopRef.current) {
        isAtTopRef.current = nextIsAtTop;
        setIsAtTop(nextIsAtTop);
      }
      if (nextDir !== scrollDirRef.current) {
        scrollDirRef.current = nextDir;
        setScrollDirection(nextDir);
      }

      lastScrollY = currentScrollY > 0 ? currentScrollY : 0;

      // 2. Active section detection on home page
      let matched = "";
      if (location.pathname === "/" && currentScrollY >= 180) {
        const vh = window.innerHeight || document.documentElement.clientHeight || 800;
        const anchor = vh * 0.35;

        for (let i = 0; i < sectionList.length; i++) {
          const el = document.getElementById(sectionList[i].id);
          if (el) {
            const rect = el.getBoundingClientRect();
            if (rect.top <= anchor && rect.bottom > anchor) {
              matched = sectionList[i].target;
              break;
            }
          }
        }

        if (
          !matched &&
          window.innerHeight + currentScrollY >= document.documentElement.scrollHeight - 60
        ) {
          matched = "#contact";
        }
      }

      if (matched !== activeSectionRef.current) {
        activeSectionRef.current = matched;
        setActiveSection(matched);
      }

      ticking = false;
    };

    const onScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(handleScroll);
        ticking = true;
      }
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    handleScroll();

    return () => window.removeEventListener("scroll", onScroll);
  }, [location.pathname]);

  const scrollToSection = useCallback((sectionId) => {
    const section = document.querySelector(sectionId);
    if (!section) return;
    const rawTop = section.getBoundingClientRect().top + window.scrollY;
    // Leave clearance for the sticky white navbar when scrolling upward
    const offset = rawTop < window.scrollY ? 88 : 16;
    window.scrollTo({ top: Math.max(0, rawTop - offset), behavior: "smooth" });
  }, []);

  const handleNavClick = useCallback(
    (item) => {
      setIsMenuOpen(false);
      setIsWhiteMenuOpen(false);

      if (item.type === "route") {
        if (location.pathname === item.target) {
          window.scrollTo({ top: 0, behavior: "smooth" });
        } else {
          navigate(item.target);
        }
        return;
      }

      setActiveSection(item.target);
      activeSectionRef.current = item.target;

      if (location.pathname !== "/") {
        navigate("/", { state: { scrollTo: item.target } });
      } else {
        scrollToSection(item.target);
      }
    },
    [location.pathname, navigate, scrollToSection]
  );

  const handleLogoClick = useCallback(() => {
    setIsMenuOpen(false);
    setIsWhiteMenuOpen(false);
    if (location.pathname !== "/") {
      navigate("/");
    } else {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  }, [location.pathname, navigate]);

  const isItemActive = (item) => {
    if (item.type === "route") {
      if (location.pathname === item.target) return true;
      return (
        Array.isArray(item.activePrefixes) &&
        item.activePrefixes.some((prefix) => location.pathname.startsWith(prefix))
      );
    }
    if (location.pathname === "/") {
      return activeSection === item.target;
    }
    return Array.isArray(item.activeRoutes) && item.activeRoutes.includes(location.pathname);
  };

  // Mode 1: Visible when at the very top (isAtTop)
  // Mode 2: Visible when NOT at top and scrolling UP
  const showWhiteNavbar = !isAtTop && scrollDirection === "up";

  return (
    <>
      {/* =========================================================================
          MODE 1: UNIFIED HERO TOP BAR, FRAME & BRAND TAB
          ========================================================================= */}
      <div
        aria-hidden={!isAtTop}
        className={`fixed inset-0 pointer-events-none z-40 transition-opacity duration-300 ease-out ${
          isAtTop ? "opacity-100" : "opacity-0"
        }`}
      >
        {/* Fixed Top White Bar */}
        <div className="absolute top-0 left-0 right-0 h-2.5 sm:h-4 md:h-4 bg-white pointer-events-none" />

        {/* Fixed Left White Frame (Full Height of Screen) */}
        <div className="absolute top-0 bottom-0 left-0 w-2.5 sm:w-6 md:w-8 bg-white pointer-events-none" />

        {/* Top Left Brand Tab with Organic Concave Curves */}
        <div className={`absolute top-0 left-0 ${isAtTop ? "pointer-events-auto" : "pointer-events-none"}`}>
          <div className="relative bg-white text-slate-900 pt-3 pb-3.5 px-4 sm:pt-4 sm:pb-5 sm:px-8 md:pt-5 md:pb-6 md:px-10 rounded-br-[26px] sm:rounded-br-[34px] md:rounded-br-[44px] flex flex-col cursor-pointer transition-all duration-200">
            <button
              type="button"
              onClick={handleLogoClick}
              className="flex items-center focus:outline-none"
              aria-label="OneTouch Solutions Home"
            >
              <Logo size="normal" />
            </button>

            {/* Concave Inverted Corner (Right Side along top edge) */}
            <svg
              className="absolute top-2.5 sm:top-4 md:top-4 -right-[24px] sm:-right-[28px] w-[24px] sm:w-[28px] h-[24px] sm:h-[28px] pointer-events-none"
              viewBox="0 0 28 28"
              fill="none"
              aria-hidden="true"
            >
              <path d="M 0,0 L 28,0 C 12.5,0 0,12.5 0,28 Z" fill="#ffffff" />
            </svg>

            {/* Concave Inverted Corner (Bottom Side along left edge) */}
            <svg
              className="absolute -bottom-[24px] sm:-bottom-[28px] left-2.5 sm:left-6 md:left-8 lg:left-10 w-[24px] sm:w-[28px] h-[24px] sm:h-[28px] pointer-events-none"
              viewBox="0 0 28 28"
              fill="none"
              aria-hidden="true"
            >
              <path d="M 0,0 L 0,28 C 0,12.5 12.5,0 28,0 Z" fill="#ffffff" />
            </svg>
          </div>
        </div>

        {/* Top Right Floating Glassy Pill Capsule */}
        <div
          className={`absolute top-4 sm:top-6 md:top-7 lg:top-8 right-3.5 sm:right-4 md:right-8 lg:right-10 ${
            isAtTop ? "pointer-events-auto" : "pointer-events-none"
          }`}
        >
          {/* Desktop Pill Menu */}
          <nav
            aria-label="Primary navigation"
            className="hidden lg:flex items-center gap-6 bg-white/[0.08] backdrop-blur-xl px-6 py-2.5 rounded-full shadow-xl shadow-black/20 border border-white/25"
          >
            {NAV_ITEMS.map((item) => {
              const active = isItemActive(item);
              return (
                <button
                  key={item.label}
                  type="button"
                  onClick={() => handleNavClick(item)}
                  aria-current={active ? "page" : undefined}
                  className={`relative text-xs md:text-sm font-semibold transition-colors py-1 group ${
                    active ? "text-white" : "text-white/80 hover:text-white"
                  }`}
                >
                  <span>{item.label}</span>
                  <span
                    className={`absolute bottom-0 left-0 h-[2px] bg-blue-500 transition-all duration-300 ease-out rounded-full ${
                      active ? "w-full" : "w-0 group-hover:w-full"
                    }`}
                  />
                </button>
              );
            })}

            {/* Blue Border Get a Quote CTA Button */}
            <button
              type="button"
              onClick={() => navigate("/get-quote")}
              className={`px-4 py-1.5 text-xs md:text-sm font-semibold text-white border rounded-full shadow-md shadow-blue-500/20 transition-colors duration-200 ${
                location.pathname === "/get-quote"
                  ? "bg-blue-600 border-blue-400"
                  : "bg-blue-600/20 hover:bg-blue-600 border-blue-500 hover:border-blue-400"
              }`}
            >
              Get a Quote
            </button>
          </nav>

          {/* Mobile Menu Button for Mode 1 */}
          <button
            type="button"
            className="lg:hidden min-w-[44px] min-h-[44px] flex items-center justify-center bg-white/10 hover:bg-white/20 backdrop-blur-xl text-white rounded-2xl shadow-xl border border-white/25 focus:outline-none transition-all active:scale-95"
            onClick={() => setIsMenuOpen((prev) => !prev)}
            aria-label="Toggle navigation"
            aria-expanded={isMenuOpen}
          >
            <i className={`fas ${isMenuOpen ? "fa-times" : "fa-bars"} text-lg`} />
          </button>
        </div>
      </div>

      {/* Mobile Drawer (Mode 1 - Dark Glass) */}
      {isAtTop && isMenuOpen && (
        <>
          <div
            className="fixed inset-0 z-40 bg-slate-950/40 backdrop-blur-[2px] lg:hidden"
            onClick={() => setIsMenuOpen(false)}
            aria-hidden="true"
          />
          <div className="fixed top-20 sm:top-24 right-3.5 left-3.5 sm:right-4 sm:left-4 z-50 pointer-events-auto max-w-md ml-auto">
            <nav
              aria-label="Mobile navigation"
              className="p-5 sm:p-6 bg-slate-900/95 backdrop-blur-2xl border border-white/15 rounded-3xl shadow-2xl lg:hidden transition-all duration-300"
            >
              <div className="flex flex-col space-y-2">
                {NAV_ITEMS.map((item) => {
                  const active = isItemActive(item);
                  return (
                    <button
                      key={item.label}
                      type="button"
                      onClick={() => handleNavClick(item)}
                      className={`text-left font-semibold py-3 px-2 border-b border-slate-800/80 transition-colors min-h-[44px] flex items-center ${
                        active ? "text-blue-400" : "text-slate-200 hover:text-blue-400"
                      }`}
                    >
                      {item.label}
                    </button>
                  );
                })}

                <div className="pt-3">
                  <button
                    type="button"
                    onClick={() => {
                      setIsMenuOpen(false);
                      navigate("/get-quote");
                    }}
                    className="w-full py-3.5 font-semibold text-sm text-white bg-blue-600 hover:bg-blue-500 border border-blue-400 rounded-full shadow-lg shadow-blue-500/20 transition-colors duration-200 text-center"
                  >
                    Get a Quote
                  </button>
                </div>
              </div>
            </nav>
          </div>
        </>
      )}

      {/* =========================================================================
          MODE 2: FULL-WIDTH CLEAN WHITE STICKY NAVBAR ON SCROLL-UP
          ========================================================================= */}
      <header
        aria-hidden={!showWhiteNavbar}
        className={`fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-md border-b border-slate-100 shadow-[0_4px_20px_-4px_rgba(0,0,0,0.06)] transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] transform ${
          showWhiteNavbar
            ? "translate-y-0 opacity-100 pointer-events-auto"
            : "-translate-y-full opacity-0 pointer-events-none"
        }`}
      >
        <div className="max-w-7xl mx-auto px-3.5 sm:px-6 lg:px-8 h-16 sm:h-20 py-1.5 flex items-center justify-between gap-2">
          {/* Left: Brand Logo */}
          <button
            type="button"
            onClick={handleLogoClick}
            className="flex items-center cursor-pointer select-none focus:outline-none"
            aria-label="OneTouch Solutions Home"
          >
            <Logo size="normal" />
          </button>

          {/* Center: Navigation Links with Underline Animation */}
          <nav aria-label="Sticky navigation" className="hidden md:flex items-center space-x-6 lg:space-x-8">
            {NAV_ITEMS.map((item) => {
              const active = isItemActive(item);
              return (
                <button
                  key={item.label}
                  type="button"
                  onClick={() => handleNavClick(item)}
                  aria-current={active ? "page" : undefined}
                  className={`relative text-xs md:text-sm font-semibold transition-colors py-1 group ${
                    active ? "text-blue-600" : "text-slate-700 hover:text-blue-600"
                  }`}
                >
                  <span>{item.label}</span>
                  <span
                    className={`absolute bottom-0 left-0 h-[2px] bg-blue-600 transition-all duration-300 ease-out rounded-full ${
                      active ? "w-full" : "w-0 group-hover:w-full"
                    }`}
                  />
                </button>
              );
            })}
          </nav>

          {/* Right: CTA Button & Mobile Hamburger */}
          <div className="flex items-center space-x-2 sm:space-x-3 shrink-0">
            <button
              type="button"
              onClick={() => navigate("/get-quote")}
              className={`px-3.5 py-1.5 sm:px-5 sm:py-2 text-xs sm:text-sm font-semibold border-2 rounded-full shadow-sm transition-all duration-200 active:scale-95 whitespace-nowrap ${
                location.pathname === "/get-quote"
                  ? "bg-blue-600 text-white border-blue-600"
                  : "text-slate-900 bg-white hover:bg-blue-600 hover:text-white border-blue-500 hover:border-blue-600"
              }`}
            >
              Get a Quote
            </button>

            {/* Mobile Hamburger Button */}
            <button
              type="button"
              className="md:hidden min-w-[40px] min-h-[40px] flex items-center justify-center text-slate-700 hover:text-slate-900 rounded-xl hover:bg-slate-100 transition-colors focus:outline-none"
              onClick={() => setIsWhiteMenuOpen((prev) => !prev)}
              aria-label="Toggle navigation"
              aria-expanded={isWhiteMenuOpen}
            >
              <i className={`fas ${isWhiteMenuOpen ? "fa-times" : "fa-bars"} text-lg`} />
            </button>
          </div>
        </div>

        {/* Mobile Dropdown for White Sticky Header */}
        {isWhiteMenuOpen && (
          <nav
            aria-label="Mobile sticky navigation"
            className="md:hidden bg-white border-t border-slate-200 px-6 py-4 shadow-xl transition-all"
          >
            <div className="flex flex-col space-y-1.5">
              {NAV_ITEMS.map((item) => {
                const active = isItemActive(item);
                return (
                  <button
                    key={item.label}
                    type="button"
                    onClick={() => handleNavClick(item)}
                    className={`text-left font-semibold py-3 px-2 border-b border-slate-100 transition-colors min-h-[44px] flex items-center ${
                      active ? "text-blue-600" : "text-slate-700 hover:text-blue-600"
                    }`}
                  >
                    {item.label}
                  </button>
                );
              })}

              <div className="pt-2">
                <button
                  type="button"
                  onClick={() => {
                    setIsWhiteMenuOpen(false);
                    navigate("/get-quote");
                  }}
                  className="w-full py-3 font-semibold text-sm text-slate-900 bg-white hover:bg-blue-600 hover:text-white border-2 border-blue-500 hover:border-blue-600 rounded-full shadow-md transition-all duration-200 text-center"
                >
                  Get a Quote
                </button>
              </div>
            </div>
          </nav>
        )}
      </header>
    </>
  );
}

export default Header;
