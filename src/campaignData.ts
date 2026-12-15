export const CAMPAIGN_INFO = {
  eventName: 'GANGx2 · ENCUENTRO PRIVADO +18',
  handle: '@BEARDLYREU',
  xGroupUrl: 'https://x.com/i/chat/group_join/g1964047224465133742/KZLZ990p87',
  telegramGroupUrl: 'https://t.me/beardlyreugr',
  telegramHandle: '@beardlyxxx',
  whatsappGeneralName: 'BEARDLY · Comunidad +18',
  whatsappGeneralUrl: 'https://chat.whatsapp.com/FfRZZ5PdDUm2Aj1tZpfQvG',
  whatsappGangx2Name: 'BEARDLY · GANGx2 INFORMES +18',
  whatsappGangx2Url: 'https://chat.whatsapp.com/BjedTwd2aOI03hkcXls5vl',
  whatsappContactNumber: '904265831',
  whatsappWaMeUrl: 'https://wa.me/+51904265831',
  blowersUrl: 'https://bit.ly/blowchem',
  ctaPrimary: 'INFO Y ACCESO POR DM ⬇️ @BEARDLYREU',
  locationLabel: 'LIMA NORTE · UBICACIÓN RESERVADA',
  date1Label: 'SAB 19 DIC · 11 PM',
  date2Label: 'DOM 20 DIC · 4 PM',
  date1Long: 'Sábado 19 de diciembre de 2026, desde las 11 PM',
  date2Long: 'Domingo 20 de diciembre de 2026, desde las 4 PM',
  presaleCloseIso: '2026-12-18',
  postPresaleStartIso: '2026-12-19',
  locationReleaseStartIso: '2026-12-13',
  eventDay1Iso: '2026-12-19',
  eventDay2Iso: '2026-12-20',
  payment: {
    method: 'YAPE / PLIN',
    number: '904 265 831',
    holder: 'César Oncoy',
  },
  tariffs: {
    both: {
      PAS: { presale: 80, total: 100 },
      ACT: { presale: 50, regular: 60 },
    },
    single: {
      PAS: { presale: 40, total: 60 },
      ACT: { presale: 27, regular: 35 },
    },
  },
} as const;

export type ModalityOption = 'PAS' | 'ACT' | 'POR_DEFINIR';
export type DatesScopeOption = 'AMBAS' | 'SAB_19' | 'DOM_20' | 'POR_DEFINIR';
export type LeadChannel = 'X' | 'IG';
export type PaymentStatus = 'SIN_PAGO' | 'CONSTANCIA_ENVIADA' | 'VERIFICADO';
export type WspConsentStatus = 'PENDIENTE' | 'OTORGADO' | 'RECHAZADO';
export type FollowUpStatus = 'NINGUNO' | 'ENVIADO' | 'DETENIDO_SIN_INTERES';
export type EditorialPostStatus = 'borrador' | 'aprobado' | 'programado' | 'publicado';

export interface ManualPieceAnalytics {
  alcance?: number;
  impresiones?: number;
  retencionPct?: number;
  guardados?: number;
  compartidos?: number;
  respuestas?: number;
  visitasPerfil?: number;
  conversacionesIniciadas?: number;
}

export interface RecentExportRecord {
  id: string;
  fileName: string;
  formatKey: string;
  formatLabel: string;
  sizeLabel: string;
  modeLabel: string;
  layoutVariant: string;
  atmosphereLabel: string;
  type: 'JPG' | 'ZIP';
  exportedAt: string;
  thumbnailDataUrl?: string;
}

export interface PeruCampaignState {
  realPeruDateIso: string;
  realPeruHour: number;
  effectiveDateIso: string;
  isPreview: boolean;
  isPresaleActive: boolean;
  isPostPresale: boolean;
  isLocationReleaseOpen: boolean;
  isPresaleClosingDay: boolean;
  isDay1: boolean;
  isDay2: boolean;
  daysUntilPresaleClose: number;
  daysUntilEventDay1: number;
  actBothPrice: number;
  actSinglePrice: number;
  pasBothPrice: number;
  pasBothReserve: number;
  pasBothBalance: number;
  pasSinglePrice: number;
  statusBannerLabel: string;
}

const parseIsoDayUtcMs = (iso: string): number => {
  const [y, m, d] = iso.split('-').map(Number);
  return Date.UTC(y, (m || 1) - 1, d || 1);
};

