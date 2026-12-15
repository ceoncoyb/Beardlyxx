import React from 'react';

import LOGO_URL from '../src/assets/images/logo_beardly.png';

interface Props {
  bgImage: string;
  isCensored?: boolean;
  overlayStyle?: 'RED' | 'DARK' | 'NONE';
  layoutSize?: 'FEED' | 'STORY' | 'SQUARE' | 'TWEET';
  showAssets?: boolean;
}

const PromoFlyer: React.FC<Props> = ({ bgImage, isCensored, overlayStyle = 'RED', layoutSize = 'FEED', showAssets = true }) => {
  const isTweet = layoutSize === 'TWEET';
  const isStory = layoutSize === 'STORY';

  const weedImg = "https://i.ibb.co/CKBsMPq8/weed.png";
  const cocaImg = "https://i.ibb.co/4Rh8kswG/coca.jpg";
  const tusiImg = "https://i.ibb.co/gkNH3nQ/tutu.png";

  return (
    <div className={`w-full h-full relative overflow-hidden bg-black text-white flex flex-col items-center justify-between font-sans`}>
      
      {/* Texture Layer */}
      <div className="absolute inset-0 z-50 pointer-events-none mix-blend-overlay opacity-30 noise" />
      
      {/* Collage Background */}
      <div className="absolute inset-0 z-0 flex">
        <div className={`h-full relative ${showAssets ? 'flex-[3]' : 'flex-1'} transition-all duration-500`}>
           <img src={bgImage} alt="Bg" crossOrigin="anonymous" className={`w-full h-full object-cover ${overlayStyle === "NONE" ? "" : "filter grayscale contrast-[1.2] brightness-[0.5]"}`} />
         {overlayStyle === "RED" && <div className="absolute inset-0 bg-red-950/60 mix-blend-multiply" />}
         {overlayStyle === "DARK" && <div className="absolute inset-0 bg-black/60 mix-blend-multiply" />}
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-black opacity-60" />
              </div>
              {showAssets && (
                <div className="flex-1 flex flex-col border-l border-white/10 bg-black">
                  <div className="flex-1 relative overflow-hidden group border-b border-white/5">
                      <img src={cocaImg} crossOrigin="anonymous" className="w-full h-full object-cover grayscale opacity-30  transition-all duration-1000 group-hover:grayscale group-hover:opacity-80 group-hover:scale-110" />
                      <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-black opacity-60" />
                  </div>
                  <div className="flex-1 relative overflow-hidden group">
                      <img src={tusiImg} crossOrigin="anonymous" className="w-full h-full object-cover grayscale opacity-30  transition-all duration-1000 group-hover:grayscale group-hover:opacity-80 group-hover:scale-110" />
                      <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-black opacity-60" />
                  </div>
                </div>
              )}
        <div className="absolute inset-0 pointer-events-none z-[1]">
        </div>
      </div>

      <div className="absolute inset-0 z-[5] scanline opacity-10 pointer-events-none" />

      {/* Header */}
      <div className={`relative z-10 flex flex-col items-center ${isTweet ? 'pt-10' : 'pt-24'} pb-8 w-full px-12`}>
         <div className={`${isTweet ? 'w-[300px]' : 'w-[500px]'} filter drop-shadow-[0_0_10px_rgba(74,222,128,0.2)] mb-8`}>
            <img src={LOGO_URL} alt="Beardly Logo" crossOrigin="anonymous" className="w-full h-auto object-contain brightness-0 invert sepia-[0.2] hue-rotate-[80deg] grayscale" />
         </div>
         <div className="bg-gradient-to-r from-red-700 to-pink-600 text-white px-10 py-3 rounded-full shadow-[0_0_60px_rgba(219,39,119,0.4)] mb-2">
             <span className={`font-black tracking-[0.5em] uppercase ${isTweet ? 'text-base' : 'text-[24px]'}`}>TARIFARIO OFICIAL 15/08</span>
         </div>
      </div>

      {!isTweet ? (
        <>
          {/* Pricing Sections - ALTA SOFISTICACIÓN */}
          <div className="relative z-10 flex flex-col items-center justify-center flex-1 w-full px-20 gap-8">
            
            {/* Sistema de Precios - Premium & Simplificado */}
            <div className="w-full flex-col flex gap-8">
                <div className="w-full grid grid-cols-2 gap-8">
                    {/* Entrada General */}
                    <div className="bg-gradient-to-b from-zinc-900/90 to-black border-4 border-amber-500/80 p-10 rounded-[40px] flex flex-col items-center justify-center text-center shadow-[0_20px_50px_rgba(0,0,0,0.8)] relative overflow-hidden">
                        <span className="text-white font-black uppercase tracking-[0.2em] text-2xl md:text-3xl mb-4 drop-shadow-md">ENTRADA GENERAL</span>
                        <div className="flex items-start justify-center text-white mb-4">
                            <span className="text-5xl font-black mt-6 text-amber-400 drop-shadow-lg">S/</span>
                            <span className="text-[140px] leading-[0.8] font-black drop-shadow-2xl text-amber-400">30</span>
                        </div>
                        <span className="text-[#FFCF00] font-black uppercase text-xl md:text-2xl tracking-[0.2em] mb-4 shadow-black drop-shadow-md">(PASE INDIVIDUAL)</span>
                        <div className="w-full h-[2px] bg-white/20 mb-6" />
                        <span className="text-red-400 font-black tracking-[0.1em] uppercase text-xl md:text-2xl shadow-black drop-shadow-md">NO PAGO EN PUERTA • YAPE PREVIO</span>
                    </div>

                    {/* Promo Dúo / Combo Dulcero */}
                    <div className="bg-gradient-to-b from-zinc-900/90 to-black border-4 border-lime-500/80 p-10 rounded-[40px] flex flex-col items-center justify-center text-center shadow-[0_20px_50px_rgba(0,0,0,0.8)] relative overflow-hidden">
                        <span className="text-lime-300 font-black uppercase tracking-[0.2em] text-2xl md:text-3xl mb-4 drop-shadow-md">PROMO DÚO 👥</span>
                        <div className="flex items-start justify-center text-lime-300 mb-4">
                            <span className="text-5xl font-black mt-6 drop-shadow-lg">S/</span>
                            <span className="text-[140px] leading-[0.8] font-black drop-shadow-2xl">55</span>
                        </div>
                        <span className="text-lime-400 font-black uppercase text-xl md:text-2xl tracking-[0.2em] mb-4 shadow-black drop-shadow-md text-center">S/27.50 C/U (AHORRA)</span>
                        <div className="w-full h-[2px] bg-white/20 mb-6" />
                        <span className="text-amber-300 font-black tracking-[0.1em] uppercase text-xl md:text-2xl shadow-black drop-shadow-md text-center leading-tight">COMBO DULCERO 🍬: S/37</span>
                    </div>
                </div>

                <div className="bg-white/10 border-4 border-white/30 px-10 py-8 rounded-full w-full flex items-center justify-center backdrop-blur-md shadow-2xl">
                    <span className="text-white font-black uppercase tracking-[0.15em] text-xl md:text-2xl lg:text-3xl text-center leading-tight drop-shadow-md">OTROS PACKS Y PROMOS CONSULTAR AL DM</span>
                </div>
            </div>

          </div>


          {/* Action Area - RESERVA MONUMENTAL */}
          <div className="relative z-10 w-full px-20 pb-32 flex flex-col items-center">
               <div 
                className="w-[95%] group flex flex-row items-center justify-center gap-3 flex-wrap bg-[#990000] text-white rounded-3xl py-6 text-center transition-all"
               >
                  <span className="font-black uppercase text-3xl lg:text-4xl tracking-[0.2em] leading-none">RESERVA VIA TG @BEARDLYREU // WSP: 955 628 429</span>
               </div>
          </div>
      </>
      ) : (
        <div className="flex-1 flex flex-col items-center justify-center relative z-10 px-20 pb-10">
           <h1 className="text-white font-black text-[80px] uppercase italic tracking-tighter leading-[0.8] mb-4 drop-shadow-[0_0_15px_rgba(74,222,128,0.2)]">MACHO HOTEL</h1>
           <span className="text-zinc-300 font-black uppercase tracking-[1em] text-xl opacity-50 italic">BEARDLY • 2026</span>
        </div>
      )}
    </div>
  );
};

export default PromoFlyer;
