import React from 'react';

export default function BrandLogo({ light = true, className = '' }) {
  return (
    <a
      href="#home"
      className={`inline-flex items-center gap-3 group focus:outline-none ${className}`}
      aria-label="J2S Packtech Home"
    >
      <div className="relative w-10 h-10 flex items-center justify-center rounded-xl bg-navy-light border border-white/15 shadow-md group-hover:border-electric/60 transition-colors shrink-0">
        <svg
          viewBox="0 0 40 40"
          className="w-7 h-7"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M8 13L20 6L32 13V27L20 34L8 27V13Z"
            stroke="#246BFE"
            strokeWidth="2.4"
            strokeLinejoin="round"
          />
          <path
            d="M8 13L20 20L32 13"
            stroke="#FFFFFF"
            strokeWidth="2"
            strokeLinejoin="round"
          />
          <path
            d="M20 20V34"
            stroke="#FFFFFF"
            strokeWidth="2"
            strokeLinecap="round"
          />
          <circle cx="20" cy="13" r="2.3" fill="#246BFE" />
        </svg>
      </div>
      <span
        className={`text-lg sm:text-xl font-extrabold tracking-tight leading-none ${
          light ? 'text-white' : 'text-navy'
        }`}
      >
        J2S <span className="text-electric">PACKTECH</span>
      </span>
    </a>
  );
}
