import React from 'react';

export default function Monogram({ size = 'md', className = '' }) {
  const dimensions = {
    sm: 'w-9 h-9',
    md: 'w-11 h-11',
    lg: 'w-20 h-20',
    xl: 'w-28 h-28',
  };

  return (
    <div
      className={`inline-flex items-center justify-center rounded-2xl bg-softwhite border border-burgundy/20 shadow-sm select-none ${
        dimensions[size] || dimensions.md
      } ${className}`}
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 64 64"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-full p-1.5"
      >
        <rect
          x="2"
          y="2"
          width="60"
          height="60"
          rx="13"
          stroke="#702F3B"
          strokeOpacity="0.18"
          strokeWidth="1.2"
        />
        {/* Secondary muted rose A */}
        <path
          d="M16.5 47.5L26 20.5L35.5 47.5"
          stroke="#C9A6A6"
          strokeWidth="1.9"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {/* Primary deep burgundy A */}
        <path
          d="M23.5 47.5L32.5 16.5L41.5 47.5"
          stroke="#702F3B"
          strokeWidth="2.3"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {/* Shared editorial crossbar */}
        <line
          x1="20"
          y1="37.5"
          x2="39"
          y2="37.5"
          stroke="#702F3B"
          strokeWidth="1.8"
          strokeLinecap="round"
        />
        {/* Signature accent dot */}
        <circle cx="45" cy="19.5" r="2.2" fill="#702F3B" />
      </svg>
    </div>
  );
}
