import React from "react";

/**
 * Lightweight Santa Claus & Reindeer sleigh flyover animation
 * gliding smoothly across the Home Hero screen without slowing page load.
 */
function SantaFlyover({ active = true }) {
  if (!active) return null;

  return (
    <div
      className="fixed inset-0 overflow-hidden pointer-events-none select-none z-40"
      aria-hidden="true"
    >
      <style>{`
        @keyframes santaFlyAcross {
          0% {
            transform: translate3d(105vw, 2vh, 0) rotate(-14deg) scale(0.84);
            opacity: 0;
          }
          8% {
            opacity: 1;
          }
          48% {
            transform: translate3d(38vw, 38vh, 0) rotate(-12deg) scale(1);
            opacity: 1;
          }
          88% {
            opacity: 0.92;
          }
          100% {
            transform: translate3d(-420px, 76vh, 0) rotate(-10deg) scale(0.86);
            opacity: 0;
          }
        }
        @keyframes santaGentleFloat {
          0%, 100% {
            transform: translateY(0px);
          }
          50% {
            transform: translateY(-8px);
          }
        }
        .flying-santa-track {
          animation: santaFlyAcross 18s linear 1.2s infinite;
          will-change: transform, opacity;
        }
        .flying-santa-bob {
          animation: santaGentleFloat 2.4s ease-in-out infinite;
        }
        @media (prefers-reduced-motion: reduce) {
          .flying-santa-track,
          .flying-santa-bob {
            animation: none !important;
            display: none;
          }
        }
      `}</style>

      <div className="flying-santa-track fixed top-0 left-0 opacity-0">
        <div className="flying-santa-bob w-56 sm:w-72 md:w-[350px]">
          <img
            src="/images/santa/santa-sleigh-animated.webp"
            alt="Flying Santa Claus"
            loading="lazy"
            decoding="async"
            draggable="false"
            className="w-full h-auto object-contain drop-shadow-[0_10px_22px_rgba(250,204,21,0.2)]"
          />
        </div>
      </div>
    </div>
  );
}

export default SantaFlyover;
