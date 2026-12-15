const fs = require('fs');
let content = fs.readFileSync('App.tsx', 'utf-8');

// Replace Format type definition
const formatRegex = /type Format = 'PRINCIPAL'[^;]+;/;
content = content.replace(formatRegex, "type Format = 'PRINCIPAL' | 'REPROGRAMADO' | 'STORY' | 'COUNTDOWN_5D' | 'COUNTDOWN_72H' | 'COUNTDOWN_48H' | 'COUNTDOWN_24H' | 'COUNTDOWN_LAST' | 'COUNTDOWN_CLOSED' | 'EVENT_STARTED' | 'PROMO' | 'FILTER' | 'MENU_PASES' | 'MENU_DULCES' | 'LOCATION' | 'GUEST' | 'COVER' | 'AVATAR' | 'FLYER_DM1' | 'FLYER_DM2' | 'FLYER_DM3' | 'CONTEST' | 'GROUP_PREVIEW' | 'COPY_DM_PROSPECTOS' | 'COPY_DM_PAGADOS' | 'COPY_PIN_VELLUDOS' | 'COPY_PIN_BEARDLY' | 'COPY_IG' | 'COPY_X' | 'COPY_GRINDR_NOMBRE' | 'COPY_GRINDR_BIO' | 'COPY_GRINDR_DM' | 'COPY_STORY' | 'ROADMAP' | 'DYNAMICS';");

// Replace FORMATS object content
const formatsStart = content.indexOf('const FORMATS: Record<Format');
const formatsEnd = content.indexOf('};', formatsStart) + 2;

const newFormats = `const FORMATS: Record<Format, { label: string; defaultSize?: LayoutSize; group?: string }> = {
  ROADMAP: { label: '📖 HOJA DE RUTA', group: 'GUÍA' },
  PRINCIPAL: { label: 'Flyer Principal', defaultSize: 'FEED', group: 'FLYERS' },
  REPROGRAMADO: { label: 'Reprogramado (Breve)', defaultSize: 'SQUARE', group: 'FLYERS' },
  STORY: { label: 'Story IG / Wsp', defaultSize: 'STORY', group: 'FLYERS' },
  COUNTDOWN_5D: { label: 'Countdown: 5 Días', defaultSize: 'STORY', group: 'FLYERS' },
  COUNTDOWN_72H: { label: 'Countdown: 72 Hrs', defaultSize: 'STORY', group: 'FLYERS' },
  COUNTDOWN_48H: { label: 'Countdown: 48 Hrs', defaultSize: 'STORY', group: 'FLYERS' },
  COUNTDOWN_24H: { label: 'Countdown: 24 Hrs', defaultSize: 'STORY', group: 'FLYERS' },
  COUNTDOWN_LAST: { label: 'Últimas horas', defaultSize: 'STORY', group: 'FLYERS' },
  COUNTDOWN_CLOSED: { label: 'Preventa Cerrada', defaultSize: 'STORY', group: 'FLYERS' },
  EVENT_STARTED: { label: 'Hoy es / Empezó', defaultSize: 'STORY', group: 'FLYERS' },
  PROMO: { label: 'Promo y Precios', defaultSize: 'FEED', group: 'FLYERS' },
  FILTER: { label: 'Filtro Beardly', defaultSize: 'STORY', group: 'FLYERS' },
  MENU_PASES: { label: 'Carta: Pases', defaultSize: 'FEED', group: 'FLYERS' },
  MENU_DULCES: { label: 'Carta: Dulces', defaultSize: 'FEED', group: 'FLYERS' },
  LOCATION: { label: 'Locación & Direcc.', defaultSize: 'SQUARE', group: 'FLYERS' },
  GUEST: { label: 'Invitado Especial', defaultSize: 'SQUARE', group: 'FLYERS' },
  COVER: { label: 'Cover Twitter/Fb', defaultSize: 'TWEET', group: 'PERFIL' },
  AVATAR: { label: 'Foto Perfil', defaultSize: 'SQUARE', group: 'PERFIL' },
  FLYER_DM1: { label: 'Flyer DM1 (Deseo)', defaultSize: 'SQUARE', group: 'FLYERS DM' },
  FLYER_DM2: { label: 'Flyer DM2 (Pago)', defaultSize: 'SQUARE', group: 'FLYERS DM' },
  FLYER_DM3: { label: 'Flyer DM3 (Confirm)', defaultSize: 'SQUARE', group: 'FLYERS DM' },
  GROUP_PREVIEW: { label: 'Apertura Grupo 6h', defaultSize: 'SQUARE', group: 'FLYERS DM' },
  CONTEST: { label: 'Convocatoria Pases', defaultSize: 'SQUARE', group: 'FLYERS DM' },
  COPY_DM_PROSPECTOS: { label: '💬 DM Prospectos', group: 'COPYS DM (EMBUDO)' },
  COPY_DM_PAGADOS: { label: '💬 DM Pagados / Reprog.', group: 'COPYS DM (EMBUDO)' },
  COPY_PIN_VELLUDOS: { label: '📌 Pin G. Velludos', group: 'COPYS GRUPOS' },
  COPY_PIN_BEARDLY: { label: '📌 Pin G. Beardly', group: 'COPYS GRUPOS' },
  COPY_IG: { label: '📸 Post IG', group: 'COPYS REDES' },
  COPY_X: { label: '🐦 Hilo X', group: 'COPYS REDES' },
  COPY_GRINDR_NOMBRE: { label: '🔥 Grindr: Nombre', group: 'COPYS GRINDR' },
  COPY_GRINDR_BIO: { label: '🔥 Grindr: Bio', group: 'COPYS GRINDR' },
  COPY_GRINDR_DM: { label: '🔥 Grindr: DM', group: 'COPYS GRINDR' },
  COPY_STORY: { label: '📱 Stories / Estados', group: 'COPYS REDES' },
  DYNAMICS: { label: '🔥 Dinámicas', group: 'GUÍA' },
};`;

content = content.substring(0, formatsStart) + newFormats + content.substring(formatsEnd);

fs.writeFileSync('App.tsx', content);
