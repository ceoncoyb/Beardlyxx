import React from 'react';
import BackgroundLayer from './BackgroundLayer';
import LOGO_URL from '../src/assets/images/logo_beardly.png';

export type FlyerDiscretoDesignVariant = 1 | 2 | 3 | 4;

interface Props {
  bgImage: string;
  secondaryBgImage?: string;
  blendMode?: 'screen' | 'color-dodge' | 'overlay' | 'soft-light' | 'difference' | 'multiply' | 'luminosity';
  blendOpacity?: number;
  isCensored?: boolean;
  layoutSize?: 'FEED' | 'STORY' | 'TWEET' | 'SQUARE';
  overlayStyle?: 'RED' | 'DARK' | 'NONE';
  contactChannel?: 'TELEGRAM';
  variantStyle?: FlyerDiscretoDesignVariant;
}


const TelegramIcon = ({ className = "w-6 h-6" }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor">
    <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm4.64 6.8c-.15 1.58-.8 5.42-1.13 7.19-.14.75-.42 1-.68 1.03-.58.05-1.02-.38-1.58-.75-.88-.58-1.38-.94-2.23-1.5-.99-.65-.35-1.01.22-1.59.15-.15 2.71-2.48 2.76-2.69.01-.03.01-.14-.07-.2-.08-.06-.19-.04-.27-.02-.12.02-.25.1-.37.24-.12.13-1.21 1.15-3.43 3.03-1.63 1.39-2.03 1.7-2.3 1.71-.24.01-.5-.09-.76-.23-.42-.23-1.38-.72-2.12-1.08-.91-.44-1.28-.69-1.21-1.12.03-.22.31-.45.83-.69 3.26-1.42 5.43-2.36 6.52-2.83 3.1-1.3 3.75-1.53 4.17-1.53.09 0 .31.02.45.13.11.09.15.22.17.31.02.13.02.28 0 .43z"/>
  </svg>
);

const WhatsAppIcon = ({ className = "w-6 h-6" }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor">
    <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414z"/>
  </svg>
);

