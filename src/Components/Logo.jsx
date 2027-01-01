import React from "react";

const Logo = ({ width = 220, className = "" }) => (
  <svg
    width={width}
    height={width * 0.42}
    viewBox="0 0 360 150"
    className={className}
    xmlns="http://www.w3.org/2000/svg"
    role="img"
    aria-label="Technoread"
  >
    <defs>
      <linearGradient id="technoreadLogoGradient" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#fde68a" />
        <stop offset="100%" stopColor="#facc15" />
      </linearGradient>
    </defs>

    <rect x="8" y="8" width="134" height="134" rx="30" fill="rgba(255,255,255,0.04)" stroke="rgba(250,204,21,0.55)" />
    <path
      d="M40 50h70M75 50v50M52 100h46"
      fill="none"
      stroke="url(#technoreadLogoGradient)"
      strokeWidth="8"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <circle cx="112" cy="104" r="7" fill="#facc15" />
    <text x="162" y="76" fontFamily="Space Grotesk, Arial, sans-serif" fontSize="35" fontWeight="700" fill="#fff">
      Technoread
    </text>
    <text x="164" y="105" fontFamily="Space Grotesk, Arial, sans-serif" fontSize="14" letterSpacing="2.5" fill="#a8a29e">
      BUILD · LEARN · SHARE
    </text>
  </svg>
);

export default Logo;
