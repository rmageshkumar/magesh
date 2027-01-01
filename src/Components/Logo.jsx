import React from "react";

const Logo = ({ width = 220, className = "" }) => (
  <svg
    width={width}
    height={(width * 224) / 656}
    viewBox="0 0 656 224"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    role="img"
    aria-label="Technoread"
  >
    <rect width="656" height="150" rx="18" fill="transparent" />
    <path d="M104 81L139 93V105L121 110L139 122V143L104 131V81Z" fill="white" />
    <path
      d="M180 81L145 93V105L163 110L145 122V143L180 131V81Z"
      fill="#63F5C5"
    />
    <text
      x="210"
      y="116"
      fill="white"
      fontFamily="Space Grotesk, Arial, sans-serif"
      fontSize="44"
      fontWeight="700"
      letterSpacing="-1.2"
    >
      Technoread
    </text>
    <text
      x="211"
      y="148"
      fill="white"
      fontFamily="Space Grotesk, Arial, sans-serif"
      fontSize="16"
      fontWeight="500"
      letterSpacing="3"
    >
      BUILD · LEARN · SHARE
    </text>
  </svg>
);

export default Logo;
