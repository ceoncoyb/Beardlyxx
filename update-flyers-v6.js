import fs from 'fs';

const fixFlyer = (filePath) => {
    let content = fs.readFileSync(filePath, 'utf8');

    // 1. RESTRUCTURE MAIN CONTAINER - Remove absolute from middle content to avoid overlap
    // Old absolute container
    const oldMiddleRegex = /<div className=\{\`absolute z-30 flex flex-col \$\{isSquare \? 'top-\[45%\] left-10 w-\[60%\]' : isStory \? 'top-\[52%\] left-10 right-10 w-auto items-center text-center' : 'top-\[50%\] left-12 w-\[60%\]'\}\`\}>/;
    
    // Replace with a relative flex item in the middle
    content = content.replace(oldMiddleRegex, '<div className={`relative z-30 flex flex-col w-full ${isStory ? \'mt-4 items-center text-center\' : \'mt-[-10%] ml-2 w-[65%]\'}`}>');

    // 2. FIX BUTTON POSITIONING (Make it part of the flow to push it to bottom naturally)
    content = content.replace(
        /<div className="w-full flex justify-center absolute bottom-0 left-0 right-0 z-50 pointer-events-auto p-10">/,
        '<div className="w-full flex justify-center mt-auto pt-10 pb-4 z-50">'
    );

    // 3. PRICING LABELS & VALUES
    // Individual (Regular)
    content = content.replace(
        'INDIVIDUAL</span>',
        'ENTRADA INDIVIDUAL 🟢</span>'
    );
    // Replace S/20 block with clear subtext
    content = content.replace(
        /S\/20<\/span>\s*<div className="flex flex-col ml-4 border-l border-white\/20 pl-4">\s*<span className="text-red-500 font-bold text-xs md:text-sm tracking-widest uppercase">PREVENTA<\/span>\s*<span className="text-white\/40 font-bold text-\[10px\] md:text-xs tracking-widest uppercase">S\/30 LUEGO<\/span>\s*<\/div>/,
        `S/20</span>
                     <div className="flex flex-col ml-4 border-l border-white/30 pl-4">
                        <span className="text-red-500 font-black text-sm md:text-lg tracking-widest uppercase">PREVENTA</span>
                        <span className="text-white font-bold text-xs md:text-sm tracking-widest uppercase opacity-60">S/30 LUEGO</span>
                        <span className="text-white/40 font-bold text-[10px] md:text-xs uppercase mt-1">SÓLO ACCESO</span>
                     </div>`
    );

    // Replace Duo block with DÚO DULCERO logic
    content = content.replace(
        'CON TU PATA</span>',
        'DÚO DULCERO (+ 1G) 👫</span>'
    );
    content = content.replace(
        /S\/25 <span className="text-sm md:text-xl font-sans text-red-600\/80 ml-1">C\/U<\/span><\/span>/,
        'S/35 <span className="text-base md:text-2xl font-sans text-red-600 ml-1">C/U</span></span>'
    );
    content = content.replace(
        /\(🍃 O ⚪\)/,
        '(1G COMPARTIDO 🍃 O ⚪)'
    );

    // Add Individual Dulcero (0.5g)
    // We insert it between Block 1 and Block 2
    const block1Marker = '</div>\n                  \n               </div>'; // This looks unique enough
    const individualDulcero = `
               <div className="flex flex-col">
                  <span className={\`text-red-600 font-black tracking-widest uppercase mb-1 \${isSquare ? 'text-[18px]' : isStory ? 'text-[28px]' : 'text-[22px]'}\`}>INDIVIDUAL DULCERO (+ 0.5G) 💎</span>
                  <div className="flex items-center gap-4 bg-white/10 backdrop-blur-2xl p-4 px-6 rounded-3xl border border-white/20 relative overflow-hidden shadow-2xl">
                     <span className={\`text-white font-display font-black min-w-max \${isSquare ? 'text-[45px]' : isStory ? 'text-[65px]' : 'text-[60px]'} tracking-tighter\`}>S/40</span>
                     <div className="flex flex-col ml-4 border-l border-white/30 pl-4">
                        <span className="text-white font-black text-xs md:text-base tracking-widest uppercase opacity-80">(0.5G 🍃 O ⚪ INC.)</span>
                        <span className="text-red-500 font-bold text-[10px] md:text-xs tracking-widest uppercase mt-1">HASTA 30/04</span>
                     </div>
                  </div>
               </div>
    `;
    
    // Let's find exactly where the Individual block ends
    const individualBlockEnd = 'S\/20<\\/span>[\\s\\S]*?<\\/div>\\s*<\\/div>\\s*<\\/div>';
    const regexEnd = new RegExp(individualBlockEnd);
    content = content.replace(regexEnd, (match) => match + individualDulcero);

    // 4. INCREASE SMALL TEXT SIZES
    content = content.replace(/text-\[10px\]/g, 'text-[14px]');
    content = content.replace(/text-xs/g, 'text-sm');

    // 5. ADD THE "LUEGO / ADICIONALES" NOTE CLEARLY
    const finalNote = `
               <div className="mt-8 flex flex-col gap-2 border-l-4 border-red-600 pl-4 py-2 bg-red-600/10 backdrop-blur-md rounded-r-xl">
                  <span className="text-white font-black text-[14px] md:text-[20px] tracking-[0.1em] uppercase leading-none">
                     SÓLO DULCES (ADICIONALES) O LUEGO DEL 30/04
                  </span>
                  <div className="flex flex-col opacity-80">
                     <span className="text-red-500 font-bold text-[12px] md:text-[16px] tracking-widest uppercase">
                        RECUERDA: RECEPCIÓN COBRA S/10 EXTRAS AL INGRESAR
                     </span>
                     <span className="text-white/60 font-medium text-[10px] md:text-[14px] tracking-widest uppercase mt-1">
                        CONSULTA PRECIOS DE DULCES INDIVIDUALES EN EL DM
                     </span>
                  </div>
               </div>`;

    // Insert note before closing the middle group
    content = content.replace(/<\/div>\s*<\/div>\s*\{\/\* Contact/, finalNote + '\n         </div>\n\n         {/* Contact');

    // 6. FIX TITLES Scale for Story
    // User said they look bad. Let's make them more proportional.
    content = content.replace(
        /isStory \? 'text-\[130px\]' : 'text-\[130px\]'/g,
        'isStory ? \'text-[110px]\' : \'text-[120px]\''
    );

    fs.writeFileSync(filePath, content);
};

fixFlyer('components/FlyerPrincipal.tsx');
fixFlyer('components/StoryFlyer.tsx');
console.log('Flyers updated with corrected pricing, better layout flow, and improved text visibility.');
