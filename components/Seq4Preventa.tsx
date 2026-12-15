import React from 'react';

export const Seq4Preventa = ({ overlayStyle = "NONE", bgImage, layoutSize }: any) => {
   const isStory = layoutSize === 'STORY';
   return (
      <div className={`relative w-full h-full bg-black flex flex-col justify-between ${isStory ? 'p-20' : 'p-16'}`}>
         {/* Background */}
         <div className="absolute inset-0 z-0">
            <img src={bgImage} alt="Bg" crossOrigin="anonymous" className={`w-full h-full object-cover ${overlayStyle === "NONE" ? "" : "filter grayscale contrast-[1.2] brightness-[0.5]"}`} />
         {overlayStyle === "RED" && <div className="absolute inset-0 bg-red-950/60 mix-blend-multiply" />}
         {overlayStyle === "DARK" && <div className="absolute inset-0 bg-black/60 mix-blend-multiply" />}
            <div className="absolute inset-0 bg-gradient-to-t from-red-900/30 to-black/80 mix-blend-multiply" />
         </div>

         {/* Content */}
         <div className="relative z-10 w-full h-full flex flex-col items-center justify-center text-center">
            <h1 className={`font-black uppercase text-white leading-none drop-shadow-2xl ${isStory ? 'text-[70px] md:text-[100px]' : 'text-[50px] md:text-[80px]'}`}>
               ENTRADA <span className="text-amber-400">S/30</span>
            </h1>
            <p className={`font-black uppercase text-lime-400 mt-6 tracking-widest ${isStory ? 'text-4xl md:text-6xl' : 'text-3xl md:text-5xl'}`}>
               PROMO DÚO: S/55 (S/27.50 C/U)
            </p>
            <p className="font-bold text-red-400 uppercase tracking-wider text-xl md:text-3xl mt-4">
               🚫 SIN PAGO EN PUERTA • RESERVA VÍA YAPE
            </p>
         </div>
      </div>
   );
};
