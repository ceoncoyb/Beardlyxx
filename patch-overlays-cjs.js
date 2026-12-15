const fs = require('fs');
const path = require('path');

const dir = './components';
const files = fs.readdirSync(dir).filter(f => f.endsWith('.tsx'));

for (const file of files) {
  const filePath = path.join(dir, file);
  let content = fs.readFileSync(filePath, 'utf8');

  let changed = false;

  if (!content.includes('overlayStyle') && content.includes('bgImage')) {
     content = content.replace(/bgImage/, 'overlayStyle = "NONE", bgImage');
     changed = true;
  }

  if (content.includes('<img') && content.includes('bgImage') && !content.includes('overlayStyle ===')) {
     content = content.replace(
       /<img\s+src=\{bgImage\}[\s\S]*?className="([^"]+)"[\s\S]*?\/>/,
       '<img src={bgImage} alt="Bg" crossOrigin="anonymous" className={`w-full h-full object-cover ${overlayStyle === "NONE" ? "" : "filter grayscale contrast-[1.2] brightness-[0.5]"}`} />\\n         {overlayStyle === "RED" && <div className="absolute inset-0 bg-red-950/60 mix-blend-multiply" />}\\n         {overlayStyle === "DARK" && <div className="absolute inset-0 bg-black/60 mix-blend-multiply" />}'
     );
     changed = true;
  }

  if (changed) {
     fs.writeFileSync(filePath, content, 'utf8');
  }
}

console.log('Patched overlays');
