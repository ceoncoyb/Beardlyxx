import React from 'react';

import LOGO_URL from '../src/assets/images/logo_beardly.png';

interface Props {
  bgImage: string;
  isCensored?: boolean;
  overlayStyle?: 'NONE' | 'RED' | 'DARK';
}

const FilterFlyer: React.FC<Props> = ({ bgImage, isCensored, overlayStyle = 'RED' }) => {
  return (
    <div className="w-[1080px] h-[1350px] relative overflow-hidden bg-[#050505] text-white flex flex-col justify-between font-sans">
      
      {/* Background with ultra-realistic styling, dark red tones, high contrast */}
      <div className="absolute inset-0 z-0">
        <img 
          src={bgImage} 
          alt="Masculine Torso" 
          crossOrigin="anonymous"
          className={`${isCensored ? 'absolute inset-0 w-full h-full object-cover object-center' : 'absolute inset-0 w-full h-full object-cover object-top opacity-40 contrast-125'}`}
          style={{ 
            filter: overlayStyle === 'RED' 
              ? `sepia(0.5) saturate(1.8) contrast(1.1) brightness(${isCensored ? '0.85' : '0.65'})` 
              : overlayStyle === 'DARK' 
              ? `grayscale(1) brightness(${isCensored ? '0.7' : '0.4'})` 
              : 'none',
              opacity: isCensored ? 1 : 0.6
          }}
        />
        {/* Red lighting and deep shadows */}
        {!isCensored && <div className="absolute inset-0 bg-gradient-to-t from-[#0A0000] via-[#0A0000]/80 to-transparent mix-blend-multiply" />}
        {!isCensored && <div className="absolute inset-0 bg-gradient-to-b from-[#0A0000]/90 via-transparent to-transparent opacity-80" />}
        
        {/* Ambient Tonal Highlights */}
        <div className="absolute top-0 right-0 w-1/2 h-full bg-green-500/5 blur-[120px] rounded-full translate-x-1/2 pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-1/3 h-1/2 bg-pink-500/10 blur-[100px] rounded-full -translate-x-1/4 translate-y-1/4 pointer-events-none" />
        <div className="absolute top-1/4 left-0 w-1/4 h-1/4 bg-white/5 blur-[80px] rounded-full pointer-events-none" />

        {/* Subtle red spotlight from the right */}
        <div className="absolute top-1/4 right-[-20%] w-[80%] h-[80%] bg-[radial-gradient(circle_at_center,rgba(200,10,10,0.3),transparent_60%)]  pointer-events-none blur-[50px] rounded-full" />
        {/* Dark vignette */}
        {!isCensored && <div className="absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-black/90 to-transparent pointer-events-none" />}
      </div>

      <div className="absolute inset-0 noise opacity-30 mix-blend-overlay pointer-events-none z-10" />

      {/* Top Section - Logo */}
      <div className="relative z-20 flex justify-center pt-24 pb-8 w-full">
         <img crossOrigin="anonymous" src={LOGO_URL} alt="Beardly Logo" className="w-[300px] h-auto object-contain filter brightness-0 invert drop-shadow-[0_0_15px_rgba(0,0,0,0.8)] opacity-90" />
      </div>

      {/* Main Content - Centered */}
      <div className="relative z-20 flex flex-col items-center justify-center flex-1 px-16 text-center">
        
        <div className="flex flex-col items-center gap-2 mb-10">
           <h1 className="font-black text-white italic leading-none tracking-widest uppercase text-[100px] drop-shadow-[0_20px_40px_rgba(0,0,0,0.8)] scale-y-110">
              REQUISITOS
              <br />
              <span className="text-red-700 drop-shadow-lg">BEARDLY</span>
           </h1>
        </div>

        <div className="flex flex-col items-center gap-8 bg-black/80 border-2 border-zinc-500 p-12 rounded-3xl shadow-2xl w-full max-w-[850px] mt-4 relative overflow-hidden backdrop-blur-xl">
            
            <div className="flex flex-col items-center gap-2 z-10">
                
                <span className="text-red-600 font-bold uppercase tracking-[0.4em] text-[18px]">ESTRICTAMENTE</span>
            </div>

            <div className="w-[80%] h-px bg-zinc-600/30" />

            <div className="flex flex-col items-center gap-2 z-10">
                <span className="font-black text-white/90 uppercase tracking-[0.2em] text-[28px]">BARBA O VELLO VISIBLE</span>
            </div>

            <div className="flex flex-wrap justify-center gap-x-6 gap-y-4 w-full px-8 z-10 ">
                <div className="bg-black border-2 border-white/20 py-4 px-8 rounded-full hover:border-zinc-500 transition-colors">
                    <span className="font-black text-white drop-shadow-md uppercase tracking-widest text-[20px]">Osos / Lobos</span>
                </div>
                <div className="bg-black border-2 border-white/20 py-4 px-8 rounded-full hover:border-zinc-500 transition-colors">
                    <span className="font-black text-white drop-shadow-md uppercase tracking-widest text-[20px]">Gym-furs</span>
                </div>
                <div className="bg-black border-2 border-white/20 py-4 px-8 rounded-full hover:border-zinc-500 transition-colors">
                    <span className="font-black text-white drop-shadow-md uppercase tracking-widest text-[20px]">Semi-velludos</span>
                </div>
            </div>
            
            <div className="mt-4 z-10">
                 <span className="text-zinc-500 font-black uppercase tracking-[0.5em] text-base">MISMO PERFIL · MISMA ONDA</span>
            </div>
        </div>

      </div>

      {/* Bottom Section */}
      <div className="relative z-20 flex justify-center pb-20 pt-8 mt-auto w-full px-20">
         <div 
           className="w-full bg-red-700 text-white font-black tracking-[0.3em] uppercase py-8 rounded-3xl text-center shadow-3xl flex flex-row items-center justify-center gap-4"
         >
            <span className="text-[28px] leading-tight">ENVÍA TU FOTO POR TELEGRAM:</span>
            <span className="text-[28px] tracking-widest">@BEARDLYREU</span>
         </div>
      </div>

    </div>
  );
};

export default FilterFlyer;
