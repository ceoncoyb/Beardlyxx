import { motion } from 'motion/react';
import React from 'react';

import LOGO_URL from '../src/assets/images/logo_beardly.png';

interface Props {
  bgImage: string;
  isCensored?: boolean;
  layoutSize?: 'FEED' | 'STORY' | 'SQUARE' | 'TWEET';
  overlayStyle?: 'NONE' | 'RED' | 'DARK';
}

const FlyerReprogramado: React.FC<Props> = ({ bgImage, isCensored, layoutSize = 'SQUARE', overlayStyle = "RED" }) => {
  const isStory = layoutSize === 'STORY';

  return (
    <div className="w-full h-full relative overflow-hidden bg-black text-white font-sans">
      
      <div className="absolute inset-0 bg-black">
        <img crossOrigin="anonymous" 
            src={bgImage} 
            alt="Background" 
            className={`${isCensored ? 'absolute inset-0 w-full h-full object-cover object-center' : `bsolute inset-0 w-full h-full object-cover object-center opacity-40`}`} 
            style={{ 
              filter: overlayStyle === 'RED' ? 'sepia(1) hue-rotate(-50deg) saturate(3) contrast(1.1)' : 'grayscale(1)',
            }}
        />
        {overlayStyle === 'RED'  && !isCensored && <div className="absolute inset-0 bg-red-950/60" />}
      </div>
      
      {!isCensored && <div className="absolute inset-0 bg-gradient-to-t from-black via-black/80 to-transparent pointer-events-none z-10" />}

      <div className={`relative z-20 w-full h-full flex flex-col items-center justify-center p-12 text-center`}>
        
        <div className={`opacity-80 mb-6 w-[200px]`}>
           <img crossOrigin="anonymous" src={LOGO_URL} alt="Logo" className="w-full h-auto object-contain filter brightness-0 invert" />
        </div>
        
        <h1 className="font-black uppercase tracking-widest text-red-600 text-[24px] mb-4">MACHO HOTEL</h1>

        <motion.div 
           initial={{ scale: 0.9, opacity: 0 }} 
           animate={{ scale: 1, opacity: 1 }} 
           className="flex flex-col items-center border-[10px] border-white bg-red-600 px-16 py-8 transform -rotate-3 mb-10 shadow-[0_30px_100px_rgba(220,38,38,0.6)]"
        >
           <span className="font-black text-white uppercase tracking-tighter text-[110px] leading-none mb-2 italic">REPROGRAMADO</span>
           <div className="bg-white text-black px-8 py-2 w-full">
              <span className="font-black uppercase tracking-widest text-[38px] leading-none">NUEVA FECHA: 15 / AGOSTO</span>
           </div>
        </motion.div>

        <div className="flex flex-col items-center gap-4 mb-10">
            <span className="text-white font-black uppercase tracking-[0.3em] text-[32px] italic">
                {isCensored ? "SE VIENE MÁS FUERTE" : "BBK • DULCES • MORBO"}
            </span>
            <div className="flex items-center gap-4 text-4xl">
                <span>🍬</span><span>⚪</span><span>👃</span><span>🍃</span><span>🟣</span><span>🔥</span>
            </div>
        </div>

        <div className="flex flex-col gap-2 font-black uppercase tracking-widest leading-none text-[32px] mb-16">
           <span className="text-red-400">ENTRE PATAS</span>
           <span className="text-red-400">TODOS CONTRA TODOS</span>
        </div>

        <div className="flex flex-col gap-3 font-black uppercase tracking-widest text-[36px] bg-white text-black px-12 py-6 rounded-3xl w-full max-w-2xl mt-auto">
           <span className="text-black/60 text-xl">RESERVAS TELEGRAM:</span>
           <span>@BEARDLYREU</span>
        </div>

      </div>
    </div>
  );
};

export default FlyerReprogramado;
