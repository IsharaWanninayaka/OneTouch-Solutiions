import React from "react";

function Logo({ className = "", size = "normal" }) {
  // size options: "sm" (h-10/h-11), "normal" (h-14/h-[68px]), "lg" (h-16/h-24)
  const logoHeights = {
    sm: "h-9 sm:h-10 md:h-11",
    normal: "h-10 sm:h-14 md:h-[68px]",
    lg: "h-14 sm:h-16 md:h-20 lg:h-24",
  };

  return (
    <div className={`inline-flex items-center select-none cursor-pointer group ${className}`}>
      <img
        src="/images/new-log_linkedin.png"
        alt="OneTouch Solutions"
        className={`${logoHeights[size] || logoHeights.normal} w-auto object-contain transition-all duration-300 group-hover:scale-[1.03]`}
        onError={(e) => {
          e.currentTarget.onerror = null;
          e.currentTarget.src = "/images/onetouch-logo-transparent.png";
        }}
      />
    </div>
  );
}

export default Logo;
