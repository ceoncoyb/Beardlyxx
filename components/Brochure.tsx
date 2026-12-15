import React from 'react';

import LOGO_URL from '../src/assets/images/logo_beardly.png';

const Brochure: React.FC<{isCensored?: boolean}> = ({ isCensored }) => {
  return (
    <div className="w-full bg-[#0a0a0a] text-white font-sans p-6 md:p-12 max-w-[800px] mx-auto shadow-2xl overflow-y-auto h-full relative">
      <div className="absolute inset-0 bg-[url('https://i.ibb.co/r7X0vV3S/beardly-hero.png')] bg-cover bg-center opacity-10 pointer-events-none filter grayscale" />
      {!isCensored && <div className="absolute inset-0 bg-gradient-to-b from-[#0a0a0a]/50 via-[#0a0a0a]/90 to-[#0a0a0a] pointer-events-none" />}
      
      <div className="relative z-10 w-full">
        {/* Header */}
        <div className="flex flex-col items-center justify-center border-b border-white/10 pb-10 mb-12 mt-4 text-center">
          <img crossOrigin="anonymous" src={LOGO_URL} alt="Logo" className="w-[200px] filter brightness-0 invert mb-6" />
          <h1 className="text-[#CC2222] font-black tracking-[0.3em] uppercase text-base mb-2">EXPERIENCIA PRIVADA</h1>
          <h2 className="text-4xl md:text-6xl font-black uppercase tracking-tighter leading-none">MACHO HOTEL: BBK BEAR & AFTER DULCERO</h2>
          <div className="mt-6 flex items-center gap-4 text-zinc-400 font-bold tracking-widest text-lg">
             <span>15 AGOSTO</span>
             <span>•</span>
             <span>7PM – 7AM <span className="text-red-500 font-black">(12 HORAS)</span></span>
             <span>•</span>
             <span>LIMA NORTE</span>
          </div>
        </div>

        {/* Concept */}
        <section className="mb-16">
          <div className="text-center max-w-2xl mx-auto">
             <p className="text-xl md:text-2xl leading-relaxed text-zinc-300 font-light italic">
               "No es una reu masiva.<br/>Es un espacio reservado en hotel de MegaPlaza, ambiente cerrado, privado y discreto.<br/>Es entre patas y todos contra todos."
             </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12">
             <div className="bg-[#111] p-6 rounded-2xl border border-zinc-800 text-center hover:border-red-900 transition-colors">
                <div className="w-12 h-12 bg-red-900/20 rounded-full flex items-center justify-center mx-auto mb-4">
                   <span className="text-2xl">🧔🏻</span>
                </div>
                <h3 className="text-white font-black uppercase tracking-widest text-base mb-2">FILTRO BEARDLY</h3>
                <p className="text-zinc-300 text-base md:text-lg font-bold drop-shadow-md leading-relaxed">Osos, lobos, nutrias, gym velludos y gorditos formados. Activos y versátiles participativos.</p>
             </div>
             
             <div className="bg-[#111] p-6 rounded-2xl border border-zinc-800 text-center hover:border-red-900 transition-colors">
                <div className="w-12 h-12 bg-red-900/20 rounded-full flex items-center justify-center mx-auto mb-4">
                   <span className="text-2xl">🎧</span>
                </div>
                <h3 className="text-white font-black uppercase tracking-widest text-base mb-2">LA VIBRA / OUTFIT</h3>
                <p className="text-zinc-300 text-base md:text-lg font-bold drop-shadow-md leading-relaxed">Luz tenue, videos XXX y música sosteniendo la atmósfera. <span className="text-zinc-300 font-bold">Outfit libre: al desnudo, con bóxer o suspensor.</span> Cero complicaciones.</p>
             </div>
             
             <div className="bg-[#111] p-6 rounded-2xl border border-zinc-800 text-center hover:border-red-900 transition-colors">
                <div className="w-12 h-12 bg-red-900/20 rounded-full flex items-center justify-center mx-auto mb-4">
                   <span className="text-2xl">🔒</span>
                </div>
                <h3 className="text-white font-black uppercase tracking-widest text-base mb-2">ABSOLUTA DISCRECIÓN</h3>
                <p className="text-zinc-300 text-base md:text-lg font-bold drop-shadow-md leading-relaxed">Sin fotos, sin grabaciones. Privacidad garantizada. La ubicación final se revela el mismo día.</p>
             </div>
          </div>
        </section>

        {/* Pricing Matrix */}
        <section className="mb-16">
          <h2 className="text-center text-white font-black uppercase tracking-[0.3em] text-xl mb-8">ACCESOS</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 relative">
            {/* Pase Básico */}
            <div className="bg-[#111]/80 backdrop-blur-sm p-8 rounded-2xl border border-zinc-700 relative overflow-hidden">
               <div className="absolute top-0 right-0 bg-zinc-800 text-zinc-300 text-base md:text-lg font-black uppercase tracking-widest px-3 py-1">SOLO ACCESO</div>
               <h3 className="text-2xl font-black uppercase tracking-tight text-white mb-6">PASE BÁSICO</h3>
               
               <div className="space-y-4 mb-8">
                  <div className="flex justify-between items-center border-b border-zinc-800 pb-2">
                     <span className="text-red-400 text-lg font-black uppercase tracking-widest">Preventa <span className="opacity-80 text-lg md:text-xl ml-1">(hasta 12/08)</span></span>
                     <span className="text-white font-black text-xl">S/30</span>
                  </div>
                  <div className="flex justify-between items-center">
                     <span className="text-zinc-500 text-base font-bold drop-shadow-md uppercase tracking-widest">Puerta <span className="opacity-90 text-base font-bold drop-shadow-md md:text-base ml-1">(15/08)</span></span>
                     <span className="text-white font-black text-xl">S/37</span>
                  </div>
               </div>
               <div className="text-center text-zinc-300 text-base md:text-lg font-bold drop-shadow-md font-bold uppercase tracking-widest italic">Personal e intransferible</div>
            </div>

            
            {/* VIP Pink */}
            <div className="bg-[#cc2288]/10 backdrop-blur-sm p-8 rounded-2xl border border-[#cc2288]/40 relative overflow-hidden mb-6">
               <div className="absolute top-0 right-0 bg-[#cc2288] text-white text-base md:text-lg font-black uppercase tracking-widest px-3 py-1">NUEVO</div>
               <h3 className="text-2xl font-black uppercase tracking-tight text-[#ff4db8] mb-1">VIP PINK <span className="opacity-50 text-xl">🩷</span></h3>
               <p className="text-zinc-400 text-[11px] font-bold uppercase tracking-widest mb-5">Incluye entrada + Tusi (0.5g Indiv / 1g Dúo)</p>
               
               <div className="space-y-4 mb-4">
                  <div className="flex justify-between items-center border-b border-[#cc2288]/30 pb-2">
                     <span className="text-zinc-300 text-base font-bold drop-shadow-md uppercase tracking-widest">Preventa Indiv</span>
                     <span className="text-white font-black text-xl">S/48</span>
                  </div>
                  <div className="flex justify-between items-center pb-2">
                     <span className="text-zinc-300 text-base font-bold drop-shadow-md uppercase tracking-widest">Preventa Dúo c/u</span>
                     <span className="text-white font-black text-xl">S/40</span>
                  </div>
               </div>
            </div>

            {/* Dúo Dulcero */}
            <div className="bg-[#CC2222]/10 backdrop-blur-sm p-8 rounded-2xl border border-[#CC2222]/40 relative overflow-hidden">
               <div className="absolute top-0 right-0 bg-[#CC2222] text-white text-base md:text-lg font-black uppercase tracking-widest px-3 py-1">RECOMENDADO</div>
               <h3 className="text-2xl font-black uppercase tracking-tight text-[#e33232] mb-1">DÚO DULCERO</h3>
               <p className="text-zinc-400 text-[11px] font-bold uppercase tracking-widest mb-5">Incluye dulces incluido (🤍/🌿)</p>
               
               <div className="space-y-4 mb-8">
                  <div className="flex justify-between items-center border-b border-red-900/30 pb-2">
                     <span className="text-white text-lg font-black uppercase tracking-widest">Preventa c/u (hasta 12/08)</span>
                     <span className="text-white font-black text-xl">S/27.50</span>
                  </div>
                  <div className="flex justify-between items-center">
                     <span className="text-zinc-500 text-base font-bold drop-shadow-md uppercase tracking-widest">Puerta</span>
                     <span className="text-[#FF4444] font-black text-lg md:text-xl drop-shadow-md uppercase tracking-widest">🍬 x separado</span>
                  </div>
               </div>
               <div className="text-center text-[#e33232] text-lg md:text-xl font-bold uppercase tracking-widest italic flex items-center justify-center gap-2">
                  <span>🔒</span> DULCES BAJO PREVIA RESERVA
               </div>
            </div>
          </div>
          <div className="mt-6 text-center">
             <p className="text-zinc-300 text-base md:text-lg font-bold drop-shadow-md font-medium uppercase tracking-widest">En recepción del hotel se abona S/10 al momento de llegar.</p>
          </div>
        </section>

        {/* Footer / CTA */}
        <div className="border-t border-zinc-800 pt-10 text-center">
           <h3 className="text-white font-black uppercase tracking-[0.4em] text-lg mb-6">ASEGURA TU INGRESO</h3>
           <a href="https://t.me/beardlyreux" target="_blank" rel="noopener noreferrer" className="inline-block bg-[#CC2222] hover:bg-[#e33232] text-white py-4 px-10 rounded-xl font-black uppercase tracking-widest transition-all shadow-[0_0_30px_rgba(200,30,30,0.2)]">
              RESERVAS TELEGRAM: <span className="font-black ml-2 text-[1.2em]">@BEARDLYREUX</span>
           </a>
        </div>
        
        <div className="mt-12 text-center text-zinc-700 font-bold text-lg md:text-xl uppercase tracking-[0.3em]">
           BEARDLY EDITION © 2026 • LIMA, PERÚ
        </div>
      </div>
    </div>
  );
};

export default Brochure;
