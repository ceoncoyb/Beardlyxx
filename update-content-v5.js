import fs from 'fs';

const updateAllFiles = () => {
  // 1. UPDATE MENU DULCES (Correcting prices and reducing redundancy)
  let menuDulces = fs.readFileSync('components/MenuDulcesFlyer.tsx', 'utf8');
  
  // Replace Individual Dulcera (Was 30, now 40)
  menuDulces = menuDulces.replace(
    /INDIVIDUAL PREVENTA 🏷️<\/span>\s*<span className=\{\`text-red-500 font-bold uppercase tracking-widest \$\{isSquare \? 'text-\[14px\]' : 'text-\[16px\]'\}\`\}>1 ingreso \+ 0\.5g CK INC\.<\/span>/,
    'INDIVIDUAL DULCERO 🏷️</span>\n                                <span className={`text-red-500 font-bold uppercase tracking-widest ${isSquare ? \'text-[14px]\' : \'text-[16px]\'}`}>1 ingreso + 0.5g DULCE INC.</span>'
  );
  menuDulces = menuDulces.replace(
    /<span className=\{\`text-white font-display font-black leading-none \$\{isSquare \? 'text-\[50px\]' : 'text-\[70px\]'\}\`\}>S\/20<\/span>/,
    '<span className={`text-white font-display font-black leading-none ${isSquare ? \'text-[50px]\' : \'text-[70px]\'}`}>S/40</span>'
  );
  menuDulces = menuDulces.replace('LUEGO S/30', 'HASTA 30/04');

  // Replace Duo Dulcero (Was 25, now 35)
  menuDulces = menuDulces.replace(
    /<span className=\{\`text-white font-display font-black leading-none \$\{isSquare \? 'text-\[50px\]' : 'text-\[70px\]'\}\`\}>S\/25 <span className="text-xl md:text-3xl font-sans text-red-600\/80">C\/U<\/span><\/span>/,
    '<span className={`text-white font-display font-black leading-none ${isSquare ? \'text-[50px]\' : \'text-[70px]\'}`}>S/35 <span className="text-xl md:text-3xl font-sans text-red-600/80">C/U</span></span>'
  );
  
  // Fix Section Note
  menuDulces = menuDulces.replace(
    /SÓLO DULCES \(ADICIONALES\) O LUEGO DEL 30\/04/g,
    'SÓLO DULCES (ADICIONALES) • PREVENTA'
  );

  fs.writeFileSync('components/MenuDulcesFlyer.tsx', menuDulces);

  // 2. UPDATE MENU PASSES (Correcting prices)
  let menuPasses = fs.readFileSync('components/MenuPassesFlyer.tsx', 'utf8');
  menuPasses = menuPasses.replace(
    /<span className=\{\`text-white font-display leading-none font-black \$\{isSquare \? 'text-\[80px\]' : isStory \? 'text-\[130px\]' : 'text-\[100px\]'\}\`\}>S\/30<\/span>/,
    '<span className={`text-white font-display leading-none font-black ${isSquare ? \'text-[80px]\' : isStory ? \'text-[130px]\' : \'text-[100px]\'}`}>S/40</span>'
  );
  menuPasses = menuPasses.replace(
    /<span className=\{\`text-white font-display leading-none font-black \$\{isSquare \? 'text-\[70px\]' : isStory \? 'text-\[110px\]' : 'text-\[90px\]'\}\`\}>S\/25 <span className="text-xl md:text-3xl font-sans text-red-600\/80">C\/U<\/span><\/span>/,
    '<span className={`text-white font-display leading-none font-black ${isSquare ? \'text-[70px]\' : isStory ? \'text-[110px]\' : \'text-[90px]\'}`}>S/35 <span className="text-xl md:text-3xl font-sans text-red-600/80">C/U</span></span>'
  );
  fs.writeFileSync('components/MenuPassesFlyer.tsx', menuPasses);

  // 3. UPDATE ROADMAP (New Schedule)
  let roadmap = fs.readFileSync('components/Roadmap.tsx', 'utf8');
  roadmap = roadmap.replace(
    /\{ id: 1, date: '25\/04 - 27\/04', type: 'Intriga', action: 'Update Perfil & Pin Message', canal: 'Grupos \/ Telegram', status: 'Awareness', completed: false \},/,
    "{ id: 1, date: '25/04 - 27/04', type: 'Intriga', action: 'Update Perfil & Pin Message', canal: 'Grupos / Telegram', status: 'Awareness', completed: true },"
  );
  roadmap = roadmap.replace(
    /\{ id: 2, date: '28\/04 - 30\/04', type: 'Preventa', action: 'Flyer Principal & Cartas', canal: 'WhatsApp Status', status: 'Conversion', completed: false \},/,
    "{ id: 2, date: '28/04 - 30/04', type: 'Fuego Preventa', action: 'Flyer Principal (Miguel) & Menu Dulcero', canal: 'WhatsApp Status / X', status: 'High Conv.', completed: false },"
  );
  fs.writeFileSync('components/Roadmap.tsx', roadmap);

  console.log('Prices and Roadmap updated successfully.');
};

updateAllFiles();
