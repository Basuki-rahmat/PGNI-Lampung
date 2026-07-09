import React from 'react';

interface PGNILogoProps {
  className?: string;
  showText?: boolean;
}

export default function PGNILogo({ className = "w-24 h-24", showText = true }: PGNILogoProps) {
  return (
    <div className="flex flex-col items-center text-center">
      <svg
        className={`${className} transition-transform hover:scale-105 duration-300`}
        viewBox="0 0 500 500"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        id="pgni-logo-svg"
      >
        {/* Background Circle */}
        <circle cx="250" cy="250" r="230" fill="black" />
        
        {/* Outer White Border Ring */}
        <circle cx="250" cy="250" r="215" fill="white" stroke="#007A33" strokeWidth="6" />

        {/* Inner Green Circle */}
        <circle cx="250" cy="250" r="160" fill="#009639" stroke="black" strokeWidth="2" />

        {/* Wreath: Cotton (Left) and Rice (Right) */}
        {/* Left Wreath (Cotton / Kapas) - Represented by soft white clouds and green stems */}
        <path d="M 140 250 C 130 180, 190 140, 220 135" stroke="#FFFFFF" strokeWidth="4" strokeLinecap="round" fill="none" opacity="0.9" />
        <circle cx="140" cy="240" r="8" fill="white" stroke="#000000" strokeWidth="1" />
        <circle cx="145" cy="210" r="9" fill="white" stroke="#000000" strokeWidth="1" />
        <circle cx="155" cy="180" r="9" fill="white" stroke="#000000" strokeWidth="1" />
        <circle cx="175" cy="155" r="9" fill="white" stroke="#000000" strokeWidth="1" />
        <circle cx="200" cy="140" r="8" fill="white" stroke="#000000" strokeWidth="1" />

        {/* Right Wreath (Paddy / Padi) - Represented by golden grains */}
        <path d="M 360 250 C 370 180, 310 140, 280 135" stroke="#FFCD00" strokeWidth="4" strokeLinecap="round" fill="none" opacity="0.9" />
        <ellipse cx="360" cy="240" rx="6" ry="10" fill="#FFD700" stroke="#B8860B" strokeWidth="1" transform="rotate(-15 360 240)" />
        <ellipse cx="355" cy="210" rx="6" ry="10" fill="#FFD700" stroke="#B8860B" strokeWidth="1" transform="rotate(-30 355 210)" />
        <ellipse cx="345" cy="180" rx="6" ry="10" fill="#FFD700" stroke="#B8860B" strokeWidth="1" transform="rotate(-45 345 180)" />
        <ellipse cx="325" cy="155" rx="6" ry="10" fill="#FFD700" stroke="#B8860B" strokeWidth="1" transform="rotate(-60 325 155)" />
        <ellipse cx="300" cy="140" rx="6" ry="10" fill="#FFD700" stroke="#B8860B" strokeWidth="1" transform="rotate(-75 300 140)" />

        {/* Gold Star at the Top */}
        <polygon points="250,105 255,120 270,120 258,130 262,145 250,135 238,145 242,130 230,120 245,120" fill="#FFD700" stroke="#B8860B" strokeWidth="1" />

        {/* Open Quran (Book) in the center */}
        {/* Book Stand (Rehal) */}
        <path d="M 210 270 L 250 310 L 290 270 L 275 255 L 250 280 L 225 255 Z" fill="#D2B48C" stroke="#8B4513" strokeWidth="2" />
        <path d="M 220 280 L 250 310 L 280 280" stroke="#8B4513" strokeWidth="3" fill="none" />
        <path d="M 250 310 L 250 330" stroke="#8B4513" strokeWidth="4" />
        <path d="M 230 330 L 270 330" stroke="#8B4513" strokeWidth="4" strokeLinecap="round" />

        {/* Book Pages */}
        {/* Left page */}
        <path d="M 250 255 C 220 250, 195 260, 190 220 C 190 180, 220 180, 250 185 Z" fill="#FFFFFF" stroke="#008080" strokeWidth="2" />
        {/* Right page */}
        <path d="M 250 255 C 280 250, 305 260, 310 220 C 310 180, 280 180, 250 185 Z" fill="#FFFFFF" stroke="#008080" strokeWidth="2" />
        
        {/* Book Lines (representing Arabic text lines) */}
        <path d="M 205 200 Q 225 203 240 200" stroke="#00A2E8" strokeWidth="2" strokeLinecap="round" />
        <path d="M 202 215 Q 225 218 240 215" stroke="#00A2E8" strokeWidth="2" strokeLinecap="round" />
        <path d="M 205 230 Q 225 233 240 230" stroke="#00A2E8" strokeWidth="2" strokeLinecap="round" />

        <path d="M 295 200 Q 275 203 260 200" stroke="#00A2E8" strokeWidth="2" strokeLinecap="round" />
        <path d="M 298 215 Q 275 218 260 215" stroke="#00A2E8" strokeWidth="2" strokeLinecap="round" />
        <path d="M 295 230 Q 275 233 260 230" stroke="#00A2E8" strokeWidth="2" strokeLinecap="round" />

        {/* Ribbon at the bottom inside green: "PGNI" */}
        <path d="M 180 340 Q 250 380 320 340 L 310 320 Q 250 355 190 320 Z" fill="#FFFFFF" stroke="black" strokeWidth="2" />
        <path d="M 180 340 L 165 330 L 190 320" fill="#E6E6E6" stroke="black" strokeWidth="1" />
        <path d="M 320 340 L 335 330 L 310 320" fill="#E6E6E6" stroke="black" strokeWidth="1" />
        {/* Text inside ribbon: "P G N I" */}
        <text x="250" y="347" fill="black" fontSize="24" fontWeight="bold" textAnchor="middle" letterSpacing="6">PGNI</text>

        {/* Text Curved along Top of Outer Circle: "PERSATUAN GURU NGAJI" */}
        <path id="textPathTop" d="M 85 220 A 175 175 0 0 1 415 220" fill="none" stroke="none" />
        <text fill="black" fontSize="22" fontWeight="900" fontFamily="sans-serif">
          <textPath href="#textPathTop" startOffset="50%" textAnchor="middle">
            PERSATUAN GURU NGAJI
          </textPath>
        </text>

        {/* Stars on left and right borders */}
        <polygon points="90,265 93,275 103,275 95,281 98,291 90,285 82,291 85,281 77,275 87,275" fill="black" />
        <polygon points="410,265 413,275 423,275 415,281 418,291 410,285 402,291 405,281 397,275 407,275" fill="black" />

        {/* Text Curved along Bottom of Outer Circle: "INDONESIA" */}
        <path id="textPathBottom" d="M 410 280 A 175 175 0 0 1 90 280" fill="none" stroke="none" />
        <text fill="black" fontSize="26" fontWeight="900" fontFamily="sans-serif">
          <textPath href="#textPathBottom" startOffset="50%" textAnchor="middle">
            INDONESIA
          </textPath>
        </text>
      </svg>
      {showText && (
        <div id="pgni-text-labels" className="mt-2 text-center">
          <p className="text-lg font-bold uppercase tracking-wide text-gray-800 font-sans leading-none">
            PROVINSI LAMPUNG
          </p>
        </div>
      )}
    </div>
  );
}
