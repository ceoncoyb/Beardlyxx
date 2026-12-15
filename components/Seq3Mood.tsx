import React from 'react';

export const Seq3Mood = ({ overlayStyle = "NONE", bgImage, layoutSize }: any) => {
   const isStory = layoutSize === 'STORY';
   return (
      <div className={`relative w-full h-full bg-black flex flex-col justify-between ${isStory ? 'p-20' : 'p-16'}`}>
         {/* Background */}
         <div className="absolute inset-0 z-0">
            <img src={bgImage} alt="Bg" crossOrigin="anonymous" className={`w-full h-full object-cover ${overlayStyle === "NONE" ? "" : "filter grayscale contrast-[1.2] brightness-[0.5]"}`} />
         {overlayStyle === "RED" && <div className="absolute inset-0 bg-red-950/60 mix-blend-multiply" />}
         {overlayStyle === "DARK" && <div className="absolute inset-0 bg-black/60 mix-blend-multiply" />}
            <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-black to-transparent" />
            <div className="absolute inset-x-0 top-0 h-1/2 bg-gradient-to-b from-black to-transparent" />
         </div>

         {/* Content */}
         <div className="relative z-10 w-full h-full flex flex-col items-center justify-center text-center">
            <h2 className={`font-black uppercase text-red-600 tracking-widest drop-shadow-2xl mb-4 ${isStory ? 'text-5xl md:text-7xl' : 'text-4xl md:text-6xl'}`}>
               HOTEL ENCERRONA · SÁB 09
            </h2>
            <h1 className={`font-black uppercase text-white leading-tight drop-shadow-2xl ${isStory ? 'text-[70px] md:text-[90px]' : 'text-[50px] md:text-[70px]'}`}>
               BBK, PRIVADO<br/>Y ARRIBA.
            </h1>
         </div>
      </div>
   );
};
