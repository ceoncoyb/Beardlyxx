import React from 'react';

interface Props {
  className?: string;
}

// 1. W33D / KUSH BOTANICAL WATERMARK (Sharp glowing leaf vector)
export const CannabisLeafWatermark: React.FC<Props> = ({ className = "w-72 h-72 text-[#BFFF00]" }) => {
  return (
    <div className={`pointer-events-none select-none ${className}`}>
      <svg viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
        {/* Main center serrated leaf blade */}
        <path
          d="M100 18 C108 48 113 78 100 124 C87 78 92 48 100 18 Z"
          fill="currentColor"
          fillOpacity="0.22"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeOpacity="0.85"
        />
        {/* Upper side blades */}
        <path
          d="M100 105 C118 76 140 52 162 42 C152 68 134 94 106 116 Z"
          fill="currentColor"
          fillOpacity="0.18"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeOpacity="0.8"
        />
        <path
          d="M100 105 C82 76 60 52 38 42 C48 68 66 94 94 116 Z"
          fill="currentColor"
          fillOpacity="0.18"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeOpacity="0.8"
        />
        {/* Mid wide blades */}
        <path
          d="M102 114 C128 96 158 92 182 98 C160 118 132 126 105 122 Z"
          fill="currentColor"
          fillOpacity="0.15"
          stroke="currentColor"
          strokeWidth="1.4"
          strokeOpacity="0.72"
        />
        <path
          d="M98 114 C72 96 42 92 18 98 C40 118 68 126 95 122 Z"
          fill="currentColor"
          fillOpacity="0.15"
          stroke="currentColor"
          strokeWidth="1.4"
          strokeOpacity="0.72"
        />
        {/* Lower small blades */}
        <path
          d="M102 122 C122 126 142 138 152 154 C132 152 114 142 102 130 Z"
          fill="currentColor"
          fillOpacity="0.14"
          stroke="currentColor"
          strokeWidth="1.2"
          strokeOpacity="0.65"
        />
        <path
          d="M98 122 C78 126 58 138 48 154 C68 152 86 142 98 130 Z"
          fill="currentColor"
          fillOpacity="0.14"
          stroke="currentColor"
          strokeWidth="1.2"
          strokeOpacity="0.65"
        />
        <path d="M100 120 L100 182" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeOpacity="0.8" />
      </svg>
    </div>
  );
};

// 2. WHITE ICE / COCAÍNA CRYSTAL & LINES OVERLAY
export const CocaCrystalWatermark: React.FC<Props> = ({ className = "w-72 h-72 text-[#7DD3FC]" }) => {
  return (
    <div className={`pointer-events-none select-none ${className}`}>
      <svg viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
        {/* Sharp faceted crystal shard */}
        <polygon points="100,16 148,54 134,148 100,184 66,148 52,54" fill="currentColor" fillOpacity="0.14" stroke="currentColor" strokeWidth="1.6" strokeOpacity="0.85" />
        <polygon points="100,36 130,62 120,136 100,164 80,136 70,62" fill="#FFFFFF" fillOpacity="0.10" stroke="#FFFFFF" strokeWidth="1.1" strokeOpacity="0.7" />
        <line x1="100" y1="16" x2="100" y2="184" stroke="#FFFFFF" strokeWidth="1.1" strokeOpacity="0.65" />
        <line x1="52" y1="54" x2="148" y2="54" stroke="currentColor" strokeWidth="1.1" strokeOpacity="0.6" />
        <line x1="66" y1="148" x2="134" y2="148" stroke="currentColor" strokeWidth="1.1" strokeOpacity="0.6" />
      </svg>
    </div>
  );
};

// 3. PINK TUS1 CRYSTAL & CAPSULE SPARK OVERLAY
export const TusiPillWatermark: React.FC<Props> = ({ className = "w-72 h-72 text-[#FF4FD8]" }) => {
  return (
    <div className={`pointer-events-none select-none ${className}`}>
      <svg viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
        <g transform="rotate(-32 100 100)">
          <rect x="66" y="42" width="68" height="116" rx="34" fill="currentColor" fillOpacity="0.16" stroke="currentColor" strokeWidth="1.8" strokeOpacity="0.85" />
          <path d="M66 100 L134 100" stroke="#FFFFFF" strokeWidth="1.5" strokeOpacity="0.75" />
          <path d="M66 76 C66 56 81 42 100 42 C119 42 134 56 134 76 L134 100 L66 100 Z" fill="currentColor" fillOpacity="0.22" />
        </g>
        <polygon points="44,44 48,58 62,62 48,66 44,80 40,66 26,62 40,58" fill="#FFFFFF" fillOpacity="0.7" />
        <polygon points="154,124 158,136 170,140 158,144 154,156 150,144 138,140 150,136" fill="currentColor" fillOpacity="0.8" />
      </svg>
    </div>
  );
};

