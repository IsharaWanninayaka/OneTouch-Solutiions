import React, { useState, useEffect, useRef } from "react";

// 10 Curated Reviews with Spaced Constellation Coordinates
const reviewsData = [
  {
    id: 0,
    name: "Ravindu Jay",
    role: "Founder, JayCorp Digital",
    image: "/images/ravindu%20.png",
    fallbackInitials: "RJ",
    avatarBg: "from-blue-500 to-indigo-600",
    rating: 5,
    date: "2 weeks ago",
    quote:
      "We hired OneTouch Solutions to rebuild our company website and online booking flow. Communication was straightforward from day one, and they delivered on time without any hidden surprises. Really happy with how fast the site loads now.",
    pos: { left: "1%", top: "12%", size: "w-12 h-12", delay: "0s", parallax: 0.25 },
  },
  {
    id: 1,
    name: "Nimesh.M",
    role: "Operations Manager, LankaTrade",
    image: "/images/Nimesh%20M.png",
    fallbackInitials: "NM",
    avatarBg: "from-sky-500 to-cyan-600",
    rating: 5,
    date: "3 weeks ago",
    quote:
      "They built a custom inventory and billing system to replace all the spreadsheets we used to manage manually. Took our staff a couple of weeks to adjust, and their team walked us through every step patiently. Solid work.",
    pos: { left: "18%", top: "25%", size: "w-14 h-14", delay: "1.2s", parallax: -0.2 },
  },
  {
    id: 2,
    name: "Malshi Wijesekara",
    role: "Co-Owner, Aura Retail",
    image: "/images/malshi.jpeg",
    fallbackInitials: "MW",
    avatarBg: "from-purple-500 to-indigo-600",
    rating: 5,
    date: "1 month ago",
    quote:
      "Very reliable team to work with. We needed an order portal and mobile app for our customers, and they actually listened to our feedback during each check-in. Even after launch, small tweaks are handled quickly.",
    pos: { left: "1%", top: "58%", size: "w-11 h-11", delay: "2.4s", parallax: 0.18 },
  },
  {
    id: 3,
    name: "Namal Sadun",
    role: "Director, Ceylon Transit",
    image: "/images/Namal%20Sadun.png",
    fallbackInitials: "NS",
    avatarBg: "from-emerald-500 to-teal-700",
    rating: 5,
    date: "1 month ago",
    quote:
      "Good experience overall. They handled both our Android app and backend API setup cleanly. Whenever we asked for adjustments to the admin dashboard layout, the developers understood what we needed right away.",
    pos: { left: "19%", top: "45%", size: "w-7 h-7", delay: "1.8s", parallax: -0.15 },
  },
  {
    id: 4,
    name: "Viraj",
    role: "Engineering Lead, SmartWarehouse",
    image: "/images/Viraj.jpeg",
    fallbackInitials: "V",
    avatarBg: "from-indigo-500 to-blue-700",
    rating: 5,
    date: "2 months ago",
    quote:
      "Worked with OneTouch on an IoT sensor dashboard for our storage units. Getting reliable live readings without dropouts was our biggest headache before, and their engineers sorted it out cleanly.",
    pos: { left: "10%", top: "82%", size: "w-10 h-10", delay: "0.6s", parallax: 0.22 },
  },
  {
    id: 5,
    name: "Salvic C",
    role: "Product Lead, FreshCart",
    image: "/images/Salvic%20C.jpeg",
    fallbackInitials: "SC",
    avatarBg: "from-teal-500 to-emerald-700",
    rating: 5,
    date: "2 months ago",
    quote:
      "Great attention to detail on UI and speed. Our old web app felt clunky on mobile phones, and after their redesign customers complete checkout much faster. Definitely worth the investment.",
    pos: { right: "1%", top: "14%", size: "w-14 h-14", delay: "0.9s", parallax: -0.25 },
  },
  {
    id: 6,
    name: "J Dissanayaka",
    role: "Managing Partner, JD Associates",
    image: "/images/J%20Dissanayaka.png",
    fallbackInitials: "JD",
    avatarBg: "from-amber-500 to-rose-600",
    rating: 5,
    date: "3 months ago",
    quote:
      "Professional and easy to reach when you need help. They migrated our legacy client records onto a cloud web platform with zero data loss and explained every technical choice in plain terms.",
    pos: { right: "19%", top: "28%", size: "w-7 h-7", delay: "2.1s", parallax: 0.16 },
  },
  {
    id: 7,
    name: "Naveed H",
    role: "Owner, MetroMart Group",
    image: "/images/Naveed%20H.jpeg",
    fallbackInitials: "NH",
    avatarBg: "from-sky-500 to-indigo-700",
    rating: 5,
    date: "3 months ago",
    quote:
      "Partnered with them for a multi-branch POS and daily reporting tool. Everything stays in sync across our outlets, and having automated evening summaries saves me at least an hour every day.",
    pos: { right: "1%", top: "52%", size: "w-12 h-12", delay: "1.5s", parallax: -0.18 },
  },
  {
    id: 8,
    name: "Dananjaya N",
    role: "Founder, QuickDrop Logistics",
    image: "/images/Dananjaya.jpeg",
    fallbackInitials: "DN",
    avatarBg: "from-rose-500 to-pink-700",
    rating: 5,
    date: "4 months ago",
    quote:
      "Fair pricing and clean development work. They built our rider tracking app and integrated SMS alerts properly. Would gladly recommend them if you want a dependable team that actually delivers.",
    pos: { right: "19%", top: "60%", size: "w-8 h-8", delay: "2.7s" },
  },
  {
    id: 9,
    name: "Tharaka Nuwan",
    role: "IT Coordinator, Crestline Holdings",
    image: "/images/Tharaka%20Nuwan.png",
    fallbackInitials: "TN",
    avatarBg: "from-violet-500 to-indigo-800",
    rating: 5,
    date: "5 months ago",
    quote:
      "Had a smooth experience building our custom ERP module with OneTouch Solutions. They stuck to the agreed schedule, tested everything thoroughly before going live, and didn't disappear after handover.",
    pos: { right: "10%", top: "82%", size: "w-10 h-10", delay: "1.8s", parallax: -0.2 },
  },
];

