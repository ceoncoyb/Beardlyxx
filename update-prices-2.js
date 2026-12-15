import fs from 'fs';

const removeEmptySpan = (filePath) => {
  let content = fs.readFileSync(filePath, 'utf8');

  content = content.replace(/<span className=\{`text-white\/40 font-bold tracking-tight uppercase \$\{isSquare \? 'text-\[14px]' : isStory \? 'text-\[22px]' : 'text-\[18px]'}`\}><\/span>\n/g, "");

  fs.writeFileSync(filePath, content);
};

removeEmptySpan('components/FlyerPrincipal.tsx');
removeEmptySpan('components/StoryFlyer.tsx');
console.log('Fixed empty span');
