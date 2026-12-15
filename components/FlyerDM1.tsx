import React from 'react';

interface Props {
  bgImage: string;
  isCensored?: boolean;
  layoutSize?: 'FEED' | 'STORY' | 'SQUARE';
  overlayStyle?: 'NONE' | 'RED' | 'DARK';
}

const FlyerDM1: React.FC<Props> = ({ bgImage, isCensored, layoutSize = 'SQUARE', overlayStyle = 'RED' }) => {
  const isSquare = layoutSize === 'SQUARE';
  const isStory = layoutSize === 'STORY';
  const isRed = overlayStyle === 'RED';

  return (
    <div className="w-full h-full relative overflow-hidden bg-black text-white font-sans flex items-center justify-center">
      
      {/* Background Image Setup */}
      <div className="absolute inset-0 bg-black">
        <img crossOrigin="anonymous" 
          src={bgImage} 
          alt="Room" 
          className={`${isCensored ? 'absolute inset-0 w-full h-full object-cover object-center' : `bsolute inset-0 w-full h-full object-cover grayscale contrast-125 opacity-40 ${isRed ? 'sepia hue-rotate-[-50deg]' : 'grayscale'}`}`} 
        />
        {/* Deep Tint */}
        <div className={`absolute inset-0 bg-gradient-to-t ${isRed ? 'from-red-950/90 via-black/80 to-black/60' : 'from-black/90 via-black/80 to-black/60'}`} />
        <div className={`absolute inset-0 bg-gradient-to-b ${isRed ? 'from-black/80 via-transparent to-red-950/80' : 'from-black/80 via-transparent to-black/80'}`} />
      </div>

      <div className={`relative z-10 flex flex-col items-center justify-between w-full h-full ${isStory ? 'py-32' : 'py-24'} px-10 text-center max-w-4xl mx-auto`}>
        
        {/* Top Header */}
        <div className="flex flex-col items-center">
            <span className={`font-black uppercase tracking-[0.4em] ${isRed ? 'text-red-600' : 'text-zinc-500'} mb-4 ${isSquare ? 'text-base' : isStory ? 'text-[18px]' : 'text-[16px]'}`}>
               EXPERIENCIA BEARDLY
            </span>
            <h1 className={`font-display font-black leading-[0.85] tracking-tighter text-white uppercase drop-shadow-2xl ${isSquare ? 'text-[70px]' : isStory ? 'text-[100px]' : 'text-[90px]'}`}>
               {isCensored ? (
                 <>TU PASIÓN<br/><span className={isRed ? 'text-red-600' : 'text-zinc-300'}>VIP</span></>
               ) : (
                 <>ENCERRONA<br/><span className={isRed ? 'text-red-600' : 'text-zinc-300'}>15/08</span></>
               )}
            </h1>
        </div>

        {/* Center / Icons */}
        <div className="flex flex-col items-center w-full mt-8">
             <div className={`${isStory ? 'p-8' : 'p-10'} border border-red-600/20 bg-black/50 backdrop-blur-md rounded-[2.5rem] w-full flex flex-col gap-5 shadow-[0_30px_60px_rgba(220,38,38,0.15)]`}>
                 <div className="flex flex-col items-center gap-1 border-b border-white/5 pb-4">
                    <span className="text-lg md:text-xl uppercase font-black tracking-[0.3em] text-red-500 mb-1">Formato</span>
                    <span className={`${isStory ? 'text-xl' : 'text-2xl'} font-black uppercase text-white tracking-widest text-center`}>REU BBK DULCERA</span>
                 </div>
                 <div className="flex flex-col items-center gap-2 pt-2">
                    <span className={`${isStory ? 'text-lg' : 'text-base'} font-bold uppercase text-zinc-300 leading-relaxed text-center tracking-widest`}>
                        LUZ TENUE, VIDEOS XXX Y MÚSICA SOSTENIENDO LA VIBRA.
                    </span>
                 </div>
                 <div className={`font-black tracking-[0.5em] bg-black/40 border border-white/5 py-5 px-4 rounded-3xl text-center shadow-inner mt-4 ${isSquare ? 'text-[30px]' : isStory ? 'text-[45px]' : 'text-[40px]'}`}>
                    {isCensored ? "🤫⚡😈" : "🍬⚪👃🍃🟣🔥"}
                 </div>
             </div>
        </div>

        {/* Bottom */}
        <div className="flex flex-col items-center w-full mt-auto pt-10">
            <div className={`flex flex-col items-center justify-center ${isStory ? 'p-8' : 'p-8'} bg-red-700 shadow-[0_30px_70px_rgba(220,38,38,0.3)] rounded-[2rem] w-[90%] max-w-md`}>
                 <span className={`font-black uppercase tracking-[0.2em] text-white leading-none ${isSquare ? 'text-[20px]' : isStory ? 'text-[28px]' : 'text-[26px]'}`}>
                    ENTRE PATAS
                 </span>
                 <div className="h-[2px] w-16 bg-white/30 my-4" />
                 <span className={`font-black uppercase tracking-[0.2em] text-white leading-none ${isSquare ? 'text-[20px]' : isStory ? 'text-[28px]' : 'text-[26px]'}`}>
                    TODOS CONTRA TODOS
                 </span>
            </div>
        </div>

      </div>
    </div>
  );
};

export default FlyerDM1;
