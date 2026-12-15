import pinDarkBg from './assets/images/pin_dark_bg_1795693571890.jpg';
import { RECOVERED_IBB_IMAGES } from './ibbImages';

export type WhatsAppGroupVariantId = 'BEARDLY_GENERAL' | 'MACHO_HOTEL';

export interface WhatsAppGroupCopyConfig {
  id: WhatsAppGroupVariantId;
  shortLabel: string;
  badge: string;
  name: string;
  description: string;
  welcome: string;
  defaultBg: string;
}

export interface SafeWhatsAppBgOption {
  id: string;
  label: string;
  sourceLabel: string;
  url: string;
  recommendedFor: WhatsAppGroupVariantId | 'BOTH';
}

// Únicamente imágenes verificadas visualmente sin desnudez explícita, actos sexuales ni sustancias.
// Índices en RECOVERED_IBB_IMAGES:
// 2: studio bearded bear towel | 9: B&W harness dark room | 10: portrait shirtless bear
// 11: bearded man in red tufted hotel room | 12: red-lit portrait | 13: red cloth studio
// 14: B&W towel mirror | 18: dark gym studio portrait | 19: B&W side profile dark studio
// 21: dark teal studio towel | 37: B&W dark fur studio towel
export const SAFE_WHATSAPP_KIT_BACKGROUNDS: SafeWhatsAppBgOption[] = [
  {
    id: 'pin_dark_bg',
    label: 'Fondo Oscuro Marca (Studio)',
    sourceLabel: 'Studio Noir',
    url: pinDarkBg,
    recommendedFor: 'BEARDLY_GENERAL',
  },
  {
    id: 'ibb_11',
    label: 'Suite Roja Hotel (ImgBB #11)',
    sourceLabel: 'ImgBB #11',
    url: RECOVERED_IBB_IMAGES[11],
    recommendedFor: 'MACHO_HOTEL',
  },
  {
    id: 'ibb_09',
    label: 'Sala Oscura Arnés B&W (ImgBB #09)',
    sourceLabel: 'ImgBB #09',
    url: RECOVERED_IBB_IMAGES[9],
    recommendedFor: 'MACHO_HOTEL',
  },
  {
    id: 'ibb_13',
    label: 'Tela Roja Nocturna (ImgBB #13)',
    sourceLabel: 'ImgBB #13',
    url: RECOVERED_IBB_IMAGES[13],
    recommendedFor: 'MACHO_HOTEL',
  },
  {
    id: 'ibb_12',
    label: 'Luz Roja Barba (ImgBB #12)',
    sourceLabel: 'ImgBB #12',
    url: RECOVERED_IBB_IMAGES[12],
    recommendedFor: 'MACHO_HOTEL',
  },
  {
    id: 'ibb_02',
    label: 'Retrato Bear Oscuro (ImgBB #02)',
    sourceLabel: 'ImgBB #02',
    url: RECOVERED_IBB_IMAGES[2],
    recommendedFor: 'BOTH',
  },
  {
    id: 'ibb_18',
    label: 'Retrato Studio Oscuro (ImgBB #18)',
    sourceLabel: 'ImgBB #18',
    url: RECOVERED_IBB_IMAGES[18],
    recommendedFor: 'BOTH',
  },
  {
    id: 'ibb_19',
    label: 'Perfil B&W Studio (ImgBB #19)',
    sourceLabel: 'ImgBB #19',
    url: RECOVERED_IBB_IMAGES[19],
    recommendedFor: 'BEARDLY_GENERAL',
  },
  {
    id: 'ibb_14',
    label: 'Espejo B&W Toalla (ImgBB #14)',
    sourceLabel: 'ImgBB #14',
    url: RECOVERED_IBB_IMAGES[14],
    recommendedFor: 'MACHO_HOTEL',
  },
  {
    id: 'ibb_10',
    label: 'Retrato Barba Nocturno (ImgBB #10)',
    sourceLabel: 'ImgBB #10',
    url: RECOVERED_IBB_IMAGES[10],
    recommendedFor: 'BEARDLY_GENERAL',
  },
  {
    id: 'ibb_21',
    label: 'Fondo Petróleo Studio (ImgBB #21)',
    sourceLabel: 'ImgBB #21',
    url: RECOVERED_IBB_IMAGES[21],
    recommendedFor: 'BOTH',
  },
  {
    id: 'ibb_37',
    label: 'Textura Oscura B&W (ImgBB #37)',
    sourceLabel: 'ImgBB #37',
    url: RECOVERED_IBB_IMAGES[37],
    recommendedFor: 'BEARDLY_GENERAL',
  },
];

