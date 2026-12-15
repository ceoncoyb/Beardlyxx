import fs from 'fs';

let content = fs.readFileSync('App.tsx', 'utf-8');

// 1. UPDATE TYPE
content = content.replace(
  /type Format = .*?;/,
  `type Format = 'FLYER_PRINCIPAL' | 'FLYER_SQUARE' | 'COUNTDOWN_12H' | 'COUNTDOWN_8H' | 'COUNTDOWN_4H' | 'COUNTDOWN_2H' | 'COUNTDOWN_1H' | 'COUNTDOWN_CLOSED' | 'POST_OTROS_GRUPOS' | 'PIN_GRUPO' | 'DM_MIEMBROS' | 'DM_LEADS_ANTIGUOS' | 'DM_NUEVOS' | 'MSJ_RESERVA' | 'MSJ_PUERTA' | 'ESTADO_1' | 'ESTADO_2' | 'ESTADO_3' | 'ESTADO_4' | 'ESTADO_5' | 'ESTADO_6';`
);

// 2. UPDATE FORMATS
content = content.replace(
  /const FORMATS: Record<Format, \{[\s\S]*?const GROUPS_ORDER = \[.*?\];/,
  `const FORMATS: Record<Format, { label: string; defaultSize?: LayoutSize; group: string; defaultOverlay?: 'NONE' | 'RED' | 'DARK'; defaultImageIndex?: number }> = {
  FLYER_PRINCIPAL: { label: 'Flyer Principal (9:16)', defaultSize: 'STORY', group: 'IMÁGENES', defaultOverlay: 'DARK', defaultImageIndex: 0 },
  FLYER_SQUARE: { label: 'Flyer Compartible (1:1)', defaultSize: 'SQUARE', group: 'IMÁGENES', defaultOverlay: 'DARK', defaultImageIndex: 1 },
  
  COUNTDOWN_12H: { label: 'Countdown 12H', defaultSize: 'STORY', group: 'IMÁGENES', defaultOverlay: 'DARK', defaultImageIndex: 2 },
  COUNTDOWN_8H: { label: 'Countdown 8H', defaultSize: 'STORY', group: 'IMÁGENES', defaultOverlay: 'RED', defaultImageIndex: 3 },
  COUNTDOWN_4H: { label: 'Countdown 4H', defaultSize: 'STORY', group: 'IMÁGENES', defaultOverlay: 'DARK', defaultImageIndex: 4 },
  COUNTDOWN_2H: { label: 'Countdown 2H', defaultSize: 'STORY', group: 'IMÁGENES', defaultOverlay: 'RED', defaultImageIndex: 5 },
  COUNTDOWN_1H: { label: 'Última Hora', defaultSize: 'STORY', group: 'IMÁGENES', defaultOverlay: 'DARK', defaultImageIndex: 6 },
  COUNTDOWN_CLOSED: { label: 'Preventa Cerrada', defaultSize: 'STORY', group: 'IMÁGENES', defaultOverlay: 'RED', defaultImageIndex: 7 },

  POST_OTROS_GRUPOS: { label: 'Post Otros Grupos WSP', group: 'SUITE DE COPYS (SOLO TEXTO)' },
  PIN_GRUPO: { label: 'Pin Grupo WSP', group: 'SUITE DE COPYS (SOLO TEXTO)' },
  DM_MIEMBROS: { label: 'DM Miembros WSP', group: 'SUITE DE COPYS (SOLO TEXTO)' },
  DM_LEADS_ANTIGUOS: { label: 'DM Leads Antiguos', group: 'SUITE DE COPYS (SOLO TEXTO)' },
  DM_NUEVOS: { label: 'DM Nuevos', group: 'SUITE DE COPYS (SOLO TEXTO)' },
  MSJ_RESERVA: { label: 'Mensaje Reserva / Pago', group: 'SUITE DE COPYS (SOLO TEXTO)' },
  MSJ_PUERTA: { label: 'Mensaje Puerta (DM)', group: 'SUITE DE COPYS (SOLO TEXTO)' },

  ESTADO_1: { label: 'Estado WSP (12H)', group: 'ESTADOS WSP (SOLO TEXTO)' },
  ESTADO_2: { label: 'Estado WSP (8H)', group: 'ESTADOS WSP (SOLO TEXTO)' },
  ESTADO_3: { label: 'Estado WSP (4H)', group: 'ESTADOS WSP (SOLO TEXTO)' },
  ESTADO_4: { label: 'Estado WSP (2H)', group: 'ESTADOS WSP (SOLO TEXTO)' },
  ESTADO_5: { label: 'Estado WSP (Última Hora)', group: 'ESTADOS WSP (SOLO TEXTO)' },
  ESTADO_6: { label: 'Estado WSP (Cerrada)', group: 'ESTADOS WSP (SOLO TEXTO)' },
};

const GROUPS_ORDER = ['IMÁGENES', 'SUITE DE COPYS (SOLO TEXTO)', 'ESTADOS WSP (SOLO TEXTO)'];`
);

// 3. UPDATE RENDERCOMPONENT
const renderLogic = `    switch (selectedFormat) {
      case 'FLYER_PRINCIPAL': return <FlyerPrincipal {...props} layoutSize="STORY" />;
      case 'FLYER_SQUARE': return <FlyerPrincipal {...props} layoutSize="SQUARE" />;
      
      case 'COUNTDOWN_12H': return <CountdownFlyer {...props} variant="12H" />;
      case 'COUNTDOWN_8H': return <CountdownFlyer {...props} variant="8H" />;
      case 'COUNTDOWN_4H': return <CountdownFlyer {...props} variant="4H" />;
      case 'COUNTDOWN_2H': return <CountdownFlyer {...props} variant="2H" />;
      case 'COUNTDOWN_1H': return <CountdownFlyer {...props} variant="1H" />;
      case 'COUNTDOWN_CLOSED': return <CountdownFlyer {...props} variant="CLOSED" />;

      default: return (
        <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center text-zinc-500 bg-zinc-950 font-sans">
           <span className="text-4xl mb-4">📝</span>
           <h2 className="text-xl font-bold text-zinc-300">Este formato es solo para texto</h2>
           <p className="mt-2 text-sm italic max-w-md">Usa el panel derecho para visualizar y copiar el texto correspondiente. Esta sección visual no genera flyer.</p>
        </div>
      );
    }`;

content = content.replace(
  /switch \(selectedFormat\) \{[\s\S]*?default: return null;\s*\}/,
  renderLogic
);

// 4. Also default selectedFormat to FLYER_PRINCIPAL
content = content.replace(
  /useState<Format>\('PRINCIPAL'\);/,
  `useState<Format>('FLYER_PRINCIPAL');`
);

fs.writeFileSync('App.tsx', content, 'utf-8');
console.log('App patched successfully.');
