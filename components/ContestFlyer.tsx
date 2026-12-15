import { motion } from 'motion/react';
import React from 'react';

interface Props {
  bgImage: string;
  isCensored?: boolean;
  layoutSize?: 'FEED' | 'STORY' | 'SQUARE';
  overlayStyle?: 'NONE' | 'RED' | 'DARK';
}

const ContestFlyer: React.FC<Props> = ({ bgImage, isCensored, layoutSize = 'SQUARE', overlayStyle = 'DARK' }) => {
  const isSquare = layoutSize === 'SQUARE';
  const isStory = layoutSize === 'STORY';

  const isRed = overlayStyle === 'RED';
  
  return (
    <div className="w-full h-full relative overflow-hidden bg-black text-white font-sans flex items-center justify-center">
      
      {/* Background - Very Dynamic B&W or Red based on overlayStyle */}
      <div className="absolute inset-0 bg-black">
        <div 
          className={`absolute inset-0 bg-cover bg-center transition-all opacity-50 ${
             isRed ? 'sepia hue-rotate-[-50deg] saturate(3) contrast(1.1)' : 
             overlayStyle === 'DARK' ? 'grayscale contrast-(1.2)' : ''
          }`} 
          style={{ backgroundImage: `url('${bgImage}')` }} 
        />
        
        {/* Dynamic Vignette & Glare Effects (Like FlyerPrincipal) */}
        {!isCensored && <div className="absolute inset-x-0 bottom-0 h-[65%] bg-gradient-to-t from-black via-black/80 to-transparent pointer-events-none" />}
        {!isCensored && <div className="absolute inset-x-0 top-0 h-48 bg-gradient-to-b from-black/80 to-transparent pointer-events-none" />}
        {!isCensored && <div className="absolute inset-y-0 left-0 w-1/2 bg-gradient-to-r from-black/80 to-transparent pointer-events-none" />}
        
        {/* Color Tones */}
        {isRed && (
            <>
               {!isCensored && <div className="absolute inset-x-0 top-0 h-1/2 bg-gradient-to-b from-red-950/80 to-transparent pointer-events-none" />}
               {!isCensored && <div className="absolute inset-x-0 bottom-0 h-[60%] bg-gradient-to-t from-red-950/90 to-transparent pointer-events-none" />}
            </>
        )}
        {!isRed  && !isCensored && <div className="absolute inset-0 bg-black/40 pointer-events-none" />}
      </div>

      <div className="absolute inset-0 z-[5] scanline opacity-30 pointer-events-none" />
      <div className="absolute inset-0 z-[6] noise pointer-events-none" />

      <div className={`relative z-10 flex flex-col items-center justify-between w-full h-full ${isSquare ? 'py-8' : isStory ? 'py-16' : 'py-20'} px-10 text-center`}>
        
        {/* Top Header */}
        <div className="flex flex-col items-center pt-6">
            <div className="flex flex-col items-center gap-2 mb-6">
                <div className="relative group">
                    <motion.span 
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className={`font-display font-black leading-[0.7] tracking-tighter text-white uppercase ${isSquare ? 'text-[80px]' : isStory ? 'text-[110px]' : 'text-[100px]'} ${isRed ? 'text-red-600 drop-shadow-[0_0_30px_rgba(220,38,38,0.8)]' : 'drop-shadow-[0_0_30px_rgba(255,255,255,0.5)]'}`}
                    >
                       DOS PASES
                    </motion.span>
                    <div className="absolute -inset-x-4 h-1 bg-white/20 bottom-4 -rotate-1" />
                </div>
                <div className="relative">
                    <motion.span 
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: 0.2 }}
                        className={`mt-2 font-display font-black leading-[0.7] tracking-tighter text-white uppercase ${isSquare ? 'text-[80px]' : isStory ? 'text-[110px]' : 'text-[100px]'} ${isRed ? 'drop-shadow-[0_0_40px_rgba(220,38,38,0.8)]' : 'drop-shadow-[0_0_40px_rgba(255,255,255,0.5)]'}`}
                    >
                       FREE
                    </motion.span>
                    <div className={`absolute -top-4 -right-4 bg-white text-black px-4 py-1 text-2xl font-black rotate-12 ${isRed ? 'bg-red-600 text-white' : ''}`}>
                        HOT!
                    </div>
                </div>
            </div>
        </div>

        {/* Center content */}
        <div className={`flex flex-col items-center w-full max-w-4xl mx-auto ${isStory ? 'gap-4' : 'gap-8'} my-auto relative`}>
             {/* Decorative Background Element */}
             <div className="absolute -top-10 -left-10 w-40 h-40 bg-red-600/20 blur-[100px] rounded-full animate-pulse" />
             <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-red-900/20 blur-[100px] rounded-full animate-pulse" />

             <div className={`${isStory ? 'p-6 gap-4' : 'p-10 gap-8'} border-4 ${isRed ? 'border-red-600 bg-black/40 backdrop-blur-xl' : 'border-white bg-black/40 backdrop-blur-xl'} w-full flex flex-col shadow-[24px_24px_0px_rgba(0,0,0,1)] transform -rotate-1 border-double`}>
                 <div className={`grid grid-cols-1 ${isStory ? 'gap-3' : 'gap-6'} text-left`}>
                    <div className="flex items-center gap-6 group hover:translate-x-2 transition-transform">
                        <div className={`w-4 ${isStory ? 'h-8' : 'h-14'} ${isRed ? 'bg-red-600 shadow-[0_0_20px_rgba(220,38,38,0.8)]' : 'bg-white shadow-[0_0_20px_rgba(255,255,255,0.5)]'}`} />
                        <span className={`font-black uppercase tracking-tighter ${isStory ? 'text-3xl' : 'text-5xl'} italic leading-none`}>ACTIVO / VERSATIL</span>
                    </div>
                    <div className="flex items-center gap-6 hover:translate-x-2 transition-transform">
                        <div className={`w-4 ${isStory ? 'h-8' : 'h-14'} ${isRed ? 'bg-red-600 shadow-[0_0_20px_rgba(220,38,38,0.8)]' : 'bg-white shadow-[0_0_20px_rgba(255,255,255,0.5)]'}`} />
                        <span className={`font-black uppercase tracking-tighter ${isStory ? 'text-3xl' : 'text-5xl'} italic leading-none text-red-600`}>18 CM A +</span>
                    </div>
                    <div className="flex items-center gap-6 hover:translate-x-2 transition-transform">
                        <div className={`w-4 ${isStory ? 'h-8' : 'h-14'} ${isRed ? 'bg-red-600 shadow-[0_0_20px_rgba(220,38,38,0.8)]' : 'bg-white shadow-[0_0_20px_rgba(255,255,255,0.5)]'}`} />
                        <span className={`font-black uppercase tracking-tighter ${isStory ? 'text-3xl' : 'text-5xl'} italic leading-none`}>ATRACTIVO</span>
                    </div>
                 </div>

                 <div className={`${isStory ? 'p-6' : 'p-10'} bg-zinc-950/80 border-2 border-white/20 relative overflow-hidden`}>
                    {!isCensored && <div className="absolute top-0 right-0 w-32 h-32 bg-red-600/10 blur-[50px]" />}
                    <span className="block text-lg font-black uppercase tracking-[0.6em] text-red-600 mb-6 italic drop-shadow-md">CONDICIONES:</span>
                    <ul className={`text-left flex flex-col ${isStory ? 'gap-4 text-[22px]' : 'gap-8 text-[32px]'} font-black uppercase text-white tracking-tight leading-none italic`}>
                        <li className="flex items-start gap-4">• SER PARTICIPATIVO CON LOS DE LA REU</li>
                        <li className="flex items-start gap-4">• SALIR EN MATERIAL GRÁFICO DEL EVENTO</li>
                    </ul>
                 </div>
                 
                 <div className="flex flex-col gap-2 items-center py-2">
                    <motion.p 
                        animate={{ scale: [1, 1.05, 1] }}
                        transition={{ repeat: Infinity, duration: 2 }}
                        className={`font-black text-white leading-tight uppercase tracking-[0.4em] italic drop-shadow-[0_0_15px_rgba(255,255,255,0.5)] ${isSquare ? 'text-[22px]' : isStory ? 'text-[32px]' : 'text-[34px]'}`}
                    >
                        {isCensored ? "Mándanos foto al DM" : "Manda tu mejor foto al DM"}
                    </motion.p>
                 </div>
             </div>
        </div>

        {/* Bottom */}
        <div className="flex flex-col items-center pt-6">
            <span className={`font-black tracking-[0.4em] uppercase text-white/40 ${isSquare ? 'text-[18px]' : isStory ? 'text-[28px]' : 'text-[26px]'}`}>
               15 AGOSTO • MEGAPLAZA
            </span>
        </div>

      </div>
    </div>
  );
};

export default ContestFlyer;
