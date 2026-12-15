import React from 'react';

interface Props {
  className?: string;
}

export const CannabisLeafWatermark: React.FC<Props> = ({ className = "w-72 h-72 text-emerald-400/20" }) => {
  return (
    <div className={`pointer-events-none select-none mix-blend-overlay ${className}`}>
      <svg
        viewBox="0 0 200 200"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-full filter drop-shadow-[0_0_25px_rgba(16,185,129,0.2)]"
      >
        <defs>
          <radialGradient id="leafGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="currentColor" stopOpacity="0.25" />
            <stop offset="70%" stopColor="currentColor" stopOpacity="0.08" />
            <stop offset="100%" stopColor="currentColor" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="leafStrokeGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="currentColor" stopOpacity="0.8" />
            <stop offset="50%" stopColor="currentColor" stopOpacity="0.4" />
            <stop offset="100%" stopColor="currentColor" stopOpacity="0.7" />
          </linearGradient>
        </defs>

        {/* Outer Fine Geometric Crest Rings (Engraved Watermark Aesthetic) */}
        <circle cx="100" cy="100" r="92" stroke="currentColor" strokeWidth="0.5" strokeOpacity="0.2" strokeDasharray="4 4" />
        <circle cx="100" cy="100" r="86" stroke="currentColor" strokeWidth="0.8" strokeOpacity="0.35" />
        <circle cx="100" cy="100" r="82" stroke="currentColor" strokeWidth="0.4" strokeOpacity="0.15" />
        
        {/* Soft Radial Ambient Glow in Center */}
        <circle cx="100" cy="100" r="75" fill="url(#leafGlow)" />

        {/* Main Central Cannabis Leaf Silhouette & Fine Outlines */}
        <g stroke="url(#leafStrokeGrad)" strokeLinejoin="round" strokeLinecap="round">
          
          {/* Central Top Blade */}
          <path
            d="M 100,20 C 103,40 115,55 106,85 C 104,95 102,110 100,120 C 98,110 96,95 94,85 C 85,55 97,40 100,20 Z"
            fill="currentColor"
            fillOpacity="0.12"
            strokeWidth="1.2"
          />
          {/* Serrations & Veins for Center Blade */}
          <path d="M 100,20 L 100,125" strokeWidth="0.8" strokeOpacity="0.6" />
          <path d="M 100,40 L 108,34 M 100,55 L 110,48 M 100,70 L 111,62 M 100,85 L 108,78 M 100,100 L 106,94" strokeWidth="0.6" strokeOpacity="0.5" />
          <path d="M 100,40 L 92,34 M 100,55 L 90,48 M 100,70 L 89,62 M 100,85 L 92,78 M 100,100 L 94,94" strokeWidth="0.6" strokeOpacity="0.5" />

          {/* Upper Right Blade */}
          <path
            d="M 100,120 C 110,110 135,70 148,45 C 140,65 128,88 118,102 C 112,110 106,116 100,120 Z"
            fill="currentColor"
            fillOpacity="0.1"
            strokeWidth="1.1"
          />
          <path d="M 100,120 L 148,45" strokeWidth="0.8" strokeOpacity="0.6" />
          <path d="M 112,101 L 122,90 M 124,82 L 134,71 M 136,63 L 144,53" strokeWidth="0.6" strokeOpacity="0.5" />
          <path d="M 112,101 L 107,93 M 124,82 L 118,74 M 136,63 L 129,54" strokeWidth="0.6" strokeOpacity="0.5" />

          {/* Upper Left Blade */}
          <path
            d="M 100,120 C 90,110 65,70 52,45 C 60,65 72,88 82,102 C 88,110 94,116 100,120 Z"
            fill="currentColor"
            fillOpacity="0.1"
            strokeWidth="1.1"
          />
          <path d="M 100,120 L 52,45" strokeWidth="0.8" strokeOpacity="0.6" />
          <path d="M 88,101 L 78,90 M 76,82 L 66,71 M 64,63 L 56,53" strokeWidth="0.6" strokeOpacity="0.5" />
          <path d="M 88,101 L 93,93 M 76,82 L 82,74 M 64,63 L 71,54" strokeWidth="0.6" strokeOpacity="0.5" />

          {/* Middle Right Blade */}
          <path
            d="M 100,122 C 115,120 152,98 172,82 C 158,98 136,114 120,122 C 112,124 105,123 100,122 Z"
            fill="currentColor"
            fillOpacity="0.09"
            strokeWidth="1.0"
          />
          <path d="M 100,122 L 172,82" strokeWidth="0.7" strokeOpacity="0.5" />

          {/* Middle Left Blade */}
          <path
            d="M 100,122 C 85,120 48,98 28,82 C 42,98 64,114 80,122 C 88,124 95,123 100,122 Z"
            fill="currentColor"
            fillOpacity="0.09"
            strokeWidth="1.0"
          />
          <path d="M 100,122 L 28,82" strokeWidth="0.7" strokeOpacity="0.5" />

          {/* Lower Right Blade */}
          <path
            d="M 100,124 C 115,130 148,128 168,122 C 152,132 128,136 112,133 C 106,131 102,127 100,124 Z"
            fill="currentColor"
            fillOpacity="0.08"
            strokeWidth="0.9"
          />
          <path d="M 100,124 L 168,122" strokeWidth="0.6" strokeOpacity="0.4" />

          {/* Lower Left Blade */}
          <path
            d="M 100,124 C 85,130 52,128 32,122 C 48,132 72,136 88,133 C 94,131 98,127 100,124 Z"
            fill="currentColor"
            fillOpacity="0.08"
            strokeWidth="0.9"
          />
          <path d="M 100,124 L 32,122" strokeWidth="0.6" strokeOpacity="0.4" />

          {/* Stem at Bottom */}
          <path d="M 100,122 L 100,165 C 100,170 99,176 98,180" strokeWidth="1.5" strokeOpacity="0.7" />
        </g>

        {/* Small Subtle Micro-ticks on Crest Ring */}
        <g stroke="currentColor" strokeOpacity="0.3" strokeWidth="0.6">
          <line x1="100" y1="5" x2="100" y2="12" />
          <line x1="100" y1="188" x2="100" y2="195" />
          <line x1="5" y1="100" x2="12" y2="100" />
          <line x1="188" y1="100" x2="195" y2="100" />
        </g>
      </svg>
    </div>
  );
};
