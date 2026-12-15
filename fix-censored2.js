const fs = require('fs');
const path = require('path');

const componentsDir = path.join(__dirname, 'components');
const files = fs.readdirSync(componentsDir).filter(f => f.endsWith('.tsx'));

for (let file of files) {
  const filePath = path.join(componentsDir, file);
  let content = fs.readFileSync(filePath, 'utf8');

  let modified = content;

  // 1. Replace hardcoded classes on bgImage img tag to dynamically disable them
  modified = modified.replace(
    /<img\s+src=\{bgImage\}\s+alt="([^"]*)"\s+className="([^"]+)"/g,
    (match, alt, classes) => {
      // only replace if not already handled and it's a background img (has absolute inset-0)
      if (classes.includes('absolute inset-0') && !classes.includes('isCensored')) {
         return `<img \n          src={bgImage} \n          alt="${alt}" \n          className={\`\${isCensored ? 'absolute inset-0 w-full h-full object-cover object-center' : '${classes}'}\`}`;
      }
      return match;
    }
  );

  // 2. Hide dark overlay divs immediately following the bgImage when isCensored is true
  modified = modified.replace(
    /(<div className="(?:absolute inset-0 bg-[a-z-]+-[0-9]+\/[0-9]+|absolute inset-x-0.+bg-gradient-to-[^"]+)".*?\/>)/g,
    (match) => {
       if (match.includes('{!isCensored') || match.includes('noise') || match.includes('scanline')) return match;
       return `{!isCensored && ${match}}`;
    }
  );

  if (modified !== content) {
    fs.writeFileSync(filePath, modified, 'utf8');
    console.log(`Updated ${file}`);
  }
}
