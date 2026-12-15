import React from 'react';

import LOGO_URL from '../src/assets/images/logo_beardly.png';

const TelegramIcon = ({ className = "w-6 h-6" }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor">
    <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm4.64 6.8c-.15 1.58-.8 5.42-1.13 7.19-.14.75-.42 1-.68 1.03-.58.05-1.02-.38-1.58-.75-.88-.58-1.38-.94-2.23-1.5-.99-.65-.35-1.01.22-1.59.15-.15 2.71-2.48 2.76-2.69.01-.03.01-.14-.07-.2-.08-.06-.19-.04-.27-.02-.12.02-.25.1-.37.24-.12.13-1.21 1.15-3.43 3.03-1.63 1.39-2.03 1.7-2.3 1.71-.24.01-.5-.09-.76-.23-.42-.23-1.38-.72-2.12-1.08-.91-.44-1.28-.69-1.21-1.12.03-.22.31-.45.83-.69 3.26-1.42 5.43-2.36 6.52-2.83 3.1-1.3 3.75-1.53 4.17-1.53.09 0 .31.02.45.13.11.09.15.22.17.31.02.13.02.28 0 .43z"/>
  </svg>
);

const WhatsAppIcon = ({ className = "w-6 h-6" }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor">
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414-.074-.124-.272-.198-.57-.347z"/>
    <path d="M12 2a10 10 0 00-8.485 15.29L2 22l4.838-1.458A10 10 0 1012 2zm0 18a7.95 7.95 0 01-4.088-1.127l-.293-.173-2.868.863.882-2.795-.19-.303A7.96 7.96 0 1112 20z"/>
  </svg>
);

interface Props {
  bgImage?: string;
  isCensored?: boolean;
  layoutSize?: 'FEED' | 'STORY' | 'SQUARE';
  overlayStyle?: 'NONE' | 'RED' | 'DARK';
  selectedGuest?: 'KARLO' | 'SHADOW' | 'BRUNO' | 'ALL';
}

