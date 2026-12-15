import fs from 'fs';

const updatePricesText = (filePath) => {
  let content = fs.readFileSync(filePath, 'utf8');

  // Change Block 1
  content = content.replace("INDIVIDUAL DULCERA", "INDIVIDUAL");
  content = content.replace("S/30", "S/20");
  content = content.replace("ACCESO + 0.5G", "PREVENTA");
  content = content.replace("DULCE CK INC.", "");
  content = content.replace(/<span className="text-\[10px].*?>PREVENTA SÓLO ACCESO: S\/20<\/span>/g, "");

  // Change Block 2
  content = content.replace("PROMO DÚO ⚪", "CON TU PATA");
  content = content.replace("1G DULCE<br/>COMPARTIDO", "(🍃 O ⚪)");

  fs.writeFileSync(filePath, content);
};

updatePricesText('components/FlyerPrincipal.tsx');
updatePricesText('components/StoryFlyer.tsx');
console.log('Prices updated');
