import fs from 'fs';

const files = [
  'components/StoryFlyer.tsx',
  'components/PromoFlyer.tsx',
  'components/MenuPassesFlyer.tsx',
  'components/FlyerPrincipal.tsx'
];

for (const file of files) {
  let content = fs.readFileSync(file, 'utf-8');

  // Simplify the DÚO DULCERO explanations
  content = content.replace(/CON DULCE INCLUIDO/g, '(INCLUYE DULCES)');
  
  // Make "DÚO DULCERO ⚪🌿" slightly shorter contextually -> "DÚO DULCERO"
  // Actually, the emojies are fine, let's keep them.

  // Simplify Puerta
  content = content.replace(/PUERTA: ENTRADA Y<br\/>DULCE SEPARADOS/g, 'PUERTA:<br/>ENTRADA Y DULCE<br/>POR SEPARADO');
  content = content.replace(/PUERTA: ENTRADA Y DULCE POR SEPARADO/g, 'PUERTA: ENTRADA Y DULCE POR SEPARADO');

  // Let's adjust sizes proportionally
  if (file === 'components/FlyerPrincipal.tsx') {
    content = content.replace(/text-\[80px\] md:text-\[110px\]/g, 'text-[100px] md:text-[130px]');
    // Subtitles sizing down just a touch so prices pop out more
    content = content.replace(/text-2xl md:text-3xl lg:text-4xl/g, 'text-xl md:text-2xl');
    content = content.replace(/text-2xl md:text-3xl/g, 'text-xl md:text-2xl');
    content = content.replace(/text-xl md:text-2xl/g, 'text-lg md:text-xl'); // for others
    
    // For specific ones:
    content = content.replace(/text-\[\#FFCF00\] font-black uppercase text-xl md:text-2xl lg:text-3xl/g, 'text-[#FFCF00] font-black uppercase text-lg md:text-xl');
    content = content.replace(/text-[#FFCF00] font-black uppercase text-lg md:text-xl md:text-2xl lg:text-3xl/g, 'text-[#FFCF00] font-black uppercase text-lg md:text-xl');
    content = content.replace(/text-\[\#FFCF00\] font-black uppercase text-xl md:text-2xl/g, 'text-[#FFCF00] font-black uppercase text-lg md:text-xl');

    content = content.replace(/text-[#FF3333] font-black tracking-\[0\.2em\] uppercase text-3xl md:text-4xl/g, 'text-[#FF3333] font-black tracking-[0.2em] uppercase text-2xl md:text-3xl');
    content = content.replace(/text-red-500 font-black tracking-\[0\.1em\] uppercase text-2xl md:text-3xl/g, 'text-red-500 font-black tracking-[0.1em] uppercase text-xl md:text-2xl');
  } else if (file === 'components/MenuPassesFlyer.tsx') {
    content = content.replace(/text-\[90px\] md:text-\[120px\]/g, 'text-[100px] md:text-[130px]');
    // Scale subtitles down
    content = content.replace(/text-2xl md:text-3xl/g, 'text-xl md:text-2xl');
    content = content.replace(/text-3xl md:text-4xl/g, 'text-xl md:text-2xl');
    content = content.replace(/text-\[\#FF3333\] font-black tracking-\[0\.2em\] uppercase text-xl md:text-2xl md:text-3xl/g, 'text-[#FF3333] font-black tracking-[0.2em] uppercase text-xl md:text-2xl');
    content = content.replace(/text-red-500 font-black tracking-\[0\.1em\] uppercase text-xl md:text-2xl md:text-3xl/g, 'text-red-500 font-black tracking-[0.1em] uppercase text-lg md:text-xl');
  }

  // General title sizes
  content = content.replace(/(PREVENTA|DÚO DULCERO ⚪🌿)<\/span>/g, '$1</span>');
  
  fs.writeFileSync(file, content, 'utf-8');
}
