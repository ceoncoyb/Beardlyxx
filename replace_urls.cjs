const fs = require('fs');
const path = require('path');

const replacements = [
  { url: 'https://i.ibb.co/680327Y/beardly.jpg', newUrl: '/assets/beardly.jpg' },
  { url: 'https://i.ibb.co/CKBsMPq8/weed.png', newUrl: '/assets/weed.png' },
  { url: 'https://i.ibb.co/4Rh8kswG/coca.jpg', newUrl: '/assets/coca.jpg' },
  { url: 'https://i.ibb.co/gkNH3nQ/tutu.png', newUrl: '/assets/tutu.png' },
  { url: 'https://i.ibb.co/kg13hfnm/LOGOBR.png', newUrl: '/assets/logo.png' }
];

function processFile(file) {
  let content = fs.readFileSync(file, 'utf8');
  let changed = false;
  
  replacements.forEach(r => {
    if (content.includes(r.url)) {
       content = content.split(r.url).join(r.newUrl);
       changed = true;
    }
  });

  if (changed) {
    fs.writeFileSync(file, content);
    console.log('Processed', file);
  }
}

const dir = path.join(__dirname, 'components');
const files = fs.readdirSync(dir);
files.forEach(f => {
   if (f.endsWith('.tsx')) {
       processFile(path.join(dir, f));
   }
});
processFile(path.join(__dirname, 'App.tsx'));
