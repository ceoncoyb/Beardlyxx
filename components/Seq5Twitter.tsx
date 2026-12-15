import React from 'react';

export const Seq5Twitter = ({ overlayStyle = "NONE", bgImage, layoutSize }: any) => {
   const isStory = layoutSize === 'STORY';
   return (
      <div className={`relative w-full h-full bg-black flex flex-col justify-between ${isStory ? 'p-20' : 'p-16'}`}>
         {/* Background */}
         <div className="absolute inset-0 z-0 flex items-center justify-center">
            <img src={bgImage} alt="Bg" crossOrigin="anonymous" className={`w-full h-full object-cover ${overlayStyle === "NONE" ? "" : "filter grayscale contrast-[1.2] brightness-[0.5]"}`} />
         {overlayStyle === "RED" && <div className="absolute inset-0 bg-red-950/60 mix-blend-multiply" />}
         {overlayStyle === "DARK" && <div className="absolute inset-0 bg-black/60 mix-blend-multiply" />}
         </div>

         {/* Content */}
         <div className="relative z-10 w-full h-full flex flex-col items-center justify-center text-center">
            <div className={`bg-red-900/40 border border-red-500/50 backdrop-blur-sm rounded-3xl ${isStory ? 'p-12' : 'p-10'} w-full max-w-4xl shadow-2xl`}>
               <h2 className={`font-black uppercase text-zinc-300 tracking-widest mb-4 ${isStory ? 'text-4xl md:text-6xl' : 'text-3xl md:text-5xl'}`}>
                  PROMO ESPECIAL: <span className="text-amber-400">REGULAR S/30</span> • <span className="text-emerald-400">DÚO S/55</span>
               </h2>
               <h1 className={`font-black uppercase text-red-500 leading-tight drop-shadow-2xl ${isStory ? 'text-[70px] md:text-[90px]' : 'text-[60px] md:text-[80px]'}`}>
                  SOLO SI SEPARAN EN 3 HORAS.
               </h1>
            </div>
         </div>
      </div>
   );
};
