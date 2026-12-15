import React from 'react';

interface Props {
  bgImage: string;
  isCensored?: boolean;
  layoutSize?: 'FEED' | 'STORY' | 'SQUARE';
  overlayStyle?: 'NONE' | 'RED' | 'DARK';
}

const FlyerDM3: React.FC<Props> = ({ bgImage, isCensored, layoutSize = 'SQUARE', overlayStyle = 'RED' }) => {
  const isSquare = layoutSize === 'SQUARE';
  const isStory = layoutSize === 'STORY';
  const isRed = overlayStyle === 'RED';

  return (
    <div className="w-full h-full relative overflow-hidden bg-black text-white font-sans flex items-center justify-center">
      
      {/* Background with success feeling */}
      <div className="absolute inset-0 bg-black">
        <img crossOrigin="anonymous" 
          src={bgImage} 
          alt="Room" 
          className={`${isCensored ? 'absolute inset-0 w-full h-full object-cover object-center' : `bsolute inset-0 w-full h-full object-cover grayscale ${isRed ? 'opacity-30' : 'opacity-20 grayscale'}`}`} 
        />
        {/* Subtle green/dark tint for confirmation */}
        <div className={`absolute inset-0 bg-gradient-to-t ${isRed ? 'from-green-950/90' : 'from-zinc-900/90'} via-black/80 to-black/60`} />
      </div>

      <div className="relative z-10 flex flex-col items-center justify-center w-full h-full p-12 text-center gap-12 max-w-4xl mx-auto">
        
        {/* Top Header / Success */}
        <div className="flex flex-col items-center">
            <div className={`flex items-center justify-center ${isRed ? 'bg-green-600/20 text-green-500 border-green-500/30 shadow-[0_0_50px_rgba(34,197,94,0.2)]' : 'bg-white/10 text-white border-white/30 shadow-[0_0_50px_rgba(255,255,255,0.1)]'} rounded-full mb-8 border ${isSquare ? 'w-24 h-24' : isStory ? 'w-32 h-32' : 'w-28 h-28'}`}>
                {/* SVG Checkmark */}
                <svg className={isSquare ? 'w-12 h-12' : 'w-16 h-16'} fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" /></svg>
            </div>
            
            <h1 className={`font-display font-black leading-none tracking-tighter text-white drop-shadow-2xl ${isSquare ? 'text-[65px]' : isStory ? 'text-[100px]' : 'text-[85px]'}`}>
               YA ESTÁS<br/><span className={isRed ? 'text-green-500' : 'text-gray-300'}>DENTRO</span>
            </h1>
        </div>

        {/* Info Block */}
        <div className="flex flex-col items-center bg-zinc-900/80 border border-zinc-700/50 rounded-3xl p-8 w-full max-w-sm" style={{ boxShadow: '0 20px 40px rgba(0,0,0,0.5)' }}>
             <span className={`font-black uppercase tracking-[0.2em] text-white/50 mb-2 ${isSquare ? 'text-base' : 'text-[18px]'}`}>
                LISTA OFICIAL
             </span>
             <h2 className={`font-black uppercase tracking-tight text-white ${isSquare ? 'text-[28px]' : 'text-[36px]'}`}>
                {isCensored ? "HOTEL ENCUENTRO" : "MACHO HOTEL"}
             </h2>
             <div className="w-12 h-1 bg-white/20 my-6" />
             <span className={`font-display font-black text-white ${isSquare ? 'text-[45px]' : 'text-[60px]'}`}>
                SÁB. 15/08
             </span>
             <span className={`font-bold uppercase tracking-widest ${isRed ? 'text-green-500' : 'text-gray-300'} mt-2 ${isSquare ? 'text-[18px]' : 'text-[24px]'}`}>
                7:00 PM
             </span>
        </div>

        {/* Final Instructions */}
        <div className="flex flex-col items-center gap-2 text-center w-full max-w-md">
            <span className={`font-bold uppercase tracking-widest text-white/80 ${isSquare ? 'text-lg md:text-xl' : 'text-[16px]'}`}>
               TE AGREGAMOS AL GRUPO PRIVADO 6 HRS ANTES
            </span>
            <span className={`font-black uppercase tracking-wider ${isRed ? 'text-green-500/80' : 'text-gray-400'} ${isSquare ? 'text-lg md:text-xl' : 'text-base'}`}>
               UBICACIÓN Y MAPS SE ENVÍAN POR AHÍ
            </span>
            <div className="mt-8 border border-white/20 bg-white/5 text-white/60 uppercase tracking-[0.2em] font-bold py-3 px-8 rounded-full text-lg md:text-xl">
               ¡NOS VEMOS!
            </div>
        </div>

      </div>
    </div>
  );
};

export default FlyerDM3;
