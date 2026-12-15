import React from 'react';
import BackgroundLayer from './BackgroundLayer';

import LOGO_URL from '../src/assets/images/logo_beardly.png';
const GUEST_IMAGE_URL = 'https://i.ibb.co/k2FSxggN/Karl.png';

interface Props {
  bgImage: string;
  secondaryBgImage?: string;
  blendMode?: string;
  blendOpacity?: number;
  isCensored?: boolean;
  layoutSize?: 'FEED' | 'STORY' | 'SQUARE' | 'TWEET';
  overlayStyle?: 'NONE' | 'RED' | 'DARK';
  variantStyle?: number;
}

export const FlyerNuevaFecha: React.FC<Props> = ({
  bgImage,
  secondaryBgImage,
  blendMode,
  blendOpacity,
  isCensored,
  layoutSize = 'FEED',
  overlayStyle = 'RED',
  variantStyle = 1,
}) => {
  const isTweet = layoutSize === 'TWEET';
  const isStory = layoutSize === 'STORY';
  const isSquare = layoutSize === 'SQUARE';

  const logoWidth = isTweet ? 'w-[140px]' : isStory ? 'w-[220px]' : isSquare ? 'w-[160px]' : 'w-[190px]';
  const titleSize = isTweet ? 'text-[36px]' : isStory ? 'text-[54px] sm:text-[68px]' : isSquare ? 'text-[42px]' : 'text-[48px] sm:text-[58px]';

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
        hasSnowflakes={false}
      />

      {/* Content wrapper */}
      <div className="relative z-20 w-full h-full flex flex-col justify-between p-6 sm:p-8 md:p-10">
         
         {/* Top Header: Logo & New Date Box */}
         <div className="flex justify-between items-start w-full gap-4">
            <div className="flex flex-col gap-2">
               <img src={LOGO_URL} alt="Beardly" className={`${logoWidth} filter brightness-125 saturate-150 drop-shadow-[0_0_30px_rgba(245,158,11,0.9)]`} crossOrigin="anonymous" />
               <div className="bg-red-950/90 border border-red-500 text-red-100 font-black uppercase tracking-[0.18em] px-3.5 py-1.5 self-start text-xs sm:text-sm rounded-md shadow-lg flex items-center gap-1.5 backdrop-blur-md">
                  <span>🔥 MACHO HOTEL 🏨 • REU PRIVADA +18</span>
               </div>
            </div>
            
            {!isTweet && (
              <div className="flex flex-col text-right items-end">
                 <div className="text-white font-black uppercase leading-none drop-shadow-[0_5px_15px_rgba(0,0,0,0.95)]">
                    <span className="text-amber-400 tracking-[0.2em] text-lg sm:text-2xl block mb-0.5 font-black">NUEVA FECHA</span>
                    <span className="text-white text-[48px] sm:text-[62px] md:text-[72px] italic tracking-tighter block leading-[0.8] drop-shadow-[0_6px_18px_rgba(0,0,0,0.95)]">29</span>
                    <span className="text-zinc-200 tracking-[0.3em] text-xs sm:text-sm block mt-0.5 mb-2 font-bold">AGOSTO</span>
                    <div className="bg-black/90 backdrop-blur-md border border-amber-500/80 px-3.5 py-1.5 text-right inline-block shadow-2xl rounded-xl">
                       <span className="text-zinc-100 text-sm sm:text-lg tracking-widest block font-extrabold">MEGAPLAZA</span>
                       <span className="text-amber-400 text-sm sm:text-lg tracking-widest block mt-0.5 font-black">7PM – 7AM</span>
                    </div>
                 </div>
              </div>
            )}
         </div>

         {/* Middle: Event Title & Guest Banner */}
         <div className="flex flex-col w-full my-auto">
            <h1 className={`font-black uppercase italic leading-[0.85] tracking-tight drop-shadow-[0_12px_35px_rgba(0,0,0,0.98)] ${titleSize}`}>
              <span className="text-white block tracking-tighter">MACHO HOTEL</span>
              <span className="text-amber-400 text-[0.38em] tracking-wider block mt-2 not-italic font-black leading-tight drop-shadow-[0_0_20px_rgba(245,158,11,0.8)]">
                BBK BEAR & AFTER DULCERO ⚪🌿
              </span>
            </h1>

            {/* Featured Guest Card */}
            {!isTweet && (
              <div className="flex items-center gap-4 sm:gap-6 bg-gradient-to-r from-black/95 via-zinc-950/95 to-black/90 border-2 border-amber-500 p-3.5 sm:p-4 rounded-3xl shadow-[0_0_35px_rgba(245,158,11,0.7)] backdrop-blur-xl mt-4 w-full sm:w-auto overflow-hidden">
                <div className="relative w-24 h-24 sm:w-32 sm:h-32 md:w-36 md:h-36 rounded-2xl overflow-hidden border-2 border-red-500 shrink-0 shadow-[0_0_25px_rgba(239,68,68,0.85)] bg-black">
                  <img 
                    src={GUEST_IMAGE_URL} 
                    alt="Karlo Leather @LEATHERPERU"
                    className="w-full h-full object-cover object-top scale-105 filter brightness-110 contrast-125 saturate-125 drop-shadow-xl"
                    crossOrigin="anonymous"
                  />
                  <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-black/60 pointer-events-none" />
                </div>
                <div className="flex flex-col pr-2">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-red-500 text-sm sm:text-base animate-pulse">🔥</span>
                    <span className="text-amber-400 font-black text-xs sm:text-sm tracking-widest uppercase">INVITADO PARTICIPATIVO</span>
                  </div>
                  <span className="text-white font-black text-xl sm:text-2xl md:text-3xl leading-none uppercase tracking-tight">
                    KARLO LEATHER
                  </span>
                  <span className="bg-red-600 text-white font-black text-[11px] sm:text-xs px-2.5 py-0.5 rounded-lg tracking-wider mt-2 self-start shadow">
                    @LEATHERPERU
                  </span>
                </div>
              </div>
            )}
         </div>

         {/* Bottom: Pricing Grid & YAPE Direct Info */}
         <div className="flex flex-col gap-3 items-start w-full">
            
            {/* Offer Pricing Cards Grid */}
            <div className="grid grid-cols-3 gap-2 sm:gap-4 w-full">
               
               {/* Entrada General */}
               <div className="bg-zinc-900/95 border-2 border-amber-500/80 p-3 sm:p-4 rounded-2xl flex flex-col items-center justify-center text-center shadow-2xl backdrop-blur-md">
                  <span className="font-extrabold text-[10px] sm:text-xs text-amber-300 uppercase tracking-wider mb-1">ENTRADA GENERAL</span>
                  <div className="flex items-baseline justify-center gap-0.5 text-white">
                     <span className="font-black text-lg sm:text-2xl italic">S/</span>
                     <span className="font-black text-2xl sm:text-4xl md:text-5xl italic leading-none text-amber-400">30</span>
                  </div>
                  <span className="text-[9px] sm:text-[10px] text-zinc-400 font-medium mt-1">Acceso individual</span>
               </div>

               {/* Promo Dúo */}
               <div className="bg-amber-950/90 border-2 border-amber-400 p-3 sm:p-4 rounded-2xl flex flex-col items-center justify-center text-center shadow-2xl backdrop-blur-md">
                  <span className="font-black text-[10px] sm:text-xs text-lime-400 uppercase tracking-wider mb-1">PROMO DÚO (2X)</span>
                  <div className="flex items-baseline justify-center gap-0.5 text-lime-300">
                     <span className="font-black text-lg sm:text-2xl italic">S/</span>
                     <span className="font-black text-2xl sm:text-4xl md:text-5xl italic leading-none">55</span>
                  </div>
                  <span className="text-[9px] sm:text-[10px] text-zinc-300 font-bold mt-1">S/27.50 c/u</span>
               </div>

               {/* Combo Dulcero */}
               <div className="bg-red-950/90 border-2 border-red-500 p-3 sm:p-4 rounded-2xl flex flex-col items-center justify-center text-center shadow-2xl backdrop-blur-md">
                  <span className="font-black text-[10px] sm:text-xs text-red-300 uppercase tracking-wider mb-1">COMBO DULCERO 🍬</span>
                  <div className="flex items-baseline justify-center gap-0.5 text-white">
                     <span className="font-black text-lg sm:text-2xl italic">S/</span>
                     <span className="font-black text-2xl sm:text-4xl md:text-5xl italic leading-none text-red-400">35</span>
                  </div>
                  <span className="text-[9px] sm:text-[10px] text-zinc-300 font-bold mt-1">Entrada + Dulce (Hasta 14/08)</span>
               </div>

            </div>

            {/* No Payment Door Banner */}
            <div className="w-full bg-black/90 border border-red-500/80 px-4 py-2 rounded-xl text-center backdrop-blur-md shadow-lg">
               <span className="text-red-400 font-black text-[10px] sm:text-xs uppercase tracking-wider block">
                  🚫 SIN PAGO EN PUERTA — Yapea previo o minutos antes de llegar para recibir la dirección exacta.
               </span>
            </div>

            {/* Telegram & Yape Contact Row */}
            <div className="w-full bg-gradient-to-r from-red-950 via-zinc-900 to-amber-950 border-2 border-amber-500/80 p-3 sm:p-4 rounded-2xl flex flex-col sm:flex-row items-center justify-between gap-3 shadow-2xl">
               <div className="flex items-center gap-2 text-white font-black uppercase text-xs sm:text-base md:text-lg">
                  <span>RESERVA VIA TG @BEARDLYREU // WSP: 955 628 429</span>
               </div>
               <div className="flex items-center gap-3 bg-black px-4 py-2 rounded-xl border-2 border-lime-500/80 shrink-0">
                  <span className="bg-purple-600 text-white text-xs px-2.5 py-0.5 rounded font-black tracking-wider">YAPE</span>
                  <span className="text-lime-300 font-black text-xl sm:text-2xl font-mono">904 265 831</span>
               </div>
            </div>

         </div>

      </div>
    </div>
  );
};

export default FlyerNuevaFecha;