const FlyerDiscreto: React.FC<Props> = ({ 
  bgImage, 
  secondaryBgImage,
  blendMode,
  blendOpacity,
  isCensored = false,
  layoutSize = 'FEED', 
  overlayStyle = "RED", 
  variantStyle = 1
}) => {
  const isStory = layoutSize === 'STORY';

  const safeAreaPadding = isStory 
    ? 'pt-8 pb-10 px-5 sm:px-8' 
    : 'pt-6 pb-6 px-5 sm:px-8';

  const getDesignTheme = () => {
    switch (variantStyle) {
      case 2:
        return {
          tiltedBadge: '-rotate-2 bg-cyan-400 text-black font-black text-xs sm:text-sm md:text-base italic px-3 sm:px-4 py-1 sm:py-1.5 rounded-2xl shadow-[0_0_35px_rgba(6,182,212,0.95)] uppercase border-2 border-cyan-200 whitespace-nowrap inline-flex items-center gap-1 shrink-0',
          logoGlow: 'filter brightness-125 sepia-[1] hue-rotate-[160deg] saturate-[3] drop-shadow-[0_0_40px_rgba(6,182,212,0.95)]',
          hasSnowflakes: false,
          boxBorder: 'border-cyan-400/90 shadow-[0_0_30px_rgba(6,182,212,0.5)]',
          badgeText: '💎 REU PARA ENTENDIDOS • MACHO HOTEL',
          specialBadge: 'bg-cyan-950/90 border-cyan-400 text-cyan-200',
        };
      case 3:
        return {
          tiltedBadge: '-rotate-2 bg-fuchsia-500 text-white font-black text-xs sm:text-sm md:text-base italic px-3 sm:px-4 py-1 sm:py-1.5 rounded-2xl shadow-[0_0_35px_rgba(236,72,153,0.95)] uppercase border-2 border-fuchsia-300 whitespace-nowrap inline-flex items-center gap-1 shrink-0',
          logoGlow: 'filter brightness-125 sepia-[1] hue-rotate-[280deg] saturate-[3] drop-shadow-[0_0_40px_rgba(236,72,153,0.95)]',
          hasSnowflakes: false,
          boxBorder: 'border-fuchsia-500/90 shadow-[0_0_30px_rgba(236,72,153,0.5)]',
          badgeText: '🌸 REU PARA ENTENDIDOS • MACHO HOTEL',
          specialBadge: 'bg-fuchsia-950/90 border-fuchsia-400 text-fuchsia-200',
        };
      case 4:
        return {
          tiltedBadge: '-rotate-2 bg-amber-400 text-black font-black text-xs sm:text-sm md:text-base italic px-3 sm:px-4 py-1 sm:py-1.5 rounded-2xl shadow-[0_0_35px_rgba(245,158,11,0.95)] uppercase border-2 border-amber-200 whitespace-nowrap inline-flex items-center gap-1 shrink-0',
          logoGlow: 'filter brightness-125 sepia-[1] hue-rotate-[15deg] saturate-[3] drop-shadow-[0_0_40px_rgba(245,158,11,0.95)]',
          hasSnowflakes: false,
          boxBorder: 'border-amber-500/90 shadow-[0_0_30px_rgba(245,158,11,0.5)]',
          badgeText: '👑 EVENTO VIP PARA ENTENDIDOS',
          specialBadge: 'bg-amber-950/90 border-amber-400 text-amber-200',
        };
      case 1:
      default:
        return {
          tiltedBadge: '-rotate-2 bg-lime-400 text-black font-black text-xs sm:text-sm md:text-base italic px-3 sm:px-4 py-1 sm:py-1.5 rounded-2xl shadow-[0_0_35px_rgba(163,230,53,0.95)] uppercase border-2 border-lime-200 whitespace-nowrap inline-flex items-center gap-1 shrink-0',
          logoGlow: 'filter brightness-100 sepia-[1] hue-rotate-[320deg] saturate-[3] drop-shadow-[0_0_30px_rgba(239,68,68,0.85)]',
          hasSnowflakes: false,
          boxBorder: 'border-amber-500/90 shadow-[0_0_30px_rgba(245,158,11,0.5)]',
          badgeText: '🔥 REU PARA ENTENDIDOS • MACHO HOTEL',
          specialBadge: 'bg-red-950/90 border-red-500 text-amber-300',
        };
    }
  };

  const theme = getDesignTheme();

  return (
    <div className="w-full h-full relative bg-zinc-950 font-sans flex items-center justify-center overflow-hidden select-none">
      
      {/* Background Layer */}
      <BackgroundLayer 
        bgImage={bgImage} 
        secondaryBgImage={secondaryBgImage}
        blendMode={blendMode}
        blendOpacity={blendOpacity}
        isCensored={isCensored} 
        overlayStyle={overlayStyle}
        designVariant={variantStyle}
        hasSnowflakes={theme.hasSnowflakes}
        watermarkOpacity="opacity-75"
      />

      {/* Main Content Area */}
      <div className={`relative z-20 w-full h-full flex flex-col justify-between items-center text-center ${safeAreaPadding}`}>
         
         {/* 1. Header: Brand Logo & Integrated Seamless Date/Venue */}
         <div className="w-full flex flex-row items-center justify-between gap-2 sm:gap-3 my-0.5 sm:my-1 z-30">
            {/* Left: Brand Logo + Subtle Glowing Tag */}
            <div className="flex flex-col items-start gap-0.5 sm:gap-1 shrink-0">
               <img 
                 src={LOGO_URL} 
                 alt="Beardly" 
                 className={`w-[110px] sm:w-[155px] md:w-[195px] ${theme.logoGlow} object-contain`} 
                 crossOrigin="anonymous" 
               />
               <span className="text-[9px] sm:text-xs md:text-sm font-black tracking-[0.15em] sm:tracking-[0.25em] uppercase italic text-amber-400 drop-shadow-[0_0_12px_rgba(245,158,11,0.9)] whitespace-nowrap">
                  {theme.badgeText}
               </span>
            </div>

            {/* Right: Clean Poster Typography - SÁB 15 AGOSTO */}
            <div className="text-right flex flex-col items-end justify-center shrink-0">
               <div className="text-white font-black text-base sm:text-2xl md:text-3xl tracking-tight uppercase italic drop-shadow-[0_2px_15px_rgba(0,0,0,0.9)] leading-none whitespace-nowrap">
                  <span className="text-amber-400 drop-shadow-[0_0_20px_rgba(245,158,11,0.8)]">SÁB 15</span> AGOSTO
               </div>
               <div className="flex items-center gap-1 sm:gap-1.5 text-zinc-200 font-bold text-[10px] sm:text-xs md:text-sm tracking-wider uppercase mt-0.5 sm:mt-1 whitespace-nowrap drop-shadow-[0_2px_10px_rgba(0,0,0,0.9)]">
                  <span className="text-amber-300 font-black">7PM - AMANECIDA</span>
                  <span>•</span>
                  <span className="text-white font-black">MEGAPLAZA</span>
               </div>
            </div>
         </div>

         {/* 2. GIANT POSTER TITLE: MACHO HOTEL */}
         <div className="w-full text-center z-30 my-0.5">
            <h1 className="text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-black uppercase tracking-tighter italic drop-shadow-[0_0_45px_rgba(239,68,68,0.95)] leading-none">
               MACHO <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-300 via-amber-400 to-amber-500 drop-shadow-[0_0_35px_rgba(245,158,11,0.9)]">HOTEL</span>
            </h1>
            <p className="text-[10px] sm:text-xs md:text-sm uppercase tracking-[0.12em] sm:tracking-[0.2em] font-black text-amber-300 drop-shadow-[0_2px_10px_rgba(0,0,0,1)] mt-0.5 sm:mt-1 px-1">
               EVENTO PRIVADO • MORBO LIBRE • AMBIENTE DISCRETO
            </p>
         </div>

         {/* 3. FEATURED SEXTUITEROS INVITADOS - CIRCULAR FEATHERED PORTRAITS */}
         <div className="w-full max-w-2xl flex flex-col items-center z-20 my-0.5 sm:my-1">
            
            {/* Header: SEXTUITEROS INVITADOS */}
            <div className="mb-1 sm:mb-2">
               <span className="text-xs sm:text-sm md:text-lg font-black tracking-[0.15em] sm:tracking-[0.25em] uppercase italic text-transparent bg-clip-text bg-gradient-to-r from-red-400 via-amber-300 to-red-400 drop-shadow-[0_0_25px_rgba(239,68,68,0.95)]">
                  🔥 SEXTUITEROS INVITADOS 🔥
               </span>
            </div>

            <div className="w-full flex items-center justify-center gap-2 sm:gap-4 md:gap-6 relative">
               {/* Karlo */}
               <div className="flex flex-col items-center group transition-transform duration-300 hover:scale-105">
                  <div className="relative w-20 h-20 sm:w-28 sm:h-28 md:w-32 md:h-32 rounded-full p-[2px] bg-gradient-to-b from-red-500 via-red-600/50 to-transparent shadow-[0_0_25px_rgba(239,68,68,0.6)]">
                     <div className="w-full h-full rounded-full overflow-hidden bg-gradient-to-b from-zinc-800/80 to-zinc-950/90 relative flex items-center justify-center">
                        <div className="absolute inset-0 bg-red-600/20 blur-lg rounded-full" />
                        <img 
                          src="https://i.ibb.co/k2FSxggN/Karl.png" 
                          alt="Karlo" 
                          className="w-[115%] h-[115%] object-cover object-top filter brightness-110 contrast-125 saturate-150 drop-shadow-[0_0_15px_rgba(239,68,68,0.9)] translate-y-1" 
                          crossOrigin="anonymous" 
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-zinc-950/90 via-transparent to-transparent pointer-events-none" />
                     </div>
                  </div>
                  <div className="mt-1 text-center drop-shadow-[0_2px_12px_rgba(0,0,0,1)]">
                     <span className="text-xs sm:text-sm md:text-lg font-black text-white block uppercase tracking-wider whitespace-nowrap drop-shadow-[0_0_15px_rgba(255,255,255,0.95)] leading-tight">
                        KARLO
                     </span>
                     <span className="text-[9px] sm:text-[10px] md:text-xs font-black text-red-400 block truncate whitespace-nowrap tracking-wider sm:tracking-widest drop-shadow-[0_0_10px_rgba(239,68,68,0.9)]">
                        @LEATHERPERU
                     </span>
                  </div>
               </div>

               {/* Shadow Wolf (Center Prominent) */}
               <div className="flex flex-col items-center group transition-transform duration-300 hover:scale-105 z-10 -translate-y-1">
                  <div className="relative w-24 h-24 sm:w-32 sm:h-32 md:w-36 md:h-36 rounded-full p-[2.5px] bg-gradient-to-b from-amber-400 via-amber-500/50 to-transparent shadow-[0_0_35px_rgba(245,158,11,0.8)]">
                     <div className="w-full h-full rounded-full overflow-hidden bg-gradient-to-b from-zinc-800/80 to-zinc-950/90 relative flex items-center justify-center">
                        <div className="absolute inset-0 bg-amber-500/25 blur-lg rounded-full" />
                        <img 
                          src="https://i.ibb.co/PsfTtk3p/Captura-de-pantalla-11-8-2026-232336-www-theblowers-com.png" 
                          alt="Shadow Wolf" 
                          className="w-[120%] h-[120%] object-cover object-top filter brightness-115 contrast-125 saturate-150 drop-shadow-[0_0_20px_rgba(245,158,11,0.95)] translate-y-1" 
                          crossOrigin="anonymous" 
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-zinc-950/90 via-transparent to-transparent pointer-events-none" />
                     </div>
                  </div>
                  <div className="mt-1 text-center drop-shadow-[0_2px_12px_rgba(0,0,0,1)]">
                     <span className="text-sm sm:text-base md:text-xl font-black text-amber-300 block uppercase tracking-wider whitespace-nowrap drop-shadow-[0_0_18px_rgba(245,158,11,0.95)] leading-tight">
                        SHADOW WOLF
                     </span>
                     <span className="text-[9px] sm:text-[10px] md:text-xs font-black text-zinc-300 block truncate whitespace-nowrap tracking-wider sm:tracking-widest drop-shadow-[0_0_10px_rgba(255,255,255,0.8)]">
                        @wolffy9411
                     </span>
                  </div>
               </div>

               {/* Bruno 22 CM */}
               <div className="flex flex-col items-center group transition-transform duration-300 hover:scale-105">
                  <div className="relative w-20 h-20 sm:w-28 sm:h-28 md:w-32 md:h-32 rounded-full p-[2px] bg-gradient-to-b from-red-500 via-red-600/50 to-transparent shadow-[0_0_25px_rgba(239,68,68,0.6)]">
                     <div className="w-full h-full rounded-full overflow-hidden bg-gradient-to-b from-zinc-800/80 to-zinc-950/90 relative flex items-center justify-center">
                        <div className="absolute inset-0 bg-red-600/20 blur-lg rounded-full" />
                        <img 
                          src="https://i.ibb.co/HTys353W/c8fa5d9c-cd7b-4274-acc9-cb9853b2f478-removalai-preview.png" 
                          alt="Bruno 22 CM" 
                          className="w-[115%] h-[115%] object-cover object-top filter brightness-110 contrast-125 saturate-150 drop-shadow-[0_0_15px_rgba(239,68,68,0.9)] translate-y-1" 
                          crossOrigin="anonymous" 
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-zinc-950/90 via-transparent to-transparent pointer-events-none" />
                     </div>
                  </div>
                  <div className="mt-1 text-center drop-shadow-[0_2px_12px_rgba(0,0,0,1)]">
                     <span className="text-xs sm:text-sm md:text-lg font-black text-white block uppercase tracking-wider whitespace-nowrap drop-shadow-[0_0_15px_rgba(255,255,255,0.95)] leading-tight">
                        BRUNO 22 CM
                     </span>
                     <span className="text-[9px] sm:text-[10px] md:text-xs font-black text-red-400 block truncate whitespace-nowrap tracking-wider sm:tracking-widest drop-shadow-[0_0_10px_rgba(239,68,68,0.9)]">
                        PARTICIPATIVO
                     </span>
                  </div>
               </div>
            </div>
         </div>

         {/* 4. INTEGRATED PRICING DISPLAY (Discreet & Clean) */}
         <div className="w-full max-w-xl my-0.5 sm:my-1 z-30 flex flex-col items-center gap-1 sm:gap-1.5 bg-white/[0.03] backdrop-blur-[4px] border border-white/10 rounded-2xl py-1.5 sm:py-2 px-2 sm:px-3 shadow-[0_4px_30px_rgba(0,0,0,0.5)]">
            <div className="w-full grid grid-cols-3 divide-x divide-zinc-700/50 py-0.5 sm:py-1">
               {/* Tier 1 */}
               <div className="flex flex-col items-center justify-center px-1 sm:px-2">
                  <span className="text-[10px] sm:text-xs md:text-sm font-black text-zinc-300 uppercase tracking-wider sm:tracking-widest whitespace-nowrap">REGULAR</span>
                  <span className="text-white font-black italic text-2xl sm:text-3xl md:text-4xl leading-none drop-shadow-[0_0_15px_rgba(255,255,255,0.9)]">S/30</span>
                  <span className="text-[9px] sm:text-[10px] md:text-xs font-bold text-zinc-400 uppercase tracking-tight sm:tracking-wider whitespace-nowrap mt-0.5">Acceso Evento</span>
               </div>

               {/* Tier 2 */}
               <div className="flex flex-col items-center justify-center px-1 sm:px-2">
                  <span className="text-[10px] sm:text-xs md:text-sm font-black text-amber-300 uppercase tracking-wider sm:tracking-widest whitespace-nowrap">ESPECIAL 🍬</span>
                  <span className="text-amber-400 font-black italic text-2xl sm:text-3xl md:text-4xl leading-none drop-shadow-[0_0_20px_rgba(245,158,11,0.95)]">S/37</span>
                  <span className="text-[9px] sm:text-[10px] md:text-xs font-bold text-amber-300 uppercase tracking-tight sm:tracking-wider whitespace-nowrap mt-0.5">1/2g Especial 🍬</span>
               </div>

               {/* Tier 3 */}
               <div className="flex flex-col items-center justify-center px-1 sm:px-2">
                  <span className="text-[10px] sm:text-xs md:text-sm font-black text-zinc-300 uppercase tracking-wider sm:tracking-widest whitespace-nowrap">PROMO DÚO</span>
                  <span className="text-white font-black italic text-2xl sm:text-3xl md:text-4xl leading-none drop-shadow-[0_0_15px_rgba(255,255,255,0.9)]">S/55</span>
                  <span className="text-[9px] sm:text-[10px] md:text-xs font-bold text-zinc-400 uppercase tracking-tight sm:tracking-wider whitespace-nowrap mt-0.5">2 Pases Juntos</span>
               </div>
            </div>

            {/* Pack Trío Highlight Line */}
            <div className="flex flex-wrap items-center justify-center gap-1.5 sm:gap-3 text-[11px] sm:text-xs md:text-sm font-black uppercase text-zinc-200 text-center">
               <span className="text-amber-400 inline-flex items-center gap-1 drop-shadow-[0_0_10px_rgba(245,158,11,0.8)]">
                  <span className="text-white font-black">🔥 PACK TRÍO:</span> 3 Pases por <span className="text-white font-black text-sm sm:text-base md:text-lg">S/75</span>
               </span>
               <span className="text-lime-400 font-black text-[10px] sm:text-xs md:text-sm uppercase tracking-wider drop-shadow-[0_0_10px_rgba(163,230,53,0.8)]">• AHORRAS S/15</span>
            </div>
         </div>

         {/* 5. ULTRA CLEAN CONTACT & PAYMENT SECTION (RESERVA HEADER + ETHEREAL GLASS) */}
         <div className="w-full max-w-xl flex flex-col items-center justify-center gap-1 sm:gap-1.5 my-0.5 sm:my-1 z-30 bg-white/[0.03] backdrop-blur-[4px] border border-white/10 rounded-2xl py-1.5 sm:py-2 px-2 sm:px-3 shadow-[0_4px_30px_rgba(0,0,0,0.5)]">
            {/* RESERVA Header */}
            <div className="text-amber-300 font-black text-[11px] sm:text-xs md:text-sm tracking-[0.15em] sm:tracking-[0.25em] uppercase italic drop-shadow-[0_0_12px_rgba(245,158,11,0.95)]">
               ⚡ RESERVA TU INGRESO Y PAGOS ⚡
            </div>

            <div className="w-full flex flex-wrap items-center justify-center gap-3 sm:gap-6 text-white font-black text-xs sm:text-base md:text-lg tracking-wider uppercase">
               {/* WhatsApp */}
               <div className="flex items-center gap-1.5 text-emerald-400 drop-shadow-[0_0_15px_rgba(52,211,153,0.9)] whitespace-nowrap">
                  <WhatsAppIcon className="w-4 h-4 sm:w-6 sm:h-6 fill-current shrink-0" />
                  <span className="font-mono tracking-tight font-black text-white">955 628 429</span>
               </div>

               {/* Yape / Plin */}
               <div className="flex items-center gap-1.5 text-purple-400 drop-shadow-[0_0_15px_rgba(192,132,252,0.9)] whitespace-nowrap">
                  <span className="text-amber-300 font-black tracking-normal text-[9px] sm:text-xs bg-amber-400/20 px-1.5 py-0.5 rounded">YAPE/PLIN</span>
                  <span className="font-mono tracking-tight font-black text-white">904 265 831</span>
               </div>
            </div>

            {/* Telegram Link */}
            <div className="flex items-center justify-center gap-1.5 text-sky-400 font-black text-[10px] sm:text-xs md:text-sm tracking-widest uppercase drop-shadow-[0_0_12px_rgba(56,189,248,0.9)] whitespace-nowrap">
               <TelegramIcon className="w-3.5 h-3.5 sm:w-4 sm:h-4 fill-current shrink-0" />
               <span className="text-zinc-300">TELEGRAM:</span>
               <span className="text-sky-300 font-black">@BEARDLYREU</span>
            </div>
         </div>

      </div>
    </div>
  );
};

export default FlyerDiscreto;