const GuestFlyer: React.FC<Props> = ({ 
  layoutSize = 'FEED' 
}) => {
  const isStory = layoutSize === 'STORY';
  const isSquare = layoutSize === 'SQUARE';

  const containerPadding = isStory ? 'py-16 px-10' : isSquare ? 'py-5 px-8' : 'py-8 px-10';
  const titleSize = isStory ? 'text-[104px]' : isSquare ? 'text-[64px]' : 'text-[86px]';
  const portraitSize = isStory ? 'w-52 h-52' : isSquare ? 'w-32 h-32' : 'w-40 h-40';
  const centerPortraitSize = isStory ? 'w-60 h-60' : isSquare ? 'w-38 h-38' : 'w-48 h-48';

  return (
    <div className="w-full h-full relative overflow-hidden bg-zinc-950 text-white font-sans select-none flex flex-col justify-between items-center text-center">
      
      {/* Background Radial Glow with Luminous Accent */}
      <div className="absolute inset-0 bg-zinc-950 overflow-hidden pointer-events-none z-0">
        <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[150%] h-[120%] bg-[radial-gradient(circle_at_center,rgba(245,158,11,0.22),rgba(220,38,38,0.25)_45%,rgba(9,9,11,0.95)_85%)] blur-2xl" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_40%,_rgba(215,225,240,0.22)_0%,_rgba(145,160,185,0.12)_38%,_rgba(12,15,20,0.85)_100%)] mix-blend-screen pointer-events-none" />
      </div>

      {/* Main Container with Absolute Fixed Sizing Calibrated for 1080px Canvas */}
      <div className={`relative z-20 w-full h-full flex flex-col justify-between items-center text-center ${containerPadding}`}>
        
        {/* 1. Header: Brand Logo & Giant Date/Venue Badge */}
        <div className="w-full flex flex-row items-center justify-between z-30 shrink-0">
           {/* Left: Brand Logo */}
           <div className="flex flex-col items-start shrink-0">
              <img 
                crossOrigin="anonymous" 
                src={LOGO_URL} 
                alt="Beardly Logo" 
                className="w-[220px] sm:w-[250px] object-contain filter drop-shadow-[0_0_20px_rgba(255,255,255,0.4)] drop-shadow-[0_4px_12px_rgba(0,0,0,1)]" 
              />
           </div>

           {/* Right: Giant Punchy Date Block with High Contrast */}
           <div className="text-right flex flex-col items-end justify-center shrink-0">
              <div className="bg-black/85 backdrop-blur-md border-2 border-lime-400 px-6 py-2 rounded-2xl shadow-[0_0_25px_rgba(163,230,53,0.5)]">
                 <span className="text-lime-400 font-black text-3xl sm:text-4xl tracking-tight uppercase italic leading-none whitespace-nowrap drop-shadow-[0_2px_10px_rgba(0,0,0,1)] block">
                    SÁB 19 & DOM 20
                 </span>
              </div>
              <div className="flex items-center gap-2 mt-2 whitespace-nowrap drop-shadow-[0_2px_10px_rgba(0,0,0,1)]">
                 <span className="text-cyan-300 font-black text-sm sm:text-base tracking-wider uppercase whitespace-nowrap">DOBLE JORNADA</span>
                 <span className="text-zinc-400 font-bold">•</span>
                 <span className="text-white font-black text-sm sm:text-base tracking-wider uppercase whitespace-nowrap">MEGAPLAZA</span>
              </div>
           </div>
        </div>

        {/* 2. ENORMOUS IMPACT TITLE: GANGx2 & REU GANG-DULCERA */}
        <div className="w-full text-center z-30 my-auto shrink-0 flex flex-col items-center justify-center">
           <h1 className={`font-black tracking-tight italic text-white drop-shadow-[0_4px_30px_rgba(0,0,0,1)] leading-none whitespace-nowrap ${titleSize}`}>
              GANG<span className="text-amber-400 drop-shadow-[0_0_40px_rgba(245,158,11,1)]">x2</span>
           </h1>
           <div className="inline-flex items-center justify-center bg-black/85 backdrop-blur-md border border-red-500 px-7 py-2 rounded-full mt-3 shadow-[0_0_25px_rgba(239,68,68,0.5)]">
              <span className="text-sm sm:text-base font-black tracking-wider uppercase text-red-300 italic whitespace-nowrap drop-shadow-[0_1px_6px_rgba(0,0,0,1)]">
                 🔥 REU GANG-DULCERA +18 • &ldquo;TODO ESTÁ PERMITIDO&rdquo; 🔥
              </span>
           </div>

           {/* Dual Jornada Schedule Card */}
           <div className="w-full max-w-[940px] grid grid-cols-2 divide-x divide-white/20 bg-black/75 backdrop-blur-md border border-white/25 rounded-3xl py-3 px-6 mt-3.5 shadow-2xl">
              <div className="flex flex-col items-center justify-center px-4">
                 <span className="text-lime-400 font-black italic text-2xl sm:text-3xl tracking-tight uppercase leading-none drop-shadow-[0_2px_10px_rgba(0,0,0,1)]">
                    SÁBADO 19
                 </span>
                 <span className="text-cyan-300 font-black text-xl sm:text-2xl tracking-wider leading-none mt-1.5 drop-shadow-[0_2px_10px_rgba(0,0,0,1)]">
                    23:00 – 05:00
                 </span>
                 <span className="text-zinc-200 font-bold text-xs sm:text-sm tracking-wide mt-1">
                    Primera jornada · Fiesta nocturna
                 </span>
              </div>
              <div className="flex flex-col items-center justify-center px-4">
                 <span className="text-amber-400 font-black italic text-2xl sm:text-3xl tracking-tight uppercase leading-none drop-shadow-[0_2px_10px_rgba(0,0,0,1)]">
                    DOMINGO 20
                 </span>
                 <span className="text-cyan-300 font-black text-xl sm:text-2xl tracking-wider leading-none mt-1.5 drop-shadow-[0_2px_10px_rgba(0,0,0,1)]">
                    16:00 – 20:00
                 </span>
                 <span className="text-zinc-200 font-bold text-xs sm:text-sm tracking-wide mt-1">
                    Segunda jornada · Fiesta de tarde
                 </span>
              </div>
           </div>
        </div>

        {/* 3. PROMINENT SEXTUITEROS INVITADOS - PERFECTLY SCALED CIRCULAR PORTRAITS */}
        <div className="w-full flex flex-col items-center z-20 my-auto shrink-0">
           
           {/* Header: SEXTUITEROS INVITADOS */}
           <div className="mb-3">
              <span className="text-xl sm:text-2xl font-black tracking-wider uppercase italic text-amber-300 drop-shadow-[0_2px_20px_rgba(245,158,11,0.9)] whitespace-nowrap">
                 🔥 SEXTUITEROS INVITADOS 🔥
              </span>
           </div>

           {/* 3 Feathered Glowing Circular Portraits */}
           <div className="w-full flex items-center justify-center gap-6 sm:gap-10 relative">
              {/* Karlo */}
              <div className="flex flex-col items-center shrink-0">
                 <div className={`relative ${portraitSize} rounded-full p-[4px] bg-gradient-to-b from-red-500 via-amber-400 to-transparent shadow-[0_0_40px_rgba(239,68,68,0.8)]`}>
                    <div className="w-full h-full rounded-full overflow-hidden bg-zinc-900 relative flex items-center justify-center">
                       <img 
                         src="https://i.ibb.co/k2FSxggN/Karl.png" 
                         alt="Karlo" 
                         className="w-full h-full object-cover object-top scale-135 filter brightness-110 contrast-120" 
                         crossOrigin="anonymous" 
                       />
                    </div>
                 </div>
                 <div className="mt-2.5 text-center drop-shadow-[0_2px_14px_rgba(0,0,0,1)] flex flex-col items-center justify-center">
                    <span className="text-xl sm:text-2xl font-black text-white block uppercase tracking-wider whitespace-nowrap">
                       KARLO
                    </span>
                    <span className="text-xs sm:text-sm font-black text-red-400 block whitespace-nowrap tracking-wider mt-0.5">
                       @LEATHERPERU
                    </span>
                 </div>
              </div>

              {/* Shadow Wolf (Center Prominent) */}
              <div className="flex flex-col items-center shrink-0 z-10 -translate-y-2">
                 <div className={`relative ${centerPortraitSize} rounded-full p-[4.5px] bg-gradient-to-b from-amber-400 via-amber-500 to-transparent shadow-[0_0_50px_rgba(245,158,11,0.95)]`}>
                    <div className="w-full h-full rounded-full overflow-hidden bg-zinc-900 relative flex items-center justify-center">
                       <img 
                         src="https://i.ibb.co/PsfTtk3p/Captura-de-pantalla-11-8-2026-232336-www-theblowers-com.png" 
                         alt="Shadow Wolf" 
                         className="w-full h-full object-cover object-top scale-110 filter brightness-115 contrast-120" 
                         crossOrigin="anonymous" 
                       />
                    </div>
                 </div>
                 <div className="mt-2.5 text-center drop-shadow-[0_2px_14px_rgba(0,0,0,1)] flex flex-col items-center justify-center">
                    <span className="text-2xl sm:text-3xl font-black text-amber-300 block uppercase tracking-wider whitespace-nowrap">
                       SHADOW WOLF
                    </span>
                    <span className="text-xs sm:text-sm font-black text-zinc-300 block whitespace-nowrap tracking-wider mt-0.5">
                       @wolffy9411
                    </span>
                 </div>
              </div>

              {/* Bruno 22 CM */}
              <div className="flex flex-col items-center shrink-0">
                 <div className={`relative ${portraitSize} rounded-full p-[4px] bg-gradient-to-b from-red-500 via-amber-400 to-transparent shadow-[0_0_40px_rgba(239,68,68,0.8)]`}>
                    <div className="w-full h-full rounded-full overflow-hidden bg-zinc-900 relative flex items-center justify-center">
                       <img 
                         src="https://i.ibb.co/WWpKkmZg/c8fa5d9c-cd7b-4274-acc9-cb9853b2f478-removalai-preview.png" 
                         alt="Bruno 22 CM" 
                         className="w-full h-full object-cover object-center scale-110 filter brightness-110 contrast-120" 
                         crossOrigin="anonymous" 
                       />
                    </div>
                 </div>
                 <div className="mt-2.5 text-center drop-shadow-[0_2px_14px_rgba(0,0,0,1)] flex flex-col items-center justify-center">
                    <span className="text-xl sm:text-2xl font-black text-white block uppercase tracking-wider whitespace-nowrap">
                       BRUNO 22 CM
                    </span>
                    <span className="text-xs sm:text-sm font-black text-red-400 block whitespace-nowrap tracking-wider mt-0.5">
                       PARTICIPATIVO
                    </span>
                 </div>
              </div>
           </div>
        </div>

        {/* 4. INTEGRATED PRICING DISPLAY (Wide, High-Contrast Glassmorphism) */}
        <div className="w-full max-w-[940px] z-30 flex flex-col items-center gap-2 bg-black/75 backdrop-blur-md border border-white/25 rounded-3xl py-3 px-8 shadow-2xl shrink-0 my-1">
           <div className="w-full grid grid-cols-3 divide-x divide-white/20 py-1">
              <div className="flex flex-col items-center justify-center px-4">
                 <span className="text-xs sm:text-sm font-black text-zinc-300 uppercase tracking-wider whitespace-nowrap mb-1">PREVENTA</span>
                 <span className="text-white font-black italic text-4xl sm:text-5xl leading-none drop-shadow-[0_2px_12px_rgba(0,0,0,1)]">S/30</span>
              </div>
              <div className="flex flex-col items-center justify-center px-4">
                 <span className="text-xs sm:text-sm font-black text-amber-300 uppercase tracking-wider whitespace-nowrap mb-1">ESPECIAL 🍬</span>
                 <span className="text-amber-400 font-black italic text-4xl sm:text-5xl leading-none drop-shadow-[0_2px_15px_rgba(245,158,11,0.9)]">S/37</span>
              </div>
              <div className="flex flex-col items-center justify-center px-4">
                 <span className="text-xs sm:text-sm font-black text-zinc-300 uppercase tracking-wider whitespace-nowrap mb-1">PROMO DÚO</span>
                 <span className="text-white font-black italic text-4xl sm:text-5xl leading-none drop-shadow-[0_2px_12px_rgba(0,0,0,1)]">S/55</span>
              </div>
           </div>
           {/* Pack Trío Highlight Line (3 Pases x S/75) */}
           <div className="flex items-center justify-center gap-2 text-sm sm:text-base font-black uppercase text-zinc-200 text-center border-t border-white/15 pt-2.5 w-full">
              <span className="text-amber-400 inline-flex items-center gap-1.5">
                 <span className="text-white font-black">🔥 PACK TRÍO:</span> 3 Pases x <span className="text-white font-black text-lg">S/75</span>
              </span>
              <span className="text-lime-400 font-black text-xs sm:text-sm uppercase tracking-wider">• AHORRAS S/15</span>
           </div>
        </div>

        {/* 5. RESERVAS CONTACT & PAYMENT SECTION (Wide, Bold & Clear) */}
        <div className="w-full max-w-[940px] flex flex-col items-center justify-center gap-2.5 z-30 bg-black/75 backdrop-blur-md border border-white/25 rounded-3xl py-4 px-8 shadow-2xl shrink-0">
           {/* Direct RESERVAS Header */}
           <div className="text-amber-400 font-black text-sm sm:text-base tracking-[0.25em] uppercase italic drop-shadow-[0_2px_10px_rgba(0,0,0,1)]">
              ⚡ RESERVAS ⚡
           </div>

           <div className="w-full flex flex-wrap items-center justify-center gap-8 sm:gap-12 text-white font-black text-lg sm:text-xl tracking-wider uppercase">
              {/* WhatsApp */}
              <div className="flex items-center gap-2.5 text-emerald-400 whitespace-nowrap">
                 <WhatsAppIcon className="w-6 h-6 fill-current shrink-0" />
                 <span className="font-bold text-white tracking-normal text-xl sm:text-2xl">955 628 429</span>
              </div>

              {/* Yape / Plin */}
              <div className="flex items-center gap-2.5 text-purple-300 whitespace-nowrap">
                 <span className="text-amber-300 font-black text-xs sm:text-sm bg-amber-400/20 border border-amber-400/30 px-2.5 py-1 rounded">YAPE/PLIN</span>
                 <span className="font-bold text-white tracking-normal text-xl sm:text-2xl">904 265 831</span>
              </div>
           </div>

           {/* Telegram Link */}
           <div className="flex items-center justify-center gap-2 text-sky-400 font-black text-sm sm:text-base tracking-wider uppercase whitespace-nowrap mt-1">
              <TelegramIcon className="w-5 h-5 fill-current shrink-0" />
              <span className="text-zinc-300">TELEGRAM:</span>
              <span className="text-sky-300 font-black">@BEARDLYREU</span>
           </div>
        </div>

      </div>
    </div>
  );
};

export default GuestFlyer;