export const WHATSAPP_GROUPS_DEFAULT: Record<WhatsAppGroupVariantId, WhatsAppGroupCopyConfig> = {
  BEARDLY_GENERAL: {
    id: 'BEARDLY_GENERAL',
    shortLabel: 'A · Grupo General BEARDLY',
    badge: 'COMUNIDAD GENERAL · +18',
    name: 'NUEVO BEARDLY: +18 💦',
    description:
      'Grupo oficial de la comunidad BEARDLY (+18). Compartimos novedades de la marca, cultura, proyectos, publicaciones y próximos encuentros. Participa con respeto; protege la privacidad y comparte únicamente contenido propio o autorizado.',
    welcome:
      'Bienvenid@ a BEARDLY. Este es el grupo general de la marca: aquí compartimos novedades, cultura, proyectos y actividades. Participa con respeto, cuida la privacidad de los demás y comparte solo contenido propio o autorizado. Comunidad +18.',
    defaultBg: pinDarkBg,
  },
  MACHO_HOTEL: {
    id: 'MACHO_HOTEL',
    shortLabel: 'B · MACHO HOTEL Interesados',
    badge: 'EDICIÓN MACHO HOTEL · +18',
    name: 'MACHO HOTEL · INTERESADOS +18',
    description:
      'Grupo de información para personas adultas interesadas en MACHO HOTEL. Aquí se comparten novedades y detalles logísticos confirmados de la edición. No publiques datos personales ni imágenes de terceros sin autorización. Acceso y participación voluntarios. +18.',
    welcome:
      'Bienvenid@ a MACHO HOTEL. Este grupo reúne a personas interesadas en la edición. Aquí publicaremos información confirmada y actualizaciones logísticas. Consulta cualquier duda antes de asumir disponibilidad; respeta los límites, la privacidad y el consentimiento de los demás. +18.',
    defaultBg: RECOVERED_IBB_IMAGES[11],
  },
};

export interface ParsedContactCandidate {
  rawValue: string;
  normalizedKey: string;
  displayName?: string;
  source: 'CSV' | 'VCF';
}

export interface ParsedContactsResult {
  uniqueContacts: ParsedContactCandidate[];
  duplicateCount: number;
  invalidCount: number;
  totalRowsScanned: number;
}

export const normalizePhoneForDedup = (raw: string): string | null => {
  if (!raw || typeof raw !== 'string') return null;
  let cleaned = raw.trim();
  if (!cleaned) return null;

  // Preserve leading + if present, strip formatting characters
  const hasPlus = cleaned.startsWith('+');
  let digits = cleaned.replace(/\D/g, '');
  if (!digits) return null;

  // Convert international 00 prefix to standard E.164-like digits
  if (!hasPlus && digits.startsWith('00') && digits.length > 9) {
    digits = digits.slice(2);
  }

  // Must have plausible phone length
  if (digits.length < 7 || digits.length > 15) return null;

  // Mirror Peru +51 mobile normalization for client-side deduplication
  if (digits.length === 9 && digits.startsWith('9')) {
    return `+51${digits}`;
  }
  if (digits.length === 11 && digits.startsWith('519')) {
    return `+${digits}`;
  }
  return `+${digits}`;
};

const parseCsvLine = (line: string, delimiter: string): string[] => {
  const cells: string[] = [];
  let current = '';
  let inQuotes = false;

  for (let i = 0; i < line.length; i++) {
    const ch = line[i];
    if (ch === '"') {
      if (inQuotes && line[i + 1] === '"') {
        current += '"';
        i++;
      } else {
        inQuotes = !inQuotes;
      }
    } else if (ch === delimiter && !inQuotes) {
      cells.push(current.trim());
      current = '';
    } else {
      current += ch;
    }
  }
  cells.push(current.trim());
  return cells;
};

const decodeVcfText = (rawValue: string): string => {
  return rawValue.replace(/\\,/g, ',').replace(/\\;/g, ';').replace(/\\n/gi, ' ').trim();
};