function ReviewAvatar({ review, imgClassName = "w-full h-full object-cover", textClassName = "text-xs" }) {
  const [imgFailed, setImgFailed] = useState(false);

  useEffect(() => {
    setImgFailed(false);
  }, [review.image]);

  if (review.image && !imgFailed) {
    return (
      <img
        src={review.image}
        alt={review.name}
        loading="lazy"
        decoding="async"
        className={imgClassName}
        onError={() => setImgFailed(true)}
      />
    );
  }

  return (
    <div
      className={`w-full h-full rounded-full bg-gradient-to-br ${review.avatarBg} text-white font-bold flex items-center justify-center select-none ${textClassName}`}
    >
      {review.fallbackInitials}
    </div>
  );
}

// 5 Golden Stars with Micro-Animation
function StarRating() {
  return (
    <div className="flex items-center justify-center space-x-1 mt-2" aria-label="5 out of 5 stars">
      {[...Array(5)].map((_, i) => (
        <svg
          key={i}
          className="w-3.5 h-3.5 text-amber-400 fill-current drop-shadow-[0_1px_3px_rgba(251,191,36,0.3)] transition-transform duration-200 hover:scale-125"
          viewBox="0 0 20 20"
        >
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      ))}
    </div>
  );
}

function GoogleReviews() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const [isTransitioning, setIsTransitioning] = useState(false);

  // Real-time Scroll-Driven Bloom State (0.0 = tucked, 1.0 = blossomed in orbit)
  const [scrollBloom, setScrollBloom] = useState(0);
  const [scrollParallax, setScrollParallax] = useState(0);

  // Google Logo Animation Phase: 'idle' | 'spelling' | 'docked'
  const [googlePhase, setGooglePhase] = useState("idle");
  const [animKey, setAnimKey] = useState(0);
  const animTriggeredRef = useRef(false);
  const morphTimeoutRef = useRef(null);

  const sectionRef = useRef(null);
  const timerRef = useRef(null);
  const transitionTimeoutRef = useRef(null);

  const triggerGoogleAnimation = () => {
    if (morphTimeoutRef.current) clearTimeout(morphTimeoutRef.current);
    setAnimKey((k) => k + 1);
    setGooglePhase("spelling");

    // Keep full 'Google' logo visible for ~1.2s then smoothly morph into the docked 'G' icon badge
    morphTimeoutRef.current = setTimeout(() => {
      setGooglePhase("docked");
    }, 2100);
  };

  // High-Performance 120FPS Real-Time Scroll Observer
  useEffect(() => {
    let rafId = 0;

    const measureScroll = () => {
      if (!sectionRef.current) return;
      const rect = sectionRef.current.getBoundingClientRect();
      const vh = window.innerHeight || 800;

      // Dynamic Scroll Bloom calculation:
      // Starts expanding when section top reaches 90% of screen height
      // Reaches 100% full bloom when section is comfortably in center (45% of screen height)
      const enterThreshold = vh * 0.90;
      const fullThreshold = vh * 0.45;
      const rawProgress = (enterThreshold - rect.top) / (enterThreshold - fullThreshold);
      const progress = Math.min(1, Math.max(0, rawProgress));

      setScrollBloom(progress);

      // Trigger animation every time section enters visible range
      const isVisible = rect.top < vh * 0.85 && rect.bottom > vh * 0.15;
      if (isVisible && progress >= 0.35) {
        if (!animTriggeredRef.current) {
          animTriggeredRef.current = true;
          triggerGoogleAnimation();
        }
      } else if (rect.top > vh * 0.95 || rect.bottom < 0) {
        // Reset when user scrolls away, so it triggers fresh every time they scroll back
        animTriggeredRef.current = false;
        if (morphTimeoutRef.current) clearTimeout(morphTimeoutRef.current);
        setGooglePhase("idle");
      }

      // Parallax delta calculation (-1 to 1)
      const centerDelta = (rect.top + rect.height / 2 - vh / 2) / (vh / 2);
      setScrollParallax(centerDelta);
    };

    const handleScroll = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(measureScroll);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleScroll, { passive: true });
    measureScroll();

    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
      if (morphTimeoutRef.current) clearTimeout(morphTimeoutRef.current);
      cancelAnimationFrame(rafId);
    };
  }, []);

  // Auto-switch to next review every 5 seconds unless actively hovering a review/avatar
  useEffect(() => {
    if (isHovered) return;

    timerRef.current = setInterval(() => {
      handleSelectReview((prev) => (prev + 1) % reviewsData.length);
    }, 5000);

    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
      if (transitionTimeoutRef.current) clearTimeout(transitionTimeoutRef.current);
    };
  }, [isHovered]);

  const handleSelectReview = (indexOrFn) => {
    if (transitionTimeoutRef.current) clearTimeout(transitionTimeoutRef.current);
    setIsTransitioning(true);
    transitionTimeoutRef.current = setTimeout(() => {
      setActiveIndex(indexOrFn);
      setIsTransitioning(false);
    }, 450);
  };

  const currentReview = reviewsData[activeIndex];

  // Authentic Google Brand Colors for Letter-by-Letter Animation
  const googleLetters = [
    { char: "G", color: "#4285F4", delay: "0ms" },
    { char: "o", color: "#EA4335", delay: "120ms" },
    { char: "o", color: "#FBBC05", delay: "240ms" },
    { char: "g", color: "#4285F4", delay: "360ms" },
    { char: "l", color: "#34A853", delay: "480ms" },
    { char: "e", color: "#EA4335", delay: "600ms" },
  ];

  return (
    <section
      ref={sectionRef}
      id="reviews"
      aria-label="Customer Testimonials"
      className="relative w-full bg-white text-slate-900 py-14 sm:py-20 md:py-24 px-4 sm:px-6 overflow-hidden select-none border-t border-slate-100 z-10"
    >
      {/* Centered Constellation Container (Matches exact Dribbble proportions on all screens) */}
      <div className="max-w-6xl mx-auto relative min-h-0 md:min-h-[620px] flex flex-col items-center justify-between px-1 sm:px-2">

        {/* TOP HEADER (Scroll-Driven Real-time Fade & Slide) */}
        <div
          className="text-center max-w-xl mx-auto mb-6 z-20 transition-all duration-700 ease-out"
          style={{
            opacity: Math.min(1, scrollBloom * 1.4),
            transform: `translateY(${(1 - scrollBloom) * 28}px)`,
          }}
        >
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-[#0e1638] tracking-tight mb-2 font-sans">
            What Our Clients Say
          </h2>
          <p className="text-slate-500 text-sm sm:text-base font-normal max-w-md mx-auto leading-relaxed">
            Our Clients send us bunch of smilies with our services and we love them
          </p>
        </div>

        {/* FLOATING SATELLITE AVATARS (Real-time Scroll Bloom & Spatial Parallax) */}
        <div className="hidden md:block absolute inset-0 pointer-events-none z-10">
          {reviewsData.map((rev, idx) => {
            const isActive = idx === activeIndex;
            const parallaxShift = (rev.pos.parallax || 0) * scrollParallax * 30;
            const avatarScale = 0.3 + scrollBloom * 0.7; // Expands from 30% to 100% as you scroll into view
            const avatarOpacity = Math.min(1, scrollBloom * 1.5);

            return (
              <div
                key={rev.id}
                className="absolute pointer-events-auto transition-all duration-500 ease-out group cursor-default"
                style={{
                  left: rev.pos.left,
                  right: rev.pos.right,
                  top: rev.pos.top,
                  opacity: avatarOpacity,
                  transform: `translateY(${parallaxShift}px) scale(${avatarScale})`,
                  willChange: "transform, opacity",
                }}
                onClick={() => handleSelectReview(idx)}
              >
                <div
                  className={`relative rounded-full aspect-square overflow-hidden flex-shrink-0 transition-all duration-300 ${rev.pos.size
                    } ${isActive
                      ? "ring-3 ring-indigo-600 ring-offset-2 ring-offset-white shadow-lg shadow-indigo-500/20 scale-110 z-30"
                      : "ring-2 ring-white/95 shadow-md hover:scale-115 hover:shadow-xl hover:ring-indigo-400 z-10 opacity-85 hover:opacity-100"
                    }`}
                  style={{
                    animation: `floatOrb 5.5s ease-in-out infinite`,
                    animationDelay: rev.pos.delay,
                  }}
                >
                  <ReviewAvatar
                    review={rev}
                    imgClassName="w-full h-full object-cover object-top select-none pointer-events-none"
                    textClassName="text-xs"
                  />
                </div>
              </div>
            );
          })}
        </div>

        {/* CENTER SPOTLIGHT AVATAR (Concentric Disc Frame with Scroll Reveal) */}
        <div
          className="relative z-20 my-auto flex flex-col items-center transition-all duration-700 ease-out"
          style={{
            opacity: Math.min(1, scrollBloom * 1.5),
            transform: `scale(${0.8 + scrollBloom * 0.2}) translateY(${(1 - scrollBloom) * 20}px)`,
          }}
        >
          {/* Mobile Avatar Thumbnails (only on small screens) */}
          <div className="flex md:hidden items-center justify-start sm:justify-center gap-2.5 mb-6 px-2 overflow-x-auto py-1.5 w-full max-w-full no-scrollbar snap-x">
            {reviewsData.map((rev, idx) => {
              const isActive = idx === activeIndex;
              return (
                <button
                  key={rev.id}
                  onClick={() => handleSelectReview(idx)}
                  aria-label={`View review from ${rev.name}`}
                  className={`w-10 h-10 rounded-full flex-shrink-0 snap-center transition-all duration-300 ${isActive
                    ? "ring-2 ring-indigo-600 scale-110 shadow-md"
                    : "opacity-65 hover:opacity-100"
                    }`}
                >
                  <ReviewAvatar
                    review={rev}
                    imgClassName="w-full h-full rounded-full object-cover object-top"
                    textClassName="text-xs"
                  />
                </button>
              );
            })}
          </div>

          {/* Large Central Avatar Circle with Google 4-Color Arc & Letter-by-Letter Morphing Badge */}
          <div className="relative mb-4 flex items-center justify-center">

            {/* Google 4-Color Dashed Arc Trail (Sweeps around the bottom-half rim into the 'G' logo) */}
            <svg
              className="absolute -inset-3 sm:-inset-4 w-[calc(100%+24px)] sm:w-[calc(100%+32px)] h-[calc(100%+24px)] sm:h-[calc(100%+32px)] pointer-events-none z-10 overflow-visible"
              viewBox="0 0 170 170"
            >
              <defs>
                <linearGradient id="googleArcGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#4285F4" />
                  <stop offset="30%" stopColor="#EA4335" />
                  <stop offset="65%" stopColor="#FBBC05" />
                  <stop offset="100%" stopColor="#34A853" />
                </linearGradient>
              </defs>
              <path
                d="M 24 82 A 64 64 0 0 0 140 120"
                fill="none"
                stroke="url(#googleArcGradient)"
                strokeWidth="3.5"
                strokeDasharray="6 4"
                strokeLinecap="round"
                className="opacity-90"
              />
            </svg>

            {/* Central White Disc Frame */}
            <div className="w-28 h-28 sm:w-32 sm:h-32 md:w-36 md:h-36 rounded-full bg-white p-1.5 shadow-[0_16px_40px_rgba(15,23,42,0.10)] ring-8 ring-indigo-50/80 relative flex items-center justify-center z-20">
              <div className="w-full h-full rounded-full overflow-hidden relative">
                <ReviewAvatar
                  review={currentReview}
                  imgClassName={`w-full h-full object-cover object-top rounded-full transition-all duration-700 ease-in-out transform ${isTransitioning ? "opacity-0 scale-[0.97]" : "opacity-100 scale-100"
                    }`}
                  textClassName={`text-2xl font-extrabold transition-all duration-700 ease-in-out transform ${isTransitioning ? "opacity-0 scale-[0.97]" : "opacity-100 scale-100"
                    }`}
                />
              </div>
            </div>

            {/* GOOGLE ANIMATION BADGE (Animates 'Google' Letter-by-Letter then morphs into circular 'G' badge) */}
            <div
              key={animKey}
              onClick={() => triggerGoogleAnimation()}

              className={`absolute -bottom-1 -right-2 sm:bottom-0.5 sm:right-0 z-30 bg-white rounded-full shadow-[0_8px_25px_rgba(66,133,244,0.22)] ring-2 ring-slate-100/90 flex items-center justify-center overflow-hidden cursor-pointer transition-all duration-700 ease-[cubic-bezier(0.34,1.56,0.64,1)] ${googlePhase === "spelling"
                ? "w-32 sm:w-36 h-9 sm:h-10 px-3.5 shadow-blue-500/25"
                : "w-9 h-9 sm:w-10 sm:h-10 px-0 hover:scale-115"
                }`}
            >
              {/* 1. Letter-by-Letter "Google" Wordmark View */}
              {googlePhase === "spelling" && (
                <div className="flex items-center justify-center tracking-tight font-sans font-black select-none text-base sm:text-lg animate-fadeIn">
                  {googleLetters.map((item, idx) => (
                    <span
                      key={`${animKey}-${idx}`}
                      className="inline-block transform transition-all duration-300 animate-googlePop"
                      style={{
                        color: item.color,
                        animationDelay: item.delay,
                        marginRight: idx === 0 ? "1px" : idx === 4 ? "0.5px" : "1px",
                      }}
                    >
                      {item.char}
                    </span>
                  ))}
                </div>
              )}

              {/* 2. Docked 4-Color Google 'G' Icon Badge View */}
              {googlePhase !== "spelling" && (
                <div className="w-full h-full flex items-center justify-center animate-scaleIn">
                  <svg className="w-4 h-4 sm:w-5 sm:h-5 relative z-10" viewBox="0 0 24 24" aria-hidden="true">
                    <path
                      fill="#4285F4"
                      d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.66-5.17 3.66-9.17z"
                    />
                    <path
                      fill="#34A853"
                      d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.1-6.72-4.93H1.25v3.15C3.26 21.36 7.35 24 12 24z"
                    />
                    <path
                      fill="#FBBC05"
                      d="M5.28 14.27c-.25-.72-.38-1.49-.38-2.27s.13-1.55.38-2.27V6.58H1.25C.45 8.17 0 9.99 0 12s.45 3.83 1.25 5.42l4.03-3.15z"
                    />
                    <path
                      fill="#EA4335"
                      d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.35 0 3.26 2.64 1.25 6.58l4.03 3.15c.95-2.83 3.6-4.98 6.72-4.98z"
                    />
                  </svg>
                </div>
              )}
            </div>

          </div>

          {/* Testimonial Quote Speech Area */}
          <div
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
            className={`relative max-w-lg sm:max-w-xl mx-auto px-4 sm:px-6 text-center transition-all duration-700 ease-in-out transform ${isTransitioning
              ? "opacity-0 translate-y-1.5"
              : "opacity-100 translate-y-0"
              }`}
          >
            {/* Top Left Brand Gradient Quote Mark */}
            <div className="text-left -mb-3 sm:-mb-4 pl-3 sm:pl-6">
              <span className="bg-gradient-to-br from-blue-600 via-blue-500 to-indigo-600 bg-clip-text text-transparent text-5xl sm:text-6xl md:text-7xl font-serif font-black leading-none select-none inline-block drop-shadow-[0_2px_10px_rgba(37,99,235,0.18)]">
                “
              </span>
            </div>

            {/* Quote Body */}
            <p className="text-slate-600 text-sm sm:text-base font-normal leading-relaxed mb-3 px-1 sm:px-4">
              {currentReview.quote}
              <span className="bg-gradient-to-br from-blue-600 to-indigo-600 bg-clip-text text-transparent text-xl sm:text-2xl font-serif font-black ml-1.5 select-none inline-block">
                ”
              </span>
            </p>

            {/* Author Name */}
            <h3 className="text-base sm:text-lg font-bold text-[#0e1638] tracking-tight">
              {currentReview.name}
            </h3>

            {/* Golden Star Rating */}
            <StarRating />
          </div>

        </div>

      </div>

      {/* Custom CSS Keyframes for Letter Pop, Morph & Float */}
      <style>{`
        @keyframes floatOrb {
          0%, 100% {
            transform: translateY(0px);
          }
          50% {
            transform: translateY(-8px);
          }
        }
        @keyframes googlePop {
          0% {
            opacity: 0;
            transform: translateY(8px) scale(0.4);
          }
          60% {
            opacity: 1;
            transform: translateY(-3px) scale(1.18);
          }
          100% {
            opacity: 1;
            transform: translateY(0px) scale(1);
          }
        }
        @keyframes scaleIn {
          0% {
            opacity: 0;
            transform: scale(0.4) rotate(-25deg);
          }
          70% {
            opacity: 1;
            transform: scale(1.15) rotate(5deg);
          }
          100% {
            opacity: 1;
            transform: scale(1) rotate(0deg);
          }
        }
        @keyframes fadeIn {
          from {
            opacity: 0;
          }
          to {
            opacity: 1;
          }
        }
        .animate-googlePop {
          animation: googlePop 0.45s cubic-bezier(0.34, 1.56, 0.64, 1) forwards;
          opacity: 0;
        }
        .animate-scaleIn {
          animation: scaleIn 0.5s cubic-bezier(0.34, 1.56, 0.64, 1) forwards;
        }
        .animate-fadeIn {
          animation: fadeIn 0.3s ease-out forwards;
        }
        .no-scrollbar::-webkit-scrollbar {
          display: none;
        }
        .no-scrollbar {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
      `}</style>
    </section>
  );
}

export default GoogleReviews;
