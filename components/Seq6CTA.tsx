import React from 'react';

export const Seq6CTA = ({ overlayStyle = "NONE", bgImage, layoutSize }: any) => {
   const isStory = layoutSize === 'STORY';
   return (
      <div className={`relative w-full h-full bg-black flex flex-col justify-between ${isStory ? 'p-20' : 'p-16'}`}>
         {/* Background */}
         <div className="absolute inset-0 z-0">
            <img src={bgImage} alt="Bg" crossOrigin="anonymous" className={`w-full h-full object-cover ${overlayStyle === "NONE" ? "" : "filter grayscale contrast-[1.2] brightness-[0.5]"}`} />
         {overlayStyle === "RED" && <div className="absolute inset-0 bg-red-950/60 mix-blend-multiply" />}
         {overlayStyle === "DARK" && <div className="absolute inset-0 bg-black/60 mix-blend-multiply" />}
            <div className="absolute inset-0 bg-gradient-to-t from-red-900/40 via-black/80 to-black/40 mix-blend-multiply" />
         </div>

         {/* Content */}
         <div className="relative z-10 w-full h-full flex flex-col items-center justify-center text-center mt-auto">
            <h2 className={`font-black uppercase text-zinc-400 tracking-widest mb-6 ${isStory ? 'text-5xl md:text-6xl' : 'text-4xl md:text-5xl'}`}>
               INFO DIRECTA:
            </h2>
            <div className={`bg-[#990000] border-4 border-red-600 rounded-[2rem] shadow-2xl shadow-red-900/50 ${isStory ? 'px-12 py-8' : 'px-10 py-6'}`}>
               <h1 className={`font-black uppercase text-white tracking-widest leading-none drop-shadow-2xl ${isStory ? 'text-[45px] md:text-[60px]' : 'text-[36px] md:text-[50px]'}`}>
                  @BEARDLYREU
               </h1>
            </div>
         </div>
      </div>
   );
};