export const parseContactsFile = (content: string, fileName: string): ParsedContactsResult => {
  const lower = fileName.toLowerCase();
  const isVcf = lower.endsWith('.vcf') || /BEGIN:VCARD/i.test(content);

  const seenKeys = new Set<string>();
  const uniqueContacts: ParsedContactCandidate[] = [];
  let duplicateCount = 0;
  let invalidCount = 0;
  let totalRowsScanned = 0;

  const pushCandidate = (rawValue: string, source: 'CSV' | 'VCF', displayName?: string) => {
    const trimmed = rawValue.trim();
    if (!trimmed) return;
    totalRowsScanned++;
    const normalizedKey = normalizePhoneForDedup(trimmed);
    if (!normalizedKey) {
      invalidCount++;
      return;
    }
    if (seenKeys.has(normalizedKey)) {
      duplicateCount++;
      return;
    }
    seenKeys.add(normalizedKey);
    uniqueContacts.push({
      rawValue: trimmed,
      normalizedKey,
      displayName: displayName?.trim() || undefined,
      source,
    });
  };

  if (isVcf) {
    // Unfold RFC 2425 / 6350 folded lines
    const unfolded = content.replace(/\r\n[ \t]/g, '').replace(/\n[ \t]/g, '');
    const cards = unfolded.split(/BEGIN:VCARD/i).slice(1);
    for (const card of cards) {
      const lines = card.split(/\r?\n/);
      let fn = '';
      const tels: string[] = [];
      for (const line of lines) {
        if (/^END:VCARD/i.test(line.trim())) break;
        const colonIdx = line.indexOf(':');
        if (colonIdx === -1) continue;
        const prop = line.slice(0, colonIdx).toUpperCase();
        const val = line.slice(colonIdx + 1).trim();
        if (prop === 'FN' || prop.startsWith('FN;')) {
          fn = decodeVcfText(val);
        } else if (prop === 'TEL' || prop.startsWith('TEL;') || prop.includes('.TEL')) {
          if (val) tels.push(val);
        }
      }
      for (const tel of tels) {
        pushCandidate(tel, 'VCF', fn);
      }
    }
    return { uniqueContacts, duplicateCount, invalidCount, totalRowsScanned };
  }

  // CSV parsing
  const rawLines = content
    .split(/\r?\n/)
    .map((l) => l.trim())
    .filter(Boolean);
  if (rawLines.length === 0) {
    return { uniqueContacts: [], duplicateCount: 0, invalidCount: 0, totalRowsScanned: 0 };
  }

  const firstLine = rawLines[0];
  const commaCount = (firstLine.match(/,/g) || []).length;
  const semiCount = (firstLine.match(/;/g) || []).length;
  const tabCount = (firstLine.match(/\t/g) || []).length;
  const delimiter = tabCount > commaCount && tabCount >= semiCount ? '\t' : semiCount > commaCount ? ';' : ',';

  const firstCells = parseCsvLine(firstLine, delimiter);
  const headerKeywords = ['phone', 'tel', 'telefono', 'teléfono', 'celular', 'mobile', 'wa_id', 'whatsapp', 'numero', 'número', 'external_ref', 'number'];
  const nameKeywords = ['name', 'nombre', 'full name', 'display', 'contacto'];

  const phoneColIndices: number[] = [];
  let nameColIdx = -1;

  firstCells.forEach((cell, idx) => {
    const low = cell.toLowerCase().replace(/[^a-z0-9áéíóúñ_ ]/g, '');
    if (headerKeywords.some((kw) => low.includes(kw))) {
      phoneColIndices.push(idx);
    } else if (nameColIdx === -1 && nameKeywords.some((kw) => low.includes(kw))) {
      nameColIdx = idx;
    }
  });

  const hasHeader =
    phoneColIndices.length > 0 ||
    firstCells.some((c) => /phone|tel|name|nombre|external_ref|whatsapp/i.test(c));

  const startIdx = hasHeader ? 1 : 0;

  for (let r = startIdx; r < rawLines.length; r++) {
    const row = parseCsvLine(rawLines[r], delimiter);
    if (row.length === 0) continue;
    const rowName = nameColIdx >= 0 && row[nameColIdx] ? row[nameColIdx] : undefined;

    if (phoneColIndices.length > 0) {
      let foundInRow = false;
      for (const colIdx of phoneColIndices) {
        const cellVal = row[colIdx] || '';
        if (cellVal.trim()) {
          // Handle Google/WhatsApp CSVs that separate multiple numbers with ::: or /
          const parts = cellVal.split(/:::|\/|\|/);
          for (const part of parts) {
            if (part.trim()) {
              pushCandidate(part, 'CSV', rowName);
              foundInRow = true;
            }
          }
        }
      }
      if (!foundInRow) {
        totalRowsScanned++;
        invalidCount++;
      }
    } else {
      // No known header: pick cells with at least 7 digits
      const candidateCells = row.filter((c) => c.replace(/\D/g, '').length >= 7);
      if (candidateCells.length > 0) {
        for (const c of candidateCells) {
          pushCandidate(c, 'CSV', rowName);
        }
      } else if (row.some((c) => c.trim())) {
        totalRowsScanned++;
        invalidCount++;
      }
    }
  }

  return { uniqueContacts, duplicateCount, invalidCount, totalRowsScanned };
};
