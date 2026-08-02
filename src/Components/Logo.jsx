import React from "react";

const Logo = ({ width = 40, className = "" }) => (
  <svg
    width={width}
    height={width}
    viewBox="0 0 48 48"
    fill="none"
    className={className}
    xmlns="http://www.w3.org/2000/svg"
  >
    <rect width="48" height="48" rx="14" fill="url(#mrGrad)" />
    <text x="24" y="34" fontFamily="system-ui, -apple-system, sans-serif" fontSize="22" fontWeight="800" fill="white" textAnchor="middle" letterSpacing="1">MR</text>
    <defs>
      <linearGradient id="mrGrad" x1="0" y1="0" x2="48" y2="48" gradientUnits="userSpaceOnUse">
        <stop stopColor="#6366f1" />
        <stop offset="1" stopColor="#8b5cf6" />
      </linearGradient>
    </defs>
  </svg>
);

export default Logo;
