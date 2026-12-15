import fs from 'fs';
import path from 'path';

const dir = 'components';
const files = fs.readdirSync(dir).filter(f => f.endsWith('.tsx'));

for (const file of files) {
  const filePath = path.join(dir, file);
  let content = fs.readFileSync(filePath, 'utf-8');
  let changed = false;

  // Remove "SOLO ACTIVOS Y VERSÁTILES"
  if (content.includes('ACTIVOS Y VERSÁTILES')) {
    content = content.replace(/<div className="[^"]*">\s*SOLO ACTIVOS Y VERSÁTILES\s*<\/div>/g, '');
    content = content.replace(/<span className="[^"]*">SOLO ACTIVOS Y VERSÁTILES<\/span>/g, '');
    changed = true;
  }

  // Replace "A COMPARTIR"
  if (content.includes('A COMPARTIR')) {
    content = content.replace(/A COMPARTIR/g, 'CON DULCE INCLUIDO');
    changed = true;
  }
  
  if (content.includes('a compartir')) {
    content = content.replace(/a compartir/g, 'incluido');
    changed = true;
  }

  // Replace "PUERTA: 🍬 APARTE"
  if (content.includes('PUERTA: 🍬 APARTE')) {
    // Some flyers have it in a span like:
    // <span className="text-red-500 font-black tracking-[0.2em] uppercase text-sm md:text-lg shadow-black drop-shadow-md">PUERTA: 🍬 APARTE</span>
    // In PromoFlyer/StoryFlyer it might be whitespace separated. We will replace the inner text directly.
    content = content.replace(/PUERTA:\s*🍬\s*APARTE/g, 'PUERTA: COSTO ENTRADA Y DULCE POR SEPARADO');
    changed = true;
  }
  
  if (changed) {
    fs.writeFileSync(filePath, content, 'utf-8');
    console.log('Updated ' + file);
  }
}
