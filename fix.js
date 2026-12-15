import fs from 'fs';
import path from 'path';

const files = [
  'components/StoryFlyer.tsx',
  'components/PromoFlyer.tsx',
  'components/MenuPassesFlyer.tsx',
  'components/FlyerPrincipal.tsx'
];

for (const file of files) {
  let code = fs.readFileSync(file, 'utf-8');
  code = code.replace(/ESTO Y DULCE POR SEPARADO/g, 'ENTRADA Y DULCE POR SEPARADO');
  fs.writeFileSync(file, code);
  console.log(`Fixed ${file}`);
}
