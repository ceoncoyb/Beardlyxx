import fs from 'fs';

function replaceInFile(file, regex, replacement) {
  let content = fs.readFileSync(file, 'utf8');
  content = content.replace(regex, replacement);
  fs.writeFileSync(file, content, 'utf8');
}

replaceInFile('components/Seq1Apertura.tsx', /text-3xl md:text-5xl/g, 'text-5xl md:text-7xl');
replaceInFile('components/Seq1Apertura.tsx', /text-2xl md:text-4xl/g, 'text-4xl md:text-6xl');

replaceInFile('components/Seq2Escasez.tsx', /text-3xl md:text-5xl/g, 'text-5xl md:text-7xl');
replaceInFile('components/Seq2Escasez.tsx', /text-2xl md:text-4xl/g, 'text-4xl md:text-6xl');

replaceInFile('components/Seq3Mood.tsx', /text-3xl md:text-5xl/g, 'text-5xl md:text-7xl');
replaceInFile('components/Seq3Mood.tsx', /text-2xl md:text-4xl/g, 'text-4xl md:text-6xl');

replaceInFile('components/Seq4Preventa.tsx', /text-3xl md:text-5xl/g, 'text-5xl md:text-7xl');
replaceInFile('components/Seq4Preventa.tsx', /text-2xl md:text-4xl/g, 'text-4xl md:text-6xl');

replaceInFile('components/Seq5Twitter.tsx', /text-\[50px\] md:text-\[60px\]/g, 'text-[70px] md:text-[90px]');
replaceInFile('components/Seq5Twitter.tsx', /text-\[40px\] md:text-\[50px\]/g, 'text-[60px] md:text-[80px]');
replaceInFile('components/Seq5Twitter.tsx', /text-3xl md:text-4xl/g, 'text-4xl md:text-6xl');
replaceInFile('components/Seq5Twitter.tsx', /text-2xl md:text-3xl/g, 'text-3xl md:text-5xl');

replaceInFile('components/Seq6CTA.tsx', /text-3xl md:text-5xl/g, 'text-5xl md:text-6xl');
replaceInFile('components/Seq6CTA.tsx', /text-2xl md:text-4xl/g, 'text-4xl md:text-5xl');

// And FlyerPrincipal
replaceInFile('components/FlyerPrincipal.tsx', /text-base md:text-lg/g, 'text-2xl md:text-3xl');
replaceInFile('components/FlyerPrincipal.tsx', /text-lg md:text-2xl/g, 'text-3xl md:text-4xl');

console.log('Fixed sizes');
