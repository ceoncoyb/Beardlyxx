import fs from 'fs';

let content = fs.readFileSync('App.tsx', 'utf-8');

// 1. UPDATE TYPE
content = content.replace(
  /'COUNTDOWN_5D' \| 'COUNTDOWN_72H' \| 'COUNTDOWN_48H' \| 'COUNTDOWN_24H' \| 'COUNTDOWN_LAST' \| 'COUNTDOWN_CLOSED' \| 'EVENT_STARTED'/g,
  `'COUNTDOWN_12H' | 'COUNTDOWN_8H' | 'COUNTDOWN_4H' | 'COUNTDOWN_2H' | 'COUNTDOWN_1H' | 'COUNTDOWN_CLOSED'`
);

// 2. UPDATE FORMATS RECORD
content = content.replace(
  /COUNTDOWN_5D: {[\s\S]*?EVENT_STARTED: {[\s\S]*?},/,
  `COUNTDOWN_12H: { label: '⏱️ Faltan 12 Hrs', defaultSize: 'STORY', group: 'COUNTDOWNS (WSP/IG)', defaultOverlay: 'DARK', defaultImageIndex: 10 },
  COUNTDOWN_8H: { label: '⏱️ Faltan 8 Hrs', defaultSize: 'STORY', group: 'COUNTDOWNS (WSP/IG)', defaultOverlay: 'RED', defaultImageIndex: 11 },
  COUNTDOWN_4H: { label: '⏱️ Faltan 4 Hrs', defaultSize: 'STORY', group: 'COUNTDOWNS (WSP/IG)', defaultOverlay: 'DARK', defaultImageIndex: 12 },
  COUNTDOWN_2H: { label: '⏱️ Faltan 2 Hrs', defaultSize: 'STORY', group: 'COUNTDOWNS (WSP/IG)', defaultOverlay: 'RED', defaultImageIndex: 13 },
  COUNTDOWN_1H: { label: '🚨 ÚLTIMA HORA', defaultSize: 'STORY', group: 'COUNTDOWNS (WSP/IG)', defaultOverlay: 'DARK', defaultImageIndex: 14 },
  COUNTDOWN_CLOSED: { label: '🚫 PREVENTA CERRADA', defaultSize: 'STORY', group: 'COUNTDOWNS (WSP/IG)', defaultOverlay: 'RED', defaultImageIndex: 15 },`
);

// 3. UPDATE RENDER COMPONENT
content = content.replace(
  /case 'COUNTDOWN_5D':[\s\S]*?case 'EVENT_STARTED':[\s\S]*?;/,
  `case 'COUNTDOWN_12H': return <CountdownFlyer {...props} variant="12H" />;
      case 'COUNTDOWN_8H': return <CountdownFlyer {...props} variant="8H" />;
      case 'COUNTDOWN_4H': return <CountdownFlyer {...props} variant="4H" />;
      case 'COUNTDOWN_2H': return <CountdownFlyer {...props} variant="2H" />;
      case 'COUNTDOWN_1H': return <CountdownFlyer {...props} variant="1H" />;
      case 'COUNTDOWN_CLOSED': return <CountdownFlyer {...props} variant="CLOSED" />;`
);

fs.writeFileSync('App.tsx', content, 'utf-8');
console.log('App.tsx Countdown types updated.');