// 4. NIGHT RUSH / CRYSTALLINE STAR
export const LsdTrippyWatermark: React.FC<Props> = ({ className = "w-72 h-72 text-[#FF5C5C]" }) => {
  return (
    <div className={`pointer-events-none select-none ${className}`}>
      <svg viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
        <polygon points="100,22 118,82 178,100 118,118 100,178 82,118 22,100 82,82" fill="currentColor" fillOpacity="0.18" stroke="currentColor" strokeWidth="1.6" strokeOpacity="0.85" />
        <circle cx="100" cy="100" r="18" fill="#FFFFFF" fillOpacity="0.14" stroke="#FFFFFF" strokeWidth="1.2" strokeOpacity="0.7" />
      </svg>
    </div>
  );
};

// 5. FINE CRYSTAL POWDER & DIAMOND FROST OVERLAY (Evokes Cocaína / White Ice cleanly)
export const SnowflakesOverlay: React.FC<{ className?: string }> = ({ className = "text-white" }) => {
  return (
    <div className={`absolute inset-0 pointer-events-none select-none overflow-hidden opacity-45 ${className}`}>
      <svg className="w-full h-full" viewBox="0 0 1000 1000" fill="none" xmlns="http://www.w3.org/2000/svg">
        {/* Clean parallel razor-line accents near upper right & lower left edges */}
        <line x1="760" y1="95" x2="940" y2="95" stroke="#FFFFFF" strokeWidth="2.2" strokeOpacity="0.32" strokeLinecap="round" />
        <line x1="800" y1="112" x2="940" y2="112" stroke="#7DD3FC" strokeWidth="1.6" strokeOpacity="0.34" strokeLinecap="round" />

        <line x1="60" y1="888" x2="210" y2="888" stroke="#FFFFFF" strokeWidth="2.2" strokeOpacity="0.28" strokeLinecap="round" />
        <line x1="60" y1="905" x2="170" y2="905" stroke="#7DD3FC" strokeWidth="1.6" strokeOpacity="0.30" strokeLinecap="round" />

        {/* Crystalline dust speckles */}
        <circle cx="140" cy="160" r="2.2" fill="#FFFFFF" fillOpacity="0.55" />
        <circle cx="215" cy="240" r="1.6" fill="#7DD3FC" fillOpacity="0.65" />
        <circle cx="840" cy="220" r="2.5" fill="#FFFFFF" fillOpacity="0.5" />
        <circle cx="905" cy="340" r="1.8" fill="#7DD3FC" fillOpacity="0.65" />
        <circle cx="115" cy="720" r="2.4" fill="#FFFFFF" fillOpacity="0.5" />
        <circle cx="860" cy="780" r="2.6" fill="#FFFFFF" fillOpacity="0.55" />
        <circle cx="775" cy="845" r="1.8" fill="#7DD3FC" fillOpacity="0.65" />
        <circle cx="310" cy="120" r="1.6" fill="#FFFFFF" fillOpacity="0.45" />
      </svg>
    </div>
  );
};

// 6. TRIPARTITE DULCERO AMBIENT LAYER (Subtle Weed + Ice + Pink Tusi corner atmosphere across all variants)
export const FestiveHolidayOverlay: React.FC<{ primaryColor?: string; secondaryColor?: string }> = ({
  primaryColor = '#BFFF00',
  secondaryColor = '#FF4FD8',
}) => {
  return (
    <div className="absolute inset-0 pointer-events-none select-none overflow-hidden opacity-55">
      <svg className="w-full h-full" viewBox="0 0 1000 1400" fill="none" xmlns="http://www.w3.org/2000/svg">
        {/* Luminous pink/lime/white micro-sparkles evoking Tus1 + Ice + Kush */}
        <circle cx="88" cy="180" r="2.5" fill="#FFFFFF" fillOpacity="0.55" />
        <circle cx="142" cy="260" r="3" fill={primaryColor} fillOpacity="0.55" />
        <circle cx="910" cy="210" r="3" fill={secondaryColor} fillOpacity="0.55" />
        <circle cx="850" cy="310" r="2" fill="#FFFFFF" fillOpacity="0.6" />
        <circle cx="82" cy="1120" r="2.5" fill={secondaryColor} fillOpacity="0.5" />
        <circle cx="918" cy="1180" r="2.8" fill={primaryColor} fillOpacity="0.55" />
        <circle cx="190" cy="1290" r="2" fill="#7DD3FC" fillOpacity="0.55" />
        <circle cx="810" cy="1295" r="2.2" fill="#FFFFFF" fillOpacity="0.5" />

        {/* Crisp 4-point crystal stars */}
        <polygon points="118,310 122,324 136,328 122,332 118,346 114,332 100,328 114,324" fill={primaryColor} fillOpacity="0.72" />
        <polygon points="882,360 886,374 900,378 886,382 882,396 878,382 864,378 878,374" fill={secondaryColor} fillOpacity="0.72" />
        <polygon points="94,950 98,962 110,966 98,970 94,982 90,970 78,966 90,962" fill="#FFFFFF" fillOpacity="0.65" />
        <polygon points="908,990 912,1004 926,1008 912,1012 908,1026 904,1012 890,1008 904,1004" fill="#7DD3FC" fillOpacity="0.68" />
      </svg>
    </div>
  );
};
