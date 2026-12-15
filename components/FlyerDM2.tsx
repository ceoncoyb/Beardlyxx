import React from 'react';

interface Props {
  bgImage: string;
  isCensored?: boolean;
  layoutSize?: 'FEED' | 'STORY' | 'SQUARE';
  overlayStyle?: 'NONE' | 'RED' | 'DARK';
}

const FlyerDM2: React.FC<Props> = ({ bgImage, isCensored, layoutSize = 'SQUARE', overlayStyle = 'RED' }) => {
  const isSquare = layoutSize === 'SQUARE';
  const isStory = layoutSize === 'STORY';
  const isRed = overlayStyle === 'RED';

  return (
    <div className="w-full h-full relative overflow-hidden bg-zinc-950 text-white font-sans flex items-center justify-center">
      
      {/* Very clean and minimal background for the payment step */}
      <div className={`absolute inset-x-0 top-0 h-1/2 bg-gradient-to-b ${isRed ? 'from-red-900/20' : 'from-white/10'} to-transparent`} />
      <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'radial-gradient(#fff 1px, transparent 1px)', backgroundSize: '40px 40px' }} />

      <div className={`relative z-10 w-full h-full flex flex-col justify-between ${isSquare ? 'py-16 px-12' : isStory ? 'py-32 px-14' : 'py-24 px-16'} max-w-4xl mx-auto`}>
        
        {/* Header */}
        <div className="flex flex-col items-center text-center">
           <span className="text-red-500 font-black tracking-[0.4em] mb-2 text-lg md:text-xl uppercase italic opacity-80">FASE FINAL</span>
           <h1 className={`font-display font-black uppercase text-white tracking-tighter leading-[0.9] ${isSquare ? 'text-[65px]' : isStory ? 'text-[90px]' : 'text-[80px]'}`}>
             ASEGURA TU <span className={isRed ? "text-red-500 block" : "text-gray-300 block"}>CUPO</span>
           </h1>
           <div className={`w-32 h-2 ${isRed ? 'bg-red-600 shadow-[0_0_20px_rgba(220,38,38,0.5)]' : 'bg-gray-400'} mt-4 ${isStory ? 'mb-10' : 'mb-8'}`} />
        </div>

        {/* Payment Main Action Grid */}
        <div className="flex flex-col w-full justify-center gap-6 mt-auto mb-auto">
           
           {/* Steps */}
           <div className="bg-black/80 backdrop-blur-md border border-red-900/40 rounded-[2.5rem] p-8 md:p-10 flex flex-col gap-6 md:gap-8 shadow-2xl relative overflow-hidden group">
              {!isCensored && <div className="absolute inset-0 bg-red-600/5 opacity-0 group-hover:opacity-100 transition-opacity" />}
              
              <div className="flex items-center gap-6 relative z-10">
                 <div className={`flex items-center justify-center ${isRed ? 'bg-red-600' : 'bg-gray-300 text-black'} text-white font-black rounded-2xl shrink-0 ${isSquare ? 'w-16 h-16 text-3xl' : 'w-20 h-20 text-4xl'} transform -rotate-3`}>1</div>
                 <div className="flex flex-col">
                    <span className={`font-black uppercase tracking-widest text-red-500/80 mb-1 ${isSquare ? 'text-lg md:text-xl' : 'text-base'}`}>YAPE / PLIN (A: CÉSAR O.)</span>
                    <span className={`font-sans font-black tracking-tight text-white ${isSquare ? 'text-[45px]' : 'text-[54px]'}`}>904 265 831</span>
                 </div>
              </div>

              <div className="h-[1px] w-full bg-white/10" />

              <div className="flex items-center gap-6 relative z-10">
                 <div className={`flex items-center justify-center bg-white/5 border border-white/10 text-white/50 font-black rounded-2xl shrink-0 ${isSquare ? 'w-16 h-16 text-3xl' : 'w-20 h-20 text-4xl'} transform rotate-3`}>2</div>
                 <span className={`font-black uppercase tracking-widest text-white leading-tight ${isSquare ? 'text-[20px]' : 'text-[26px]'}`}>ENVÍA CAPTURA<br/><span className="text-zinc-500 text-lg xl:text-base mt-2 block">AL INTERNO</span></span>
              </div>
           </div>

           {/* Pricing Info */}
           <div className={`flex ${isSquare ? 'flex-row items-center justify-between gap-4' : 'flex-col gap-4'} w-full`}>
              
              <div className="flex-1 bg-gradient-to-br from-zinc-950 to-black border border-white/10 p-5 md:p-6 rounded-3xl flex flex-col items-center justify-center text-center">
                  <span className={`font-black uppercase tracking-widest text-white/40 mb-1 ${isSquare ? 'text-lg md:text-xl' : 'text-base'}`}>INDIVIDUAL</span>
                  <span className={`font-display font-black text-white ${isSquare ? 'text-[45px]' : 'text-[60px]'}`}>S/30</span>
                  <span className={`font-bold uppercase ${isRed ? 'text-red-500' : 'text-gray-300'} mt-1 ${isSquare ? 'text-lg md:text-xl' : 'text-lg md:text-xl'}`}>PREVENTA</span>
                  <span className={`font-bold text-white/40 uppercase mt-1 ${isSquare ? 'text-lg' : 'text-lg md:text-xl'}`}>HASTA 14/08</span>
              </div>

              <div className={`flex-1 bg-gradient-to-br from-zinc-950 to-black border ${isRed ? 'border-red-500/40' : 'border-gray-500/40'} p-5 md:p-6 rounded-3xl flex flex-col items-center justify-center text-center relative overflow-hidden`}>
                  <div className={`absolute top-0 right-0 ${isRed ? 'bg-red-600 text-white' : 'bg-gray-300 text-black'} text-lg md:text-xl md:text-base md:text-lg font-black px-4 py-1.5 rounded-bl-[1.5rem] uppercase`}>DÚO</div>
                  <span className={`font-black uppercase tracking-widest text-white/40 mb-1 ${isSquare ? 'text-lg md:text-xl' : 'text-base'}`}>CON TU PATA</span>
                  <span className={`font-display font-black text-white leading-none mb-1 ${isSquare ? 'text-[45px]' : 'text-[60px]'}`}>S/27.50 <span className={`text-xl md:text-2xl font-sans ${isRed ? 'text-red-500' : 'text-gray-300'}`}>C/U</span></span>
                  {!isCensored && <span className={`font-bold uppercase text-white/60 mt-1 tracking-widest ${isSquare ? 'text-lg md:text-xl' : 'text-base'}`}>🍃 O ⚪ INCLUIDO</span>}
              </div>

           </div>
        </div>

        {/* Footer Warning */}
        <div className="mt-6 flex justify-center w-full">
            <div className={`${isRed ? 'bg-red-950/40 border-red-900/50 text-red-500' : 'bg-zinc-800 border-zinc-600 text-gray-300'} border py-3 px-8 rounded-full inline-flex items-center justify-center text-center backdrop-blur-sm max-w-max mx-auto shadow-xl`}>
                <span className={`font-bold tracking-widest uppercase ${isSquare ? 'text-lg md:text-xl' : 'text-base'}`}>
                   COVER RECEPCIÓN HOTEL: S/10 / INDIVIDUAL
                </span>
            </div>
        </div>

      </div>
    </div>
  );
};

export default FlyerDM2;
