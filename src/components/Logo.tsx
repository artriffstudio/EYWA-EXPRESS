'use client';

import React from 'react';
import Image from 'next/image';

interface LogoProps {
  className?: string;
  variant?: 'light' | 'dark' | 'auto';
  showTagline?: boolean;
}

export default function Logo({ className = '', variant = 'auto', showTagline = false }: LogoProps) {
  return (
    <div className={`inline-flex items-center gap-2.5 select-none ${className}`}>
      {/* High-res rendered SVG Official Brand Logo */}
      <div className="flex items-center">
        <svg
          viewBox="0 0 450 110"
          className="h-9 sm:h-10 w-auto"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* E */}
          <text
            x="5"
            y="82"
            fontFamily="system-ui, -apple-system, sans-serif"
            fontWeight="900"
            fontSize="88"
            fill="#EE840E"
            letterSpacing="-1"
          >
            EYWA
          </text>

          {/* Stylized X Icon */}
          <g transform="translate(205, 5)">
            {/* Left dark arm of X */}
            <path
              d="M 15,10 L 35,10 L 75,90 L 55,90 Z"
              fill="#2D2D2D"
              className="dark:fill-[#E2E8F0]"
            />
            {/* Right orange intersecting arm / chevron */}
            <path
              d="M 65,10 L 85,10 L 25,90 L 5,90 Z"
              fill="#EE840E"
            />
            <circle cx="45" cy="50" r="14" fill="#EE840E" />
          </g>

          {/* PRESS */}
          <text
            x="300"
            y="82"
            fontFamily="system-ui, -apple-system, sans-serif"
            fontWeight="900"
            fontSize="88"
            fill="#2D2D2D"
            className="dark:fill-white"
            letterSpacing="-1"
          >
            PRESS
          </text>
        </svg>
      </div>

      {showTagline && (
        <span className="hidden lg:inline-block text-[10px] text-slate-400 font-bold uppercase tracking-widest border-l border-slate-700 pl-2">
          Express Nouakchott
        </span>
      )}
    </div>
  );
}
