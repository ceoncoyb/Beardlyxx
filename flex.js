import fs from 'fs';
import path from 'path';

const dir = 'components';
const files = fs.readdirSync(dir).filter(f => f.endsWith('.tsx'));

for (const file of files) {
  const filePath = path.join(dir, file);
  let content = fs.readFileSync(filePath, 'utf-8');
  let changed = false;

  console.log(`Checking ${file}...`);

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
    // Note: I changed the output string slightly to make it fit better, or handle newlines in the component code.
    // Also "PUERTA: 🍬 APARTE" is matched literally
    changed = true;
  }
  // Let's do a more robust regex to find the node and replace the text.
  content = content.replace(/>\s*PUERTA:\s*🍬\s*APARTE\s*</g, '>PUERTA: ESTO Y DULCE POR SEPARADO<');
  content = content.replace(/PUERTA:\s*🍬\s*APARTE/g, 'PUERTA: ENTRADA Y DULCE POR SEPARADO');
  
  if (changed) {
    fs.writeFileSync(filePath, content, 'utf-8');
    console.log('Updated ' + file);
  }
}
