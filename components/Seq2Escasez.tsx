import React from 'react';

export const Seq2Escasez = ({ overlayStyle = "NONE", bgImage, layoutSize }: any) => {
   const isStory = layoutSize === 'STORY';
   return (
      <div className={`relative w-full h-full bg-black flex flex-col justify-between ${isStory ? 'p-20' : 'p-16'}`}>
         {/* Background */}
         <div className="absolute inset-0 z-0">
            <img src={bgImage} alt="Bg" crossOrigin="anonymous" className={`w-full h-full object-cover ${overlayStyle === "NONE" ? "" : "filter grayscale contrast-[1.2] brightness-[0.5]"}`} />
         {overlayStyle === "RED" && <div className="absolute inset-0 bg-red-950/60 mix-blend-multiply" />}
         {overlayStyle === "DARK" && <div className="absolute inset-0 bg-black/60 mix-blend-multiply" />}
            <div className="absolute inset-x-0 bottom-0 h-2/3 bg-gradient-to-t from-black via-black/90 to-transparent" />
         </div>

         {/* Content */}
         <div className="relative z-10 w-full h-full flex flex-col items-center justify-center text-center">
            <h1 className={`font-black uppercase text-white leading-none drop-shadow-2xl ${isStory ? 'text-[90px] md:text-[120px]' : 'text-[70px] md:text-[100px]'}`}>
               SOLO <span className="text-red-600">8</span> CUPOS.
            </h1>
            <p className={`font-bold uppercase text-zinc-500 mt-6 tracking-[0.3em] ${isStory ? 'text-5xl md:text-7xl' : 'text-4xl md:text-6xl'}`}>
               NO ES MASIVO.
            </p>
         </div>
      </div>
   );
};
