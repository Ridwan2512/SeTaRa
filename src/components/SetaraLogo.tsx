import React from "react";

interface SetaraLogoProps {
  className?: string;
  size?: number;
  textColor?: string;
  showText?: boolean;
}

export default function SetaraLogo({
  className = "",
  size = 120,
  textColor = "text-[#1c72b2]",
  showText = true,
}: SetaraLogoProps) {
  return (
    <div className={`flex flex-col items-center justify-center ${className}`}>
      {/* SVG rendering corresponding to the SeTaRa outline: Heart + Eye + Hand */}
      <svg
        width={size}
        height={size}
        viewBox="0 0 200 200"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="transition-transform duration-200 hover:scale-105"
      >
        <defs>
          <linearGradient id="setaraGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#43b0ad" /> {/* Teal */}
            <stop offset="50%" stopColor="#2c89b4" /> {/* Medium Blue */}
            <stop offset="100%" stopColor="#0a5996" /> {/* Deep Blue */}
          </linearGradient>
        </defs>

        {/* Outer Heart Shape with integrated supportive hand stroke */}
        <path
          d="M100 165 C30 110 25 70 55 45 C75 28 95 38 100 45 C105 38 125 28 145 45 C165 62 165 95 150 115 C138 128 118 148 100 165 Z"
          stroke="url(#setaraGradient)"
          strokeWidth="12"
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none"
        />

        {/* The Eye Shape nested inside */}
        <path
          d="M60 100 C75 80 125 80 140 100 C125 120 75 120 60 100 Z"
          stroke="url(#setaraGradient)"
          strokeWidth="8"
          strokeLinecap="round"
          fill="none"
        />

        {/* Eye Pupil / Iris circle */}
        <circle
          cx="100"
          cy="100"
          r="16"
          fill="url(#setaraGradient)"
        />

        {/* Iris reflection spark */}
        <circle
          cx="94"
          cy="94"
          r="4"
          fill="white"
        />

        {/* Inner curve loop representing the Supporting Hand wrapping around the right bottom */}
        <path
          d="M100 152 C125 130 145 105 142 85 C140 75 132 70 125 78 C118 85 110 98 100 115"
          stroke="url(#setaraGradient)"
          strokeWidth="10"
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none"
        />
      </svg>
      {showText && (
        <span
          className={`font-sans tracking-wide text-4xl font-extrabold mt-3 select-none ${textColor}`}
          style={{ letterSpacing: "-0.04em" }}
        >
          Se<span className="text-[#3c8dbc]">Ta</span>Ra
        </span>
      )}
    </div>
  );
}