export const getRealPeruDateParts = (): { dateIso: string; hour: number } => {
  const now = new Date();
  const dateIso = new Intl.DateTimeFormat('en-CA', {
    timeZone: 'America/Lima',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).format(now);
  const hourStr = new Intl.DateTimeFormat('en-GB', {
    timeZone: 'America/Lima',
    hour: '2-digit',
    hour12: false,
  }).format(now);
  return { dateIso, hour: Number(hourStr) || 0 };
};

export const getPeruCampaignState = (previewDateIso?: string | null): PeruCampaignState => {
  const real = getRealPeruDateParts();
  const effectiveDateIso =
    previewDateIso && /^\d{4}-\d{2}-\d{2}$/.test(previewDateIso) ? previewDateIso : real.dateIso;
  const isPreview = Boolean(previewDateIso && previewDateIso !== real.dateIso);

  const isPresaleActive = effectiveDateIso <= CAMPAIGN_INFO.presaleCloseIso;
  const isPostPresale = effectiveDateIso >= CAMPAIGN_INFO.postPresaleStartIso;
  const isLocationReleaseOpen = effectiveDateIso >= CAMPAIGN_INFO.locationReleaseStartIso;
  const isPresaleClosingDay = effectiveDateIso === CAMPAIGN_INFO.presaleCloseIso;
  const isDay1 = effectiveDateIso === CAMPAIGN_INFO.eventDay1Iso;
  const isDay2 = effectiveDateIso === CAMPAIGN_INFO.eventDay2Iso;

  const msPerDay = 86400000;
  const effectiveMs = parseIsoDayUtcMs(effectiveDateIso);
  const closeMs = parseIsoDayUtcMs(CAMPAIGN_INFO.presaleCloseIso);
  const day1Ms = parseIsoDayUtcMs(CAMPAIGN_INFO.eventDay1Iso);

  const daysUntilPresaleClose = Math.round((closeMs - effectiveMs) / msPerDay);
  const daysUntilEventDay1 = Math.round((day1Ms - effectiveMs) / msPerDay);

  const actBothPrice = isPresaleActive
    ? CAMPAIGN_INFO.tariffs.both.ACT.presale
    : CAMPAIGN_INFO.tariffs.both.ACT.regular;
  const actSinglePrice = isPresaleActive
    ? CAMPAIGN_INFO.tariffs.single.ACT.presale
    : CAMPAIGN_INFO.tariffs.single.ACT.regular;
  const pasBothPrice = isPresaleActive
    ? CAMPAIGN_INFO.tariffs.both.PAS.presale
    : CAMPAIGN_INFO.tariffs.both.PAS.total;
  const pasBothReserve = pasBothPrice;
  const pasBothBalance = 0;
  const pasSinglePrice = isPresaleActive
    ? CAMPAIGN_INFO.tariffs.single.PAS.presale
    : CAMPAIGN_INFO.tariffs.single.PAS.total;

  let statusBannerLabel = 'PAS AGOTADO · SOLO CUPOS ACT · PREVENTA ACT ≤ VIE 18 DIC';
  if (isPresaleClosingDay) {
    statusBannerLabel = 'HOY CIERRA PREVENTA ACT (VIE 18) · PAS AGOTADO · SOLO CUPOS ACT';
  } else if (isDay1) {
    statusBannerLabel = 'EVENTO HOY · SÁB 19 DIC · 11 PM · PAS AGOTADO · SOLO CUPOS ACT';
  } else if (isDay2) {
    statusBannerLabel = 'EVENTO HOY · DOM 20 DIC · 4 PM · PAS AGOTADO · SOLO CUPOS ACT';
  } else if (isPostPresale) {
    statusBannerLabel = 'GANGx2 · LIMA NORTE · PAS AGOTADO · SOLO CUPOS ACT';
  }

  return {
    realPeruDateIso: real.dateIso,
    realPeruHour: real.hour,
    effectiveDateIso,
    isPreview,
    isPresaleActive,
    isPostPresale,
    isLocationReleaseOpen,
    isPresaleClosingDay,
    isDay1,
    isDay2,
    daysUntilPresaleClose,
    daysUntilEventDay1,
    actBothPrice,
    actSinglePrice,
    pasBothPrice,
    pasBothReserve,
    pasBothBalance,
    pasSinglePrice,
    statusBannerLabel,
  };
};

/**
 * Compact 1-line status bar for large public flyers (never prints tariffs or Yape/Plin)
 */
export const getFlyerStatusLine = (
  _roleTarget: string,
  peruState: PeruCampaignState,
  _includeDetail: boolean = false
): string | null => {
  if (peruState.isPresaleClosingDay) {
    return 'PAS AGOTADO · SOLO CUPOS ACT · CIERRA PREVENTA HOY';
  }
  return 'PAS AGOTADO · SOLO QUEDAN CUPOS ACT';
};

export interface TariffQuote {
  valid: boolean;
  expectedAmount: number | null;
  reserveRequired: number | null;
  balanceAfterReserve: number;
  label: string;
}

export const calculateLeadTariff = (
  modality: ModalityOption,
  datesScope: DatesScopeOption,
  isPresale: boolean
): TariffQuote => {
  if (modality === 'POR_DEFINIR' || datesScope === 'POR_DEFINIR') {
    return {
      valid: false,
      expectedAmount: null,
      reserveRequired: null,
      balanceAfterReserve: 0,
      label: 'Por definir (preguntar fecha y rol)',
    };
  }

  if (datesScope === 'AMBAS') {
    if (modality === 'PAS') {
      return isPresale
        ? {
            valid: true,
            expectedAmount: 80,
            reserveRequired: 80,
            balanceAfterReserve: 0,
            label: 'PAS 2 Fechas · S/80 (Preventa ≤ 18 Dic)',
          }
        : {
            valid: true,
            expectedAmount: 100,
            reserveRequired: 100,
            balanceAfterReserve: 0,
            label: 'PAS 2 Fechas · S/100',
          };
    }
    const price = isPresale ? 50 : 60;
    return {
      valid: true,
      expectedAmount: price,
      reserveRequired: price,
      balanceAfterReserve: 0,
      label: isPresale ? 'ACT 2 Fechas · S/50 (Preventa ≤ 18 Dic)' : 'ACT 2 Fechas · S/60',
    };
  }

  const dateLabel = datesScope === 'SAB_19' ? 'Sáb 19' : 'Dom 20';
  if (modality === 'PAS') {
    return isPresale
      ? {
          valid: true,
          expectedAmount: 40,
          reserveRequired: 40,
          balanceAfterReserve: 0,
          label: `PAS 1 Fecha (${dateLabel}) · S/40 (Preventa ≤ 18 Dic)`,
        }
      : {
          valid: true,
          expectedAmount: 60,
          reserveRequired: 60,
          balanceAfterReserve: 0,
          label: `PAS 1 Fecha (${dateLabel}) · S/60`,
        };
  }
  const singleAct = isPresale ? 27 : 35;
  return {
    valid: true,
    expectedAmount: singleAct,
    reserveRequired: singleAct,
    balanceAfterReserve: 0,
    label: isPresale
      ? `ACT 1 Fecha (${dateLabel}) · S/27 (Preventa ≤ 18 Dic)`
      : `ACT 1 Fecha (${dateLabel}) · S/35`,
  };
};

export interface DmVariantItem {
  id: string;
  stepNumber: 1 | 2 | 3 | 4;
  code: string;
  title: string;
  subtitle: string;
  recommended?: boolean;
  toneTag: string;
  text: string;
}

export interface DmLibraryParams {
  memberName: string;
  channel: LeadChannel;
  modality: ModalityOption;
  datesScope: DatesScopeOption;
  paymentStatus: PaymentStatus;
  xGroupStatus: 'IN_GROUP' | 'NOT_IN_GROUP' | 'BOTH';
  wspConsent: WspConsentStatus;
  includeDulces: boolean;
  stoppedInterest: boolean;
  peruState: PeruCampaignState;
}

export const buildFullDmLibrary = (params: DmLibraryParams): DmVariantItem[] => {
  const {
    memberName,
    channel,
    modality,
    datesScope,
    paymentStatus,
    xGroupStatus,
    wspConsent,
    includeDulces,
    stoppedInterest,
    peruState,
  } = params;

  const cleanName = memberName.trim();
  const hi = cleanName ? `Hola ${cleanName}` : 'Hola';
  const dulcesNote = includeDulces
    ? '\n\n⚪ 🟢 🟣 Dulces (reserva con anticipación · mín. 3G): 🟢 S/20 · ⚪ S/30 · 🟣 S/45 x 1G.'
    : '';
  const quote = calculateLeadTariff(modality, datesScope, peruState.isPresaleActive);
  const isSingleDate = datesScope === 'SAB_19' || datesScope === 'DOM_20';

  const dm1 = `${hi}, ¿cómo vas? Te paso lo concreto de ${CAMPAIGN_INFO.eventName} (Previa Navidad & Año Nuevo) 🔥
📅 Sáb 19 (11 PM) & Dom 20 (4 PM) · 📍 LIMA NORTE (cuarto privado, a puerta cerrada)

${
  peruState.isPresaleActive
    ? '⏳ Si pagas hoy (≤ Vie 18): PAS S/80 (S/40 1 fecha) · ACT S/50 (S/27 1 fecha). Luego S/100 / S/60.'
    : '🎟️ Tarifa vigente: PAS S/100 (S/60 1 fecha) · ACT S/60 (S/35 1 fecha).'
}

¿Vas 1 o 2 fechas y en qué rol (PAS o ACT)?${dulcesNote}`;

  const bothLine =
    modality === 'PAS'
      ? peruState.isPresaleActive
        ? 'Si pagas hoy pagas S/80 por las 2 fechas (PAS ≤ Vie 18, luego S/100). Aprovecha antes del cierre.'
        : 'Para PAS las 2 fechas son S/100.'
      : modality === 'ACT'
        ? peruState.isPresaleActive
          ? 'Si pagas hoy pagas S/50 por las 2 fechas (ACT ≤ Vie 18, luego S/60). Aprovecha antes del cierre.'
          : 'Para ACT las 2 fechas son S/60.'
        : peruState.isPresaleActive
          ? 'Las 2 fechas si pagas hoy: PAS S/80 (luego S/100) · ACT S/50 (luego S/60).'
          : 'Las 2 fechas: PAS S/100 · ACT S/60.';

  const dm2A = `Perfecto${cleanName ? ` ${cleanName}` : ''}, cerrado entonces. ${bothLine}

📲 YAPE / PLIN: ${CAMPAIGN_INFO.payment.number} (${CAMPAIGN_INFO.payment.holder})
Me mandas la captura por aquí y te dejo confirmado.`;

  const selectedDay =
    datesScope === 'SAB_19' ? 'Sáb 19 Dic (11 PM)' : datesScope === 'DOM_20' ? 'Dom 20 Dic (4 PM)' : '1 fecha';
  const singleLine =
    modality === 'PAS'
      ? peruState.isPresaleActive
        ? 'Si pagas hoy pagas S/40 (PAS 1 fecha, luego S/60). Aprovecha hoy.'
        : 'PAS 1 fecha: S/60.'
      : modality === 'ACT'
        ? peruState.isPresaleActive
          ? `Si pagas hoy pagas S/${peruState.actSinglePrice} (ACT 1 fecha, luego S/35). Aprovecha hoy.`
          : `ACT 1 fecha: S/${peruState.actSinglePrice}.`
        : peruState.isPresaleActive
          ? `Si pagas hoy: PAS S/40 · ACT S/${peruState.actSinglePrice}.`
          : `Tarifa: PAS S/60 · ACT S/${peruState.actSinglePrice}.`;

  const dm2B = `${cleanName ? `${cleanName}, para ` : 'Para '}${selectedDay}: ${singleLine}

📲 YAPE / PLIN: ${CAMPAIGN_INFO.payment.number} (${CAMPAIGN_INFO.payment.holder})
Envíame captura apenas hagas el abono con tu rol confirmado.`;

  const dm3A = `Confirmado${cleanName ? ` ${cleanName}` : ''}, ya quedaste dentro de GANGx2 · Previa Navidad & Año Nuevo${quote.valid ? ` (${quote.label})` : ''}.
📅 Sáb 19 (11 PM) & Dom 20 (4 PM) · El punto exacto en LIMA NORTE te llega por este DM desde el Dom 13 Dic.${
    xGroupStatus === 'IN_GROUP'
      ? '\nAtento al Grupo X y a este DM para el ingreso.'
      : `\n💬 Únete al Grupo X: ${CAMPAIGN_INFO.xGroupUrl}`
  }${wspConsent === 'OTORGADO' ? '\n✅ Anotado también para el enlace de WhatsApp.' : ''}`;

  const dm4A = stoppedInterest
    ? '[CONTACTO DETENIDO]'
    : `${hi}, te escribo rápido antes de cerrar lista para la previa de Navidad & Año Nuevo en LIMA NORTE (GANGx2 · 19 & 20 Dic).
${
  peruState.isPresaleActive
    ? '⏳ Si pagas hoy pagas PAS S/80 (S/40) o ACT S/50 (S/27) ≤ Vie 18 — luego sube a S/100 / S/60.'
    : `Tarifa 2 fechas: PAS S/100 · ACT S/${peruState.actBothPrice}.`
}`;

  const dm4B =
    paymentStatus === 'VERIFICADO'
      ? `${hi}, tu cupo sigue confirmado para GANGx2 (LIMA NORTE). Atento a este DM para el punto exacto.`
      : stoppedInterest
        ? '[CONTACTO DETENIDO]'
        : `${hi}, quedo atento a tu captura de Yape/Plin cuando quieras cerrar tu cupo.`;

  return [
    {
      id: 'DM_1',
      stepNumber: 1,
      code: 'PASO 1',
      title: 'Info + Gancho "si pagas hoy"',
      subtitle: 'Da fechas en LIMA NORTE, tarifas y filtra rol + fecha(s).',
      recommended: modality === 'POR_DEFINIR' || datesScope === 'POR_DEFINIR',
      toneTag: `${channel} · Primer contacto`,
      text: dm1,
    },
    {
      id: 'DM_2A',
      stepNumber: 2,
      code: 'PASO 2A',
      title: peruState.isPresaleActive
        ? modality === 'PAS'
          ? 'Yape/Plin 2 Fechas (PAS S/80)'
          : modality === 'ACT'
            ? 'Yape/Plin 2 Fechas (ACT S/50)'
            : 'Yape/Plin 2 Fechas (Preventa)'
        : 'Yape/Plin 2 Fechas (Regular)',
      subtitle: 'Cierre directo para Sáb 19 & Dom 20 Dic.',
      recommended: !isSingleDate && modality !== 'POR_DEFINIR',
      toneTag: 'Cierre 2 fechas',
      text: dm2A,
    },
    {
      id: 'DM_2B',
      stepNumber: 2,
      code: 'PASO 2B',
      title: peruState.isPresaleActive ? 'Yape/Plin 1 Fecha (PAS S/40 · ACT S/27)' : 'Yape/Plin 1 Fecha (Regular)',
      subtitle: 'Cierre directo para Sáb 19 o Dom 20.',
      recommended: isSingleDate,
      toneTag: 'Cierre 1 fecha',
      text: dm2B,
    },
    {
      id: 'DM_3A',
      stepNumber: 3,
      code: 'PASO 3',
      title: xGroupStatus === 'IN_GROUP' ? 'Confirmación (Ya en Grupo X)' : 'Confirmación + Link Grupo X',
      subtitle: 'Enviar solo tras verificar el abono.',
      recommended: paymentStatus === 'VERIFICADO',
      toneTag: 'Pago verificado',
      text: dm3A,
    },
    {
      id: 'DM_4A',
      stepNumber: 4,
      code: 'PASO 4A',
      title: 'Seguimiento "si pagas hoy"',
      subtitle: 'Empuja cierre antes del cambio de tarifa.',
      recommended: !stoppedInterest && paymentStatus === 'SIN_PAGO',
      toneTag: 'Sin abono',
      text: dm4A,
    },
    {
      id: 'DM_4B',
      stepNumber: 4,
      code: 'PASO 4B',
      title: paymentStatus === 'VERIFICADO' ? 'Recordatorio confirmado' : 'Pedir captura Yape/Plin',
      subtitle: paymentStatus === 'VERIFICADO' ? 'Para confirmados.' : 'Cuando prometió pagar.',
      recommended: paymentStatus === 'CONSTANCIA_ENVIADA' || paymentStatus === 'VERIFICADO',
      toneTag: paymentStatus === 'VERIFICADO' ? 'Confirmado' : 'Pendiente captura',
      text: dm4B,
    },
  ];
};

export interface EditorialCampaignItem {
  id: string;
  phase: 1 | 2 | 3 | 4 | 5;
  phaseTitle: string;
  campaign: string;
  dateIso: string;
  suggestedDateTime: string;
  platform:
    | 'Instagram Feed'
    | 'Instagram Story'
    | 'Instagram Reels'
    | 'X.com (+18)'
    | 'WhatsApp General'
    | 'WhatsApp GANGx2'
    | 'Telegram'
    | 'TheBlowers (+18)';
  format: string;
  visualVariant: string;
  cta: string;
  copy: string;
  status: EditorialPostStatus;
  analytics?: ManualPieceAnalytics;
}

export const DEFAULT_EDITORIAL_CALENDAR: EditorialCampaignItem[] = [
  {
    id: 'cal-1',
    phase: 1,
    phaseTitle: 'Fase 1 — Lanzamiento Público',
    campaign: 'GANGx2 · Encuentro Privado +18',
    dateIso: '2026-12-15',
    suggestedDateTime: 'Mar 15 Dic · 07:30 PM',
    platform: 'Instagram Feed',
    format: 'Flyer Principal (4:5 · NO XXX)',
    visualVariant: 'W33D (Editorial)',
    cta: 'DM @BEARDLYREU',
    copy: `GANGx2 · ENCUENTRO PRIVADO +18
📅 Sáb 19 dic · 11 PM | Dom 20 dic · 4 PM
📍 Lima Norte · Ubicación reservada
PAS agotado. Solo quedan cupos ACT.

Info y acceso por DM ⬇️ @BEARDLYREU

#LimaNorte #CulturaBear #Beardly`,
    status: 'borrador',
  },
  {
    id: 'cal-2',
    phase: 1,
    phaseTitle: 'Fase 1 — Orgánico Cultura Bear',
    campaign: 'Orgánico · Cultura Bear',
    dateIso: '2026-12-15',
    suggestedDateTime: 'Mar 15 Dic · 09:00 PM',
    platform: 'Instagram Feed',
    format: 'Carrusel 1: Cultura Bear (8 láminas)',
    visualVariant: 'Ice C-C (Foto Protagonista)',
    cta: 'Guarda y comenta tu perfil',
    copy: `La cultura bear tiene muchas formas.

Cuerpos, edades, estilos y actitudes distintas conviven en la misma escena. Clásico, muscle, moreno, wolf, otter, daddy y chaser describen afinidades, no categorías cerradas.

Guarda la guía y compártela con respeto.

#CulturaBear #BearCommunity #LimaNorte #Beardly`,
    status: 'borrador',
  },
  {
    id: 'cal-2b',
    phase: 1,
    phaseTitle: 'Fase 1 — Orgánico Código',
    campaign: 'Orgánico · Masculinidad y Código',
    dateIso: '2026-12-16',
    suggestedDateTime: 'Mié 16 Dic · 08:30 PM',
    platform: 'Instagram Reels',
    format: 'Reel POV 01: Puerta Cerrada (8s)',
    visualVariant: 'W33D (Minimalista)',
    cta: 'DM @BEARDLYREU',
    copy: `Un espacio privado se construye con privacidad y consentimiento.

Guardar el teléfono, respetar los límites y leer el ambiente importa más que cualquier pose.

Consulta por DM las reglas y la información confirmada: @BEARDLYREU.
#Privacidad #Consentimiento #CulturaBear #Beardly`,
    status: 'borrador',
  },
  {
    id: 'cal-wsp-gen',
    phase: 2,
    phaseTitle: 'Fase 2 — Canales WhatsApp & Telegram',
    campaign: 'Comunidad BEARDLY',
    dateIso: '2026-12-16',
    suggestedDateTime: 'Mié 16 Dic · 09:30 PM',
    platform: 'WhatsApp General',
    format: 'Flyer Invitación WhatsApp + Avatar 1:1',
    visualVariant: 'Noir (Comunidad)',
    cta: 'Unirse a BEARDLY · Comunidad +18',
    copy: `BEARDLY · Comunidad masculina +18 en Lima. Barba, vello, actitud y estilos diversos. Reus BBK y avisos. Respeto, consentimiento y discreción. Telegram: @beardlyreugr.

🔗 Grupo WhatsApp General: https://chat.whatsapp.com/FfRZZ5PdDUm2Aj1tZpfQvG`,
    status: 'borrador',
  },
  {
    id: 'cal-wsp-gx2',
    phase: 2,
    phaseTitle: 'Fase 2 — Canales WhatsApp & Telegram',
    campaign: 'GANGx2 · Informes +18',
    dateIso: '2026-12-16',
    suggestedDateTime: 'Mié 16 Dic · 10:00 PM',
    platform: 'WhatsApp GANGx2',
    format: 'Flyer Invitación WhatsApp + Avatar GANGx2 1:1',
    visualVariant: 'Noir (GANGx2)',
    cta: 'Unirse a BEARDLY · GANGx2 INFORMES +18',
    copy: `GANGx2 · 19–20 DIC · Lima Norte. PAS agotado; quedan cupos ACT. Tarifas y acceso por DM: @BEARDLYREU. +18 · Respeto · Discreción.

🔗 Grupo Informes GANGx2: https://chat.whatsapp.com/BjedTwd2aOI03hkcXls5vl`,
    status: 'borrador',
  },
  {
    id: 'cal-tg',
    phase: 2,
    phaseTitle: 'Fase 2 — Canales WhatsApp & Telegram',
    campaign: 'GANGx2 · Telegram',
    dateIso: '2026-12-16',
    suggestedDateTime: 'Mié 16 Dic · 10:30 PM',
    platform: 'Telegram',
    format: 'Flyer Invitación Telegram',
    visualVariant: 'Ice C-C (Editorial)',
    cta: 'Grupo t.me/beardlyreugr · @beardlyxxx',
    copy: `GANGx2 · 19–20 DIC · Lima Norte. PAS agotado; quedan cupos ACT. Info: @beardlyxxx. +18 · Respeto · Discreción.

👥 Grupo Telegram: https://t.me/beardlyreugr
📩 Contacto directo: @beardlyxxx`,
    status: 'borrador',
  },
  {
    id: 'cal-5',
    phase: 3,
    phaseTitle: 'Fase 3 — Solo Cupos ACT (X)',
    campaign: 'GANGx2 · Encuentro Privado +18',
    dateIso: '2026-12-17',
    suggestedDateTime: 'Jue 17 Dic · 08:30 PM',
    platform: 'X.com (+18)',
    format: 'Último Flyer: Solo Cupos ACT (+18)',
    visualVariant: 'Pink Tus1 / Free Pass',
    cta: 'DM @BEARDLYREU',
    copy: `GANGx2 · ENCUENTRO PRIVADO +18
📍 Lima Norte · Ubicación reservada
📅 Sáb 19 dic · 11 PM | Dom 20 dic · 4 PM

PAS agotado. Solo quedan cupos ACT.
📲 Tarifas y acceso por DM ⬇️ @BEARDLYREU`,
    status: 'borrador',
  },
  {
    id: 'cal-6',
    phase: 3,
    phaseTitle: 'Fase 3 — Solo Cupos ACT (IG)',
    campaign: 'GANGx2 · Encuentro Privado +18',
    dateIso: '2026-12-17',
    suggestedDateTime: 'Jue 17 Dic · 09:00 PM',
    platform: 'Instagram Feed',
    format: 'Último Flyer: Solo Cupos ACT (IG)',
    visualVariant: 'W33D (Editorial)',
    cta: 'DM @BEARDLYREU',
    copy: `GANGx2 · ENCUENTRO PRIVADO +18
📅 Sáb 19 dic · 11 PM | Dom 20 dic · 4 PM
📍 Lima Norte · Ubicación reservada

PAS agotado. Solo quedan cupos ACT.
📲 Info por DM ⬇️ @BEARDLYREU
#LimaNorte #CulturaBear #Beardly`,
    status: 'borrador',
  },
  {
    id: 'cal-7',
    phase: 4,
    phaseTitle: 'Fase 4 — Cierre Preventa ACT (Vie 18 Dic)',
    campaign: 'GANGx2 · Encuentro Privado +18',
    dateIso: '2026-12-18',
    suggestedDateTime: 'Vie 18 Dic · 11:00 AM',
    platform: 'Instagram Story',
    format: 'Countdown Cierre Preventa (9:16)',
    visualVariant: 'Ice C-C (Editorial)',
    cta: 'DM @BEARDLYREU',
    copy: `GANGx2 · ENCUENTRO PRIVADO +18 · Lima Norte (ubicación reservada).
Sáb 19 dic · 11 PM | Dom 20 dic · 4 PM.
PAS agotado. Solo quedan cupos ACT.
Consulta tarifas y acceso por DM ⬇️ @BEARDLYREU.`,
    status: 'borrador',
  },
  {
    id: 'cal-8',
    phase: 4,
    phaseTitle: 'Fase 4 — Cierre TheBlowers',
    campaign: 'GANGx2 Cierre Preventa',
    dateIso: '2026-12-18',
    suggestedDateTime: 'Vie 18 Dic · 06:00 PM',
    platform: 'TheBlowers (+18)',
    format: 'Flyer TheBlowers + Último Flyer Activos',
    visualVariant: 'W33D (Editorial)',
    cta: 'bit.ly/blowchem · DM @BEARDLYREU',
    copy: `Síganos en TheBlowers:
https://bit.ly/blowchem
🎄 REU DULCERA · GANGx2 · PREVIA NAVIDAD & AÑO NUEVO · LIMA NORTE
Sáb 19 (11 PM) & Dom 20 (4 PM) · SOLO cupos activos.
⚪ 🟢 🟣 Dulces a la venta (reserva con anticipación)
Si pagas hoy: S/50 (2 fechas) / S/27 (1 fecha)
📲 DM ⬇️ @BEARDLYREU
#apelo #dulcera #bbkparty #zoomgay #slammed #slamboy #SlamRush`,
    status: 'borrador',
  },
  {
    id: 'cal-9',
    phase: 5,
    phaseTitle: 'Fase 5 — Día 1 (Sáb 19 Dic)',
    campaign: 'GANGx2 · Encuentro Privado +18',
    dateIso: '2026-12-19',
    suggestedDateTime: 'Sáb 19 Dic · 05:00 PM',
    platform: 'Instagram Story',
    format: 'Countdown ¡ES HOY! (9:16)',
    visualVariant: 'Pink Tus1 (Editorial)',
    cta: 'DM @BEARDLYREU',
    copy: `GANGx2 · HOY sábado 19 dic · 11 PM · Lima Norte (+18 · ubicación reservada).
PAS agotado. Solo quedan cupos ACT.
Consulta disponibilidad por DM ⬇️ @BEARDLYREU.`,
    status: 'borrador',
  },
  {
    id: 'cal-10',
    phase: 5,
    phaseTitle: 'Fase 5 — Día 2 (Dom 20 Dic)',
    campaign: 'GANGx2 · Encuentro Privado +18',
    dateIso: '2026-12-20',
    suggestedDateTime: 'Dom 20 Dic · 12:00 PM',
    platform: 'X.com (+18)',
    format: 'Countdown HOY Domingo (9:16)',
    visualVariant: 'W33D (Editorial)',
    cta: 'DM @BEARDLYREU',
    copy: `GANGx2 · HOY dom 20 dic · 4 PM · Lima Norte (+18 · ubicación reservada).
PAS agotado. Solo quedan cupos ACT.
📲 Acceso por DM ⬇️ @BEARDLYREU`,
    status: 'borrador',
  },
];

export interface CrmLead {
  id: string;
  handle: string;
  channel: LeadChannel;
  datesScope: DatesScopeOption;
  modality: ModalityOption;
  presaleAtRegistration: boolean;
  expectedAmount: number | null;
  amountPaid: number;
  paymentStatus: PaymentStatus;
  reservationConfirmed: boolean;
  pendingBalance: number;
  inXGroup: boolean;
  wspConsent: WspConsentStatus;
  wspAccessShared: boolean;
  locationDelivered: boolean;
  followUpStatus: FollowUpStatus;
  notes: string;
  updatedAt: string;
}

export const CRM_STORAGE_KEY = 'gangx2_crm_leads_v1';
export const CRM_CAPACITY_STORAGE_KEY = 'gangx2_crm_capacity_v1';
export const CALENDAR_STORAGE_KEY = 'gangx2_editorial_calendar_v9';
export const DATE_PREVIEW_STORAGE_KEY = 'gangx2_preview_date_v1';
export const RECENT_EXPORTS_STORAGE_KEY = 'gangx2_recent_exports_v1';
export const CAROUSEL_EDITS_STORAGE_KEY = 'gangx2_carousel_edits_v1';
export const REELS_STORYBOARD_STORAGE_KEY = 'gangx2_reels_storyboards_v1';

export const normalizeHandle = (raw: string): string =>
  raw.trim().replace(/^@+/, '').toLowerCase();
