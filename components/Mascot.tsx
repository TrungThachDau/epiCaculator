'use client';

import React from 'react';

interface MascotProps {
  mood?: 'happy' | 'celebrate' | 'thinking' | 'wink' | 'doctor';
  message?: string;
  size?: 'sm' | 'md' | 'lg';
  interactive?: boolean;
  onTap?: () => void;
}

export const Mascot: React.FC<MascotProps> = ({
  mood = 'doctor',
  message,
  size = 'md',
  interactive = true,
  onTap
}) => {
  const sizeClass = {
    sm: 'w-16 h-16',
    md: 'w-24 h-24 sm:w-28 sm:h-28',
    lg: 'w-36 h-36 sm:w-44 sm:h-44'
  }[size];

  return (
    <div className="flex items-center gap-3 select-none">
      <div
        onClick={onTap}
        className={`relative ${sizeClass} transition-transform duration-200 cursor-pointer ${
          interactive ? 'hover:scale-105 active:scale-95' : ''
        }`}
        title="Dr. Duo YHDP"
      >
        <svg
          viewBox="0 0 200 200"
          className="w-full h-full drop-shadow-md overflow-visible"
        >
          {/* Shadow */}
          <ellipse cx="100" cy="188" rx="65" ry="10" fill="#000000" opacity="0.12" />

          {/* Body - Duo Green */}
          <path
            d="M 50 130 C 45 70, 70 35, 100 35 C 130 35, 155 70, 150 130 C 148 165, 135 180, 100 180 C 65 180, 52 165, 50 130 Z"
            fill="#58cc02"
          />
          {/* Belly - Light Green */}
          <path
            d="M 70 125 C 68 85, 82 70, 100 70 C 118 70, 132 85, 130 125 C 128 160, 118 172, 100 172 C 82 172, 72 160, 70 125 Z"
            fill="#8ee000"
          />

          {/* Doctor White Coat Collar / Stethoscope */}
          {/* Coat left & right flaps */}
          <path
            d="M 52 120 L 75 125 L 68 175 L 56 165 Z"
            fill="#ffffff"
            stroke="#e5e7eb"
            strokeWidth="1.5"
          />
          <path
            d="M 148 120 L 125 125 L 132 175 L 144 165 Z"
            fill="#ffffff"
            stroke="#e5e7eb"
            strokeWidth="1.5"
          />

          {/* Stethoscope around neck */}
          <path
            d="M 72 105 C 72 145, 128 145, 128 105"
            fill="none"
            stroke="#0284c7"
            strokeWidth="4"
            strokeLinecap="round"
          />
          <circle cx="100" cy="142" r="7" fill="#94a3b8" stroke="#0284c7" strokeWidth="2.5" />
          <circle cx="100" cy="142" r="3" fill="#e2e8f0" />

          {/* Little Wings */}
          {/* Left wing holding clipboard */}
          <path
            d="M 46 115 C 30 125, 32 148, 55 142"
            fill="#46a302"
            stroke="#3b8802"
            strokeWidth="2"
          />
          {/* Right wing waving */}
          <path
            d="M 154 115 C 172 105, 175 130, 146 142"
            fill="#46a302"
            stroke="#3b8802"
            strokeWidth="2"
          />

          {/* Large Expressive Eyes */}
          {/* Left Eye */}
          <circle cx="78" cy="85" r="23" fill="#ffffff" stroke="#e5e5e5" strokeWidth="2" />
          <circle cx="82" cy="85" r="14" fill="#4b4b4b" />
          <circle cx="85" cy="80" r="5" fill="#ffffff" />
          <circle cx="78" cy="89" r="2" fill="#ffffff" />

          {/* Right Eye */}
          {mood === 'wink' ? (
            <path
              d="M 112 85 Q 124 95 136 85"
              fill="none"
              stroke="#4b4b4b"
              strokeWidth="5"
              strokeLinecap="round"
            />
          ) : (
            <>
              <circle cx="122" cy="85" r="23" fill="#ffffff" stroke="#e5e5e5" strokeWidth="2" />
              <circle cx="118" cy="85" r="14" fill="#4b4b4b" />
              <circle cx="121" cy="80" r="5" fill="#ffffff" />
              <circle cx="114" cy="89" r="2" fill="#ffffff" />
            </>
          )}

          {/* Smart Doctor Glasses */}
          <circle cx="78" cy="85" r="25" fill="none" stroke="#0ea5e9" strokeWidth="3" opacity="0.9" />
          <circle cx="122" cy="85" r="25" fill="none" stroke="#0ea5e9" strokeWidth="3" opacity="0.9" />
          <path d="M 102 85 L 98 85" stroke="#0ea5e9" strokeWidth="3" strokeLinecap="round" />

          {/* Orange Beak */}
          <path
            d="M 94 96 L 106 96 L 100 110 Z"
            fill="#ff9600"
            stroke="#e58800"
            strokeWidth="1.5"
          />

          {/* Cute Doctor Headband / Red Cross Nurse Cap or Medical Reflector */}
          <path
            d="M 75 38 C 90 28, 110 28, 125 38 L 122 46 L 78 46 Z"
            fill="#ffffff"
            stroke="#e2e8f0"
            strokeWidth="1.5"
          />
          {/* Red Cross on Headband */}
          <rect x="97" y="34" width="6" height="12" rx="1.5" fill="#ff4b4b" />
          <rect x="94" y="37" width="12" height="6" rx="1.5" fill="#ff4b4b" />

          {/* Orange Feet */}
          <path d="M 80 178 C 75 186, 68 190, 85 188" fill="#ff9600" stroke="#e58800" strokeWidth="2" />
          <path d="M 120 178 C 125 186, 132 190, 115 188" fill="#ff9600" stroke="#e58800" strokeWidth="2" />

          {/* Sparkles / Celebration icon if celebrate */}
          {mood === 'celebrate' && (
            <>
              <text x="30" y="50" fontSize="20" fill="#ffc800">✨</text>
              <text x="145" y="45" fontSize="24" fill="#ff9600">🎉</text>
              <text x="155" y="100" fontSize="18" fill="#58cc02">❤️</text>
            </>
          )}
        </svg>
      </div>

      {message && (
        <div className="relative bg-white border-2 border-gray-200 rounded-2xl px-4 py-2.5 text-gray-700 text-sm md:text-base font-bold shadow-sm max-w-xs sm:max-w-md animate-fade-in">
          {/* Speech bubble tail */}
          <div className="absolute left-[-8px] top-1/2 -translate-y-1/2 w-0 h-0 border-t-8 border-t-transparent border-r-8 border-r-white border-b-8 border-b-transparent z-10" />
          <div className="absolute left-[-10px] top-1/2 -translate-y-1/2 w-0 h-0 border-t-9 border-t-transparent border-r-9 border-r-gray-200 border-b-9 border-b-transparent z-0" />
          {message}
        </div>
      )}
    </div>
  );
};
