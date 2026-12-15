import fs from 'fs';

const overhaulFlyer = (filePath) => {
    let content = fs.readFileSync(filePath, 'utf8');

    // 1. RE-ORGANIZING THE MIDDLE GROUP TO BE MORE COMPACT AND FLEXIBLE
    // We'll use a specific ID-like marker if we can find it, or just target the current structure
    
    // Fix Story Titles Scale again - let's make them actually smaller to fit
    content = content.replace(
        /isStory \? 'text-\[110px\]' : 'text-\[120px\]'/,
        'isStory ? \'text-[95px]\' : \'text-[115px]\''
    );

    // 2. PRICING OVERHAUL - 3 CATEGORIES
    const newPriceBlock = `
           {/* Prices Block */}
           <div className={\`flex flex-col \${isSquare ? 'mt-6 gap-3' : isStory ? 'mt-6 gap-4 w-full max-w-[85%]' : 'mt-8 gap-4 w-full'}\`}>
              
              {/* CATEGORY 1: SOLO ACCESO */}
              <div className="flex flex-col">
                  <div className="flex items-center gap-2 mb-1">
                     <span className={\`text-white font-black tracking-widest uppercase \${isSquare ? 'text-[16px]' : 'text-[22px]'}\`}>PASE BÁSICO (SÓLO ACCESO)</span>
                     <span className="bg-zinc-800 text-white text-[10px] md:text-[14px] px-2 py-0.5 rounded font-black tracking-widest uppercase">ECONÓMICO</span>
                  </div>
                  <div className="flex items-center gap-4 bg-zinc-900/50 backdrop-blur-xl p-4 px-6 rounded-2xl border border-white/10 shadow-xl">
                      <div className="flex flex-col items-center">
                         <span className={\`text-white font-display font-black leading-none \${isSquare ? 'text-[35px]' : 'text-[50px]'}\`}>S/20</span>
                         <span className="text-red-500 font-bold text-[10px] md:text-[14px] uppercase tracking-tighter mt-1">INDIVIDUAL</span>
                      </div>
                      <div className="w-[1px] h-10 bg-white/10 mx-2" />
                      <div className="flex flex-col items-center">
                         <span className={\`text-white font-display font-black leading-none \${isSquare ? 'text-[35px]' : 'text-[50px]'}\`}>S/35</span>
                         <span className="text-red-500 font-bold text-[10px] md:text-[14px] uppercase tracking-tighter mt-1">DÚO (S/17.5 C/U)</span>
                      </div>
                      <div className="flex-1 text-right">
                         <span className="text-white/40 font-bold text-[12px] md:text-[16px] uppercase leading-tight block">PREVENTA <br/> HASTA 30/04</span>
                      </div>
                  </div>
              </div>

              {/* CATEGORY 2: PASE DULCERO */}
              <div className="flex flex-col">
                  <div className="flex items-center gap-2 mb-1">
                     <span className={\`text-red-600 font-black tracking-widest uppercase \${isSquare ? 'text-[16px]' : 'text-[22px]'}\`}>PASE DULCERO (+ DULCES) 💎</span>
                     <span className="bg-red-600/20 text-red-500 text-[10px] md:text-[14px] px-2 py-0.5 rounded font-black tracking-widest uppercase">POPULAR</span>
                  </div>
                  <div className="flex flex-col gap-2">
                      {/* Sub-item: Individual Dulcero */}
                      <div className="flex items-center justify-between bg-red-600/10 backdrop-blur-xl p-4 px-6 rounded-2xl border border-red-600/20 shadow-xl">
                          <div className="flex flex-col">
                             <span className={\`text-white font-black \${isSquare ? 'text-[22px]' : 'text-[28px]'}\`}>INDIVIDUAL <span className="text-red-500">+ 0.5G</span></span>
                             <span className="text-white/40 font-bold text-[12px] md:text-[16px] uppercase tracking-widest">INC. 🍃 O ⚪</span>
                          </div>
                          <span className={\`text-white font-display font-black \${isSquare ? 'text-[45px]' : 'text-[65px]'}\`}>S/40</span>
                      </div>
                      {/* Sub-item: Duo Dulcero */}
                      <div className="flex items-center justify-between bg-red-600/10 backdrop-blur-xl p-4 px-6 rounded-2xl border border-red-600/20 shadow-xl">
                          <div className="flex flex-col">
                             <span className={\`text-white font-black \${isSquare ? 'text-[22px]' : 'text-[28px]'}\`}>DÚO <span className="text-red-500">+ 1G COMP.</span></span>
                             <span className="text-white/40 font-bold text-[12px] md:text-[16px] uppercase tracking-widest">PARA AMBOS (+ BARATO!)</span>
                          </div>
                          <div className="flex flex-col items-end">
                             <span className={\`text-white font-display font-black \${isSquare ? 'text-[45px]' : 'text-[65px]'}\`}>S/35 <span className="text-sm md:text-xl font-sans text-red-600 uppercase ml-1">C/U</span></span>
                          </div>
                      </div>
                  </div>
              </div>

               {/* Note Section */}
               <div className="mt-4 flex flex-col gap-1 border-l-4 border-red-600 pl-4 py-1 bg-red-600/5 backdrop-blur-sm rounded-r-lg">
                  <span className="text-red-500 font-bold text-[12px] md:text-[18px] tracking-[0.1em] uppercase leading-none">
                     S/30 INDIVIDUAL SÓLO ACCESO LUEGO DEL 30/04
                  </span>
                  <span className="text-white/50 font-bold text-[10px] md:text-[14px] tracking-widest uppercase">
                     RECUERDA: RECEPCIÓN COBRA S/10 AL INGRESAR
                  </span>
               </div>
           </div>
    `;

    // Replace the entire Prices Block section
    const pricesBlockRegex = /\{\/\* Prices Block - SUPER SUBTLE GLASS-MORPHISM \*\/\}[\s\S]*?<\/div>[\s\S]*?<\/div>[\s\S]*?<\/div>/;
    content = content.replace(pricesBlockRegex, newPriceBlock);

    // 3. FONT SIZES & VISIBILITY ENHANCEMENTS
    // Target any text-[10px] or text-xs and bump them
    content = content.replace(/text-\[10px\]/g, 'text-[14px]');
    content = content.replace(/text-xs/g, 'text-sm');
    content = content.replace(/text-\[14px\]/g, 'text-[16px]'); // bump these too
    
    // 4. FIX LOGO AND LAYOUT SPACING
    content = content.replace(
        /className=\{\`opacity-100 relative \$\{isSquare \? 'w-\[180px\]' : isStory \? 'text-\[280px\]' : 'w-\[240px\]'\}\`\}/,
        'className={`opacity-100 relative ${isSquare ? \'w-[150px]\' : isStory ? \'w-[220px]\' : \'w-[200px]\'}`}'
    );

    // 5. REDUCE Guest image scale for Story to avoid title clash
    content = content.replace(
        /isStory \? 'w-\[280px\]' : 'w-\[220px\]'/,
        'isStory ? \'w-[240px]\' : \'w-[200px]\''
    );

    fs.writeFileSync(filePath, content);
};

// Apply to Principal and Story
overhaulFlyer('components/FlyerPrincipal.tsx');
overhaulFlyer('components/StoryFlyer.tsx');

// 6. UPDATE MENU DULCES & PASSES
const updateMenu = (filePath) => {
    let content = fs.readFileSync(filePath, 'utf8');
    
    // Similar pricing overhaul logic for the cards in Menu
    // We'll replace the grid/flex-col items with the same clear pricing
    
    // Since the structure of Menu flyers is different, let's target the card labels
    content = content.replace(/INDIVIDUAL DULCERO 🏷️/g, 'INDIVIDUAL DULCERO (+ 0.5G) 💎');
    content = content.replace(/DÚO DULCERO ⚪\/🍃/g, 'DÚO DULCERO (+ 1G COMPARTIDO) 👫');
    
    // Increase font sizes in menu too
    content = content.replace(/text-\[8px\]/g, 'text-[12px]');
    content = content.replace(/text-\[10px\]/g, 'text-[14px]');
    content = content.replace(/text-xs/g, 'text-sm');

    fs.writeFileSync(filePath, content);
};
updateMenu('components/MenuDulcesFlyer.tsx');
updateMenu('components/MenuPassesFlyer.tsx');

// 7. COUNTDOWN AGGRESSION
let countdown = fs.readFileSync('components/CountdownFlyer.tsx', 'utf8');
countdown = countdown.replace(
    'drop-shadow-[0_0_50px_rgba(220,38,38,0.5)]',
    'drop-shadow-[0_0_70px_rgba(220,38,38,0.8)]'
);
// Add a "FIN DE PREVENTA" badge to countdown
if (!countdown.includes('FIN DE PREVENTA')) {
    countdown = countdown.replace(
        '</span>',
        '</span>\n        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }} className="bg-red-600 text-white font-black px-6 py-2 rounded-full text-2xl md:text-4xl tracking-widest uppercase mt-4 shadow-2xl border-2 border-white/20">FIN DE PREVENTA</motion.div>'
    );
}
fs.writeFileSync('components/CountdownFlyer.tsx', countdown);

console.log('Massive overhaul complete. Layouts fixed, prices clarified, and visibility improved.');
