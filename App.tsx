import React, { useState, useRef, useEffect } from 'react';
import {
  Download,
  Upload,
  RotateCcw,
  Copy,
  Menu as MenuIcon,
  X,
  Image as ImageIcon,
  EyeOff,
  Eye,
  Maximize,
  FileText,
  ChevronRight,
  LayoutGrid,
  Smartphone,
  ShieldCheck,
  BarChart3,
  Plus,
} from 'lucide-react';
import { toJpeg, toPng } from 'html-to-image';
import html2canvas from 'html2canvas';
import JSZip from 'jszip';

import FlyerPrincipal, { FlyerDesignVariant, GuestPhotoVariant } from './components/FlyerPrincipal';
import FlyerActivosFinal from './components/FlyerActivosFinal';
import TarifasFlyer from './components/TarifasFlyer';
import GroupWspFlyer from './components/GroupWspFlyer';
import CountdownFlyer, { CountdownDesignVariant } from './components/CountdownFlyer';
import FlyerInvitacionWsp from './components/FlyerInvitacionWsp';
import FlyerInvitacionTelegram from './components/FlyerInvitacionTelegram';
import XBannerFlyer from './components/XBannerFlyer';
import MenuDulcesFlyer from './components/MenuDulcesFlyer';
import CarouselTiposDeOsos from './components/CarouselTiposDeOsos';
import CarouselMachoAlfa from './components/CarouselMachoAlfa';
import CarouselChemUsers from './components/CarouselChemUsers';
import FlyerBlowers from './components/FlyerBlowers';
import PovSuiteCard, { POV_SUITE_TEMPLATES } from './components/PovSuiteCard';
import XVisualThreadCard, { X_THREAD_CARDS } from './components/XVisualThreadCard';
import MachoHotelCRM from './components/MachoHotelCRM';
import StudioDashboard from './components/StudioDashboard';
import ReelsStoryboardPanel from './components/ReelsStoryboardPanel';
import AssetLibraryView from './components/AssetLibraryView';
import CopywritingHubView from './components/CopywritingHubView';
import VariantComparatorModal from './components/VariantComparatorModal';
import GrowthOpsPanel from './components/GrowthOpsPanel';
import BackgroundLayer from './components/BackgroundLayer';
import SocialHandleRow from './components/SocialHandleRow';
import {
  DesignVariantId,
  LAYOUT_VARIANT_META,
  LayoutVariantId,
  OverlayStyleId,
  getPosterTheme,
} from './components/themePalette';
import logoBeardly from './src/assets/images/logo_beardly.png';
import pinDarkBg from './src/assets/images/pin_dark_bg_1795693571890.jpg';
import xbannerDarkBg from './src/assets/images/xbanner_dark_bg_1795693573179.jpg';
import rawMorenoBearLatex from './src/assets/images/raw_moreno_bear_latex_1796771152093.jpg';
import rawMirrorMorenoDuo from './src/assets/images/raw_mirror_moreno_duo_1796771152818.jpg';
import rawRoomAfterhoursChill from './src/assets/images/raw_room_afterhours_chill_1796771153054.jpg';
import rawLatinoWideSuite from './src/assets/images/raw_latino_wide_suite_1796771158336.jpg';
import { RECOVERED_IBB_IMAGES } from './src/ibbImages';
import {
  SAFE_WHATSAPP_KIT_BACKGROUNDS,
  WHATSAPP_GROUPS_DEFAULT,
  WhatsAppGroupCopyConfig,
  WhatsAppGroupVariantId,
} from './src/whatsappKitData';
import {
  CALENDAR_STORAGE_KEY,
  CAMPAIGN_INFO,
  CAROUSEL_EDITS_STORAGE_KEY,
  CrmLead,
  DATE_PREVIEW_STORAGE_KEY,
  DEFAULT_EDITORIAL_CALENDAR,
  DatesScopeOption,
  EditorialCampaignItem,
  EditorialPostStatus,
  LeadChannel,
  ManualPieceAnalytics,
  ModalityOption,
  PaymentStatus,
  PeruCampaignState,
  RECENT_EXPORTS_STORAGE_KEY,
  RecentExportRecord,
  WspConsentStatus,
  buildFullDmLibrary,
  getFlyerStatusLine,
  getPeruCampaignState,
} from './src/campaignData';
import {
  CAROUSEL_AFTER_SESIONES,
  CAROUSEL_CULTURA_BEAR,
  CAROUSEL_MASCULINIDAD_CODIGO,
  CreativeEditorialSlide,
  SlideLayoutStyle,
} from './src/editorialContent';

const X_GROUP_URL = CAMPAIGN_INFO.xGroupUrl;

type Format = 
  | 'DASHBOARD'
  | 'GROWTH_OPS'
  | 'FLYER_PRINCIPAL'
  | 'FLYER_ACTIVOS_FINAL'
  | 'FLYER_TARIFAS'
  | 'FLYER_BLOWERS'
  | 'FLYER_INVITACION_WSP'
  | 'FLYER_INVITACION_TELEGRAM'
  | 'FLYER_GRUPO_X'
  | 'MENU_DULCES'
  | 'CARRUSEL_OSOS'
  | 'CARRUSEL_MACHO_ALFA'
  | 'CARRUSEL_CHEM_USERS'
  | 'REELS_STUDIO'
  | 'CONTEO_POV_IG'
  | 'HILO_VISUAL_X'
  | 'BANNER_X'
  | 'FOTO_GRUPO_WSP' 
  | 'ESTADO_WSP' 
  | 'BANCO_COPYS'
  | 'BIBLIOTECA_ACTIVOS'
  | 'PERFILES_REDES'
  | 'PLANIFICADOR_INSTAGRAM'
  | 'CRM_DECISION_BOARD';

type CountdownVariant = 
  | '1W' 
  | '6D' 
  | '5D' 
  | '4D' 
  | '3D' 
  | '2D' 
  | 'PREVENTA_RANGE' 
  | 'PREVENTA_CLOSE' 
  | 'DULCERO_RANGE' 
  | 'DULCERO_CLOSE' 
  | 'MANANA' 
  | '12H' 
  | '8H' 
  | '4H' 
  | '1H' 
  | 'CLOSED'
  | 'REPROGRAMADO';

type LayoutSize = 'FEED' | 'STORY' | 'SQUARE' | 'TWEET';

const SIZES: Record<LayoutSize, { width: number; height: number; label: string }> = {
  FEED: { width: 1080, height: 1350, label: 'Feed (4:5)' },
  STORY: { width: 1080, height: 1920, label: 'Story (9:16)' },
  SQUARE: { width: 1080, height: 1080, label: 'Cuadrado 1:1 (Perfil / Pin)' },
  TWEET: { width: 1500, height: 500, label: 'Twitter Header (3:1)' },
};

type RecommendedMode = 'IG' | 'X_WSP' | 'FLEX' | 'DARK_PIN' | 'TEXT';

const FORMATS: Record<
  Format,
  {
    label: string;
    defaultSize?: LayoutSize;
    group: string;
    defaultOverlay?: 'NONE' | 'RED' | 'DARK' | 'CYAN' | 'PINK' | 'GOLD';
    badge: string;
    recommendedMode: RecommendedMode;
    usageHint: string;
  }
> = {
  DASHBOARD: {
    label: '📊 Dashboard Editorial',
    group: '📊 PANEL & GESTIÓN',
    badge: 'INICIO',
    recommendedMode: 'TEXT',
    usageHint: 'Vista inicial con resumen real de campaña, estados del calendario, exportaciones recientes y accesos directos.',
  },
  GROWTH_OPS: {
    label: '⚙️ Growth Ops',
    group: '📊 PANEL & GESTIÓN',
    badge: 'OPS / API',
    recommendedMode: 'TEXT',
    usageHint: 'Módulo interno same-origin (/api/v1): estado readiness, cola de publicaciones y reconciliación humana auditada.',
  },
  // 🎨 GROUP 1: ANUNCIOS & FLYERS PRINCIPALES
  FLYER_PRINCIPAL: {
    label: 'Flyer Principal (@Oso__Activo & @daimahot)',
    defaultSize: 'STORY',
    group: '🎨 ANUNCIOS & FLYERS PRINCIPALES',
    defaultOverlay: 'DARK',
    badge: 'IG / X / WSP',
    recommendedMode: 'FLEX',
    usageHint: 'Flyer público GANGx2 · Encuentro Privado +18 (Sáb 19 · 11 PM & Dom 20 · 4 PM). Muestra PAS AGOTADO / ACT DISPONIBLE, Lima Norte · ubicación reservada y DM @BEARDLYREU. Sin tarifas ni pago.',
  },
  FLYER_ACTIVOS_FINAL: {
    label: '🔥 Flyer Solo Cupos ACT (PAS Agotado)',
    defaultSize: 'STORY',
    group: '🎨 ANUNCIOS & FLYERS PRINCIPALES',
    defaultOverlay: 'RED',
    badge: 'X (+18) / IG',
    recommendedMode: 'FLEX',
    usageHint: 'Flyer público enfocado en "PAS AGOTADO · SOLO CUPOS ACT". Sáb 19 (11 PM) & Dom 20 (4 PM), Lima Norte · ubicación reservada y DM @BEARDLYREU. Sin tarifas públicas ni pago.',
  },
  FLYER_TARIFAS: {
    label: '🔒 Flyer Tarifas Privado (Solo ACT)',
    defaultSize: 'FEED',
    group: '🎨 ANUNCIOS & FLYERS PRINCIPALES',
    defaultOverlay: 'DARK',
    badge: 'PRIVADO DM',
    recommendedMode: 'FLEX',
    usageHint: 'Pieza PRIVADA (Solo DM). PAS AGOTADO; solo ACT: S/50 ambas o S/27 una hasta 18/12 (desde 19/12 S/60 o S/35). Yape/Plin 904 265 831 con verificación manual.',
  },
  FLYER_BLOWERS: {
    label: 'Flyer Promocional TheBlowers (X)',
    defaultSize: 'STORY',
    group: '🎨 ANUNCIOS & FLYERS PRINCIPALES',
    defaultOverlay: 'DARK',
    badge: 'SOLO X (+18)',
    recommendedMode: 'X_WSP',
    usageHint: 'Contenido explícito +18 para X.com, grupo chat X y TheBlowers (bit.ly/blowchem). No publicar en feed de Instagram.',
  },
  FLYER_INVITACION_WSP: {
    label: '💬 Flyer Invitación WhatsApp (2 Grupos)',
    defaultSize: 'STORY',
    group: '🎨 ANUNCIOS & FLYERS PRINCIPALES',
    defaultOverlay: 'DARK',
    badge: 'WHATSAPP',
    recommendedMode: 'FLEX',
    usageHint: 'Invitación real a los 2 grupos WhatsApp ("BEARDLY · Comunidad +18" y "BEARDLY · GANGx2 INFORMES +18") dirigiendo a https://web.beardly.workers.dev/ (enlaces largos en el copy).',
  },
  FLYER_INVITACION_TELEGRAM: {
    label: '✈️ Flyer Invitación Telegram (GANGx2)',
    defaultSize: 'STORY',
    group: '🎨 ANUNCIOS & FLYERS PRINCIPALES',
    defaultOverlay: 'DARK',
    badge: 'TELEGRAM',
    recommendedMode: 'FLEX',
    usageHint: 'Pieza Telegram independiente: grupo "BEARDLY | GANGx2 +18" (t.me/beardlyreugr) y usuario directo @beardlyxxx claramente diferenciados.',
  },
  FLYER_GRUPO_X: {
    label: '𝕏 Flyer Invitación Grupo Chat X.com',
    defaultSize: 'STORY',
    group: '🎨 ANUNCIOS & FLYERS PRINCIPALES',
    defaultOverlay: 'DARK',
    badge: 'GRUPO X.COM',
    recommendedMode: 'X_WSP',
    usageHint: 'Pieza independiente para el Grupo Chat oficial en X.com (sin mezclar con WhatsApp ni Telegram).',
  },
  BANNER_X: {
    label: '🖼️ Foto de Portada X.com (Header 1500×500)',
    defaultSize: 'TWEET',
    group: '🎨 ANUNCIOS & FLYERS PRINCIPALES',
    defaultOverlay: 'DARK',
    badge: 'PORTADA X · OSCURO',
    recommendedMode: 'DARK_PIN',
    usageHint: 'Portada X.com (1500×500) con fondo oscuro de alto contraste para máxima lectura.',
  },

  // 📖 GROUP 2: CARRUSELES & CONTENIDO VISUAL (PROMOCIÓN INDIRECTA)
  CARRUSEL_OSOS: {
    label: '📖 Carrusel 1: Cultura Bear (8 Láminas)',
    defaultSize: 'FEED',
    group: '📖 CARRUSELES & CONTENIDO VISUAL',
    defaultOverlay: 'DARK',
    badge: 'IG / X (OSOS)',
    recommendedMode: 'IG',
    usageHint: 'Narrativa editorial de 8 láminas: No todos los osos son iguales (Clásico, Muscle, Moreno, Wolf/Otter, Daddy, Chaser y Comunidad).',
  },
  CARRUSEL_MACHO_ALFA: {
    label: '📖 Carrusel 2: Código del Cuarto (8 Láminas)',
    defaultSize: 'FEED',
    group: '📖 CARRUSELES & CONTENIDO VISUAL',
    defaultOverlay: 'DARK',
    badge: 'IG / X (CÓDIGO)',
    recommendedMode: 'IG',
    usageHint: '8 escenas editoriales sobre presencia, iniciativa sin protagonismo, estética látex/arnés, consentimiento y cero cámaras.',
  },
  CARRUSEL_CHEM_USERS: {
    label: '📖 Carrusel 3: After & Sesiones Largas',
    defaultSize: 'FEED',
    group: '📖 CARRUSELES & CONTENIDO VISUAL',
    defaultOverlay: 'DARK',
    badge: 'IG / X (AFTER)',
    recommendedMode: 'IG',
    usageHint: 'Guía de 8 láminas sobre autocuidado en sesiones largas: hidratación, descanso, alimentación, higiene, reducción de riesgos y cuidado mutuo.',
  },
  REELS_STUDIO: {
    label: '🎬 Constructor de Reels (4 Guiones POV)',
    group: '📖 CARRUSELES & CONTENIDO VISUAL',
    badge: 'REELS',
    recommendedMode: 'TEXT',
    usageHint: 'Editor plano por plano de 4 Reels POV (6–9s) con gancho visual sin audio, ritmo de corte y exportación al lienzo 9:16.',
  },
  CONTEO_POV_IG: {
    label: '📱 Lienzo Reels POV / Stories Interactivas',
    defaultSize: 'STORY',
    group: '📖 CARRUSELES & CONTENIDO VISUAL',
    defaultOverlay: 'DARK',
    badge: 'REEL / STORY IG',
    recommendedMode: 'IG',
    usageHint: '4 plantillas visuales para Reels Cover, POV en cuarto privado y Encuesta Story ("¿Látex o piel?") con gancho indirecto al DM @BEARDLYREU.',
  },
  HILO_VISUAL_X: {
    label: '𝕏 Hilo Visual & Quote Nocturna (4 Cartas)',
    defaultSize: 'FEED',
    group: '📖 CARRUSELES & CONTENIDO VISUAL',
    defaultOverlay: 'DARK',
    badge: 'HILO X / IG',
    recommendedMode: 'FLEX',
    usageHint: '4 láminas cinematográficas de citas y manifiesto de cuarto privado para publicar como hilo visual 2×2 en X.com o carrusel corto.',
  },

  // 🍬 GROUP 3: MENÚ DULCERO & REQUISICIONES
  MENU_DULCES: {
    label: 'Flyer Menú Dulcero ⚪🟢🟣 (DM / Grupo X)',
    defaultSize: 'STORY',
    group: '🍬 MENÚ DULCERO & REQUISICIONES',
    defaultOverlay: 'DARK',
    badge: 'SOLO DM / X (+18)',
    recommendedMode: 'X_WSP',
    usageHint: 'Enviar solo por DM privado en X/IG o en el grupo chat de X.com. En Modo IG oculta automáticamente el catálogo comercial.',
  },

  // ⏱️ GROUP 4: CUENTA REGRESIVA & ESTADOS
  ESTADO_WSP: {
    label: 'Stories & Estados Cuenta Regresiva',
    defaultSize: 'STORY',
    group: '⏱️ CUENTA REGRESIVA & ESTADOS',
    defaultOverlay: 'DARK',
    badge: 'IG STORY / X',
    recommendedMode: 'FLEX',
    usageHint: 'Cuenta regresiva 9:16: usa "Modo IG" para Stories y "+18" para X.com.',
  },
  FOTO_GRUPO_WSP: {
    label: '📌 Kit WhatsApp 1:1 (BEARDLY & MACHO HOTEL)',
    defaultSize: 'SQUARE',
    group: '⏱️ CUENTA REGRESIVA & ESTADOS',
    defaultOverlay: 'DARK',
    badge: 'PNG 1:1 · WSP',
    recommendedMode: 'DARK_PIN',
    usageHint: 'Genera y exporta en PNG 1080×1080 las dos fotos de grupo WhatsApp (legibles en recorte circular) + Nombre, Descripción y Bienvenida editables y copiables.',
  },

  // 🛡️ GROUP 5: PERFILES & COPYS ANTI-BAN
  BANCO_COPYS: {
    label: '✍️ Hub de Copywriting & Stories',
    group: '🛡️ PERFILES & COPYS ANTI-BAN',
    badge: 'COPYS',
    recommendedMode: 'TEXT',
    usageHint: 'Copys multicanal (X, Instagram NO XXX, TheBlowers), captions independientes de carruseles y funnel de Stories interactivas.',
  },
  PERFILES_REDES: {
    label: '💬 Secuencia DM, Bios & Anti-Ban',
    group: '🛡️ PERFILES & COPYS ANTI-BAN',
    badge: 'TEXTO',
    recommendedMode: 'TEXT',
    usageHint: 'Secuencia DM con cierre Plin, bios IG/X y plantillas anti-ban.',
  },

  // 📅 GROUP 6: ESTRATEGIA & PLANIFICADOR
  BIBLIOTECA_ACTIVOS: {
    label: '🗂️ Biblioteca de Activos',
    group: '📅 ESTRATEGIA & PLANIFICADOR',
    badge: 'ACTIVOS',
    recommendedMode: 'TEXT',
    usageHint: 'Inventario real del proyecto: logotipos, fotos, fondos, atmósferas cromáticas, tipografías, plantillas y exportaciones.',
  },
  CRM_DECISION_BOARD: {
    label: '🔥 CRM, Revenue & Aforo',
    group: '📅 ESTRATEGIA & PLANIFICADOR',
    badge: 'CRM',
    recommendedMode: 'TEXT',
    usageHint: 'Control de preventas, ingresos y aforo del evento.',
  },
  PLANIFICADOR_INSTAGRAM: {
    label: '📅 Calendario, Analítica & Stories PC',
    group: '📅 ESTRATEGIA & PLANIFICADOR',
    badge: 'CALENDARIO + PC',
    recommendedMode: 'TEXT',
    usageHint: 'Calendario editorial con filtros por canal/formato/campaña/fecha, registro manual de analítica y guía para IG Stories desde PC.',
  },
};

const GROUPS_ORDER = [
  '📊 PANEL & GESTIÓN',
  '🎨 ANUNCIOS & FLYERS PRINCIPALES',
  '📖 CARRUSELES & CONTENIDO VISUAL',
  '🍬 MENÚ DULCERO & REQUISICIONES',
  '⏱️ CUENTA REGRESIVA & ESTADOS',
  '🛡️ PERFILES & COPYS ANTI-BAN',
  '📅 ESTRATEGIA & PLANIFICADOR'
];

const COUNTDOWN_OPTIONS: { id: CountdownVariant; label: string; shortLabel: string; imgIndex: number }[] = [
  { id: '1W', label: 'Faltan 7 Días (1 Semana)', shortLabel: '7 Días', imgIndex: 2 },
  { id: '6D', label: 'Faltan 6 Días (Preventa extendida ≤ Vie 18)', shortLabel: '6 Días', imgIndex: 2 },
  { id: '5D', label: 'Faltan 5 Días', shortLabel: '5 Días', imgIndex: 2 },
  { id: '4D', label: 'Faltan 4 Días', shortLabel: '4 Días', imgIndex: 3 },
  { id: '3D', label: 'Faltan 3 Días', shortLabel: '3 Días', imgIndex: 3 },
  { id: '2D', label: 'Faltan 2 Días', shortLabel: '2 Días', imgIndex: 3 },
  { id: 'PREVENTA_RANGE', label: 'Preventa Extendida hasta Vie 18', shortLabel: 'Rango Preventa', imgIndex: 2 },
  { id: 'PREVENTA_CLOSE', label: '¡Hoy Cierra Preventa! (Vie 18)', shortLabel: 'Cierre Preventa', imgIndex: 4 },
  { id: 'DULCERO_RANGE', label: 'Pedidos Dulceros hasta Vie 18', shortLabel: 'Rango Dulcero', imgIndex: 2 },
  { id: 'DULCERO_CLOSE', label: '¡Cierre Pedidos Dulceros! (Vie 18)', shortLabel: 'Cierre Dulceros', imgIndex: 5 },
  { id: 'MANANA', label: '¡Es Mañana Sábado 19!', shortLabel: 'Es Mañana', imgIndex: 4 },
  { id: '12H', label: 'Faltan 12 Horas', shortLabel: '12 Horas', imgIndex: 5 },
  { id: '8H', label: 'Faltan 8 Horas', shortLabel: '8 Horas', imgIndex: 6 },
  { id: '4H', label: 'Faltan 4 Horas', shortLabel: '4 Horas', imgIndex: 6 },
  { id: '1H', label: 'Falta 1 Hora', shortLabel: '1 Hora', imgIndex: 7 },
  { id: 'CLOSED', label: 'Preventa Cerrada', shortLabel: 'Cerrado', imgIndex: 8 },
  { id: 'REPROGRAMADO', label: '🚨 Comunicado Reprogramación', shortLabel: 'Reprogramado', imgIndex: 4 },
];

const SIMPLIFIED_ROADMAP = [
  {
    step: '1️⃣ REGLA CANAL',
    title: 'Todo al DM @BEARDLYREU',
    items: [
      'Canales: DM @BEARDLYREU (X/IG) y Grupo X. Sin dirección, WhatsApp ni Yape/Plin en público.',
    ]
  },
  {
    step: '2️⃣ TARIFAS',
    title: 'Preventa ≤ Vie 18 Dic vs Puerta',
    items: [
      'Preventa (si pagas hoy): PAS S/80 (S/40 1 fecha) · ACT S/50 (S/27 1 fecha). Puerta ≥ 19: PAS S/100 (S/60) · ACT S/60 (S/35).',
    ]
  },
  {
    step: '3️⃣ CIERRE YAPE/PLIN',
    title: 'Solo DM Paso 2',
    items: [
      'Yape/Plin 904 265 831 (César Oncoy) únicamente tras confirmar fecha y rol. Dirección desde Dom 13 Dic.',
    ]
  },
  {
    step: '4️⃣ EVENTO',
    title: '19 & 20 Dic · Cuarto Privado',
    items: [
      'Sáb 19 Dic · 11 PM & Dom 20 Dic · 4 PM.',
    ]
  }
];

type InstagramPostSchedule = {
  slot: string;
  date: string;
  time: string;
  postType: 'FEED' | 'STORY' | 'CAROUSEL';
  flyerRecommended: string;
  size: string;
  copyTitle: string;
  copyText: string;
  strategyNotes: string;
};

type InstagramStorySchedule = {
  slot: string;
  date: string;
  time: string;
  stickerType: 'LINK_STICKER' | 'COUNTDOWN_STICKER' | 'POLL_STICKER' | 'TEXT_STICKER';
  stickerContent: string;
  recommendedFlyer: string;
  storyCopyText: string;
  strategyNotes: string;
};

const INSTAGRAM_SCHEDULE_PLAN: InstagramPostSchedule[] = [
  {
    slot: 'POST 1 - PRINCIPAL (NO XXX)',
    date: 'Lun 07 Dic',
    time: '07:30 PM',
    postType: 'FEED',
    flyerRecommended: 'Flyer Principal GANGx2 (NO XXX)',
    size: 'Feed (4:5)',
    copyTitle: '🔥 GANGx2 · 19 & 20 DIC',
    copyText: `🔥 GANGx2 · PREVIA NAVIDAD & AÑO NUEVO (+18)
📅 Sáb 19 · 11 PM | Dom 20 · 4 PM
📍 Ubicación Secreta · Lima Norte (a puerta cerrada)

📲 + Info al DM ⬇️ @BEARDLYREU`,
    strategyNotes: 'Difusión limpia sin precios; previa antes de tus planes de fiestas.'
  },
  {
    slot: 'POST 2 - TARIFAS PREVENTA ≤ 18 DIC',
    date: 'Sáb 12 Dic',
    time: '09:00 PM',
    postType: 'FEED',
    flyerRecommended: 'Flyer Tarifas (PAS & ACT)',
    size: 'Feed (4:5)',
    copyTitle: '💵 SI PAGAS HOY PAGAS MENOS (≤ 18 DIC)',
    copyText: `🔥 GANGx2 · PREVIA NAVIDAD & AÑO NUEVO (+18)
📅 Sáb 19 (11 PM) · Dom 20 (4 PM) · 📍 Lima Norte

⏳ SI PAGAS HOY (≤ VIE 18 DIC):
• PAS: S/80 (2 fechas) · S/40 (1 fecha) — luego S/100 / S/60
• ACT: S/50 (2 fechas) · S/27 (1 fecha) — luego S/60 / S/35
¡Aprovecha!

📲 DM ⬇️ @BEARDLYREU`,
    strategyNotes: 'Empuja cierre diario con "si pagas hoy pagas X".'
  },
  {
    slot: 'POST 3 - ÚLTIMO FLYER SOLO ACTIVOS (IG SUGESTIVO)',
    date: 'Mié 16 – Vie 18 Dic',
    time: '08:00 PM',
    postType: 'FEED',
    flyerRecommended: 'Último Flyer Activos (Modo IG)',
    size: 'Feed (4:5)',
    copyTitle: '🚨 SE ACABARON PASIVOS · SOLO ACTIVOS',
    copyText: `🚨 SE ACABARON LOS CUPOS PARA PASIVOS · GANGx2 PREVIA FIESTAS +18
Antes de tus planes de Navidad y Año Nuevo, los pasivos ya esperan por ti a puerta cerrada en Lima Norte (Sáb 19 · 11 PM & Dom 20 · 4 PM).

⚡ Quedan SOLO cupos para activos. Si eres act alfa, dominante y firme... ¿qué esperas?
⏳ Si pagas hoy pagas S/50 (2 fechas) o S/27 (1 fecha) ≤ Vie 18 — luego S/60 / S/35. ¡Aprovecha!

📲 DM ⬇️ @BEARDLYREU`,
    strategyNotes: 'Sugestivo apto IG (en X.com usar variante "preñador").'
  }
];

const INSTAGRAM_STORIES_SCHEDULE_PLAN: InstagramStorySchedule[] = [
  {
    slot: 'STORY 1 - LANZAMIENTO',
    date: 'Lun 07 Dic',
    time: '01:00 PM',
    stickerType: 'LINK_STICKER',
    stickerContent: '📲 DM @BEARDLYREU',
    recommendedFlyer: 'Flyer Principal (NO XXX)',
    storyCopyText: `🔥 GANGx2 · PREVIA NAVIDAD & AÑO NUEVO (+18)
📅 Sáb 19 (11 PM) · Dom 20 (4 PM) · 📍 Lima Norte
📲 Info al DM ⬇️ @BEARDLYREU`,
    strategyNotes: 'Story limpia directa al DM.'
  },
  {
    slot: 'STORY 2 - CARRUSEL OSOS / ALFA',
    date: 'Mar 08 – Jue 10 Dic',
    time: '08:30 PM',
    stickerType: 'TEXT_STICKER',
    stickerContent: '📖 DESLIZA EL CARRUSEL (8 LÁMINAS)',
    recommendedFlyer: 'Carrusel 1 o 2',
    storyCopyText: `📖 Cultura bear y cuarto privado en Lima Norte (+18) antes de tus fiestas.
19 & 20 Dic 📲 DM ⬇️ @BEARDLYREU`,
    strategyNotes: 'Contenido indirecto de atracción.'
  },
  {
    slot: 'STORY 3 - PREVENTA ≤ VIE 18 DIC',
    date: 'Sáb 12 – Dom 13 Dic',
    time: '07:30 PM',
    stickerType: 'POLL_STICKER',
    stickerContent: '📊 "¿Qué fechas reservas?" [2 Fechas / 1 Fecha]',
    recommendedFlyer: 'Flyer Tarifas',
    storyCopyText: `⏳ SI PAGAS HOY (≤ VIE 18): PAS S/80 (S/40) · ACT S/50 (S/27). Luego S/100 / S/60. ¡Aprovecha!
📲 DM ⬇️ @BEARDLYREU`,
    strategyNotes: 'Filtra rol y fechas rápido.'
  },
  {
    slot: 'STORY 4 - SOLO CUPOS ACTIVOS (IG)',
    date: 'Mié 16 – Jue 17 Dic',
    time: '09:00 PM',
    stickerType: 'LINK_STICKER',
    stickerContent: '📲 DM @BEARDLYREU · SOLO ACTIVOS',
    recommendedFlyer: 'Último Flyer Activos (Modo IG)',
    storyCopyText: `🚨 SE ACABARON PASIVOS · GANGx2 PREVIA FIESTAS +18
Pasivos listos en Lima Norte. Quedan SOLO activos alfa y firmes antes de Navidad y Año Nuevo.
⏳ Si pagas hoy: S/50 (2 fechas) o S/27 (1 fecha) ≤ Vie 18. ¡Aprovecha!`,
    strategyNotes: 'Versión moderada sugestiva IG.'
  },
  {
    slot: 'STORY 5 - CIERRE PREVENTA VIE 18',
    date: 'Vie 18 Dic',
    time: '11:00 AM',
    stickerType: 'COUNTDOWN_STICKER',
    stickerContent: '⏰ HOY CIERRA PREVENTA (VIE 18)',
    recommendedFlyer: 'Countdown Cierre Preventa',
    storyCopyText: `🚨 HOY VIE 18 CIERRA PREVENTA · LIMA NORTE
Si pagas hoy: PAS S/80 (S/40) · ACT S/50 (S/27). Mañana sube a S/100 / S/60. ¡Aprovecha!
📲 DM ⬇️ @BEARDLYREU`,
    strategyNotes: 'Urgencia real antes de medianoche.'
  },
  {
    slot: 'STORY 6 - HOY SÁB 19 & DOM 20',
    date: 'Sáb 19 – Dom 20 Dic',
    time: '05:00 PM',
    stickerType: 'LINK_STICKER',
    stickerContent: '📲 DM @BEARDLYREU · ÚLTIMOS CUPOS',
    recommendedFlyer: 'Countdown ¡ES HOY!',
    storyCopyText: `🔥 HOY GANGx2 · PREVIA FIESTAS LIMA NORTE (+18)
Sáb 19 (11 PM) · Dom 20 (4 PM) · Puerta: PAS S/100 (S/60) · ACT S/60 (S/35)
📲 Últimos cupos al DM ⬇️ @BEARDLYREU`,
    strategyNotes: 'Cierre el mismo día del evento.'
  }
];

interface StoryDulceOption {
  slot: string;
  itemTitle: string;
  codeSymbol: string;
  price: string;
  flyerFormatKey: Format;
  copyTitle: string;
  copyText: string;
  stickerText: string;
  stickerUrl: string;
  strategyNotes: string;
}

const STORIES_DULCES_SCHEDULE: StoryDulceOption[] = [
  {
    slot: 'DULCERO 1 (SOLO DM / X)',
    itemTitle: 'Carta Dulcera (Mín. 3G)',
    codeSymbol: '⚪🟢🟣',
    price: 'Mín. 3G · Reserva antes',
    flyerFormatKey: 'MENU_DULCES',
    copyTitle: 'Carta Dulcera · Solo Reserva Previa',
    copyText: `⚪ 🟢 🟣 MENÚ DULCERO · MÍN. 3G (RESERVA CON ANTICIPACIÓN)
⚪ White Ice: S/30 x 1G
🟢 Green W33d: S/20 x 1G
🟣 Pink Tutu: S/45 x 1G

📲 Reserva al DM ⬇️ @BEARDLYREU o Grupo X.`,
    stickerText: '🔗 GRUPO OFICIAL X.COM',
    stickerUrl: X_GROUP_URL,
    strategyNotes: 'Solo DM privado o Grupo X.'
  },
  {
    slot: 'DULCERO 2 (RESUMEN)',
    itemTitle: 'Grupo X + Preventa ≤ 18 Dic',
    codeSymbol: '📍💬',
    price: 'PAS S/80 · ACT S/50',
    flyerFormatKey: 'FLYER_INVITACION_WSP',
    copyTitle: 'Invitación Grupo X + Preventa',
    copyText: `🔥 GANGx2 · REU DULCERA +18 (PREVIA FIESTAS)
📅 Sáb 19 (11 PM) · Dom 20 (4 PM) · 📍 Lima Norte
⏳ Si pagas hoy (≤ Vie 18): PAS S/80 (S/40) · ACT S/50 (S/27). ¡Aprovecha!
⚪ 🟢 🟣 Dulces a la venta (reserva con anticipación)

💬 ${X_GROUP_URL}
📲 DM ⬇️ @BEARDLYREU`,
    stickerText: '🔗 UNIRSE AL GRUPO X.COM',
    stickerUrl: X_GROUP_URL,
    strategyNotes: 'Lleva al Grupo X y al DM.'
  }
];

type AntiBanProfile = {
  platform: 'MachoBB' | 'Manhunt' | 'TheBlowers.com';
  title: string;
  bio: string;
  notes: string;
};

const ANTI_BAN_PROFILES: AntiBanProfile[] = [
  {
    platform: 'MachoBB',
    title: 'R3U-GNG-LN',
    bio: 'Reu privada Lima Norte SAB 19 DIC 11 PM y DOM 20 DIC 4 PM previa fiestas. DM info.',
    notes: 'Sin emojis · adaptado a MachoBB.'
  },
  {
    platform: 'Manhunt',
    title: 'GANGX2-LN',
    bio: 'Reu cerrada Lima Norte SAB 19 DIC 11 PM y DOM 20 DIC 4 PM previa Navidad. DM.',
    notes: 'Sin emojis · adaptado a Manhunt.'
  },
  {
    platform: 'TheBlowers.com',
    title: 'R3U-GANGX2',
    bio: 'Previa Navidad Lima Norte SAB 19 DIC 11 PM y DOM 20 DIC 4 PM. +info al DM.',
    notes: 'Enlace bit.ly/blowchem.'
  }
];

type CloakedGroupMask = {
  platform: 'MachoBB' | 'Manhunt';
  maskName: string;
  groupTitle: string;
  groupBio: string;
  stealthMessage: string;
  strategyNotes: string;
};

const CHEMSEX_GROUPS_MASKS: CloakedGroupMask[] = [
  {
    platform: 'MachoBB',
    maskName: 'Grupo 1: Previa Fiestas Lima Norte',
    groupTitle: 'R3U-GANGX2',
    groupBio: 'Reu Lima Norte SAB 19 DIC 11 PM y DOM 20 DIC 4 PM previa Navidad. DM beardlyreu',
    stealthMessage: `Reu GANGx2 Lima Norte | SAB 19 DIC 11 PM y DOM 20 DIC 4 PM · Previa Navidad & Año Nuevo.
Info y cupos al DM @BEARDLYREU (X e IG).`,
    strategyNotes: 'Sin precios ni pagos en abierto.'
  },
  {
    platform: 'MachoBB',
    maskName: 'Grupo 2: Fin de Semana Lima Norte',
    groupTitle: 'GANGX2-1920',
    groupBio: 'Encuentro cerrado Lima Norte SAB 19 DIC 11 PM y DOM 20 DIC 4 PM. DM beardlyreu',
    stealthMessage: `Encuentro Privado GANGx2 · Lima Norte | SAB 19 DIC 11 PM & DOM 20 DIC 4 PM · Cuarto privado (+18).
Consultas al DM @BEARDLYREU (X e IG).`,
    strategyNotes: 'Enfoque directo al DM.'
  }
];

const getFusedPublishCopy = (
  format: Format,
  channel: 'X' | 'IG' | 'BLOWERS',
  countdownCopy: string,
  roleTarget: 'ACTIVOS' | 'PASIVOS' = 'ACTIVOS',
  peruState?: PeruCampaignState,
  guestVariant: GuestPhotoVariant = 'DUAL'
): { title: string; text: string; supportsChannelSwitch: boolean } => {
  const state = peruState ?? getPeruCampaignState();
  const statusNoPackage = getFlyerStatusLine(roleTarget, state, false);
  const statusBlock = statusNoPackage ? `\n${statusNoPackage}` : '';
  const statusInline = statusNoPackage ? ` | ${statusNoPackage}` : '';
  const guestMention =
    guestVariant === 'OSO_ACTIVO'
      ? '⭐ @Oso__Activo (Act dotado apelero)'
      : guestVariant === 'DUAL'
        ? '⭐ @daimahot & @Oso__Activo'
        : '⭐ @daimahot';

  switch (format) {
    case 'FOTO_GRUPO_WSP':
      return {
        title: '📌 KIT GRUPOS WHATSAPP (+18)',
        supportsChannelSwitch: false,
        text: `NUEVO BEARDLY: +18 💦 — Comunidad general de la marca.\nMACHO HOTEL · INTERESADOS +18 — Personas interesadas en la edición.\nUsa los campos editables de Nombre, Descripción y Bienvenida en el panel lateral.`,
      };
    case 'BANNER_X':
      return {
        title: '🐦 PORTADA X.COM (1500×500)',
        supportsChannelSwitch: false,
        text: `🔥 GANGx2 · REU DULCERA +18 · PREVIA NAVIDAD & AÑO NUEVO
📅 Sáb 19 (11 PM) · Dom 20 (4 PM) · 📍 Lima Norte${statusInline}

⚪🟢🟣 Dulces (reserva antes) · 📲 DM ⬇️ @BEARDLYREU | 💬 ${X_GROUP_URL}`,
      };
    case 'FLYER_PRINCIPAL': {
      if (channel === 'BLOWERS') {
        return {
          title: '📢 COPY THEBLOWERS (+18)',
          supportsChannelSwitch: true,
          text: `Síganos en TheBlowers:
https://bit.ly/blowchem

🎄 Reu Dulcera Gangbang · Previa Navidad & Año Nuevo (Lima Norte)
📅 Sáb 19 (11 PM) · Dom 20 (4 PM) · ⚪🟢🟣 Dulces (reserva antes)
📲 DM ⬇️ @BEARDLYREU

#apelo #dulcera #bbkparty #zoomgay #slammed #slamboy #slamgay #slamfuck #SlamRush`,
        };
      }
      if (channel === 'IG') {
        return {
          title: '📢 COPY INSTAGRAM · FLYER PRINCIPAL',
          supportsChannelSwitch: true,
          text: `🔥 GANGx2 · ENCUENTRO PRIVADO +18
📅 Sáb 19 dic · 11 PM | Dom 20 dic · 4 PM
📍 Lima Norte · ubicación reservada

🚫 PAS AGOTADO · ⚡ ACT DISPONIBLE
${guestMention}
📲 Info y acceso por DM ⬇️ @BEARDLYREU

#LimaNorte #BearCommunity #Masc4Masc`,
        };
      }
      return {
        title: '𝕏 COPY X.COM · FLYER PRINCIPAL (+18)',
        supportsChannelSwitch: true,
        text: `🔥 GANGx2 · ENCUENTRO PRIVADO +18
📅 Sáb 19 dic · 11 PM | Dom 20 dic · 4 PM
📍 Lima Norte · ubicación reservada

🚫 PAS AGOTADO · ⚡ ACT DISPONIBLE
${guestMention}
📲 Info y acceso por DM ⬇️ @BEARDLYREU`,
      };
    }
    case 'FLYER_ACTIVOS_FINAL': {
      if (channel === 'BLOWERS') {
        return {
          title: '🔗 COPY THEBLOWERS (+18) · SOLO ACTIVOS',
          supportsChannelSwitch: true,
          text: `🚨 SE ACABARON LOS CUPOS PARA PASIVOS · GANGx2 REU DULCERA +18
🎄 Previa Navidad & Año Nuevo (Lima Norte) · https://bit.ly/blowchem

Pasivos del gangbang listos. Ricos culos para ti ya listos (Sáb 19 · 11 PM & Dom 20 · 4 PM).
⚡ Quedan SOLO cupos para activos. Si eres act alfa y preñador, ¿qué esperas?
${
  state.isPresaleActive
    ? `⏳ Si pagas hoy: S/${state.actBothPrice} (2 fechas) o S/${state.actSinglePrice} (1 fecha) ≤ Vie 18 — luego S/60 / S/35. ¡Aprovecha!`
    : `🎟️ Hoy: ACT S/${state.actBothPrice} (2 fechas) · S/${state.actSinglePrice} (1 fecha).`
}
⚪🟢🟣 Dulces a la venta (reserva con anticipación)
📲 DM ⬇️ @BEARDLYREU

#apelo #dulcera #bbkparty #zoomgay #slammed #slamboy #slamgay #slamfuck #SlamRush`,
        };
      }
      if (channel === 'IG') {
        return {
          title: '📷 COPY IG · PAS AGOTADO · SOLO CUPOS ACT',
          supportsChannelSwitch: true,
          text: `🚨 PAS AGOTADO · SOLO CUPOS ACT · GANGx2 +18

📅 Sáb 19 dic · 11 PM | Dom 20 dic · 4 PM
📍 Lima Norte · ubicación reservada
⚡ Quedan únicamente cupos ACT. Reserva tu acceso por interno.

📲 DM ⬇️ @BEARDLYREU
#LimaNorte #BearLimaNorte #CuartoPrivado #Masc4Masc`,
        };
      }
      return {
        title: '𝕏 TUIT X.COM (+18) · SOLO CUPOS ACT',
        supportsChannelSwitch: true,
        text: `🚨 PAS AGOTADO · SOLO CUPOS ACT · GANGx2
📅 Sáb 19 dic · 11 PM | Dom 20 dic · 4 PM
📍 Lima Norte · ubicación reservada

Encuentro privado +18. Últimos cupos exclusivos para ACT.
📲 Reserva por DM ⬇️ @BEARDLYREU`,
      };
    }
    case 'FLYER_TARIFAS':
      return {
        title: '🔒 COPY PRIVADO · TARIFAS ACT (SOLO DM)',
        supportsChannelSwitch: false,
        text: `🔒 PIEZA PRIVADA · SOLO DM · GANGx2 (+18)
📅 Sáb 19 dic · 11 PM | Dom 20 dic · 4 PM
📍 Lima Norte · ubicación reservada

🚫 PAS: AGOTADO
⚡ SOLO CUPOS ACT:
• Hasta 18/12 (Preventa): S/50 ambas fechas · S/27 una fecha
• Desde 19/12: S/60 ambas fechas · S/35 una fecha
(${state.isPresaleActive ? `Vigente hoy: S/${state.actBothPrice} ambas · S/${state.actSinglePrice} una` : `Tarifa vigente hoy: S/${state.actBothPrice} ambas · S/${state.actSinglePrice} una`})

💳 Yape / Plin: 904 265 831
Confirma importe y cupo por DM. El abono se verifica manualmente antes de confirmar el acceso.
📲 DM ⬇️ @BEARDLYREU`,
      };
    case 'CARRUSEL_OSOS':
      return {
        title: '📖 COPY CARRUSEL 1 · TIPOS DE OSOS',
        supportsChannelSwitch: false,
        text: `🐻 8 tipos de osos en cuarto privado: Clásico, Muscle, Moreno, Wolf, Otter, Daddy y Chaser. La previa de Navidad y Año Nuevo sin poses.
👉 19 & 20 Dic en Lima Norte · DM ⬇️ @BEARDLYREU

#TiposDeOsos #BearCommunity #OsosLimaNorte #Masc4Masc`,
      };
    case 'CARRUSEL_MACHO_ALFA':
      return {
        title: '📖 COPY CARRUSEL 2 · CÓDIGO GANGBANG',
        supportsChannelSwitch: false,
        text: `🔥 Manual de 8 láminas: macho alfa, balance ACT/PAS/VERS, látex y cero celulares a puerta cerrada.
👉 19 & 20 Dic en Lima Norte · DM ⬇️ @BEARDLYREU

#MachoAlfa #CuartoPrivado #OsosLimaNorte #Masc4Masc`,
      };
    case 'CARRUSEL_CHEM_USERS':
      return {
        title: '📖 COPY CARRUSEL 3 · AFTER DULCERO',
        supportsChannelSwitch: false,
        text: `🌙 8 claves after dulcero: agua cada 40 min, pausas y cuidado del grupo en la previa de Navidad y Año Nuevo (Lima Norte).
👉 19 & 20 Dic · DM ⬇️ @BEARDLYREU

#AfterDulcero #ComunidadBear #LimaNorte`,
      };
    case 'CONTEO_POV_IG':
      return {
        title: '🎬 COPY REEL / POV CUARTO',
        supportsChannelSwitch: false,
        text: `🔑 POV: 11 PM a puerta cerrada en Lima Norte antes de Navidad y Año Nuevo. Cero celulares, solo piel y látex (19 & 20 Dic).
📩 DM ⬇️ @BEARDLYREU

#POV #CuartoPrivado #BearLimaNorte #SoloAdultos`,
      };
    case 'HILO_VISUAL_X':
      return {
        title: '𝕏 COPY HILO VISUAL (X / IG)',
        supportsChannelSwitch: false,
        text: `01/04 🖤 Previa Navidad & Año Nuevo en Lima Norte: cero celulares y 100% tensión a puerta cerrada.
GANGx2 · 19 & 20 Dic 📲 DM ⬇️ @BEARDLYREU`,
      };
    case 'ESTADO_WSP':
      return {
        title: '📱 COPY STORY / ESTADO',
        supportsChannelSwitch: false,
        text: countdownCopy,
      };
    case 'FLYER_BLOWERS':
      return {
        title: '🔗 COPY THEBLOWERS (+18)',
        supportsChannelSwitch: false,
        text: `Síganos en TheBlowers:
https://bit.ly/blowchem

🎄 Reu Dulcera Gangbang · Previa Navidad & Año Nuevo (Lima Norte)
📅 Sáb 19 (11 PM) · Dom 20 (4 PM) · ⚪🟢🟣 Dulces (reserva antes)
📲 DM ⬇️ @BEARDLYREU

#apelo #dulcera #bbkparty #zoomgay #slammed #slamboy #slamgay #slamfuck #SlamRush`,
      };
    case 'FLYER_INVITACION_WSP':
      return {
        title: '💬 COPY INVITACIÓN WHATSAPP (2 GRUPOS)',
        supportsChannelSwitch: false,
        text: `💬 CANALES OFICIALES WHATSAPP · BEARDLY +18

1) ${CAMPAIGN_INFO.whatsappGeneralName}
BEARDLY · Comunidad masculina +18 en Lima. Barba, vello, actitud y estilos diversos. Reus BBK y avisos. Respeto, consentimiento y discreción.
🔗 ${CAMPAIGN_INFO.whatsappGeneralUrl}

2) ${CAMPAIGN_INFO.whatsappGangx2Name}
GANGx2 · 19–20 DIC · Lima Norte. PAS agotado; quedan cupos ACT. Tarifas y acceso por DM: @BEARDLYREU. +18 · Respeto · Discreción.
🔗 ${CAMPAIGN_INFO.whatsappGangx2Url}

🌐 Web oficial para elegir grupo: https://web.beardly.workers.dev/`,
      };
    case 'FLYER_INVITACION_TELEGRAM':
      return {
        title: '✈️ COPY INVITACIÓN TELEGRAM (BEARDLY | GANGx2 +18)',
        supportsChannelSwitch: false,
        text: `BEARDLY | GANGx2 +18
GANGx2 · 19–20 DIC · Lima Norte. PAS agotado; quedan cupos ACT. Info: @beardlyxxx. +18 · Respeto · Discreción.

👥 Grupo Telegram: ${CAMPAIGN_INFO.telegramGroupUrl}
📩 Usuario Telegram (info directa): ${CAMPAIGN_INFO.telegramHandle}
🌐 Web oficial: https://web.beardly.workers.dev/`,
      };
    case 'FLYER_GRUPO_X':
      return {
        title: '𝕏 COPY INVITACIÓN GRUPO X.COM',
        supportsChannelSwitch: false,
        text: `🔥 GANGx2 · ENCUENTRO PRIVADO +18
📅 Sáb 19 dic · 11 PM | Dom 20 dic · 4 PM · 📍 Lima Norte · ubicación reservada
🚫 PAS agotado · ⚡ Quedan cupos ACT

💬 Grupo Chat X.com: ${X_GROUP_URL}
📲 Tarifas y acceso por DM ⬇️ @BEARDLYREU`,
      };
    case 'MENU_DULCES':
      return {
        title: '⚪🟢🟣 COPY MENÚ DULCERO (DM / GRUPO X)',
        supportsChannelSwitch: false,
        text: `⚪ 🟢 🟣 MENÚ DULCERO · GANGx2 +18 (RESERVA CON ANTICIPACIÓN · MÍN. 3G)${statusBlock}

⚪ White Ice: S/30 x 1G
🟢 Green W33d: S/20 x 1G
🟣 Pink Tutu: S/45 x 1G

📲 Reserva al DM ⬇️ @BEARDLYREU o Grupo X: ${X_GROUP_URL}`,
      };
    default: {
      if (channel === 'BLOWERS') {
        return {
          title: '📢 COPY THEBLOWERS (+18)',
          supportsChannelSwitch: true,
          text: `Síganos en TheBlowers:
https://bit.ly/blowchem

🎄 Reu Dulcera Gangbang · Previa Navidad & Año Nuevo (Lima Norte)
📅 Sáb 19 (11 PM) · Dom 20 (4 PM) · ⚪🟢🟣 Dulces (reserva antes)
📲 DM ⬇️ @BEARDLYREU

#apelo #dulcera #bbkparty #zoomgay #slammed #slamboy #slamgay #slamfuck #SlamRush`,
        };
      }
      if (channel === 'IG') {
        return {
          title: '📢 COPY INSTAGRAM (NO XXX)',
          supportsChannelSwitch: true,
          text: `🔥 GANGx2 · ENCUENTRO PRIVADO +18
📅 Sáb 19 dic · 11 PM | Dom 20 dic · 4 PM · 📍 Lima Norte · ubicación reservada${statusBlock}

${guestMention}
📲 Info y acceso por DM ⬇️ @BEARDLYREU

#LimaNorte #BearCommunity #Masc4Masc`,
        };
      }
      return {
        title: '📢 COPY X.COM (+18)',
        supportsChannelSwitch: true,
        text: `🔥 GANGx2 · ENCUENTRO PRIVADO +18
📅 Sáb 19 dic · 11 PM | Dom 20 dic · 4 PM · 📍 Lima Norte · ubicación reservada${statusInline}

${guestMention}
📲 Info y acceso por DM ⬇️ @BEARDLYREU`,
      };
    }
  }
};

const IMAGES_NSFW = RECOVERED_IBB_IMAGES;

const IMAGES_SFW = [
  rawMorenoBearLatex,
  rawMirrorMorenoDuo,
  rawRoomAfterhoursChill,
  rawLatinoWideSuite,
  xbannerDarkBg,
];

interface FlyerGrupoXProps {
  bgImage: string;
  secondaryBgImage?: string;
  blendMode?: 'screen' | 'color-dodge' | 'overlay' | 'soft-light' | 'difference' | 'multiply' | 'luminosity';
  blendOpacity?: number;
  isCensored?: boolean;
  layoutSize?: LayoutSize;
  overlayStyle?: OverlayStyleId;
  designVariant?: DesignVariantId;
  layoutMode?: LayoutVariantId;
  roleTarget?: 'ACTIVOS' | 'PASIVOS';
  peruState?: PeruCampaignState;
}

const FlyerGrupoX: React.FC<FlyerGrupoXProps> = ({
  bgImage,
  secondaryBgImage,
  blendMode,
  blendOpacity,
  isCensored = false,
  layoutSize = 'STORY',
  overlayStyle = 'DARK',
  designVariant = 1,
  layoutMode = 'EDITORIAL',
  roleTarget = 'ACTIVOS',
  peruState,
}) => {
  const theme = getPosterTheme(designVariant, overlayStyle);
  const state = peruState ?? getPeruCampaignState();
  const statusLine = getFlyerStatusLine(roleTarget, state, false);
  const isMinimal = layoutMode === 'MINIMALISTA';
  const isStory = layoutSize === 'STORY';
  const isSquare = layoutSize === 'SQUARE';
  const isTweet = layoutSize === 'TWEET';

  const safeAreaPadding = isStory
    ? 'py-14 px-20'
    : isTweet
      ? 'py-7 px-16'
      : isSquare
        ? 'py-10 px-14'
        : 'py-12 px-20';
  const logoWidth = isStory ? 'w-[180px]' : isTweet ? 'w-[140px]' : isSquare ? 'w-[138px]' : 'w-[160px]';
  const datePrimarySize = isStory ? 'text-[56px]' : isSquare ? 'text-[40px]' : 'text-[48px]';
  const dateSecondarySize = isStory ? 'text-[44px]' : isSquare ? 'text-[32px]' : 'text-[38px]';
  const heroWordmarkSize = isStory ? 'text-[130px]' : isSquare ? 'text-[84px]' : 'text-[108px]';

  if (isTweet) {
    return (
      <div className="w-full h-full relative bg-zinc-950 font-sans flex items-center justify-between overflow-hidden select-none">
        <BackgroundLayer
          bgImage={bgImage}
          secondaryBgImage={secondaryBgImage}
          blendMode={blendMode}
          blendOpacity={blendOpacity}
          isCensored={isCensored}
          overlayStyle={overlayStyle}
          designVariant={designVariant}
          hasSnowflakes={theme.hasSnowflakes}
          watermarkOpacity="opacity-10"
          layoutMode={layoutMode}
        />
        <div className="absolute left-3.5 inset-y-4 z-20 flex items-center pointer-events-none">
          <span className="poster-vertical-up font-sans font-black text-[22px] tracking-[0.12em] uppercase text-white/90 poster-stroke-sm">
            CHAT OFICIAL X.COM
          </span>
        </div>
        <div className="absolute right-3.5 inset-y-4 z-20 flex items-center pointer-events-none">
          <span className={`poster-vertical-down font-sans font-black text-[22px] tracking-[0.12em] uppercase ${theme.date1Color} opacity-95 poster-stroke-sm`}>
            LIMA NORTE · RESERVADA
          </span>
        </div>
        <div className={`relative z-20 w-full h-full flex items-center justify-between ${safeAreaPadding} gap-10`}>
          <div className="flex flex-col justify-between h-full items-start text-left min-w-0 flex-1">
            <img src={logoBeardly} alt="Beardly" style={{ filter: theme.logoGlowFilter }} className={`${logoWidth} object-contain`} crossOrigin="anonymous" />
            <div className="my-auto flex flex-col items-start gap-2.5">
              <div className="flex items-baseline gap-3 leading-[0.86]">
                <span className="font-poster font-extrabold mm-title-white text-[90px] tracking-[0.01em]">GRUPO</span>
                <span className={`font-poster font-extrabold ${theme.heroAccentClass} text-[90px]`}>X</span>
              </div>
              <h2 className="font-sans font-black mm-title-white text-[26px] tracking-[0.02em] uppercase leading-tight">
                GANGx2 · ENCUENTRO PRIVADO <span className={theme.subtitleAccent}>+18</span>
              </h2>
            </div>
            <div className={`${theme.surfaceFrameClass} bg-black/90 rounded-xl px-4 py-2 inline-flex items-center gap-4 flex-wrap`}>
              <span className={`font-sans font-black text-[24px] uppercase tracking-[0.04em] ${theme.dmColor} leading-none`}>
                PIDE LINK AL DM ⬇️
              </span>
              <SocialHandleRow size="sm" />
            </div>
          </div>
          <div className="flex flex-col items-end justify-between h-full text-right shrink-0">
            <span className="font-sans font-black text-[24px] tracking-[0.04em] uppercase text-white/90 leading-none pt-1">
              CUARTO PRIVADO · +18
            </span>
            <div className="flex flex-col items-end leading-[0.98] my-auto gap-2">
              <div className={`font-sans font-black uppercase tracking-[0.01em] poster-stroke-lg ${theme.date1Color} text-[48px] whitespace-nowrap`}>
                SÁB 19 DIC · 11 PM
              </div>
              <div className="font-sans font-black uppercase tracking-[0.01em] mm-title-white text-[38px] whitespace-nowrap">
                DOM 20 DIC · 4 PM
              </div>
            </div>
            {statusLine && (
              <span className={`font-sans font-black text-[24px] uppercase tracking-[0.04em] poster-stroke-sm ${theme.preventaColor}`}>
                {statusLine}
              </span>
            )}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full h-full relative bg-zinc-950 font-sans flex items-center justify-center overflow-hidden select-none">
      <BackgroundLayer
        bgImage={bgImage}
        secondaryBgImage={secondaryBgImage}
        blendMode={blendMode}
        blendOpacity={blendOpacity}
        isCensored={isCensored}
        overlayStyle={overlayStyle}
        designVariant={designVariant}
        hasSnowflakes={theme.hasSnowflakes}
        watermarkOpacity="opacity-10"
        layoutMode={layoutMode}
      />
      {!isMinimal && (
        <>
          <div className={`hidden sm:flex absolute ${isSquare ? 'left-3' : 'left-4'} inset-y-14 z-20 flex-col justify-between items-center pointer-events-none`}>
            <span className={`poster-vertical-up font-sans font-black uppercase tracking-[0.12em] ${theme.date1Color} opacity-95 poster-stroke-sm ${isStory ? 'text-[30px]' : isSquare ? 'text-[21px]' : 'text-[25px]'}`}>
              CHAT OFICIAL X.COM
            </span>
            <div className="w-px flex-1 bg-white/25 my-4" />
          </div>
          <div className={`hidden sm:flex absolute ${isSquare ? 'right-3' : 'right-4'} inset-y-14 z-20 flex-col justify-between items-center pointer-events-none`}>
            <span className={`poster-vertical-down font-sans font-black uppercase tracking-[0.12em] text-white/90 poster-stroke-sm ${isStory ? 'text-[30px]' : isSquare ? 'text-[21px]' : 'text-[25px]'}`}>
              LIMA NORTE · RESERVADA
            </span>
            <div className="w-px flex-1 bg-white/25 my-4" />
          </div>
        </>
      )}
      <div className={`relative z-20 w-full h-full flex flex-col justify-between items-center text-center ${safeAreaPadding}`}>
        <div className="w-full flex flex-row items-start justify-between z-30 shrink-0 gap-6">
          <img src={logoBeardly} alt="Beardly" style={{ filter: theme.logoGlowFilter }} className={`${logoWidth} relative z-10 object-contain`} crossOrigin="anonymous" />
          <div className="flex flex-col items-end text-right leading-none pt-2 shrink-0">
            <span className={`font-sans font-black uppercase tracking-[0.05em] poster-stroke-sm ${theme.dmColor} ${isStory ? 'text-[34px]' : isSquare ? 'text-[24px]' : 'text-[29px]'}`}>
              19 &amp; 20 DIC · +18
            </span>
          </div>
        </div>
        <div className={`w-full z-30 my-auto flex flex-col items-center justify-center ${isStory ? 'gap-6' : isSquare ? 'gap-4' : 'gap-5'}`}>
          <div className="w-full flex flex-col items-center leading-[0.98] gap-1.5">
            <div className={`font-sans font-black uppercase tracking-[0.01em] poster-stroke-lg ${theme.date1Color} ${datePrimarySize}`}>
              SÁB 19 DIC · 11 PM
            </div>
            <div className={`font-sans font-black uppercase tracking-[0.01em] mm-title-white ${dateSecondarySize}`}>
              DOM 20 DIC · 4 PM
            </div>
          </div>
          <div className="flex items-center justify-center gap-4 my-1 max-w-[96%]">
            <span className={`poster-vertical-up font-sans font-black uppercase tracking-[0.08em] ${theme.preventaColor} poster-stroke border-l-2 border-white/30 pl-2 leading-none ${isStory ? 'text-[30px]' : isSquare ? 'text-[21px]' : 'text-[25px]'}`}>
              GANGx2 · X.COM
            </span>
            <div className="flex items-baseline justify-center gap-3 leading-[0.86]">
              <span className={`font-poster font-extrabold mm-title-white ${heroWordmarkSize} tracking-[0.01em]`}>GRUPO</span>
              <span className={`font-poster font-extrabold ${theme.heroAccentClass} ${heroWordmarkSize} tracking-[0.01em]`}>X</span>
            </div>
          </div>
          <h1 className={`font-sans font-black uppercase tracking-[0.025em] mm-title-white ${isStory ? 'text-[33px]' : isSquare ? 'text-[23px]' : 'text-[28px]'} leading-tight max-w-[95%] text-center`}>
            ENCUENTRO PRIVADO <span className={theme.subtitleAccent}>+18</span> · LIMA NORTE
          </h1>
        </div>
        <div className={`w-full z-30 flex flex-col items-center justify-end shrink-0 pb-1 text-center ${isStory ? 'gap-3' : 'gap-2'}`}>
          {statusLine && (
            <div className={`font-sans font-black uppercase tracking-[0.04em] poster-stroke ${isStory ? 'text-[33px]' : isSquare ? 'text-[23px]' : 'text-[28px]'} ${theme.preventaColor} leading-tight max-w-[95%]`}>
              {statusLine}
            </div>
          )}
          <div className={`${theme.surfaceFrameClass} bg-black/90 rounded-2xl ${isStory ? 'px-7 py-3.5 gap-5' : isSquare ? 'px-5 py-2.5 gap-3.5' : 'px-6 py-3 gap-4'} inline-flex items-center justify-center flex-wrap`}>
            <span className={`font-sans font-black uppercase tracking-[0.04em] ${theme.dmColor} leading-none ${isStory ? 'text-[32px]' : isSquare ? 'text-[23px]' : 'text-[28px]'}`}>
              ÚNETE AL GRUPO X POR DM ⬇️
            </span>
            <SocialHandleRow size={isStory ? 'md' : 'sm'} />
          </div>
        </div>
      </div>
    </div>
  );
};

function App() {
  const [overlayStyles, setOverlayStyles] = useState<Record<string, 'NONE' | 'RED' | 'DARK' | 'CYAN' | 'PINK' | 'GOLD'>>({});
  const [selectedFormat, setSelectedFormat] = useState<Format>('FLYER_PRINCIPAL');
  const [currentSize, setCurrentSize] = useState<LayoutSize>('STORY');
  const [contactChannel] = useState<'TELEGRAM'>('TELEGRAM');
  const [activeCountdown, setActiveCountdown] = useState<CountdownVariant>('2D');
  const [layoutMode, setLayoutMode] = useState<LayoutVariantId>('EDITORIAL');
  const [isComparatorOpen, setIsComparatorOpen] = useState(false);
  const [povCustomHeadline, setPovCustomHeadline] = useState('');
  const [povCustomSubtitle, setPovCustomSubtitle] = useState('');
  
  // Interactive Countdown Customization State
  const [countdownCategory, setCountdownCategory] = useState<'PREVENTA' | 'DULCERO' | 'EVENTO'>('PREVENTA');
  const [countdownUnit, setCountdownUnit] = useState<'DIAS' | 'HORAS' | 'SPECIAL'>('DIAS');
  const [countdownValue, setCountdownValue] = useState<number>(2);
  const [countdownSpecial, setCountdownSpecial] = useState<'HOY' | 'MANANA' | 'RANGE' | 'CLOSED' | null>(null);
  
  const [scale, setScale] = useState(0.5);
  const [isExporting, setIsExporting] = useState(false);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [isCensored, setIsCensored] = useState(false);
  const [flyerRole, setFlyerRole] = useState<'ACTIVOS' | 'PASIVOS'>('ACTIVOS');
  const [imageIndexes, setImageIndexes] = useState<Record<string, number>>({});
  const [customBgImages, setCustomBgImages] = useState<Record<string, string>>({});

  // Kit Visual + Copys Operativos de los 2 Grupos WhatsApp (FOTO_GRUPO_WSP)
  const [wspGroupVariant, setWspGroupVariant] = useState<WhatsAppGroupVariantId>('BEARDLY_GENERAL');
  const [wspVariantBg, setWspVariantBg] = useState<Record<WhatsAppGroupVariantId, string>>({
    BEARDLY_GENERAL: WHATSAPP_GROUPS_DEFAULT.BEARDLY_GENERAL.defaultBg,
    MACHO_HOTEL: WHATSAPP_GROUPS_DEFAULT.MACHO_HOTEL.defaultBg,
  });
  const [wspGroupCopies, setWspGroupCopies] = useState<
    Record<WhatsAppGroupVariantId, Pick<WhatsAppGroupCopyConfig, 'name' | 'description' | 'welcome'>>
  >({
    BEARDLY_GENERAL: {
      name: WHATSAPP_GROUPS_DEFAULT.BEARDLY_GENERAL.name,
      description: WHATSAPP_GROUPS_DEFAULT.BEARDLY_GENERAL.description,
      welcome: WHATSAPP_GROUPS_DEFAULT.BEARDLY_GENERAL.welcome,
    },
    MACHO_HOTEL: {
      name: WHATSAPP_GROUPS_DEFAULT.MACHO_HOTEL.name,
      description: WHATSAPP_GROUPS_DEFAULT.MACHO_HOTEL.description,
      welcome: WHATSAPP_GROUPS_DEFAULT.MACHO_HOTEL.welcome,
    },
  });
  const [showWspCircleGuide, setShowWspCircleGuide] = useState<boolean>(true);
  
  // Reloj Perú & Previsualización de Fecha (Regla 3)
  const [previewDateIso, setPreviewDateIso] = useState<string>(() => {
    try {
      return localStorage.getItem(DATE_PREVIEW_STORAGE_KEY) || '';
    } catch {
      return '';
    }
  });
  const peruState = getPeruCampaignState(previewDateIso || null);

  useEffect(() => {
    try {
      if (previewDateIso) {
        localStorage.setItem(DATE_PREVIEW_STORAGE_KEY, previewDateIso);
      } else {
        localStorage.removeItem(DATE_PREVIEW_STORAGE_KEY);
      }
    } catch {
      // ignore storage errors
    }
  }, [previewDateIso]);

  // Fused DM Sequence & Publish Copy State
  const [dmMemberName, setDmMemberName] = useState('');
  const [dmChannel, setDmChannel] = useState<LeadChannel>('X');
  const [dmModality, setDmModality] = useState<ModalityOption>('POR_DEFINIR');
  const [dmDatesScope, setDmDatesScope] = useState<DatesScopeOption>('POR_DEFINIR');
  const [dmPaymentStatus, setDmPaymentStatus] = useState<PaymentStatus>('SIN_PAGO');
  const [dmWspConsent, setDmWspConsent] = useState<WspConsentStatus>('PENDIENTE');
  const [dmIncludeDulces, setDmIncludeDulces] = useState(false);
  const [dmStoppedInterest, setDmStoppedInterest] = useState(false);
  const [dmXGroupCase, setDmXGroupCase] = useState<'BOTH' | 'IN_GROUP' | 'NOT_IN_GROUP'>('BOTH');
  const [dmStepFilter, setDmStepFilter] = useState<'ALL' | 1 | 2 | 3 | 4>('ALL');
  const [publishChannel, setPublishChannel] = useState<'X' | 'IG' | 'BLOWERS'>('X');
  const dmSequenceRef = useRef<HTMLDivElement>(null);
  const [showToast, setShowToast] = useState(false);
  const [toastMessage, setToastMessage] = useState('¡COPIADO!');
  const [exportedImage, setExportedImage] = useState<string | null>(null);

  // Editorial Calendar persisted in localStorage + JSON backup
  const [editorialCalendar, setEditorialCalendar] = useState<EditorialCampaignItem[]>(() => {
    try {
      const raw = localStorage.getItem(CALENDAR_STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      }
    } catch {
      // fallback to defaults
    }
    return DEFAULT_EDITORIAL_CALENDAR;
  });
  const [calendarPhaseFilter, setCalendarPhaseFilter] = useState<'ALL' | 1 | 2 | 3 | 4 | 5>('ALL');
  const [calendarChannelFilter, setCalendarChannelFilter] = useState<string>('ALL');
  const [calendarFormatFilter, setCalendarFormatFilter] = useState<string>('ALL');
  const [calendarCampaignFilter, setCalendarCampaignFilter] = useState<string>('ALL');
  const [calendarDateFilter, setCalendarDateFilter] = useState<string>('ALL');
  const [expandedAnalyticsId, setExpandedAnalyticsId] = useState<string | null>(null);

  const [recentExports, setRecentExports] = useState<RecentExportRecord[]>(() => {
    try {
      const raw = localStorage.getItem(RECENT_EXPORTS_STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) return parsed;
      }
    } catch {
      // fallback
    }
    return [];
  });

  useEffect(() => {
    try {
      localStorage.setItem(RECENT_EXPORTS_STORAGE_KEY, JSON.stringify(recentExports.slice(0, 12)));
    } catch {
      // ignore storage quota errors
    }
  }, [recentExports]);

  const defaultCarouselMap: Record<string, CreativeEditorialSlide[]> = {
    CARRUSEL_OSOS: CAROUSEL_CULTURA_BEAR.slides,
    CARRUSEL_MACHO_ALFA: CAROUSEL_MASCULINIDAD_CODIGO.slides,
    CARRUSEL_CHEM_USERS: CAROUSEL_AFTER_SESIONES.slides,
  };

  const [carouselEdits, setCarouselEdits] = useState<Record<string, CreativeEditorialSlide[]>>(() => {
    try {
      const raw = localStorage.getItem(CAROUSEL_EDITS_STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed && typeof parsed === 'object') return parsed;
      }
    } catch {
      // fallback
    }
    return {};
  });

  useEffect(() => {
    try {
      localStorage.setItem(CAROUSEL_EDITS_STORAGE_KEY, JSON.stringify(carouselEdits));
    } catch {
      // ignore
    }
  }, [carouselEdits]);

  const [carouselFontScale, setCarouselFontScale] = useState<number>(1);
  const [carouselShowSafeZones, setCarouselShowSafeZones] = useState<boolean>(false);
  const [carouselMobileFrame, setCarouselMobileFrame] = useState<boolean>(false);

  useEffect(() => {
    try {
      localStorage.setItem(CALENDAR_STORAGE_KEY, JSON.stringify(editorialCalendar));
    } catch {
      // ignore storage errors
    }
  }, [editorialCalendar]);

  const updateCalendarStatus = (id: string, status: EditorialPostStatus) => {
    setEditorialCalendar((prev) => prev.map((item) => (item.id === id ? { ...item, status } : item)));
  };

  const updateCalendarAnalytics = (
    id: string,
    field: keyof ManualPieceAnalytics,
    rawValue: string
  ) => {
    const numeric = rawValue.trim() === '' ? undefined : Math.max(0, Number(rawValue));
    setEditorialCalendar((prev) =>
      prev.map((item) => {
        if (item.id !== id) return item;
        const nextAnalytics: ManualPieceAnalytics = { ...(item.analytics || {}) };
        if (numeric === undefined || Number.isNaN(numeric)) {
          delete nextAnalytics[field];
        } else {
          nextAnalytics[field] = numeric;
        }
        return { ...item, analytics: nextAnalytics };
      })
    );
  };

  const exportCalendarJson = () => {
    const payload = {
      exportedAt: new Date().toISOString(),
      campaign: CAMPAIGN_INFO.eventName,
      items: editorialCalendar,
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `gangx2-calendario-${peruState.effectiveDateIso}.json`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    setToastMessage('CALENDARIO EXPORTADO EN JSON');
    setShowToast(true);
  };

  const handleImportCalendarJson = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(String(reader.result || '{}'));
        const items = Array.isArray(parsed) ? parsed : parsed?.items;
        if (!Array.isArray(items) || items.length === 0) {
          setToastMessage('JSON DE CALENDARIO INVÁLIDO');
          setShowToast(true);
          return;
        }
        setEditorialCalendar(items);
        setToastMessage(`CALENDARIO IMPORTADO (${items.length} PIEZAS)`);
        setShowToast(true);
      } catch {
        setToastMessage('ERROR AL LEER JSON DE CALENDARIO');
        setShowToast(true);
      }
    };
    reader.readAsText(file);
    e.target.value = '';
  };

  const resetEditorialCalendar = () => {
    setEditorialCalendar(DEFAULT_EDITORIAL_CALENDAR);
    setToastMessage('CALENDARIO RESTABLECIDO');
    setShowToast(true);
  };

  // Carousel, Guest Photo Variant & New Format Selectors
  const [carouselSlide, setCarouselSlide] = useState<number>(0);
  const [carouselViewMode, setCarouselViewMode] = useState<'SINGLE' | 'ALL'>('ALL');
  const [carouselSlideImages, setCarouselSlideImages] = useState<Record<string, Record<number, string>>>({});
  const [planificadorTab, setPlanificadorTab] = useState<'CALENDAR' | 'POSTS' | 'STORIES' | 'CARROUSELS' | 'IDEAS_PC'>('CALENDAR');
  const [principalGuestVariant, setPrincipalGuestVariant] = useState<GuestPhotoVariant>('DUAL');
  const [povTemplateIdx, setPovTemplateIdx] = useState<number>(0);
  const [xThreadCardIdx, setXThreadCardIdx] = useState<number>(0);

  const getSlidesForCarousel = (format: string): CreativeEditorialSlide[] =>
    carouselEdits[format] || defaultCarouselMap[format] || CAROUSEL_CULTURA_BEAR.slides;

  const updateCarouselSlideField = (
    format: string,
    slideIdx: number,
    updater: (slide: CreativeEditorialSlide) => CreativeEditorialSlide
  ) => {
    const base = [...getSlidesForCarousel(format)];
    if (!base[slideIdx]) return;
    base[slideIdx] = updater(base[slideIdx]);
    setCarouselEdits((prev) => ({ ...prev, [format]: base }));
  };

  const moveCarouselSlide = (format: string, slideIdx: number, direction: -1 | 1) => {
    const base = [...getSlidesForCarousel(format)];
    const targetIdx = slideIdx + direction;
    if (targetIdx < 0 || targetIdx >= base.length) return;
    const temp = base[slideIdx];
    base[slideIdx] = base[targetIdx];
    base[targetIdx] = temp;
    setCarouselEdits((prev) => ({ ...prev, [format]: base }));
    setCarouselSlide(targetIdx);
  };

  const duplicateCarouselSlide = (format: string, slideIdx: number) => {
    const base = [...getSlidesForCarousel(format)];
    const current = base[slideIdx];
    if (!current) return;
    const copy: CreativeEditorialSlide = {
      ...current,
      chapter: `${current.chapter} (COPIA)`,
      points: [{ ...current.points[0] }, { ...current.points[1] }],
    };
    base.splice(slideIdx + 1, 0, copy);
    setCarouselEdits((prev) => ({ ...prev, [format]: base }));
    setCarouselSlide(slideIdx + 1);
  };

  const resetCarouselSeries = (format: string) => {
    setCarouselEdits((prev) => {
      const next = { ...prev };
      delete next[format];
      return next;
    });
    setCarouselSlide(0);
    setToastMessage('CARRUSEL RESTABLECIDO');
    setShowToast(true);
  };

  const dmLibrary = buildFullDmLibrary({
    memberName: dmMemberName,
    channel: dmChannel,
    modality: dmModality,
    datesScope: dmDatesScope,
    paymentStatus: dmPaymentStatus,
    xGroupStatus: dmXGroupCase,
    wspConsent: dmWspConsent,
    includeDulces: dmIncludeDulces,
    stoppedInterest: dmStoppedInterest,
    peruState,
  });

  const filteredDmLibrary =
    dmStepFilter === 'ALL' ? dmLibrary : dmLibrary.filter((item) => item.stepNumber === dmStepFilter);

  // En Modo IG (NO XXX) usa solo fotos raw látex SFW; en Modo X/WSP (+18) incluye galería ImgBB +18
  const getCarouselImageForSlide = (format: string, slideIdx: number): string => {
    const manualSlideImg = carouselSlideImages[format]?.[slideIdx];
    const allowedPool = isCensored ? IMAGES_SFW : [...IMAGES_NSFW, ...IMAGES_SFW];
    if (manualSlideImg && (allowedPool.includes(manualSlideImg) || manualSlideImg.startsWith('data:'))) {
      return manualSlideImg;
    }
    const baseIdx = imageIndexes[format] ?? 0;
    const defaultPool = isCensored ? IMAGES_SFW : IMAGES_NSFW;
    return defaultPool[(baseIdx + slideIdx) % defaultPool.length];
  };

  const setCarouselImageForSlide = (format: string, slideIdx: number, imgUrl: string) => {
    setCarouselSlideImages(prev => ({
      ...prev,
      [format]: {
        ...(prev[format] || {}),
        [slideIdx]: imgUrl
      }
    }));
  };

  // Radical Design Variants state
  const [principalDesignVariant, setPrincipalDesignVariant] = useState<FlyerDesignVariant>(1);
  const [countdownDesignVariant, setCountdownDesignVariant] = useState<CountdownDesignVariant>(1);

  const getCalculatedCountdownData = () => {
    const activeEventUnit = peruState.isDay2 ? '4 PM' : '11 PM';
    const activeEventBanner = peruState.isDay2
      ? '🔥 ¡HOY DOM 20 DIC · 4 PM! · GANGx2 REU DULCERA +18'
      : '🔥 ¡HOY SÁB 19 DIC · 11 PM! · GANGx2 REU DULCERA +18';

    if (countdownCategory === 'EVENTO') {
      if (countdownSpecial === 'HOY') {
        return { prefix: 'HOY', num: 'HOY', unit: activeEventUnit, subUnitLabel: 'PUERTA ABIERTA', banner: activeEventBanner };
      }
      if (countdownSpecial === 'MANANA') {
        return { prefix: 'FALTA', num: '1', unit: 'DÍA', subUnitLabel: 'PARA GANGx2', banner: '🔥 ¡MAÑANA SAB 19 DIC · 11 PM & DOM 20 DIC · 4 PM!' };
      }
      if (countdownUnit === 'DIAS') {
        return {
          prefix: countdownValue === 1 ? 'FALTA' : 'FALTAN',
          num: String(countdownValue),
          unit: countdownValue === 1 ? 'DÍA' : 'DÍAS',
          subUnitLabel: 'PARA GANGx2',
          banner: `🔥 FALTAN ${countdownValue} DÍAS PARA GANGx2 (SAB 19 · 11 PM & DOM 20 · 4 PM)`,
        };
      }
      if (countdownUnit === 'HORAS') {
        return {
          prefix: countdownValue === 1 ? 'FALTA' : 'FALTAN',
          num: String(countdownValue),
          unit: countdownValue === 1 ? 'HORA' : 'HORAS',
          subUnitLabel: 'PARA GANGx2',
          banner: `⚡ FALTAN ${countdownValue} HORAS · SAB 19 DIC · 11 PM`,
        };
      }
    }

    if (countdownCategory === 'PREVENTA') {
      if (!peruState.isPresaleActive || countdownSpecial === 'CLOSED') {
        return {
          prefix: 'ETAPA',
          num: 'HOY',
          unit: 'PUERTA',
          subUnitLabel: 'TARIFA REGULAR',
          banner: '🚫 PREVENTA CERRADA · TARIFA VIGENTE AL DM @BEARDLYREU',
        };
      }
      if (countdownSpecial === 'HOY') {
        return {
          prefix: 'HOY',
          num: 'HOY',
          unit: 'CIERRE',
          subUnitLabel: 'PREVENTA VIE 18',
          banner: '🚨 HOY VIE 18 DIC CIERRA PREVENTA · SI PAGAS HOY: PAS S/80 · ACT S/50',
        };
      }
      if (countdownSpecial === 'RANGE') {
        return {
          prefix: 'HASTA',
          num: '18',
          unit: 'DICIEMBRE',
          subUnitLabel: 'CIERRE PREVENTA',
          banner: '🎟️ SI PAGAS HOY: PAS S/80 · ACT S/50 (HASTA VIE 18 DIC) · ¡APROVECHA!',
        };
      }
      if (countdownUnit === 'DIAS') {
        return {
          prefix: countdownValue === 1 ? 'FALTA' : 'FALTAN',
          num: String(countdownValue),
          unit: countdownValue === 1 ? 'DÍA' : 'DÍAS',
          subUnitLabel: 'CIERRE PREVENTA',
          banner: `⏳ CIERRE PREVENTA EN ${countdownValue} ${countdownValue === 1 ? 'DÍA' : 'DÍAS'} · SI PAGAS HOY APROVECHAS`,
        };
      }
      if (countdownUnit === 'HORAS') {
        return {
          prefix: countdownValue === 1 ? 'FALTA' : 'FALTAN',
          num: String(countdownValue),
          unit: countdownValue === 1 ? 'HORA' : 'HORAS',
          subUnitLabel: 'CIERRE PREVENTA',
          banner: `🚨 ${countdownValue} ${countdownValue === 1 ? 'HORA' : 'HORAS'} PARA EL CIERRE · SI PAGAS HOY APROVECHAS`,
        };
      }
    }

    if (countdownCategory === 'DULCERO') {
      if (countdownSpecial === 'HOY') {
        return { prefix: 'HOY', num: '3G', unit: 'MÍNIMO', subUnitLabel: 'RESERVA ANTES', banner: '⚪🟢🟣 RESERVA CON ANTICIPACIÓN · MÍN. 3G · DM @BEARDLYREU' };
      }
      if (countdownSpecial === 'RANGE') {
        return { prefix: 'REU', num: '19·20', unit: 'DIC', subUnitLabel: 'REU DULCERA +18', banner: '⚪🟢🟣 DULCES · MÍN. 3G · RESERVA AL DM @BEARDLYREU' };
      }
      if (countdownUnit === 'DIAS') {
        return {
          prefix: countdownValue === 1 ? 'FALTA' : 'FALTAN',
          num: String(countdownValue),
          unit: countdownValue === 1 ? 'DÍA' : 'DÍAS',
          subUnitLabel: 'RESERVA ANTES',
          banner: `⚪🟢🟣 FALTAN ${countdownValue} ${countdownValue === 1 ? 'DÍA' : 'DÍAS'} · RESERVA DULCES ANTES`,
        };
      }
      if (countdownUnit === 'HORAS') {
        return {
          prefix: countdownValue === 1 ? 'FALTA' : 'FALTAN',
          num: String(countdownValue),
          unit: countdownValue === 1 ? 'HORA' : 'HORAS',
          subUnitLabel: 'PARA GANGx2',
          banner: `⚪🟢🟣 FALTAN ${countdownValue} ${countdownValue === 1 ? 'HORA' : 'HORAS'} PARA GANGx2`,
        };
      }
    }

    return peruState.isPresaleActive
      ? { prefix: 'FALTAN', num: '6', unit: 'DÍAS', subUnitLabel: 'CIERRE PREVENTA', banner: 'PREVENTA ≤ VIE 18 DIC · SI PAGAS HOY APROVECHA' }
      : { prefix: 'FECHA', num: '19·20', unit: 'DIC', subUnitLabel: 'REU DULCERA +18', banner: 'GANGx2 · REU DULCERA +18 · DM @BEARDLYREU' };
  };

  const getCalculatedCountdownCopy = () => {
    const data = getCalculatedCountdownData();
    const statusLine = getFlyerStatusLine(flyerRole, peruState, false);
    const preventaTag = statusLine ? `\n${statusLine}` : '';
    const contactInfo = `📲 DM ⬇️ @BEARDLYREU | 💬 ${X_GROUP_URL}`;

    if (countdownCategory === 'EVENTO') {
      if (countdownSpecial === 'HOY') {
        return `${data.banner}\n📅 Sáb 19 (11 PM) & Dom 20 (4 PM) · 📍 Lima Norte${preventaTag}\n${contactInfo}`;
      }
      if (countdownSpecial === 'MANANA') {
        return `🔥 ¡MAÑANA SÁB 19 (11 PM) & DOM 20 (4 PM)! · 📍 Lima Norte${preventaTag}\n${contactInfo}`;
      }
      if (countdownUnit === 'DIAS') {
        return `🔥 FALTAN ${countdownValue} ${countdownValue === 1 ? 'DÍA' : 'DÍAS'} · GANGx2 REU DULCERA +18\n📅 Sáb 19 (11 PM) & Dom 20 (4 PM) · 📍 Lima Norte${preventaTag}\n${contactInfo}`;
      }
      if (countdownUnit === 'HORAS') {
        return `⚡ ¡FALTAN ${countdownValue} ${countdownValue === 1 ? 'HORA' : 'HORAS'}! GANGx2 (Sáb 19 · 11 PM & Dom 20 · 4 PM)\n📍 Lima Norte${preventaTag}\n${contactInfo}`;
      }
    }

    if (countdownCategory === 'PREVENTA') {
      const presaleSummary = 'Si pagas hoy: PAS S/80 (S/40) · ACT S/50 (S/27) — luego S/100 / S/60. ¡Aprovecha!';
      if (!peruState.isPresaleActive || countdownSpecial === 'CLOSED') {
        return `📢 PUERTA: PAS S/100 (S/60) · ACT S/60 (S/35)\n🔥 GANGx2 · Sáb 19 (11 PM) & Dom 20 (4 PM) · 📍 Lima Norte\n${contactInfo}`;
      }
      if (countdownSpecial === 'HOY') {
        return `🚨 ¡HOY VIE 18 CIERRA PREVENTA! ${presaleSummary}\n🔥 GANGx2 · Sáb 19 (11 PM) & Dom 20 (4 PM)\n${contactInfo}`;
      }
      if (countdownSpecial === 'RANGE') {
        return `🎟️ PREVENTA ≤ VIE 18: ${presaleSummary}\n🔥 GANGx2 · Sáb 19 (11 PM) & Dom 20 (4 PM)\n${contactInfo}`;
      }
      if (countdownUnit === 'DIAS') {
        return `⏳ FALTAN ${countdownValue} ${countdownValue === 1 ? 'DÍA' : 'DÍAS'} (${presaleSummary})\n${contactInfo}`;
      }
      if (countdownUnit === 'HORAS') {
        return `🚨 ¡ÚLTIMAS ${countdownValue} ${countdownValue === 1 ? 'HORA' : 'HORAS'}! (${presaleSummary})\n${contactInfo}`;
      }
    }

    if (countdownCategory === 'DULCERO') {
      return `⚪ 🟢 🟣 MENÚ DULCERO · RESERVA CON ANTICIPACIÓN (MÍN. 3G)\n⚪ White Ice S/30 · 🟢 Green W33d S/20 · 🟣 Pink Tutu S/45 (x 1G)\n${contactInfo}`;
    }

    return `${data.banner}\n📅 Sáb 19 (11 PM) & Dom 20 (4 PM) · 📍 Lima Norte${preventaTag}\n${contactInfo}`;
  };

  useEffect(() => {
    if (showToast) {
      const timer = setTimeout(() => setShowToast(false), 2000);
      return () => clearTimeout(timer);
    }
  }, [showToast]);

  const containerRef = useRef<HTMLDivElement>(null);
  const flyerRef = useRef<HTMLDivElement>(null);

  const isStudioFullPageFormat = (fmt: Format): boolean =>
    fmt === 'DASHBOARD' ||
    fmt === 'GROWTH_OPS' ||
    fmt === 'REELS_STUDIO' ||
    fmt === 'BANCO_COPYS' ||
    fmt === 'BIBLIOTECA_ACTIVOS' ||
    fmt === 'PERFILES_REDES' ||
    fmt === 'PLANIFICADOR_INSTAGRAM' ||
    fmt === 'CRM_DECISION_BOARD';

  useEffect(() => {
    const updateScale = () => {
      if (containerRef.current && !isStudioFullPageFormat(selectedFormat)) {
        const rect = containerRef.current.getBoundingClientRect();
        const availW = Math.max(240, rect.width - 48);
        const availH = Math.max(240, rect.height - 48);
        const targetW = SIZES[currentSize].width;
        const targetH = SIZES[currentSize].height;

        const scaleW = availW / targetW;
        const scaleH = availH / targetH;
        setScale(Math.max(0.18, Math.min(scaleW, scaleH, 1)));
      }
    };

    updateScale();
    let observer: ResizeObserver | null = null;
    if (containerRef.current && typeof ResizeObserver !== 'undefined') {
      observer = new ResizeObserver(updateScale);
      observer.observe(containerRef.current);
    }
    window.addEventListener('resize', updateScale);
    return () => {
      observer?.disconnect();
      window.removeEventListener('resize', updateScale);
    };
  }, [selectedFormat, isSidebarOpen, currentSize, carouselViewMode]);

  useEffect(() => {
     if(FORMATS[selectedFormat]?.defaultSize) {
         setCurrentSize(FORMATS[selectedFormat].defaultSize!);
     }
     if (
       selectedFormat === 'CARRUSEL_OSOS' ||
       selectedFormat === 'CARRUSEL_MACHO_ALFA' ||
       selectedFormat === 'CARRUSEL_CHEM_USERS'
     ) {
       setCarouselSlide(0);
       setCarouselViewMode('ALL');
     }
  }, [selectedFormat]);

  // Helpers to convert oklab/oklch/color-mix/color(...) functions to rgb/rgba to prevent export errors in html2canvas / html-to-image
  const colorStringToRgb = (colorStr: string): string => {
    if (!colorStr || typeof colorStr !== 'string') return 'rgba(0,0,0,0)';
    const trimmed = colorStr.trim();
    if (!trimmed || trimmed === 'transparent') return 'rgba(0,0,0,0)';
    try {
      const canvas = document.createElement('canvas');
      canvas.width = 1;
      canvas.height = 1;
      const ctx = canvas.getContext('2d', { willReadFrequently: true });
      if (!ctx) return 'rgba(0,0,0,0)';
      ctx.clearRect(0, 0, 1, 1);
      ctx.fillStyle = '#000000';
      ctx.fillStyle = trimmed;
      const testSentinel = ctx.fillStyle;
      if (trimmed.toLowerCase() !== '#000000' && trimmed.toLowerCase() !== 'black' && trimmed.toLowerCase() !== 'rgb(0, 0, 0)') {
        ctx.clearRect(0, 0, 1, 1);
        ctx.fillStyle = trimmed;
      }
      ctx.fillRect(0, 0, 1, 1);
      const data = ctx.getImageData(0, 0, 1, 1).data;
      const r = data[0];
      const g = data[1];
      const b = data[2];
      const a = data[3];
      if (a === 255 && testSentinel) {
        return `rgb(${r}, ${g}, ${b})`;
      }
      if (a === 0) return 'rgba(0, 0, 0, 0)';
      return `rgba(${r}, ${g}, ${b}, ${Number((a / 255).toFixed(3))})`;
    } catch {
      return 'rgba(0,0,0,0.5)';
    }
  };

  const hasUnsupportedColorFunc = (text: string): boolean =>
    Boolean(text && /oklab|oklch|color-mix\s*\(|color\s*\(|\blab\s*\(|\blch\s*\(/i.test(text));

  const convertCssOklabToRgb = (cssText: string): string => {
    if (!cssText || typeof cssText !== 'string') return cssText;
    if (!hasUnsupportedColorFunc(cssText)) return cssText;

    let result = '';
    let i = 0;
    while (i < cssText.length) {
      const sub = cssText.slice(i);
      const match = sub.match(/^(oklab|oklch|color-mix|color|lab|lch)\s*\(/i);
      if (match) {
        const start = i;
        let depth = 0;
        let j = i + match[0].length - 1;
        for (; j < cssText.length; j++) {
          if (cssText[j] === '(') depth++;
          else if (cssText[j] === ')') {
            depth--;
            if (depth === 0) break;
          }
        }
        if (depth === 0 && j < cssText.length) {
          const fullFunc = cssText.slice(start, j + 1);
          if (fullFunc.includes('var(')) {
            result += 'rgba(0, 0, 0, 0)';
          } else {
            const innerCleaned = fullFunc.replace(/(oklab|oklch|lab|lch)\([^()]+\)/gi, (m) => colorStringToRgb(m));
            result += colorStringToRgb(innerCleaned);
          }
          i = j + 1;
          continue;
        }
      }
      result += cssText[i];
      i++;
    }
    // Final sweep so tokens like "in oklab" inside @supports or leftover specs never reach html2canvas parser
    return result
      .replace(/\bin\s+(oklab|oklch|lab|lch)\b/gi, 'in srgb')
      .replace(/(oklab|oklch|lab|lch)\s*\([^)]*\)/gi, 'rgba(0, 0, 0, 0.5)');
  };

  const sanitizeElementTree = (rootEl: HTMLElement) => {
    const elements = [rootEl, ...Array.from(rootEl.querySelectorAll<HTMLElement>('*'))];
    const colorProps = [
      'color',
      'background-color',
      'border-color',
      'border-top-color',
      'border-right-color',
      'border-bottom-color',
      'border-left-color',
      'box-shadow',
      'text-shadow',
      'outline-color',
      'fill',
      'stroke',
      'background-image',
      'background',
      'text-decoration-color',
      'accent-color',
      'caret-color',
    ];

    elements.forEach((el) => {
      if (el.style && el.style.cssText && hasUnsupportedColorFunc(el.style.cssText)) {
        el.style.cssText = convertCssOklabToRgb(el.style.cssText);
      }

      try {
        const view = el.ownerDocument?.defaultView || window;
        const computed = view.getComputedStyle(el);
        colorProps.forEach((prop) => {
          const val = computed.getPropertyValue(prop);
          if (val && hasUnsupportedColorFunc(val)) {
            const converted = convertCssOklabToRgb(val);
            el.style.setProperty(prop, converted, 'important');
          }
        });
      } catch {
        // ignore
      }
    });
  };

  const sanitizeSingleElement = (el: HTMLElement) => {
    if (el.style && el.style.cssText && hasUnsupportedColorFunc(el.style.cssText)) {
      el.style.cssText = convertCssOklabToRgb(el.style.cssText);
    }
    try {
      const view = el.ownerDocument?.defaultView || window;
      const computed = view.getComputedStyle(el);
      const rootColorProps = ['color', 'background-color', 'background-image', 'border-color'];
      rootColorProps.forEach((prop) => {
        const val = computed.getPropertyValue(prop);
        if (val && hasUnsupportedColorFunc(val)) {
          el.style.setProperty(prop, convertCssOklabToRgb(val), 'important');
        }
      });
    } catch {
      // ignore
    }
  };

  const sanitizeClonedDocument = (clonedDoc: Document, clonedEl?: HTMLElement | null) => {
    // 1. Freeze computed RGB/RGBA colors on :root, body, and exported subtree BEFORE rewriting stylesheets
    if (clonedDoc.documentElement) {
      sanitizeSingleElement(clonedDoc.documentElement);
    }
    if (clonedDoc.body && clonedDoc.body !== clonedEl) {
      sanitizeSingleElement(clonedDoc.body);
    }
    if (clonedEl) {
      sanitizeElementTree(clonedEl);
    } else if (clonedDoc.body) {
      sanitizeElementTree(clonedDoc.body);
    }

    const extractSheetCss = (sheet: CSSStyleSheet | null): string => {
      if (!sheet) return '';
      try {
        const rules = sheet.cssRules;
        if (!rules) return '';
        let css = '';
        for (let idx = 0; idx < rules.length; idx++) {
          css += rules[idx].cssText + '\n';
        }
        return css;
      } catch {
        return '';
      }
    };

    // Map original document stylesheets by href in case cloned iframe hasn't populated linkEl.sheet yet
    const originalSheetsByHref = new Map<string, string>();
    try {
      for (let i = 0; i < document.styleSheets.length; i++) {
        const s = document.styleSheets[i];
        if (s.href) {
          const css = extractSheetCss(s);
          if (css) originalSheetsByHref.set(s.href, css);
        }
      }
    } catch {
      // ignore
    }

    // 2. Inline & sanitize all readable <link rel="stylesheet"> sheets (Tailwind v4 Vite bundle emits oklab/color-mix)
    const linkEls = Array.from(clonedDoc.querySelectorAll<HTMLLinkElement>('link[rel="stylesheet"]'));
    linkEls.forEach((linkEl) => {
      const href = linkEl.href || linkEl.getAttribute('href') || '';
      const css = extractSheetCss(linkEl.sheet) || (href ? originalSheetsByHref.get(href) || '' : '');
      if (css && hasUnsupportedColorFunc(css)) {
        const styleReplacement = clonedDoc.createElement('style');
        styleReplacement.textContent = convertCssOklabToRgb(css);
        linkEl.parentNode?.insertBefore(styleReplacement, linkEl);
        linkEl.remove();
      }
    });

    // 3. Sanitize all <style> tags inside the cloned document (reading both textContent and CSSOM sheet.cssRules)
    const styleEls = Array.from(clonedDoc.querySelectorAll('style'));
    styleEls.forEach((styleEl) => {
      const sheetCss = extractSheetCss(styleEl.sheet);
      const rawCss = styleEl.textContent || sheetCss;
      if (rawCss && hasUnsupportedColorFunc(rawCss)) {
        styleEl.textContent = convertCssOklabToRgb(rawCss);
      } else if (!styleEl.textContent && sheetCss) {
        styleEl.textContent = sheetCss;
      }
    });
  };

  const inlineCloneImages = async (cloneRoot: HTMLElement) => {
    const imgs = Array.from(cloneRoot.querySelectorAll<HTMLImageElement>('img'));
    await Promise.all(
      imgs.map(async (img) => {
        const src = img.getAttribute('src') || img.src;
        if (!src || src.startsWith('data:') || src.startsWith('blob:')) return;
        try {
          const isCrossOrigin = /^https?:\/\//i.test(src) && !src.startsWith(window.location.origin);
          const res = await fetch(src, {
            mode: isCrossOrigin ? 'cors' : 'same-origin',
            cache: isCrossOrigin ? 'no-store' : 'default',
          });
          if (!res.ok) return;
          const blob = await res.blob();
          const dataUrl = await new Promise<string>((resolve, reject) => {
            const reader = new FileReader();
            reader.onloadend = () => resolve(typeof reader.result === 'string' ? reader.result : '');
            reader.onerror = () => reject(new Error('FileReader failed'));
            reader.readAsDataURL(blob);
          });
          if (dataUrl) {
            img.src = dataUrl;
          }
        } catch {
          // Keep original src if fetch fails
        }
      })
    );
  };

  const cachedFontEmbedCssRef = useRef<string | null>(null);

  const getInlinedGoogleFontsCss = async (): Promise<string> => {
    if (cachedFontEmbedCssRef.current !== null) return cachedFontEmbedCssRef.current;
    const googleFontsUrl =
      'https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@700;800&family=Outfit:wght@600;700;800;900&family=Rubik:wght@600;700;800;900&family=Syne:wght@700;800&display=swap';
    try {
      const res = await fetch(googleFontsUrl, { mode: 'cors' });
      if (!res.ok) throw new Error('Font CSS fetch failed');
      let css = await res.text();
      const urlMatches = Array.from(css.matchAll(/url\((https:\/\/fonts\.gstatic\.com[^)]+)\)/g));
      const uniqueUrls = Array.from(new Set(urlMatches.map((m) => m[1])));
      const urlToDataUrl = new Map<string, string>();
      await Promise.all(
        uniqueUrls.map(async (fontUrl) => {
          try {
            const fRes = await fetch(fontUrl, { mode: 'cors' });
            if (!fRes.ok) return;
            const blob = await fRes.blob();
            const dataUrl = await new Promise<string>((resolve, reject) => {
              const reader = new FileReader();
              reader.onloadend = () => resolve(typeof reader.result === 'string' ? reader.result : '');
              reader.onerror = () => reject(new Error('Font FileReader failed'));
              reader.readAsDataURL(blob);
            });
            if (dataUrl) urlToDataUrl.set(fontUrl, dataUrl);
          } catch {
            // skip single font file failure
          }
        })
      );
      urlToDataUrl.forEach((dataUrl, fontUrl) => {
        css = css.split(fontUrl).join(dataUrl);
      });
      cachedFontEmbedCssRef.current = css;
      return css;
    } catch {
      cachedFontEmbedCssRef.current = '';
      return '';
    }
  };

  const renderElementToJpegDataUrl = async (
    sourceEl: HTMLElement,
    targetWidth: number,
    targetHeight: number,
    quality: number = 0.98
  ): Promise<string> => {
    const cloneContainer = document.createElement('div');
    cloneContainer.style.position = 'fixed';
    cloneContainer.style.left = '-10000px';
    cloneContainer.style.top = '0px';
    cloneContainer.style.width = `${targetWidth}px`;
    cloneContainer.style.height = `${targetHeight}px`;
    cloneContainer.style.overflow = 'hidden';
    cloneContainer.style.zIndex = '-99999';
    cloneContainer.style.transform = 'none';
    cloneContainer.style.pointerEvents = 'none';

    const clone = sourceEl.cloneNode(true) as HTMLElement;
    clone.style.transform = 'none';
    clone.style.margin = '0';
    clone.style.padding = '0';
    clone.style.width = `${targetWidth}px`;
    clone.style.height = `${targetHeight}px`;
    clone.style.position = 'relative';
    clone.style.fontFamily = '"Outfit", "Rubik", ui-sans-serif, system-ui, sans-serif';

    cloneContainer.appendChild(clone);
    document.body.appendChild(cloneContainer);

    try {
      const [, fontEmbedCSS] = await Promise.all([
        inlineCloneImages(clone),
        getInlinedGoogleFontsCss(),
      ]);
      await new Promise((r) => setTimeout(r, 150));

      try {
        return await toJpeg(clone, {
          width: targetWidth,
          height: targetHeight,
          quality,
          pixelRatio: 1,
          backgroundColor: '#09090b',
          skipAutoScale: true,
          ...(fontEmbedCSS ? { fontEmbedCSS } : {}),
        });
      } catch {
        try {
          const canvas = await html2canvas(clone, {
            useCORS: true,
            allowTaint: false,
            scale: 1,
            width: targetWidth,
            height: targetHeight,
            scrollX: 0,
            scrollY: 0,
            backgroundColor: '#09090b',
            logging: false,
            onclone: (clonedDoc, clonedEl) => {
              if (fontEmbedCSS) {
                const fontStyle = clonedDoc.createElement('style');
                fontStyle.textContent = fontEmbedCSS;
                clonedDoc.head.appendChild(fontStyle);
              }
              sanitizeClonedDocument(clonedDoc, clonedEl);
            },
          });
          return canvas.toDataURL('image/jpeg', quality);
        } catch {
          return await toJpeg(clone, {
            width: targetWidth,
            height: targetHeight,
            quality,
            pixelRatio: 1,
            backgroundColor: '#09090b',
            skipAutoScale: true,
            skipFonts: true,
          });
        }
      }
    } finally {
      if (document.body.contains(cloneContainer)) {
        document.body.removeChild(cloneContainer);
      }
    }
  };

  const renderElementToPngDataUrl = async (
    sourceEl: HTMLElement,
    targetWidth: number,
    targetHeight: number
  ): Promise<string> => {
    const cloneContainer = document.createElement('div');
    cloneContainer.style.position = 'fixed';
    cloneContainer.style.left = '-10000px';
    cloneContainer.style.top = '0px';
    cloneContainer.style.width = `${targetWidth}px`;
    cloneContainer.style.height = `${targetHeight}px`;
    cloneContainer.style.overflow = 'hidden';
    cloneContainer.style.zIndex = '-99999';
    cloneContainer.style.transform = 'none';
    cloneContainer.style.pointerEvents = 'none';

    const clone = sourceEl.cloneNode(true) as HTMLElement;
    clone.style.transform = 'none';
    clone.style.margin = '0';
    clone.style.padding = '0';
    clone.style.width = `${targetWidth}px`;
    clone.style.height = `${targetHeight}px`;
    clone.style.position = 'relative';
    clone.style.fontFamily = '"Outfit", "Rubik", ui-sans-serif, system-ui, sans-serif';

    cloneContainer.appendChild(clone);
    document.body.appendChild(cloneContainer);

    try {
      const [, fontEmbedCSS] = await Promise.all([
        inlineCloneImages(clone),
        getInlinedGoogleFontsCss(),
      ]);
      await new Promise((r) => setTimeout(r, 150));

      try {
        return await toPng(clone, {
          width: targetWidth,
          height: targetHeight,
          pixelRatio: 1,
          backgroundColor: '#050507',
          skipAutoScale: true,
          ...(fontEmbedCSS ? { fontEmbedCSS } : {}),
        });
      } catch {
        try {
          const canvas = await html2canvas(clone, {
            useCORS: true,
            allowTaint: false,
            scale: 1,
            width: targetWidth,
            height: targetHeight,
            scrollX: 0,
            scrollY: 0,
            backgroundColor: '#050507',
            logging: false,
            onclone: (clonedDoc, clonedEl) => {
              if (fontEmbedCSS) {
                const fontStyle = clonedDoc.createElement('style');
                fontStyle.textContent = fontEmbedCSS;
                clonedDoc.head.appendChild(fontStyle);
              }
              sanitizeClonedDocument(clonedDoc, clonedEl);
            },
          });
          return canvas.toDataURL('image/png');
        } catch {
          return await toPng(clone, {
            width: targetWidth,
            height: targetHeight,
            pixelRatio: 1,
            backgroundColor: '#050507',
            skipAutoScale: true,
            skipFonts: true,
          });
        }
      }
    } finally {
      if (document.body.contains(cloneContainer)) {
        document.body.removeChild(cloneContainer);
      }
    }
  };

  const buildCompactThumbnail = async (dataUrl: string): Promise<string | undefined> => {
    try {
      const img = new Image();
      img.src = dataUrl;
      await new Promise<void>((resolve, reject) => {
        img.onload = () => resolve();
        img.onerror = () => reject(new Error('Thumbnail load error'));
      });
      const maxW = 160;
      const ratio = maxW / Math.max(1, img.width);
      const canvas = document.createElement('canvas');
      canvas.width = maxW;
      canvas.height = Math.max(1, Math.round(img.height * ratio));
      const ctx = canvas.getContext('2d');
      if (!ctx) return undefined;
      ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
      return canvas.toDataURL('image/jpeg', 0.68);
    } catch {
      return undefined;
    }
  };

  const recordExportHistory = async (
    fileName: string,
    type: 'JPG' | 'ZIP',
    fullDataUrl?: string
  ) => {
    const thumb = fullDataUrl ? await buildCompactThumbnail(fullDataUrl) : undefined;
    const theme = getPosterTheme(principalDesignVariant, overlayStyles[selectedFormat] || FORMATS[selectedFormat]?.defaultOverlay || 'DARK');
    const record: RecentExportRecord = {
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      fileName,
      formatKey: selectedFormat,
      formatLabel: FORMATS[selectedFormat]?.label || selectedFormat,
      sizeLabel: SIZES[currentSize].label,
      modeLabel: isCensored ? 'Modo IG (NO XXX)' : 'X / WSP (+18)',
      layoutVariant: LAYOUT_VARIANT_META[layoutMode].shortLabel,
      atmosphereLabel: theme.atmosphereName,
      type,
      exportedAt: new Date().toISOString(),
      thumbnailDataUrl: thumb,
    };
    setRecentExports((prev) => [record, ...prev].slice(0, 12));
  };

  const handleDownloadPng = async (forcedVariant?: WhatsAppGroupVariantId) => {
    if (!flyerRef.current || isStudioFullPageFormat(selectedFormat)) return;
    if (forcedVariant && forcedVariant !== wspGroupVariant) {
      setWspGroupVariant(forcedVariant);
      await new Promise((r) => setTimeout(r, 180));
    }
    setIsExporting(true);
    try {
      if (document.fonts) {
        await document.fonts.ready;
      }
      await new Promise((r) => setTimeout(r, 180));

      const targetWidth = selectedFormat === 'FOTO_GRUPO_WSP' ? 1080 : SIZES[currentSize].width;
      const targetHeight = selectedFormat === 'FOTO_GRUPO_WSP' ? 1080 : SIZES[currentSize].height;
      const dataUrl = await renderElementToPngDataUrl(flyerRef.current, targetWidth, targetHeight);

      if (!dataUrl || dataUrl === 'data:,') {
        throw new Error('Canvas rendering produced an empty PNG image');
      }

      const activeGroupTag = forcedVariant || wspGroupVariant;
      const fileName =
        selectedFormat === 'FOTO_GRUPO_WSP'
          ? `BEARDLY_WSP_${activeGroupTag}_1080x1080_${Date.now()}.png`
          : `BEARDLY_${selectedFormat}_${currentSize}_${Date.now()}.png`;
      const link = document.createElement('a');
      link.download = fileName;
      link.href = dataUrl;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);

      await recordExportHistory(fileName, 'JPG', dataUrl);
      setExportedImage(dataUrl);
      setToastMessage('¡IMAGEN PNG 1080×1080 EXPORTADA!');
      setShowToast(true);
    } catch (err: any) {
      console.error('PNG Export Error:', err);
      setToastMessage('⚠️ No se pudo exportar el PNG');
      setShowToast(true);
    } finally {
      setIsExporting(false);
    }
  };

  const handleDownload = async () => {
    if (!flyerRef.current || isStudioFullPageFormat(selectedFormat)) return;
    if (selectedFormat === 'FOTO_GRUPO_WSP') {
      await handleDownloadPng();
      return;
    }
    setIsExporting(true);
    try {
      if (document.fonts) {
        await document.fonts.ready;
      }
      await new Promise(r => setTimeout(r, 180));

      const targetWidth = SIZES[currentSize].width;
      const targetHeight = SIZES[currentSize].height;
      const dataUrl = await renderElementToJpegDataUrl(flyerRef.current, targetWidth, targetHeight, 0.98);

      if (!dataUrl || dataUrl === 'data:,') {
        throw new Error('Canvas rendering produced an empty image');
      }

      const fileName = `BEARDLY_${selectedFormat}_${flyerRole}_${currentSize}_${Date.now()}.jpg`;
      const link = document.createElement('a');
      link.download = fileName;
      link.href = dataUrl;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);

      await recordExportHistory(fileName, 'JPG', dataUrl);
      setExportedImage(dataUrl);
      setToastMessage('¡FLYER JPG EXPORTADO EN ALTA CALIDAD!');
      setShowToast(true);
    } catch (err: any) {
      console.error('Export Error:', err);
      try {
        if (flyerRef.current) {
          const canvas = await html2canvas(flyerRef.current, {
            useCORS: true,
            allowTaint: true,
            scale: 1,
            backgroundColor: '#09090b',
            logging: false,
            onclone: (clonedDoc, clonedEl) => sanitizeClonedDocument(clonedDoc, clonedEl),
          });
          const fallbackUrl = canvas.toDataURL('image/jpeg', 0.95);
          const fallbackName = `BEARDLY_${selectedFormat}_${flyerRole}_${currentSize}_${Date.now()}.jpg`;
          await recordExportHistory(fallbackName, 'JPG', fallbackUrl);
          setExportedImage(fallbackUrl);
          setToastMessage('¡FLYER GENERADO EN MODO COMPATIBILIDAD!');
          setShowToast(true);
          return;
        }
      } catch (fallbackErr) {
        console.error('Final fallback export error:', fallbackErr);
      }
      setToastMessage('⚠️ No se pudo renderizar algunas imágenes por CORS');
      setShowToast(true);
    } finally {
      setIsExporting(false);
    }
  };

  const handleExportCarouselZip = async () => {
    const isCarousel =
      selectedFormat === 'CARRUSEL_OSOS' ||
      selectedFormat === 'CARRUSEL_MACHO_ALFA' ||
      selectedFormat === 'CARRUSEL_CHEM_USERS';
    if (!isCarousel || isExporting) return;

    const totalSlides = getSlidesForCarousel(selectedFormat).length;
    const originalSlide = carouselSlide;
    setIsExporting(true);
    setToastMessage(`GENERANDO ${totalSlides} LÁMINAS EN ZIP...`);
    setShowToast(true);

    try {
      if (document.fonts) {
        await document.fonts.ready;
      }

      const zip = new JSZip();
      const targetWidth = SIZES[currentSize].width;
      const targetHeight = SIZES[currentSize].height;
      let coverThumbDataUrl: string | undefined;

      for (let i = 0; i < totalSlides; i++) {
        setCarouselSlide(i);
        await new Promise<void>((resolve) =>
          requestAnimationFrame(() => setTimeout(resolve, 260))
        );

        const currentElement = flyerRef.current;
        if (!currentElement) continue;

        const dataUrl = await renderElementToJpegDataUrl(currentElement, targetWidth, targetHeight, 0.96);
        if (i === 0 && dataUrl) {
          coverThumbDataUrl = dataUrl;
        }

        if (dataUrl && dataUrl.includes(',')) {
          const base64Data = dataUrl.split(',')[1];
          const numStr = String(i + 1).padStart(2, '0');
          zip.file(`${selectedFormat}_LAMINA_${numStr}.jpg`, base64Data, { base64: true });
        }
      }

      const zipFileName = `${selectedFormat}_${totalSlides}_LAMINAS_${Date.now()}.zip`;
      const blob = await zip.generateAsync({ type: 'blob' });
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = zipFileName;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);

      await recordExportHistory(zipFileName, 'ZIP', coverThumbDataUrl);
      setToastMessage(`¡${totalSlides} LÁMINAS EXPORTADAS EN ZIP!`);
      setShowToast(true);
    } catch (err) {
      console.error('Carousel ZIP export error:', err);
      setToastMessage('⚠️ Error al exportar las láminas en ZIP');
      setShowToast(true);
    } finally {
      setCarouselSlide(originalSlide);
      setIsExporting(false);
    }
  };

  const handleCopyText = (rawText: string) => {
    navigator.clipboard.writeText(rawText);
    setToastMessage('¡COPIADO!');
    setShowToast(true);
  };

  const cycleImage = () => {
     if (selectedFormat === 'FOTO_GRUPO_WSP') {
       const currentBg = wspVariantBg[wspGroupVariant];
       const currentIdx = SAFE_WHATSAPP_KIT_BACKGROUNDS.findIndex((item) => item.url === currentBg);
       const nextItem =
         SAFE_WHATSAPP_KIT_BACKGROUNDS[(currentIdx + 1) % SAFE_WHATSAPP_KIT_BACKGROUNDS.length];
       setWspVariantBg((prev) => ({
         ...prev,
         [wspGroupVariant]: nextItem.url,
       }));
       return;
     }
     setCustomBgImages(prev => {
       if (!prev[selectedFormat]) return prev;
       const next = { ...prev };
       delete next[selectedFormat];
       return next;
     });
     setImageIndexes(prev => ({
        ...prev,
        [selectedFormat]: ((prev[selectedFormat] ?? 0) + 1)
     }));
  };

  const handleCustomBgUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
     const file = e.target.files?.[0];
     if (!file) return;
     const reader = new FileReader();
     reader.onload = () => {
       if (typeof reader.result === 'string') {
         if (selectedFormat === 'FOTO_GRUPO_WSP') {
           setWspVariantBg((prev) => ({
             ...prev,
             [wspGroupVariant]: reader.result as string,
           }));
         } else {
           setCustomBgImages(prev => ({
             ...prev,
             [selectedFormat]: reader.result as string,
           }));
         }
       }
     };
     reader.readAsDataURL(file);
     e.target.value = '';
  };

  const resetDarkExclusiveBg = () => {
     if (selectedFormat === 'FOTO_GRUPO_WSP') {
       setWspVariantBg((prev) => ({
         ...prev,
         [wspGroupVariant]: WHATSAPP_GROUPS_DEFAULT[wspGroupVariant].defaultBg,
       }));
       return;
     }
     setCustomBgImages(prev => {
       if (!prev[selectedFormat]) return prev;
       const next = { ...prev };
       delete next[selectedFormat];
       return next;
     });
     setImageIndexes(prev => {
       if (prev[selectedFormat] === undefined) return prev;
       const next = { ...prev };
       delete next[selectedFormat];
       return next;
     });
  };

  const getCurrentImage = () => {
     if (selectedFormat === 'FOTO_GRUPO_WSP') {
       return wspVariantBg[wspGroupVariant] || WHATSAPP_GROUPS_DEFAULT[wspGroupVariant].defaultBg;
     }
     if (customBgImages[selectedFormat]) {
       return customBgImages[selectedFormat];
     }
     if (imageIndexes[selectedFormat] === undefined) {
       if (selectedFormat === 'BANNER_X') return xbannerDarkBg;
     }
     const currentList = isCensored ? IMAGES_SFW : IMAGES_NSFW;
     let defaultIdx = 0;
     if (selectedFormat === 'ESTADO_WSP') {
       const opt = COUNTDOWN_OPTIONS.find(o => o.id === activeCountdown);
       if (opt) defaultIdx = opt.imgIndex;
     }
     const idx = imageIndexes[selectedFormat] ?? defaultIdx;
     return currentList[idx % currentList.length];
  };

  const renderCarouselSlideByFormat = (
    format: string,
    slideIdx: number,
    overrideLayoutMode?: LayoutVariantId
  ) => {
    const overlayStyle = overlayStyles[format] || FORMATS[format]?.defaultOverlay || 'DARK';
    const slideBg = getCarouselImageForSlide(format, slideIdx);
    const activeLayoutMode = overrideLayoutMode || layoutMode;
    const activeSafeZones = carouselShowSafeZones && !isExporting && !overrideLayoutMode;
    const slidesOverride = getSlidesForCarousel(format);

    switch (format) {
      case 'CARRUSEL_OSOS':
        return (
          <CarouselTiposDeOsos
            slideIndex={slideIdx}
            layoutSize={currentSize}
            overlayStyle={overlayStyle}
            customBgImage={slideBg}
            designVariant={principalDesignVariant}
            layoutMode={activeLayoutMode}
            fontScale={carouselFontScale}
            showSafeZones={activeSafeZones}
            isCensored={isCensored}
            slidesOverride={slidesOverride}
            onSelectSlide={setCarouselSlide}
            roleTarget={flyerRole}
            peruState={peruState}
          />
        );
      case 'CARRUSEL_MACHO_ALFA':
        return (
          <CarouselMachoAlfa
            slideIndex={slideIdx}
            layoutSize={currentSize}
            overlayStyle={overlayStyle}
            customBgImage={slideBg}
            designVariant={principalDesignVariant}
            layoutMode={activeLayoutMode}
            fontScale={carouselFontScale}
            showSafeZones={activeSafeZones}
            isCensored={isCensored}
            slidesOverride={slidesOverride}
            onSelectSlide={setCarouselSlide}
            roleTarget={flyerRole}
            peruState={peruState}
          />
        );
      case 'CARRUSEL_CHEM_USERS':
        return (
          <CarouselChemUsers
            slideIndex={slideIdx}
            layoutSize={currentSize}
            overlayStyle={overlayStyle}
            customBgImage={slideBg}
            designVariant={principalDesignVariant}
            layoutMode={activeLayoutMode}
            fontScale={carouselFontScale}
            showSafeZones={activeSafeZones}
            isCensored={isCensored}
            slidesOverride={slidesOverride}
            onSelectSlide={setCarouselSlide}
            roleTarget={flyerRole}
            peruState={peruState}
          />
        );
      default:
        return null;
    }
  };

  const renderComponent = (overrideLayoutMode?: LayoutVariantId) => {
    const overlayStyle = overlayStyles[selectedFormat] || FORMATS[selectedFormat]?.defaultOverlay || 'DARK';
    const bgImage = getCurrentImage();
    const activeLayoutMode = overrideLayoutMode || layoutMode;
    const props = {
      bgImage,
      isCensored,
      layoutSize: currentSize,
      overlayStyle,
      contactChannel,
      roleTarget: flyerRole,
      peruState,
      layoutMode: activeLayoutMode,
    };
    switch (selectedFormat) {
      case 'FOTO_GRUPO_WSP':
        return (
          <GroupWspFlyer
            {...props}
            designVariant={principalDesignVariant}
            groupVariant={wspGroupVariant}
            groupTitleOverride={wspGroupCopies[wspGroupVariant].name}
            showCircularSafeGuide={showWspCircleGuide && !isExporting && !overrideLayoutMode}
          />
        );
      case 'FLYER_PRINCIPAL': return (
        <FlyerPrincipal
          {...props}
          variantStyle={principalDesignVariant}
          guestVariant={principalGuestVariant}
        />
      );
      case 'FLYER_ACTIVOS_FINAL': return (
        <FlyerActivosFinal
          {...props}
          designVariant={principalDesignVariant}
        />
      );
      case 'FLYER_TARIFAS': return (
        <TarifasFlyer
          {...props}
          designVariant={principalDesignVariant}
        />
      );
      case 'FLYER_BLOWERS': return (
        <FlyerBlowers
          {...props}
          designVariant={principalDesignVariant}
        />
      );
      case 'FLYER_INVITACION_WSP': return (
        <FlyerInvitacionWsp
          {...props}
          designVariant={principalDesignVariant}
        />
      );
      case 'FLYER_INVITACION_TELEGRAM': return (
        <FlyerInvitacionTelegram
          {...props}
          designVariant={principalDesignVariant}
        />
      );
      case 'FLYER_GRUPO_X': return (
        <FlyerGrupoX
          {...props}
          designVariant={principalDesignVariant}
        />
      );
      case 'BANNER_X': return (
        <XBannerFlyer
          {...props}
          designVariant={principalDesignVariant}
        />
      );
      case 'MENU_DULCES': return (
        <MenuDulcesFlyer
          {...props}
          designVariant={principalDesignVariant}
        />
      );
      case 'CARRUSEL_OSOS': return renderCarouselSlideByFormat('CARRUSEL_OSOS', carouselSlide, overrideLayoutMode);
      case 'CARRUSEL_MACHO_ALFA': return renderCarouselSlideByFormat('CARRUSEL_MACHO_ALFA', carouselSlide, overrideLayoutMode);
      case 'CARRUSEL_CHEM_USERS': return renderCarouselSlideByFormat('CARRUSEL_CHEM_USERS', carouselSlide, overrideLayoutMode);
      case 'CONTEO_POV_IG': return (
        <PovSuiteCard
          {...props}
          designVariant={principalDesignVariant}
          templateIndex={povTemplateIdx}
          customHeadline={povCustomHeadline || undefined}
          customSubtitle={povCustomSubtitle || undefined}
        />
      );
      case 'HILO_VISUAL_X': return (
        <XVisualThreadCard
          {...props}
          designVariant={principalDesignVariant}
          cardIndex={xThreadCardIdx}
        />
      );
      case 'ESTADO_WSP': return (
        <CountdownFlyer
          {...props}
          variant={activeCountdown}
          designVariant={countdownDesignVariant}
          customData={getCalculatedCountdownData()}
        />
      );
      default: return null;
    }
  };

  const isTextOnly = isStudioFullPageFormat(selectedFormat);

  return (
    <div className="flex h-screen bg-black text-white font-sans overflow-hidden">
      
      {/* Header */}
      <div className="fixed top-0 left-0 right-0 h-14 bg-black border-b border-zinc-800 z-50 flex items-center justify-between px-4 gap-3">
         <div className="flex items-center gap-4 min-w-0">
            <button onClick={() => setIsSidebarOpen(!isSidebarOpen)} className="md:hidden p-2 text-zinc-400 hover:text-white transition-colors shrink-0">
               {isSidebarOpen ? <X size={20} /> : <MenuIcon size={20} />}
            </button>
            <button
              onClick={() => setSelectedFormat('DASHBOARD')}
              className="font-display font-black text-red-500 tracking-[0.2em] text-base md:text-lg uppercase italic truncate text-left hover:text-red-400 transition-colors"
            >
              BEARDLY STUDIO
            </button>
         </div>
         
         <div className="flex items-center gap-2 shrink-0">
             {/* Clear Global Content Mode Switcher: X/WSP +18 vs IG Safe NO XXX */}
             <div className="flex items-center bg-zinc-900 border border-zinc-700/80 rounded-lg p-0.5 shadow-inner">
                <button
                  onClick={() => {
                    setIsCensored(false);
                    setPublishChannel('X');
                  }}
                  title="Fotos +18 para X.com, WhatsApp y grupos privados"
                  className={`flex items-center gap-1.5 px-2.5 py-1 rounded-md text-[10px] font-black uppercase tracking-wider transition-all ${
                    !isCensored
                      ? 'bg-red-600 text-white shadow'
                      : 'text-zinc-400 hover:text-white'
                  }`}
                >
                  <Eye size={12} />
                  <span>X / WSP (+18)</span>
                </button>
                <button
                  onClick={() => {
                    setIsCensored(true);
                    setPublishChannel('IG');
                  }}
                  title="Fotos seguras NO XXX y versión moderada sugestiva para Instagram Feed y Stories"
                  className={`flex items-center gap-1.5 px-2.5 py-1 rounded-md text-[10px] font-black uppercase tracking-wider transition-all ${
                    isCensored
                      ? 'bg-emerald-500 text-slate-950 shadow'
                      : 'text-zinc-400 hover:text-white'
                  }`}
                >
                  <EyeOff size={12} />
                  <span>MODO IG (NO XXX)</span>
                </button>
             </div>

             {/* Reloj Perú & Previsualización de Fecha (Regla 3) */}
             <div className="hidden md:flex items-center gap-1.5 bg-zinc-900 border border-zinc-700/80 rounded-lg px-2 py-1">
                <span className={`text-[9px] font-black uppercase ${peruState.isPreview ? 'text-amber-400' : 'text-emerald-400'}`}>
                  {peruState.isPreview ? 'SIM' : 'PE'}
                </span>
                <select
                  value={previewDateIso}
                  onChange={(e) => setPreviewDateIso(e.target.value)}
                  title="Reloj oficial hora local Perú (America/Lima) o fecha simulada para preparar piezas futuras"
                  className="bg-transparent text-[10px] font-bold text-zinc-200 outline-none cursor-pointer"
                >
                  <option value="" className="bg-zinc-900">En vivo ({peruState.realPeruDateIso})</option>
                  <option value="2026-12-12" className="bg-zinc-900">Previsualizar: Sáb 12 Dic (Histórico · snapshot 12/12 · solo simulación)</option>
                  <option value="2026-12-13" className="bg-zinc-900">Previsualizar: Dom 13 Dic (Corte operativo 13/12 · extensión por confirmar)</option>
                  <option value="2026-12-16" className="bg-zinc-900">Previsualizar: Mié 16 Dic (Vista simulada · validar tarifas antes de compartir)</option>
                  <option value="2026-12-18" className="bg-zinc-900">Previsualizar: Vie 18 Dic (Extensión de preventa por confirmar · simulación)</option>
                  <option value="2026-12-19" className="bg-zinc-900">Previsualizar: Sáb 19 Dic (Día 1 · ambas fechas ACT S/60 · PAS S/100)</option>
                  <option value="2026-12-20" className="bg-zinc-900">Previsualizar: Dom 20 Dic (Día 2 · tarifa de una fecha por confirmar)</option>
                </select>
             </div>

             <div className="hidden xl:flex items-center gap-2 px-3 py-1.5 rounded-full text-[10px] font-black bg-zinc-900 text-amber-400 border border-amber-500/40">
                <span>🔥 {peruState.statusBannerLabel}</span>
             </div>
         </div>
      </div>

      {/* Sidebar */}
      <div className={`fixed inset-y-0 left-0 w-64 bg-zinc-950 border-r border-zinc-800 z-40 transform transition-transform duration-300 md:translate-x-0 pt-14 flex flex-col ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full'}`}>
        
        <div className="p-3 border-b border-zinc-800 flex flex-col gap-2">
          <button 
            onClick={handleDownload}
            disabled={isTextOnly || isExporting}
            className="w-full bg-red-600 hover:bg-red-500 disabled:bg-zinc-900 disabled:text-zinc-600 text-white py-2.5 rounded-lg font-black text-xs uppercase tracking-widest flex items-center justify-center gap-2 transition-all active:scale-95 shadow-lg shadow-red-900/20"
          >
            <Download size={15} /> {selectedFormat === 'FOTO_GRUPO_WSP' ? 'EXPORTAR PNG 1:1' : 'EXPORTAR JPG'}
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-2.5 flex flex-col gap-5 pb-24 md:pb-6 scrollbar-hide">
          {GROUPS_ORDER.map(groupName => (
            <div key={groupName} className="flex flex-col gap-0.5">
               <span className="text-[9px] font-black text-zinc-600 uppercase tracking-[0.18em] px-2 mb-1">{groupName}</span>
               {(Object.keys(FORMATS) as Format[])
                 .filter(f => FORMATS[f].group === groupName)
                 .map(format => {
                    const meta = FORMATS[format];
                    const formatIsTextOnly = isStudioFullPageFormat(format);
                    const shortTag =
                      meta.recommendedMode === 'DARK_PIN'
                        ? (format === 'BANNER_X' ? 'PORTADA' : 'PIN')
                        : meta.recommendedMode === 'IG'
                          ? 'IG'
                          : meta.recommendedMode === 'X_WSP'
                            ? '+18'
                            : null;
                    const tagColor =
                      meta.recommendedMode === 'DARK_PIN'
                        ? 'text-amber-400'
                        : meta.recommendedMode === 'IG'
                          ? 'text-emerald-400'
                          : 'text-red-400';
                    return (
                      <button
                        key={format}
                        onClick={() => { setSelectedFormat(format); if (window.innerWidth < 768) setIsSidebarOpen(false); }}
                        className={`w-full text-left px-2.5 py-2 rounded-lg text-[11px] font-bold transition-all flex items-center justify-between gap-2 group border ${
                          selectedFormat === format 
                            ? 'bg-red-600/10 text-red-400 border-red-900/50 shadow-inner' 
                            : 'text-zinc-400 hover:bg-zinc-900 hover:text-zinc-200 border-transparent'
                        }`}
                      >
                        <span className="truncate">{meta.label}</span>
                        <span className="flex items-center gap-1.5 shrink-0">
                          {shortTag && (
                            <span className={`text-[9px] font-black uppercase tracking-wider ${tagColor}`}>
                              {shortTag}
                            </span>
                          )}
                          {formatIsTextOnly ? <FileText size={11} className="opacity-40" /> : <ChevronRight size={11} className={`opacity-0 group-hover:opacity-40 transition-opacity ${selectedFormat === format ? 'opacity-100' : ''}`} />}
                        </span>
                      </button>
                    );
                 })}
            </div>
          ))}
        </div>
      </div>

      {/* Main Workspace */}
      <div className="flex-1 bg-zinc-950 flex flex-col relative overflow-hidden mt-14 md:ml-64" onClick={() => { if(isSidebarOpen && window.innerWidth < 768) setIsSidebarOpen(false) }}>
        
        {/* Streamlined Toolbar for Visual Assets */}
        {!isTextOnly && (
           <div className="flex flex-col border-b border-zinc-800 bg-black/60 backdrop-blur-md px-3 py-2.5 z-10 gap-2 shrink-0">
              {/* Row 1: Quiet contextual hint + direct actions */}
              {(() => {
                const activeMeta = FORMATS[selectedFormat];
                const isExclusiveDarkPin =
                  (selectedFormat === 'FOTO_GRUPO_WSP' || selectedFormat === 'BANNER_X') &&
                  !customBgImages[selectedFormat] &&
                  imageIndexes[selectedFormat] === undefined;
                return (
                  <div className="w-full flex flex-wrap items-center justify-between gap-2 text-[11px] bg-zinc-900/60 border border-zinc-800/80 rounded-lg px-3 py-1.5">
                    <div className="flex items-center gap-2 text-zinc-300 min-w-0">
                      <span className="font-black uppercase text-amber-400 shrink-0">
                        {isExclusiveDarkPin ? '🌑 Fondo Oscuro Dedicado' : isCensored ? '📷 Modo IG (NO XXX)' : '🔞 Modo X / WSP (+18)'}
                      </span>
                      <span className="text-zinc-500">·</span>
                      <span className="truncate text-zinc-400">{activeMeta.usageHint}</span>
                    </div>
                    <div className="flex items-center gap-2 shrink-0">
                      {activeMeta.recommendedMode === 'IG' && !isCensored && (
                        <button
                          onClick={() => setIsCensored(true)}
                          className="px-2.5 py-1 rounded text-[10px] font-black uppercase bg-emerald-500 hover:bg-emerald-400 text-slate-950 transition-all"
                        >
                          📷 Activar Modo IG
                        </button>
                      )}
                      {activeMeta.recommendedMode === 'X_WSP' && isCensored && (
                        <button
                          onClick={() => setIsCensored(false)}
                          className="px-2.5 py-1 rounded text-[10px] font-black uppercase bg-red-600 hover:bg-red-500 text-white transition-all"
                        >
                          🔞 Activar +18
                        </button>
                      )}
                      <button
                        onClick={() => dmSequenceRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })}
                        className="px-2.5 py-1 rounded text-[10px] font-black uppercase bg-zinc-800 hover:bg-zinc-700 text-emerald-300 border border-emerald-700/40 transition-all"
                      >
                        💬 Secuencia DM (Plin) ↓
                      </button>
                    </div>
                  </div>
                );
              })()}

              {/* Row 2: Unified Canvas Controls */}
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex flex-wrap items-center gap-2">
                  <div className="flex items-center gap-1.5">
                    <Maximize size={13} className="text-zinc-500" />
                    <select 
                        value={currentSize} 
                        onChange={(e) => setCurrentSize(e.target.value as LayoutSize)}
                        className="bg-zinc-900 border border-zinc-800 text-zinc-300 px-2 py-1.5 rounded-md outline-none focus:border-red-500 text-[10px] font-black uppercase"
                    >
                        {(Object.keys(SIZES) as LayoutSize[]).map((s) => (
                           <option key={s} value={s}>{SIZES[s].label}</option>
                        ))}
                    </select>
                  </div>

                  <button onClick={cycleImage} className="flex items-center gap-1.5 bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 text-zinc-300 px-2.5 py-1.5 rounded-md text-[10px] font-black uppercase transition-all">
                     <ImageIcon size={13} /> Cambiar Foto
                  </button>

                  {((selectedFormat === 'FOTO_GRUPO_WSP' &&
                    wspVariantBg[wspGroupVariant] !== WHATSAPP_GROUPS_DEFAULT[wspGroupVariant].defaultBg) ||
                    (selectedFormat === 'BANNER_X' &&
                      (customBgImages[selectedFormat] || imageIndexes[selectedFormat] !== undefined))) && (
                      <button
                        onClick={resetDarkExclusiveBg}
                        className="flex items-center gap-1 bg-zinc-900 hover:bg-zinc-800 border border-amber-500/50 text-amber-300 px-2.5 py-1.5 rounded-md text-[10px] font-black uppercase transition-all"
                      >
                        🌑 Fondo Base
                      </button>
                  )}

                  <label className="cursor-pointer flex items-center gap-1 bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 text-zinc-200 px-2.5 py-1.5 rounded-md text-[10px] font-black uppercase transition-all">
                     <span>📤 Subir Foto</span>
                     <input type="file" accept="image/*" onChange={handleCustomBgUpload} className="hidden" />
                  </label>

                   <select 
                     value={overlayStyles[selectedFormat] || FORMATS[selectedFormat]?.defaultOverlay || 'DARK'} 
                     onChange={(e) => setOverlayStyles(prev => ({...prev, [selectedFormat]: e.target.value as any}))}
                     className="bg-zinc-900 border border-zinc-800 text-zinc-300 px-2.5 py-1.5 rounded-md text-[10px] font-black uppercase outline-none focus:border-red-500 cursor-pointer"
                  >
                     <option value="DARK">Overlay: Noir 🌑</option>
                     <option value="RED">Overlay: Rojo 🔥</option>
                     <option value="CYAN">Overlay: Ice ⚪</option>
                     <option value="PINK">Overlay: Rosa 🟣</option>
                     <option value="GOLD">Overlay: Gold ⚡</option>
                     <option value="NONE">Sin Overlay</option>
                  </select>
                </div>

                {/* Role Version Switcher: ACTIVOS vs PASIVOS */}
                <div
                  className="flex items-center bg-zinc-900 p-1 rounded-lg border border-zinc-800"
                  title="Alterna entre modo ACTIVOS y PASIVOS en la vista previa (PAS agotado · Solo cupos ACT disponibles)."
                >
                   <button
                     onClick={() => setFlyerRole('ACTIVOS')}
                     className={`px-2.5 py-1 rounded text-[10px] font-black uppercase tracking-wider transition-all ${
                       flyerRole === 'ACTIVOS'
                         ? 'bg-amber-400 text-slate-950 shadow'
                         : 'text-zinc-400 hover:text-white hover:bg-zinc-800'
                     }`}
                   >
                     ⚡ ACTIVOS
                   </button>
                   <button
                     onClick={() => setFlyerRole('PASIVOS')}
                     className={`px-2.5 py-1 rounded text-[10px] font-black uppercase tracking-wider transition-all ${
                       flyerRole === 'PASIVOS'
                         ? 'bg-pink-500 text-white shadow'
                         : 'text-zinc-400 hover:text-white hover:bg-zinc-800'
                     }`}
                   >
                     🔥 PASIVOS
                   </button>
                </div>

                {/* Flyer Principal Photo Variant Switcher: Dúo, @Oso__Activo, @daimahot Clásica/Alt */}
                {selectedFormat === 'FLYER_PRINCIPAL' && (
                  <div className="flex items-center flex-wrap bg-zinc-900 p-1 rounded-lg border border-zinc-800 gap-0.5">
                    <button
                      onClick={() => setPrincipalGuestVariant('DUAL')}
                      className={`px-2.5 py-1 rounded text-[10px] font-black uppercase tracking-wider transition-all ${
                        principalGuestVariant === 'DUAL'
                          ? 'bg-amber-400 text-slate-950 shadow'
                          : 'text-zinc-400 hover:text-white hover:bg-zinc-800'
                      }`}
                    >
                      🤝 Ambos (Daima + Oso)
                    </button>
                    <button
                      onClick={() => setPrincipalGuestVariant('OSO_ACTIVO')}
                      className={`px-2.5 py-1 rounded text-[10px] font-black uppercase tracking-wider transition-all ${
                        principalGuestVariant === 'OSO_ACTIVO'
                          ? 'bg-emerald-500 text-slate-950 shadow'
                          : 'text-zinc-400 hover:text-white hover:bg-zinc-800'
                      }`}
                    >
                      🐻 @Oso__Activo
                    </button>
                    <button
                      onClick={() => setPrincipalGuestVariant('CLASSIC')}
                      className={`px-2.5 py-1 rounded text-[10px] font-black uppercase tracking-wider transition-all ${
                        principalGuestVariant === 'CLASSIC'
                          ? 'bg-emerald-500 text-slate-950 shadow'
                          : 'text-zinc-400 hover:text-white hover:bg-zinc-800'
                      }`}
                    >
                      📸 @daimahot
                    </button>
                    <button
                      onClick={() => setPrincipalGuestVariant('ALT')}
                      className={`px-2.5 py-1 rounded text-[10px] font-black uppercase tracking-wider transition-all ${
                        principalGuestVariant === 'ALT'
                          ? 'bg-emerald-500 text-slate-950 shadow'
                          : 'text-zinc-400 hover:text-white hover:bg-zinc-800'
                      }`}
                    >
                      🔥 @daimahot Alt
                    </button>
                  </div>
                )}

                {/* WhatsApp Kit Dual Group Variant Switcher + PNG Export */}
                {selectedFormat === 'FOTO_GRUPO_WSP' && (
                  <div className="flex items-center flex-wrap bg-zinc-900 p-1 rounded-lg border border-zinc-800 gap-1">
                    <button
                      onClick={() => {
                        setWspGroupVariant('BEARDLY_GENERAL');
                        setCurrentSize('SQUARE');
                      }}
                      className={`px-2.5 py-1 rounded text-[10px] font-black uppercase tracking-wider transition-all ${
                        wspGroupVariant === 'BEARDLY_GENERAL'
                          ? 'bg-emerald-500 text-slate-950 shadow'
                          : 'text-zinc-400 hover:text-white hover:bg-zinc-800'
                      }`}
                    >
                      A · NUEVO BEARDLY (+18)
                    </button>
                    <button
                      onClick={() => {
                        setWspGroupVariant('MACHO_HOTEL');
                        setCurrentSize('SQUARE');
                      }}
                      className={`px-2.5 py-1 rounded text-[10px] font-black uppercase tracking-wider transition-all ${
                        wspGroupVariant === 'MACHO_HOTEL'
                          ? 'bg-amber-400 text-slate-950 shadow'
                          : 'text-zinc-400 hover:text-white hover:bg-zinc-800'
                      }`}
                    >
                      B · MACHO HOTEL (INTERESADOS)
                    </button>
                    <button
                      onClick={() => setShowWspCircleGuide((v) => !v)}
                      title="Muestra u oculta la guía circular de WhatsApp en la vista previa (no se imprime en el PNG)"
                      className={`px-2 py-1 rounded text-[10px] font-black uppercase transition-all border ${
                        showWspCircleGuide
                          ? 'bg-amber-500/20 text-amber-300 border-amber-500/40'
                          : 'bg-black text-zinc-400 border-zinc-800 hover:text-white'
                      }`}
                    >
                      ⭕ Guía Círculo
                    </button>
                    <button
                      onClick={() => void handleDownloadPng()}
                      disabled={isExporting}
                      className="px-2.5 py-1 rounded text-[10px] font-black uppercase bg-red-600 hover:bg-red-500 disabled:opacity-50 text-white flex items-center gap-1 shadow"
                    >
                      <Download size={11} /> Exportar PNG 1080×1080
                    </button>
                  </div>
                )}

                {/* POV Suite Template Switcher */}
                {selectedFormat === 'CONTEO_POV_IG' && (
                  <div className="flex items-center bg-zinc-900 p-1 rounded-lg border border-zinc-800">
                    {POV_SUITE_TEMPLATES.map((tpl, idx) => (
                      <button
                        key={tpl.id}
                        onClick={() => setPovTemplateIdx(idx)}
                        className={`px-2 py-1 rounded text-[10px] font-black uppercase tracking-wider transition-all ${
                          povTemplateIdx === idx
                            ? 'bg-amber-400 text-slate-950 shadow'
                            : 'text-zinc-400 hover:text-white hover:bg-zinc-800'
                        }`}
                      >
                        {idx === 0 ? 'POV' : idx === 1 ? 'Encuesta' : idx === 2 ? '3 Señales' : 'Mochila'}
                      </button>
                    ))}
                  </div>
                )}

                {/* X Thread Visual Card Switcher */}
                {selectedFormat === 'HILO_VISUAL_X' && (
                  <div className="flex items-center bg-zinc-900 p-1 rounded-lg border border-zinc-800">
                    {X_THREAD_CARDS.map((card, idx) => (
                      <button
                        key={card.step}
                        onClick={() => setXThreadCardIdx(idx)}
                        className={`px-2 py-1 rounded text-[10px] font-black uppercase tracking-wider transition-all ${
                          xThreadCardIdx === idx
                            ? 'bg-sky-400 text-slate-950 shadow'
                            : 'text-zinc-400 hover:text-white hover:bg-zinc-800'
                        }`}
                      >
                        0{idx + 1}/04
                      </button>
                    ))}
                  </div>
                )}

                {/* Theme Variants */}
                <div className="flex flex-wrap items-center gap-1 bg-zinc-900 p-1 rounded-lg border border-zinc-800">
                   {[
                     { id: 1, label: '🟢 W33D', title: 'Variante temática W33D' },
                     { id: 2, label: '⚪ Ice C-C', title: 'Variante temática Ice C-C' },
                     { id: 3, label: '🟣 Pink Tus1', title: 'Variante temática Pink Tus1' },
                     { id: 4, label: '🔥 Free Pass', title: 'Variante gráfica únicamente (no implica ingreso gratuito)' },
                   ].map((v) => (
                     <button
                       key={v.id}
                       title={v.title}
                       onClick={() => {
                         setPrincipalDesignVariant(v.id as FlyerDesignVariant);
                         setCountdownDesignVariant(v.id as CountdownDesignVariant);
                       }}
                       className={`px-2.5 py-1 rounded text-[10px] font-black uppercase tracking-wider shrink-0 transition-all ${
                         principalDesignVariant === v.id
                           ? 'bg-red-600 text-white shadow'
                           : 'text-zinc-400 hover:text-white hover:bg-zinc-800'
                       }`}
                     >
                       {v.label}
                     </button>
                   ))}
                </div>

                {/* Layout Architecture Variant Switcher (A/B/C/D) + Comparator */}
                <div className="flex flex-wrap items-center gap-1 bg-zinc-900 p-1 rounded-lg border border-zinc-800">
                  {(['EDITORIAL', 'MINIMALISTA', 'FOTO', 'TIPO'] as LayoutVariantId[]).map((mode) => (
                    <button
                      key={mode}
                      onClick={() => setLayoutMode(mode)}
                      title={LAYOUT_VARIANT_META[mode].description}
                      className={`px-2 py-1 rounded text-[10px] font-black uppercase tracking-wider transition-all ${
                        layoutMode === mode
                          ? 'bg-zinc-100 text-black shadow'
                          : 'text-zinc-400 hover:text-white hover:bg-zinc-800'
                      }`}
                    >
                      {LAYOUT_VARIANT_META[mode].shortLabel}
                    </button>
                  ))}
                  <button
                    onClick={() => setIsComparatorOpen(true)}
                    className="px-2 py-1 rounded text-[10px] font-black uppercase tracking-wider bg-amber-500/20 hover:bg-amber-500/35 text-amber-300 border border-amber-500/40 flex items-center gap-1"
                    title="Comparar las 4 variantes lado a lado sin perder el estado actual"
                  >
                    <LayoutGrid size={11} /> Comparar
                  </button>
                </div>
              </div>

               {/* ESTADO WSP ADVANCED COUNTDOWN CONTROL PANEL */}
               {selectedFormat === 'ESTADO_WSP' && (
                 <div className="flex flex-col gap-2 bg-zinc-950/90 p-2.5 rounded-xl border border-red-900/40 w-full shadow-2xl">
                    
                    {/* Row 1: Objective Category Tabs */}
                    <div className="flex items-center gap-1.5 overflow-x-auto pb-1 border-b border-zinc-800/80">
                       <span className="text-[10px] font-black text-red-500 uppercase tracking-widest shrink-0 mr-1">🎯 META CONTEO:</span>
                       <button
                         onClick={() => { setCountdownCategory('PREVENTA'); setCountdownSpecial(null); }}
                         className={`px-3 py-1 rounded-lg text-[10px] font-black uppercase tracking-wider shrink-0 transition-all ${
                           countdownCategory === 'PREVENTA' ? 'bg-red-600 text-white shadow-md ring-1 ring-red-400' : 'bg-zinc-900 text-zinc-400 hover:text-white'
                         }`}
                       >
                         🎟️ Fin de Preventa (Vie 18)
                       </button>
                       <button
                         onClick={() => { setCountdownCategory('DULCERO'); setCountdownSpecial(null); }}
                         className={`px-3 py-1 rounded-lg text-[10px] font-black uppercase tracking-wider shrink-0 transition-all ${
                           countdownCategory === 'DULCERO' ? 'bg-red-600 text-white shadow-md ring-1 ring-red-400' : 'bg-zinc-900 text-zinc-400 hover:text-white'
                         }`}
                       >
                         🍬 Requisiciones Dulceras (Vie 18)
                       </button>
                       <button
                         onClick={() => { setCountdownCategory('EVENTO'); setCountdownSpecial(null); }}
                         className={`px-3 py-1 rounded-lg text-[10px] font-black tracking-wider shrink-0 transition-all ${
                           countdownCategory === 'EVENTO' ? 'bg-red-600 text-white shadow-md ring-1 ring-red-400' : 'bg-zinc-900 text-zinc-400 hover:text-white'
                         }`}
                       >
                         🔥 GANGx2 (Sáb 19 & Dom 20)
                       </button>
                    </div>

                    {/* Row 2: Mode Selector & Interactive Range Slider / Stepper */}
                    <div className="flex flex-wrap items-center justify-between gap-3 bg-zinc-900/80 p-2 rounded-lg border border-zinc-800">
                       
                       {/* Mode selector (Días vs Horas) */}
                       <div className="flex items-center gap-1 bg-black/60 p-1 rounded-lg border border-zinc-800">
                          <button
                            onClick={() => { setCountdownUnit('DIAS'); setCountdownSpecial(null); }}
                            className={`px-2 py-0.5 rounded text-[9px] font-black uppercase ${countdownUnit === 'DIAS' && !countdownSpecial ? 'bg-zinc-200 text-black' : 'text-zinc-400'}`}
                          >
                            Días
                          </button>
                          <button
                            onClick={() => { setCountdownUnit('HORAS'); setCountdownSpecial(null); }}
                            className={`px-2 py-0.5 rounded text-[9px] font-black uppercase ${countdownUnit === 'HORAS' && !countdownSpecial ? 'bg-zinc-200 text-black' : 'text-zinc-400'}`}
                          >
                            Horas
                          </button>
                       </div>

                       {/* Interactive Slider */}
                       {!countdownSpecial && (
                         <div className="flex items-center gap-3 flex-1 min-w-[200px]">
                            <button 
                              onClick={() => setCountdownValue(v => Math.max(1, v - 1))}
                              className="w-6 h-6 rounded bg-zinc-800 hover:bg-zinc-700 text-white font-black text-xs flex items-center justify-center shrink-0 border border-zinc-700"
                            >
                              -
                            </button>
                            
                            <input 
                              type="range" 
                              min="1" 
                              max={countdownUnit === 'DIAS' ? 15 : 24} 
                              value={countdownValue} 
                              onChange={(e) => setCountdownValue(Number(e.target.value))}
                              className="w-full accent-red-600 h-2 bg-zinc-800 rounded-lg cursor-pointer"
                            />

                            <button 
                              onClick={() => setCountdownValue(v => Math.min(countdownUnit === 'DIAS' ? 15 : 24, v + 1))}
                              className="w-6 h-6 rounded bg-zinc-800 hover:bg-zinc-700 text-white font-black text-xs flex items-center justify-center shrink-0 border border-zinc-700"
                            >
                              +
                            </button>

                            <span className="text-white font-black text-xs min-w-[50px] text-right shrink-0 bg-red-950/80 px-2 py-0.5 rounded border border-red-700">
                              {countdownValue} {countdownUnit === 'DIAS' ? (countdownValue === 1 ? 'DÍA' : 'DÍAS') : (countdownValue === 1 ? 'HORA' : 'HORAS')}
                            </span>
                         </div>
                       )}

                       {/* Quick Special Presets */}
                       <div className="flex items-center gap-1 overflow-x-auto shrink-0">
                          <button
                            onClick={() => { setCountdownSpecial('HOY'); }}
                            className={`px-2 py-1 rounded text-[9px] font-black uppercase ${countdownSpecial === 'HOY' ? 'bg-red-600 text-white shadow' : 'bg-zinc-800 text-zinc-300 hover:bg-zinc-700'}`}
                          >
                            ⚡ ¡ES HOY!
                          </button>
                          <button
                            onClick={() => { setCountdownSpecial('MANANA'); }}
                            className={`px-2 py-1 rounded text-[9px] font-black uppercase ${countdownSpecial === 'MANANA' ? 'bg-red-600 text-white shadow' : 'bg-zinc-800 text-zinc-300 hover:bg-zinc-700'}`}
                          >
                            🔥 ¡ES MAÑANA!
                          </button>
                          <button
                            onClick={() => { setCountdownSpecial('RANGE'); }}
                            className={`px-2 py-1 rounded text-[9px] font-black uppercase ${countdownSpecial === 'RANGE' ? 'bg-red-600 text-white shadow' : 'bg-zinc-800 text-zinc-300 hover:bg-zinc-700'}`}
                          >
                            📅 Rango (12-18)
                          </button>
                          {countdownCategory === 'PREVENTA' && (
                            <button
                              onClick={() => { setCountdownSpecial('CLOSED'); }}
                              className={`px-2 py-1 rounded text-[9px] font-black uppercase ${countdownSpecial === 'CLOSED' ? 'bg-zinc-100 text-black shadow' : 'bg-zinc-800 text-zinc-300 hover:bg-zinc-700'}`}
                            >
                              🚫 Cerrada
                            </button>
                          )}
                       </div>

                    </div>

                    {/* Row 3: Quick Pills for direct days/hours selection */}
                    {!countdownSpecial && countdownUnit === 'DIAS' && (
                      <div className="flex items-center gap-1 overflow-x-auto pt-0.5">
                        <span className="text-[9px] font-black text-zinc-500 uppercase shrink-0 px-1">ACCESO RÁPIDO DÍAS:</span>
                        {[15, 12, 10, 9, 8, 7, 6, 5, 4, 3, 2, 1].map((d) => (
                          <button
                            key={d}
                            onClick={() => { setCountdownValue(d); setCountdownSpecial(null); }}
                            className={`px-2 py-0.5 rounded text-[9px] font-black shrink-0 transition-all ${
                              countdownValue === d ? 'bg-red-600 text-white shadow' : 'bg-zinc-900 text-zinc-400 hover:text-white'
                            }`}
                          >
                            {d}D
                          </button>
                        ))}
                      </div>
                    )}

                    {!countdownSpecial && countdownUnit === 'HORAS' && (
                      <div className="flex items-center gap-1 overflow-x-auto pt-0.5">
                        <span className="text-[9px] font-black text-zinc-500 uppercase shrink-0 px-1">ACCESO RÁPIDO HORAS:</span>
                        {[24, 18, 12, 8, 6, 4, 2, 1].map((h) => (
                          <button
                            key={h}
                            onClick={() => { setCountdownValue(h); setCountdownSpecial(null); }}
                            className={`px-2 py-0.5 rounded text-[9px] font-black shrink-0 transition-all ${
                              countdownValue === h ? 'bg-red-600 text-white shadow' : 'bg-zinc-900 text-zinc-400 hover:text-white'
                            }`}
                          >
                            {h}H
                          </button>
                        ))}
                      </div>
                    )}

                 </div>
               )}

               {/* ESTADO WSP footer spacer removed — overlay selector moved into compact Row 2 above */}
             </div>
          )}
         
         {/* Toast Notification */}
         {showToast && (
            <div className="absolute top-20 left-1/2 -translate-x-1/2 bg-red-600 text-white px-5 py-2.5 rounded-full text-xs font-black uppercase tracking-widest z-50 shadow-xl border border-red-500">
               {toastMessage}
            </div>
         )}

         {/* Exported Image Modal */}
         {exportedImage && (
            <div className="fixed inset-0 z-[100] bg-black/90 backdrop-blur-sm flex flex-col items-center justify-center p-4 md:p-8">
               <button 
                  onClick={() => setExportedImage(null)}
                  className="absolute top-4 right-4 md:top-8 md:right-8 bg-zinc-800 hover:bg-zinc-700 text-white p-3 rounded-full transition-all border border-zinc-700"
               >
                  <X size={24} />
               </button>
               
               <div className="flex flex-col items-center w-full max-w-4xl max-h-full">
                  <span className="text-white font-black text-xl tracking-[0.2em] uppercase mb-4 text-center">
                     MANTÉN PRESIONADA LA IMAGEN O HAZ CLIC DERECHO PARA GUARDAR
                  </span>
                  
                  <div className="relative w-full max-h-[70vh] flex justify-center overflow-auto rounded-xl border border-zinc-800 shadow-2xl">
                     <img crossOrigin="anonymous" 
                        src={exportedImage} 
                        alt="Exported Flyer" 
                        className="max-w-full max-h-[70vh] object-contain rounded-xl"
                     />
                  </div>
                  
                  <button 
                     onClick={() => setExportedImage(null)}
                     className="mt-6 bg-red-600 hover:bg-red-500 text-white px-8 py-3 rounded-xl font-black uppercase tracking-widest transition-all w-full max-w-sm"
                  >
                     CERRAR
                  </button>
               </div>
            </div>
         )}

         {/* Variant Comparator A/B/C/D Modal */}
         <VariantComparatorModal
            isOpen={isComparatorOpen}
            onClose={() => setIsComparatorOpen(false)}
            activeLayoutMode={layoutMode}
            onSelectLayoutMode={setLayoutMode}
            formatLabel={FORMATS[selectedFormat]?.label || selectedFormat}
            canvasWidth={SIZES[currentSize].width}
            canvasHeight={SIZES[currentSize].height}
            renderVariantPreview={(mode) => renderComponent(mode)}
         />

         {/* Content Display Area */}
         <div className={`flex-1 overflow-auto bg-zinc-900/40 p-4 md:p-8 flex ${isTextOnly ? 'items-start justify-center' : 'flex-col lg:flex-row gap-8'} relative shadow-inner`}>

            {/* VIEW: DASHBOARD EDITORIAL (INICIAL) */}
            {selectedFormat === 'DASHBOARD' && (
              <StudioDashboard
                peruState={peruState}
                editorialCalendar={editorialCalendar}
                recentExports={recentExports}
                isCensored={isCensored}
                onNavigateFormat={(fmt) => setSelectedFormat(fmt as Format)}
                onOpenComparator={() => {
                  setSelectedFormat('FLYER_PRINCIPAL');
                  setIsComparatorOpen(true);
                }}
                onPreviewExport={(url) => setExportedImage(url)}
                onCopyText={handleCopyText}
              />
            )}

            {/* VIEW: GROWTH OPS (INTERNAL API INSPECTOR) */}
            {selectedFormat === 'GROWTH_OPS' && <GrowthOpsPanel />}

            {/* VIEW: CONSTRUCTOR DE REELS */}
            {selectedFormat === 'REELS_STUDIO' && (
              <ReelsStoryboardPanel
                onCopyText={handleCopyText}
                onOpenPovCanvas={() => setSelectedFormat('CONTEO_POV_IG')}
                onApplyToPovCanvas={(headline, subtitle) => {
                  setPovCustomHeadline(headline);
                  setPovCustomSubtitle(subtitle);
                  setSelectedFormat('CONTEO_POV_IG');
                  setToastMessage('TITULAR APLICADO AL LIENZO POV 9:16');
                  setShowToast(true);
                }}
              />
            )}

            {/* VIEW: HUB DE COPYWRITING */}
            {selectedFormat === 'BANCO_COPYS' && (
              <CopywritingHubView
                onCopyText={handleCopyText}
                onOpenCarousel={(fmt) => {
                  setSelectedFormat(fmt);
                  setCarouselSlide(0);
                  setCarouselViewMode('ALL');
                }}
              />
            )}

            {/* VIEW: BIBLIOTECA DE ACTIVOS */}
            {selectedFormat === 'BIBLIOTECA_ACTIVOS' && (
              <AssetLibraryView
                sfwImages={IMAGES_SFW}
                nsfwImages={IMAGES_NSFW}
                pinBg={pinDarkBg}
                xBannerBg={xbannerDarkBg}
                isCensored={isCensored}
                recentExports={recentExports}
                onApplyBgImage={(url) => {
                  setCustomBgImages((prev) => ({ ...prev, FLYER_PRINCIPAL: url }));
                  setSelectedFormat('FLYER_PRINCIPAL');
                  setToastMessage('FONDO APLICADO AL FLYER PRINCIPAL');
                  setShowToast(true);
                }}
                onSelectTemplateFormat={(fmt) => setSelectedFormat(fmt as Format)}
                onSelectAtmosphere={(v) => {
                  setPrincipalDesignVariant(v);
                  setCountdownDesignVariant(v);
                  setSelectedFormat('FLYER_PRINCIPAL');
                }}
                onSelectLayoutMode={(m) => {
                  setLayoutMode(m);
                  setSelectedFormat('FLYER_PRINCIPAL');
                }}
                onPreviewExport={(url) => setExportedImage(url)}
                onCopyText={handleCopyText}
              />
            )}
            
            {/* VIEW 0: CRM, SEGUIMIENTO DE INTERESADOS, TARIFAS Y PROYECCIONES */}
            {selectedFormat === 'CRM_DECISION_BOARD' && (
              <div className="w-full">
                <MachoHotelCRM
                  onCopyText={handleCopyText}
                  peruState={peruState}
                  onOpenDmForLead={(lead: CrmLead) => {
                    setDmMemberName(lead.handle);
                    setDmChannel(lead.channel);
                    setDmModality(lead.modality);
                    setDmDatesScope(lead.datesScope);
                    setDmPaymentStatus(lead.paymentStatus);
                    setDmWspConsent(lead.wspConsent);
                    setDmXGroupCase(lead.inXGroup ? 'IN_GROUP' : 'NOT_IN_GROUP');
                    setDmStoppedInterest(lead.followUpStatus === 'DETENIDO_SIN_INTERES');
                    setDmStepFilter(
                      lead.paymentStatus === 'VERIFICADO'
                        ? 3
                        : lead.modality === 'POR_DEFINIR' || lead.datesScope === 'POR_DEFINIR'
                          ? 1
                          : 2
                    );
                    setSelectedFormat('PERFILES_REDES');
                  }}
                />
              </div>
            )}


            {/* VIEW 2: PERFILES, BIOS, SECUENCIA DM OFICIAL & GRUPOS */}
            {selectedFormat === 'PERFILES_REDES' && (
              <div className="w-full max-w-5xl bg-zinc-950 border border-zinc-800 rounded-2xl p-6 md:p-8 shadow-2xl flex flex-col gap-8">
                 
                 {/* HEADER RULES */}
                 <div className="border-b border-zinc-800 pb-4 flex flex-col md:flex-row md:items-center justify-between gap-4">
                    <div>
                       <h2 className="text-2xl font-black text-white italic uppercase tracking-wider flex items-center gap-2">
                          🛡️ PERFILES, BIOS & SECUENCIA DM ({CAMPAIGN_INFO.handle})
                       </h2>
                       <p className="text-zinc-400 text-xs mt-1 font-medium">
                          Copys adaptados a las reglas de cada plataforma (MachoBB, Manhunt, TheBlowers, Instagram y X). La adaptación reduce fricción editorial, pero no garantiza evitar revisiones o sanciones.
                       </p>
                    </div>

                    <div className="flex flex-wrap items-center gap-2 text-[10px] font-black uppercase">
                       <span className="bg-red-950/80 text-red-400 border border-red-800/80 px-2.5 py-1 rounded-full">
                          🚫 0 EMOJIS EN MACHOBB/MH
                       </span>
                       <span className="bg-amber-950/80 text-amber-300 border border-amber-800/80 px-2.5 py-1 rounded-full">
                          💳 YAPE/PLIN SOLO EN DM PASO 2
                       </span>
                       <span className="bg-emerald-950/80 text-emerald-300 border border-emerald-800/80 px-2.5 py-1 rounded-full">
                          ⚡ MÁX 35 TÍTULO / 100 BIO
                       </span>
                    </div>
                 </div>

                 {/* SECCIÓN 0: BIOS OFICIALES REDES SOCIALES (INSTAGRAM Y X — SIN PRECIOS NI YAPE/PLIN) */}
                 {(() => {
                   const igBioCopy = `🔥 GANGx2 · REU DULCERA +18 | Lima Norte\n📅 SAB 19 · 11 PM & DOM 20 · 4 PM\n📲 DM ⬇️ @BEARDLYREU`;
                   const xBioCopy = `🔥 GANGx2 · REU DULCERA +18 (19 & 20 Dic · Lima Norte)\n⚪🟢🟣 Dulces (reserva antes)\n📲 DM ⬇️ @BEARDLYREU`;
                   return (
                     <div className="bg-gradient-to-r from-purple-950/60 via-zinc-900 to-amber-950/60 border-2 border-amber-500/80 rounded-xl p-5 flex flex-col gap-4 shadow-2xl">
                        <div className="flex flex-col md:flex-row md:items-center justify-between border-b border-amber-500/40 pb-3 gap-2">
                           <div>
                              <h3 className="text-sm font-black text-amber-400 uppercase tracking-widest flex items-center gap-2">
                                 📲 BIOS INSTAGRAM Y X
                              </h3>
                              <p className="text-[11px] text-zinc-300 font-medium mt-0.5">
                                 Directo al DM @BEARDLYREU (sin número de pago ni dirección).
                              </p>
                           </div>
                           <span className="bg-amber-400 text-black text-[10px] font-black px-2.5 py-1 rounded-full uppercase shrink-0">
                              SINCRONIZADO PERÚ
                           </span>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                           {/* INSTAGRAM BIO */}
                           <div className="bg-black/80 border border-pink-500/60 rounded-xl p-4 flex flex-col justify-between gap-3 shadow-md">
                              <div className="flex items-center justify-between border-b border-zinc-800 pb-2">
                                 <span className="text-xs font-black text-pink-400 uppercase flex items-center gap-1">
                                    📷 INSTAGRAM BIO
                                 </span>
                                 <button
                                    onClick={() => handleCopyText(igBioCopy)}
                                    className="bg-pink-600 hover:bg-pink-500 text-white px-2.5 py-1 rounded text-[10px] font-black uppercase flex items-center gap-1 shrink-0"
                                 >
                                    <Copy size={11} /> Copiar
                                 </button>
                              </div>
                              <pre className="text-[11px] text-zinc-200 font-sans whitespace-pre-wrap leading-relaxed bg-zinc-950 p-2.5 rounded border border-zinc-800">
                                 {igBioCopy}
                              </pre>
                              <p className="text-[9px] text-zinc-400 italic">
                                 💡 Directo al DM @BEARDLYREU (NO XXX, sin dirección exacta ni número de pago).
                              </p>
                           </div>

                           {/* TWITTER BIO */}
                           <div className="bg-black/80 border border-sky-500/60 rounded-xl p-4 flex flex-col justify-between gap-3 shadow-md">
                              <div className="flex items-center justify-between border-b border-zinc-800 pb-2">
                                 <span className="text-xs font-black text-sky-400 uppercase flex items-center gap-1">
                                    🐦 TWITTER / X BIO
                                 </span>
                                 <button
                                    onClick={() => handleCopyText(xBioCopy)}
                                    className="bg-sky-600 hover:bg-sky-500 text-white px-2.5 py-1 rounded text-[10px] font-black uppercase flex items-center gap-1 shrink-0"
                                 >
                                    <Copy size={11} /> Copiar
                                 </button>
                              </div>
                              <pre className="text-[11px] text-zinc-200 font-sans whitespace-pre-wrap leading-relaxed bg-zinc-950 p-2.5 rounded border border-zinc-800">
                                 {xBioCopy}
                              </pre>
                              <p className="text-[9px] text-zinc-400 italic">
                                 💡 Canaliza directo al DM y al grupo oficial de X.com.
                              </p>
                           </div>
                        </div>
                     </div>
                   );
                 })()}

                 {/* SECCIÓN 1: PERFILES ANTI-BAN */}
                 <div className="flex flex-col gap-4">
                    <h3 className="text-sm font-black text-red-500 uppercase tracking-widest flex items-center gap-2">
                       👤 PERFILES OFICIALES (MACHOBB / MANHUNT / THEBLOWERS)
                    </h3>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                       {ANTI_BAN_PROFILES.map((prof, idx) => (
                          <div key={idx} className="bg-zinc-900/80 border border-zinc-800 rounded-xl p-4 flex flex-col gap-3 shadow-md">
                             <div className="flex items-center justify-between border-b border-zinc-800 pb-2">
                                <span className="bg-zinc-800 text-zinc-200 border border-zinc-700 text-[10px] font-black px-2 py-0.5 rounded uppercase">
                                   {prof.platform}
                                </span>
                                <span className="text-[10px] text-zinc-500 font-bold italic">
                                   {prof.notes}
                                </span>
                             </div>

                             {/* TITLE FIELD */}
                             <div className="flex flex-col gap-1">
                                <div className="flex items-center justify-between text-[10px] text-zinc-400 font-bold">
                                   <span>TÍTULO DE PERFIL:</span>
                                   <span className={prof.title.length <= 35 ? 'text-emerald-400' : 'text-red-400'}>
                                      {prof.title.length}/35 chars
                                   </span>
                                </div>
                                <div className="flex items-center gap-2 bg-black/70 p-2 rounded-lg border border-zinc-800">
                                   <span className="text-xs text-white font-mono flex-1">{prof.title}</span>
                                   <button 
                                      onClick={() => handleCopyText(prof.title)}
                                      className="bg-red-600 hover:bg-red-500 text-white px-2 py-1 rounded text-[9px] font-black uppercase flex items-center gap-1 shrink-0"
                                   >
                                      <Copy size={10} /> Copiar
                                   </button>
                                </div>
                             </div>

                             {/* BIO FIELD */}
                             <div className="flex flex-col gap-1">
                                <div className="flex items-center justify-between text-[10px] text-zinc-400 font-bold">
                                   <span>DESCRIPCIÓN / BIO:</span>
                                   <span className={prof.bio.length <= 100 ? 'text-emerald-400' : 'text-red-400'}>
                                      {prof.bio.length}/100 chars
                                   </span>
                                </div>
                                <div className="flex items-start gap-2 bg-black/70 p-2 rounded-lg border border-zinc-800">
                                   <span className="text-xs text-zinc-300 font-mono leading-relaxed flex-1">{prof.bio}</span>
                                   <button 
                                      onClick={() => handleCopyText(prof.bio)}
                                      className="bg-red-600 hover:bg-red-500 text-white px-2 py-1 rounded text-[9px] font-black uppercase flex items-center gap-1 shrink-0 mt-0.5"
                                   >
                                      <Copy size={10} /> Copiar
                                   </button>
                                </div>
                             </div>
                          </div>
                       ))}
                    </div>

                    {/* SECCIÓN BIBLIOTECA DM (PASOS 1 A 4 · 6 MSGS DIRECTOS) */}
                    <div className="bg-zinc-900/70 border border-emerald-800/60 rounded-xl p-5 flex flex-col gap-4 shadow-xl mt-2">
                       <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-emerald-800/40 pb-3">
                          <div>
                             <span className="text-xs font-black text-emerald-400 uppercase tracking-widest block">
                                💬 SECUENCIA DM OFICIAL ({dmLibrary.length} MSGS · PASOS 1–4) · YAPE/PLIN 904 265 831
                             </span>
                             <span className="text-[11px] text-zinc-400 font-medium block mt-0.5">
                                {peruState.statusBannerLabel} · Titular: {CAMPAIGN_INFO.payment.holder} (solo Paso 2 privado).
                             </span>
                          </div>
                          <div className="flex items-center gap-1.5 shrink-0">
                             {(['ALL', 1, 2, 3, 4] as const).map((step) => (
                               <button
                                 key={String(step)}
                                 onClick={() => setDmStepFilter(step)}
                                 className={`px-2.5 py-1 rounded text-[10px] font-black uppercase transition-all ${
                                   dmStepFilter === step
                                     ? 'bg-emerald-500 text-slate-950 shadow'
                                     : 'bg-black text-zinc-400 border border-zinc-800 hover:text-white'
                                 }`}
                               >
                                 {step === 'ALL' ? `Todos (${dmLibrary.length})` : `Paso ${step}`}
                               </button>
                             ))}
                          </div>
                       </div>

                       {/* Selectores Interactivos de Contexto DM */}
                       <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-6 gap-2 bg-black/50 p-3 rounded-lg border border-zinc-800">
                          <input
                            type="text"
                            placeholder="@usuario o nombre"
                            value={dmMemberName}
                            onChange={(e) => setDmMemberName(e.target.value)}
                            className="bg-zinc-950 border border-zinc-700 text-white px-2.5 py-1.5 rounded text-[11px] outline-none focus:border-emerald-500"
                          />
                          <select
                            value={dmChannel}
                            onChange={(e) => setDmChannel(e.target.value as LeadChannel)}
                            className="bg-zinc-950 border border-zinc-700 text-zinc-200 px-2 py-1.5 rounded text-[10px] font-bold uppercase"
                          >
                            <option value="X">Canal: DM X</option>
                            <option value="IG">Canal: DM IG</option>
                          </select>
                          <select
                            value={dmModality}
                            onChange={(e) => setDmModality(e.target.value as ModalityOption)}
                            className="bg-zinc-950 border border-zinc-700 text-zinc-200 px-2 py-1.5 rounded text-[10px] font-bold uppercase"
                          >
                            <option value="POR_DEFINIR">Modalidad: Por definir</option>
                            <option value="PAS">Modalidad: PAS</option>
                            <option value="ACT">Modalidad: ACT</option>
                          </select>
                          <select
                            value={dmDatesScope}
                            onChange={(e) => setDmDatesScope(e.target.value as DatesScopeOption)}
                            className="bg-zinc-950 border border-zinc-700 text-zinc-200 px-2 py-1.5 rounded text-[10px] font-bold uppercase"
                          >
                            <option value="POR_DEFINIR">Fechas: Por definir</option>
                            <option value="AMBAS">Fechas: Ambas (19 y 20)</option>
                            <option value="SAB_19">1 Fecha: Sáb 19 Dic</option>
                            <option value="DOM_20">1 Fecha: Dom 20 Dic</option>
                          </select>
                          <select
                            value={dmPaymentStatus}
                            onChange={(e) => setDmPaymentStatus(e.target.value as PaymentStatus)}
                            className="bg-zinc-950 border border-zinc-700 text-zinc-200 px-2 py-1.5 rounded text-[10px] font-bold uppercase"
                          >
                            <option value="SIN_PAGO">Pago: Sin pago</option>
                            <option value="CONSTANCIA_ENVIADA">Pago: Constancia env.</option>
                            <option value="VERIFICADO">Pago: Verificado ✓</option>
                          </select>
                          <select
                            value={dmWspConsent}
                            onChange={(e) => setDmWspConsent(e.target.value as WspConsentStatus)}
                            className="bg-zinc-950 border border-zinc-700 text-zinc-200 px-2 py-1.5 rounded text-[10px] font-bold uppercase"
                          >
                            <option value="PENDIENTE">WSP: Pendiente</option>
                            <option value="OTORGADO">WSP: Consent. ✓</option>
                            <option value="RECHAZADO">WSP: No desea</option>
                          </select>
                       </div>

                       <div className="flex flex-wrap items-center justify-between gap-2 text-[10px]">
                          <div className="flex flex-wrap items-center gap-1.5">
                            <span className="font-black text-sky-300 uppercase">Grupo X:</span>
                            {[
                              { id: 'BOTH' as const, label: 'Ver ambas' },
                              { id: 'IN_GROUP' as const, label: 'Ya en Grupo X' },
                              { id: 'NOT_IN_GROUP' as const, label: 'Aún no está' },
                            ].map((c) => (
                              <button
                                key={c.id}
                                onClick={() => setDmXGroupCase(c.id)}
                                className={`px-2 py-1 rounded font-black uppercase ${
                                  dmXGroupCase === c.id ? 'bg-sky-500 text-slate-950' : 'bg-zinc-950 text-zinc-400 border border-zinc-800'
                                }`}
                              >
                                {c.label}
                              </button>
                            ))}
                          </div>
                          <div className="flex items-center gap-2">
                            <button
                              onClick={() => setDmIncludeDulces((v) => !v)}
                              className={`px-2.5 py-1 rounded font-black uppercase border ${
                                dmIncludeDulces ? 'bg-amber-500/20 text-amber-300 border-amber-500/50' : 'bg-zinc-950 text-zinc-400 border-zinc-800'
                              }`}
                            >
                              🍬 {dmIncludeDulces ? 'Incluye nota dulces ✓' : '+ Nota Dulces'}
                            </button>
                            <button
                              onClick={() => setDmStoppedInterest((v) => !v)}
                              className={`px-2.5 py-1 rounded font-black uppercase border ${
                                dmStoppedInterest ? 'bg-red-900/50 text-red-200 border-red-500/60' : 'bg-zinc-950 text-zinc-400 border-zinc-800'
                              }`}
                            >
                              {dmStoppedInterest ? '⛔ Contacto detenido' : 'Seguimiento activo'}
                            </button>
                          </div>
                       </div>

                       <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                          {filteredDmLibrary.map((item) => {
                            const isPaymentStep = item.stepNumber === 2;
                            const isConfirmationStep = item.stepNumber === 3;
                            return (
                              <div
                                key={item.id}
                                className={`rounded-xl p-3.5 flex flex-col gap-2 border ${
                                  item.recommended
                                    ? 'bg-emerald-950/35 border-emerald-400 shadow-lg ring-1 ring-emerald-500/40'
                                    : isPaymentStep
                                      ? 'bg-emerald-950/20 border-emerald-700/50'
                                      : isConfirmationStep
                                        ? 'bg-sky-950/20 border-sky-700/50'
                                        : 'bg-black/60 border-zinc-800'
                                }`}
                              >
                                <div className="flex items-start justify-between gap-2">
                                  <div className="min-w-0">
                                    <div className="flex flex-wrap items-center gap-1.5">
                                      <span className={`text-[9px] font-black uppercase px-1.5 py-0.5 rounded ${
                                        isPaymentStep ? 'bg-emerald-500 text-slate-950' : isConfirmationStep ? 'bg-sky-500 text-slate-950' : 'bg-zinc-800 text-zinc-200'
                                      }`}>
                                        {item.code}
                                      </span>
                                      <span className="text-[11px] font-black text-white uppercase">{item.title}</span>
                                      {item.recommended && (
                                        <span className="text-[9px] font-black bg-amber-400 text-black px-1.5 py-0.5 rounded uppercase">
                                          Sugerido
                                        </span>
                                      )}
                                    </div>
                                    <span className="text-[10px] text-zinc-400 block mt-0.5">{item.subtitle}</span>
                                  </div>
                                  <button
                                    onClick={() => handleCopyText(item.text)}
                                    className={`px-2.5 py-1 rounded text-[10px] font-black uppercase flex items-center gap-1 shrink-0 ${
                                      isPaymentStep
                                        ? 'bg-emerald-500 hover:bg-emerald-400 text-slate-950'
                                        : isConfirmationStep
                                          ? 'bg-sky-500 hover:bg-sky-400 text-slate-950'
                                          : 'bg-red-600 hover:bg-red-500 text-white'
                                    }`}
                                  >
                                    <Copy size={10} /> {isPaymentStep ? 'COPIAR PLIN' : 'COPIAR'}
                                  </button>
                                </div>
                                <pre className="text-[11px] text-zinc-200 font-sans whitespace-pre-wrap leading-relaxed bg-black/70 p-2.5 rounded-lg border border-zinc-800/80 select-all">
                                  {item.text}
                                </pre>
                              </div>
                            );
                          })}
                       </div>
                    </div>

                    {/* SECCIÓN PROMO THEBLOWERS.COM */}
                    <div className="bg-gradient-to-r from-red-950/50 via-zinc-900 to-red-950/50 border-2 border-red-600/70 rounded-xl p-5 flex flex-col gap-3 shadow-xl mt-2">
                       <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-red-800/60 pb-3">
                          <div>
                             <span className="text-xs font-black text-red-400 uppercase tracking-widest block">
                                🔥 COPY Y LINK OFICIAL PROMO THEBLOWERS.COM
                             </span>
                             <span className="text-[11px] text-zinc-300 font-medium block mt-0.5">
                                Publicación optimizada con link acortado bit.ly/blowchem y hashtags de alto tráfico.
                             </span>
                          </div>
                          <div className="flex items-center gap-2">
                             <button 
                                onClick={() => handleCopyText(`Síganos en TheBlowers:\nhttps://bit.ly/blowchem\n\n🎄 Reu Dulcera Gangbang · Previa Navidad & Año Nuevo · Lima Norte\n⚪ 🟢 🟣 Dulces a la venta (reserva con anticipación)\n📲 DM ⬇️ @BEARDLYREU\n\n#apelo #dulcera #bbkparty #zoomgay #slammed #slamboy #slamgay #slamfuck #SlamRush`)}
                                className="bg-red-600 hover:bg-red-500 text-white px-3 py-2 rounded-lg text-xs font-black uppercase tracking-wider flex items-center gap-1.5 shadow-lg shrink-0 active:scale-95 transition-all"
                             >
                                <Copy size={13} /> COPIAR COPY BLOWERS
                             </button>
                             <button 
                                onClick={() => { setSelectedFormat('FLYER_BLOWERS'); }}
                                className="bg-zinc-800 hover:bg-zinc-700 text-red-400 border border-red-800/80 px-3 py-2 rounded-lg text-xs font-black uppercase tracking-wider flex items-center gap-1.5 shrink-0 active:scale-95 transition-all"
                             >
                                🎨 VER FLYER
                             </button>
                          </div>
                       </div>

                       <pre className="text-xs text-zinc-100 font-mono whitespace-pre-wrap leading-relaxed bg-black/90 p-4 rounded-xl border border-zinc-800/90 shadow-inner">
{`Síganos en TheBlowers:
https://bit.ly/blowchem

🎄 Reu Dulcera Gangbang · Previa Navidad & Año Nuevo · Lima Norte
⚪ 🟢 🟣 Dulces a la venta (reserva con anticipación)
📲 DM ⬇️ @BEARDLYREU

#apelo #dulcera #bbkparty #zoomgay #slammed #slamboy #slamgay #slamfuck #SlamRush`}
                       </pre>
                    </div>
                 </div>

                 {/* SECCIÓN 2: GRUPOS ENCUBIERTOS MACHOBB */}
                 <div className="flex flex-col gap-4 border-t border-zinc-800 pt-6">
                    <div>
                       <h3 className="text-sm font-black text-amber-500 uppercase tracking-widest flex items-center gap-2">
                          👥 GRUPOS & EVENTOS ENCUBIERTOS (DESARMADOR DE BANEO MACHOBB)
                       </h3>
                       <p className="text-zinc-400 text-xs mt-1">
                          Creación de grupos/eventos con lenguaje enmascarado para evitar detección automatica y permitir difusión masiva en MachoBB.
                       </p>
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
                       {CHEMSEX_GROUPS_MASKS.map((mask, idx) => (
                          <div key={idx} className="bg-zinc-900/90 border border-zinc-800 rounded-xl p-5 flex flex-col gap-4 shadow-lg">
                             <div className="flex items-center justify-between border-b border-zinc-800 pb-2">
                                <span className="text-xs font-black text-amber-400 uppercase">
                                   {mask.maskName}
                                </span>
                                <span className="bg-amber-950/80 border border-amber-800/80 text-amber-200 text-[9px] font-black px-2 py-0.5 rounded uppercase">
                                   {mask.platform}
                                </span>
                             </div>

                             {/* GROUP TITLE */}
                             <div className="flex flex-col gap-1">
                                <div className="flex items-center justify-between text-[10px] text-zinc-400 font-bold">
                                   <span>TÍTULO DEL GRUPO:</span>
                                   <span className="text-emerald-400">{mask.groupTitle.length}/35 chars</span>
                                </div>
                                <div className="flex items-center gap-2 bg-black/80 p-2.5 rounded-lg border border-zinc-800">
                                   <span className="text-xs text-white font-mono flex-1">{mask.groupTitle}</span>
                                   <button 
                                      onClick={() => handleCopyText(mask.groupTitle)}
                                      className="bg-amber-600 hover:bg-amber-500 text-white px-2.5 py-1 rounded text-[9px] font-black uppercase flex items-center gap-1 shrink-0"
                                   >
                                      <Copy size={10} /> Copiar
                                   </button>
                                </div>
                             </div>

                             {/* GROUP BIO */}
                             <div className="flex flex-col gap-1">
                                <div className="flex items-center justify-between text-[10px] text-zinc-400 font-bold">
                                   <span>BIO CORTA DEL GRUPO:</span>
                                   <span className="text-emerald-400">{mask.groupBio.length}/100 chars</span>
                                </div>
                                <div className="flex items-start gap-2 bg-black/80 p-2.5 rounded-lg border border-zinc-800">
                                   <span className="text-xs text-zinc-300 font-mono leading-relaxed flex-1">{mask.groupBio}</span>
                                   <button 
                                      onClick={() => handleCopyText(mask.groupBio)}
                                      className="bg-amber-600 hover:bg-amber-500 text-white px-2.5 py-1 rounded text-[9px] font-black uppercase flex items-center gap-1 shrink-0 mt-0.5"
                                   >
                                      <Copy size={10} /> Copiar
                                   </button>
                                </div>
                             </div>

                             {/* STEALTH MESSAGE FOR DMS */}
                             <div className="flex flex-col gap-1">
                                <div className="flex items-center justify-between text-[10px] text-zinc-400 font-bold">
                                   <span>MENSAJE PRIVADO ENMASCARADO (DM EN CHAT):</span>
                                   <button 
                                      onClick={() => handleCopyText(mask.stealthMessage)}
                                      className="bg-red-600 hover:bg-red-500 text-white px-2.5 py-1 rounded text-[9px] font-black uppercase flex items-center gap-1 shrink-0"
                                   >
                                      <Copy size={10} /> Copiar Mensaje
                                   </button>
                                </div>
                                <pre className="text-xs text-zinc-200 font-mono whitespace-pre-wrap leading-relaxed bg-black/80 p-3 rounded-lg border border-zinc-800">
                                   {mask.stealthMessage}
                                </pre>
                             </div>

                             <div className="text-[10px] text-zinc-400 bg-zinc-950 p-2 rounded border border-zinc-800/80 italic">
                                💡 <strong className="text-zinc-200">Estrategia:</strong> {mask.strategyNotes}
                             </div>
                          </div>
                       ))}
                    </div>
                 </div>

              </div>
            )}

            {/* VIEW 3: PLANIFICADOR EDITORIAL & MATRIZ DE REDES */}
            {selectedFormat === 'PLANIFICADOR_INSTAGRAM' && (
              <div className="w-full max-w-5xl bg-zinc-950 border border-zinc-800 rounded-2xl p-6 md:p-8 shadow-2xl flex flex-col gap-8">
                 
                 {/* HEADER */}
                 <div className="border-b border-zinc-800 pb-5 flex flex-col md:flex-row md:items-center justify-between gap-4">
                    <div>
                       <h2 className="text-2xl font-black text-white italic uppercase tracking-wider flex items-center gap-2">
                          📅 CALENDARIO EDITORIAL & PLANIFICADOR DE REDES
                       </h2>
                       <p className="text-zinc-400 text-xs mt-1 font-medium">
                          Campaña oficial {CAMPAIGN_INFO.eventName}: Sáb 19 Dic (11 PM) y Dom 20 Dic (4 PM) · Preventa extendida hasta Vie 18 Dic: si pagas hoy pagas PAS S/80 (S/40 1 fecha) · ACT S/50 (S/27 1 fecha) · Guardado local + respaldo JSON.
                       </p>
                    </div>

                    <div className="flex flex-wrap items-center gap-2 text-[10px] font-black uppercase">
                       <span className="bg-amber-950/80 text-amber-300 border border-amber-800/80 px-2.5 py-1 rounded-full">
                          ⏰ HORA PERÚ: {peruState.effectiveDateIso}
                       </span>
                       <span className="bg-sky-950/80 text-sky-400 border border-sky-800/80 px-2.5 py-1 rounded-full">
                          📸 FEED (4:5) vs STORIES (9:16)
                       </span>
                    </div>
                 </div>

                 {/* TAB CONTROLS FOR PLANIFICADOR */}
                 <div className="flex flex-wrap items-center gap-2 bg-zinc-900 p-1.5 rounded-xl border border-zinc-800">
                    <button
                       onClick={() => setPlanificadorTab('CALENDAR')}
                       className={`flex-1 py-2.5 px-4 rounded-lg text-xs font-black uppercase tracking-wider transition-all flex items-center justify-center gap-2 ${
                          planificadorTab === 'CALENDAR'
                             ? 'bg-emerald-500 text-slate-950 shadow-lg'
                             : 'text-zinc-400 hover:text-white hover:bg-zinc-800/60'
                       }`}
                    >
                       🗓️ Calendario 5 Fases ({editorialCalendar.length})
                    </button>
                    <button
                       onClick={() => setPlanificadorTab('POSTS')}
                       className={`flex-1 py-2.5 px-4 rounded-lg text-xs font-black uppercase tracking-wider transition-all flex items-center justify-center gap-2 ${
                          planificadorTab === 'POSTS' 
                             ? 'bg-red-600 text-white shadow-lg shadow-red-900/40' 
                             : 'text-zinc-400 hover:text-white hover:bg-zinc-800/60'
                       }`}
                    >
                       🚀 Posts Feed ({INSTAGRAM_SCHEDULE_PLAN.length})
                    </button>
                    <button
                       onClick={() => setPlanificadorTab('STORIES')}
                       className={`flex-1 py-2.5 px-4 rounded-lg text-xs font-black uppercase tracking-wider transition-all flex items-center justify-center gap-2 ${
                          planificadorTab === 'STORIES' 
                             ? 'bg-sky-600 text-white shadow-lg shadow-sky-900/40' 
                             : 'text-zinc-400 hover:text-white hover:bg-zinc-800/60'
                       }`}
                    >
                       📱 Stories ({INSTAGRAM_STORIES_SCHEDULE_PLAN.length})
                    </button>
                    <button
                       onClick={() => setPlanificadorTab('CARROUSELS')}
                       className={`flex-1 py-2.5 px-4 rounded-lg text-xs font-black uppercase tracking-wider transition-all flex items-center justify-center gap-2 ${
                          planificadorTab === 'CARROUSELS' 
                             ? 'bg-amber-600 text-black shadow-lg shadow-amber-900/40 font-black' 
                             : 'text-zinc-400 hover:text-white hover:bg-zinc-800/60'
                       }`}
                    >
                       📖 Carruseles (3)
                    </button>
                    <button
                       onClick={() => setPlanificadorTab('IDEAS_PC')}
                       className={`flex-1 py-2.5 px-4 rounded-lg text-xs font-black uppercase tracking-wider transition-all flex items-center justify-center gap-2 ${
                          planificadorTab === 'IDEAS_PC'
                             ? 'bg-purple-600 text-white shadow-lg shadow-purple-900/40'
                             : 'text-zinc-400 hover:text-white hover:bg-zinc-800/60'
                       }`}
                    >
                       💻 Stories PC & Ideas IG/X
                    </button>
                 </div>

                 {/* TAB 0: CALENDARIO EDITORIAL CON MULTIFILTROS + ANALÍTICA MANUAL */}
                 {planificadorTab === 'CALENDAR' && (() => {
                    const uniqueChannels = Array.from(new Set(editorialCalendar.map((i) => i.platform)));
                    const uniqueFormats = Array.from(new Set(editorialCalendar.map((i) => i.format)));
                    const uniqueCampaigns = Array.from(new Set(editorialCalendar.map((i) => i.campaign).filter(Boolean))) as string[];
                    const uniqueDates = Array.from(new Set(editorialCalendar.map((i) => i.dateIso).filter(Boolean))) as string[];

                    const filteredCalendar = editorialCalendar.filter((item) => {
                      if (calendarPhaseFilter !== 'ALL' && item.phase !== calendarPhaseFilter) return false;
                      if (calendarChannelFilter !== 'ALL' && item.platform !== calendarChannelFilter) return false;
                      if (calendarFormatFilter !== 'ALL' && item.format !== calendarFormatFilter) return false;
                      if (calendarCampaignFilter !== 'ALL' && item.campaign !== calendarCampaignFilter) return false;
                      if (calendarDateFilter !== 'ALL' && item.dateIso !== calendarDateFilter) return false;
                      return true;
                    });

                    return (
                    <div className="flex flex-col gap-4">
                       <div className="flex flex-wrap items-center justify-between gap-3 border-b border-zinc-800 pb-3">
                          <div className="flex flex-wrap items-center gap-1.5">
                             {(['ALL', 1, 2, 3, 4, 5] as const).map((ph) => (
                               <button
                                 key={String(ph)}
                                 onClick={() => setCalendarPhaseFilter(ph)}
                                 className={`px-2.5 py-1 rounded-lg text-[10px] font-black uppercase transition-all ${
                                   calendarPhaseFilter === ph
                                     ? 'bg-emerald-500 text-slate-950 shadow'
                                     : 'bg-zinc-900 text-zinc-400 hover:text-white border border-zinc-800'
                                 }`}
                               >
                                 {ph === 'ALL' ? 'Todas las fases' : `Fase ${ph}`}
                               </button>
                             ))}
                          </div>
                          <div className="flex flex-wrap items-center gap-2">
                             <button
                               onClick={exportCalendarJson}
                               className="flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-[10px] font-black uppercase bg-zinc-900 hover:bg-zinc-800 text-emerald-300 border border-emerald-800/60"
                             >
                               <Download size={12} /> Respaldo JSON
                             </button>
                             <label className="cursor-pointer flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-[10px] font-black uppercase bg-zinc-900 hover:bg-zinc-800 text-zinc-200 border border-zinc-700">
                               <Upload size={12} /> Importar JSON
                               <input type="file" accept="application/json" onChange={handleImportCalendarJson} className="hidden" />
                             </label>
                             <button
                               onClick={resetEditorialCalendar}
                               className="flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-[10px] font-black uppercase bg-zinc-900 hover:bg-zinc-800 text-zinc-400 border border-zinc-800"
                             >
                               <RotateCcw size={12} /> Restablecer
                             </button>
                          </div>
                       </div>

                       {/* Multi-Filtros por Canal, Formato, Campaña y Fecha */}
                       <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2 bg-black/50 border border-zinc-800 rounded-xl p-3">
                          <select
                            value={calendarChannelFilter}
                            onChange={(e) => setCalendarChannelFilter(e.target.value)}
                            className="bg-zinc-950 border border-zinc-700 text-[10px] font-bold uppercase text-zinc-200 px-2.5 py-1.5 rounded-lg"
                          >
                            <option value="ALL">Canal: Todos</option>
                            {uniqueChannels.map((ch) => (
                              <option key={ch} value={ch}>{ch}</option>
                            ))}
                          </select>
                          <select
                            value={calendarFormatFilter}
                            onChange={(e) => setCalendarFormatFilter(e.target.value)}
                            className="bg-zinc-950 border border-zinc-700 text-[10px] font-bold uppercase text-zinc-200 px-2.5 py-1.5 rounded-lg"
                          >
                            <option value="ALL">Formato: Todos</option>
                            {uniqueFormats.map((f) => (
                              <option key={f} value={f}>{f}</option>
                            ))}
                          </select>
                          <select
                            value={calendarCampaignFilter}
                            onChange={(e) => setCalendarCampaignFilter(e.target.value)}
                            className="bg-zinc-950 border border-zinc-700 text-[10px] font-bold uppercase text-zinc-200 px-2.5 py-1.5 rounded-lg"
                          >
                            <option value="ALL">Campaña: Todas</option>
                            {uniqueCampaigns.map((c) => (
                              <option key={c} value={c}>{c}</option>
                            ))}
                          </select>
                          <select
                            value={calendarDateFilter}
                            onChange={(e) => setCalendarDateFilter(e.target.value)}
                            className="bg-zinc-950 border border-zinc-700 text-[10px] font-bold uppercase text-zinc-200 px-2.5 py-1.5 rounded-lg"
                          >
                            <option value="ALL">Fecha: Todas</option>
                            {uniqueDates.map((d) => (
                              <option key={d} value={d}>{d}</option>
                            ))}
                          </select>
                       </div>

                       <div className="grid grid-cols-1 gap-4">
                          {filteredCalendar.map((item) => {
                            const isAnalyticsOpen = expandedAnalyticsId === item.id;
                            const an = item.analytics || {};
                            return (
                              <div key={item.id} className="bg-zinc-900/90 border border-zinc-800 rounded-xl p-5 flex flex-col gap-3 shadow-lg">
                                 <div className="flex flex-wrap items-center justify-between gap-2 border-b border-zinc-800 pb-3">
                                    <div className="flex flex-wrap items-center gap-2">
                                       <span className="bg-emerald-500 text-slate-950 font-black text-[10px] px-2 py-0.5 rounded uppercase">
                                         {item.phaseTitle}
                                       </span>
                                       <span className="text-white font-black text-xs">{item.suggestedDateTime}</span>
                                       <span className="bg-zinc-800 text-zinc-300 border border-zinc-700 text-[10px] font-bold px-2 py-0.5 rounded uppercase">
                                         {item.platform} · {item.format}
                                       </span>
                                    </div>
                                    <div className="flex flex-wrap items-center gap-2">
                                       <button
                                         onClick={() => setExpandedAnalyticsId(isAnalyticsOpen ? null : item.id)}
                                         className={`px-2.5 py-1 rounded text-[10px] font-black uppercase flex items-center gap-1 border ${
                                           isAnalyticsOpen
                                             ? 'bg-amber-500 text-black border-amber-400'
                                             : 'bg-black text-zinc-300 border-zinc-700 hover:border-amber-500/50'
                                         }`}
                                       >
                                         <BarChart3 size={11} /> Analítica
                                       </button>
                                       <select
                                         value={item.status}
                                         onChange={(e) => updateCalendarStatus(item.id, e.target.value as EditorialPostStatus)}
                                         className="bg-black border border-zinc-700 text-[10px] font-black uppercase text-amber-300 px-2.5 py-1 rounded cursor-pointer"
                                       >
                                         <option value="borrador">Borrador</option>
                                         <option value="aprobado">Aprobado</option>
                                         <option value="programado">Programado</option>
                                         <option value="publicado">Publicado</option>
                                       </select>
                                       <button
                                         onClick={() => handleCopyText(item.copy)}
                                         className="bg-red-600 hover:bg-red-500 text-white px-2.5 py-1 rounded text-[10px] font-black uppercase flex items-center gap-1"
                                       >
                                         <Copy size={11} /> Copiar Copy
                                       </button>
                                    </div>
                                 </div>
                                 <div className="flex flex-wrap items-center gap-3 text-[10px] text-zinc-400">
                                    {item.campaign && <span>🏷️ <strong className="text-zinc-200">Campaña:</strong> {item.campaign}</span>}
                                    <span>🎨 <strong className="text-zinc-200">Variante:</strong> {item.visualVariant}</span>
                                    <span>📲 <strong className="text-zinc-200">CTA:</strong> {item.cta}</span>
                                 </div>
                                 <pre className="text-xs text-zinc-200 font-sans whitespace-pre-wrap leading-relaxed bg-black/80 p-3.5 rounded-lg border border-zinc-800/90 select-all">
                                   {item.copy}
                                 </pre>

                                 {isAnalyticsOpen && (
                                   <div className="bg-black/75 border border-amber-500/30 rounded-xl p-3.5 flex flex-col gap-2">
                                     <div className="flex items-center justify-between">
                                       <span className="text-[10px] font-black uppercase tracking-wider text-amber-400">
                                         Registro Manual de Resultados Reales (guardado local)
                                       </span>
                                       <span className="text-[10px] text-zinc-500">Deja vacío si aún no se publica</span>
                                     </div>
                                     <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                                       {(
                                         [
                                           ['alcance', 'Alcance'],
                                           ['impresiones', 'Impresiones'],
                                           ['retencionPct', 'Retención %'],
                                           ['guardados', 'Guardados'],
                                           ['compartidos', 'Compartidos'],
                                           ['respuestas', 'Respuestas'],
                                           ['visitasPerfil', 'Visitas Perfil'],
                                           ['conversacionesIniciadas', 'Conv. DM'],
                                         ] as [keyof ManualPieceAnalytics, string][]
                                       ).map(([fieldKey, label]) => (
                                         <label key={fieldKey} className="flex flex-col gap-0.5 text-[10px]">
                                           <span className="text-zinc-400 font-bold uppercase">{label}</span>
                                           <input
                                             type="number"
                                             min={0}
                                             placeholder="—"
                                             value={an[fieldKey] ?? ''}
                                             onChange={(e) => updateCalendarAnalytics(item.id, fieldKey, e.target.value)}
                                             className="bg-zinc-950 border border-zinc-700 rounded px-2 py-1 text-white text-xs tabular-nums outline-none focus:border-amber-400"
                                           />
                                         </label>
                                       ))}
                                     </div>
                                   </div>
                                 )}
                              </div>
                            );
                          })}
                       </div>
                    </div>
                    );
                 })()}

                 {/* TAB 1: MATRIZ DE PROGRAMACIÓN POSTS FEED */}
                 {planificadorTab === 'POSTS' && (
                    <div className="flex flex-col gap-4">
                       <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-zinc-800 pb-3">
                          <h3 className="text-sm font-black text-red-500 uppercase tracking-widest flex items-center gap-2">
                             🚀 MATRIZ DE PROGRAMACIÓN DE POSTS (GANGx2 • SÁB 19 & DOM 20 DIC)
                          </h3>
                          <span className="text-[10px] bg-red-950 text-red-300 border border-red-800/80 px-2.5 py-1 rounded font-bold">
                             💡 Hora oficial Perú · Sin Yape/Plin en copys públicos
                          </span>
                       </div>

                       <div className="grid grid-cols-1 gap-4">
                          {INSTAGRAM_SCHEDULE_PLAN.map((post, idx) => (
                             <div key={idx} className="bg-zinc-900/90 border border-zinc-800 hover:border-zinc-700 rounded-xl p-5 flex flex-col gap-3 shadow-lg transition-all">
                                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-zinc-800/80 pb-3">
                                   <div className="flex items-center gap-2.5">
                                      <span className="bg-red-700 text-white font-black text-[10px] px-2.5 py-1 rounded-md uppercase tracking-wider">
                                         {post.slot}
                                      </span>
                                      <span className="text-white font-black text-xs uppercase tracking-wide">
                                         {post.date} · <span className="text-red-400">{post.time}</span>
                                      </span>
                                   </div>

                                   <div className="flex items-center gap-2">
                                      <span className="bg-zinc-800 text-zinc-300 border border-zinc-700 text-[10px] font-bold px-2 py-0.5 rounded uppercase">
                                         {post.postType} ({post.size})
                                      </span>
                                      <span className="bg-zinc-950 text-amber-400 border border-amber-900/60 text-[10px] font-bold px-2 py-0.5 rounded uppercase">
                                         {post.flyerRecommended}
                                      </span>
                                   </div>
                                </div>

                                {/* COPY SECTION */}
                                <div className="flex flex-col gap-2">
                                   <div className="flex items-center justify-between text-xs font-bold text-zinc-300">
                                      <span className="text-zinc-400 uppercase text-[10px]">{post.copyTitle}</span>
                                      <button 
                                         onClick={() => handleCopyText(post.copyText)}
                                         className="bg-red-600 hover:bg-red-500 text-white px-3 py-1 rounded text-[10px] font-black uppercase flex items-center gap-1.5 transition-all shadow-md active:scale-95 shrink-0"
                                      >
                                         <Copy size={11} /> Copiar Copy Post
                                      </button>
                                   </div>

                                   <pre className="text-xs text-zinc-200 font-sans whitespace-pre-wrap leading-relaxed bg-black/80 p-3.5 rounded-lg border border-zinc-800/90 font-medium">
                                      {post.copyText}
                                   </pre>
                                </div>

                                {/* STRATEGY NOTE */}
                                <div className="bg-zinc-950/80 border border-zinc-800 p-2.5 rounded-lg text-[11px] text-zinc-400 flex items-start gap-2">
                                   <span className="text-amber-500 font-bold shrink-0">🎯 Objetivo:</span>
                                   <span>{post.strategyNotes}</span>
                                </div>
                             </div>
                          ))}
                       </div>
                    </div>
                 )}

                 {/* TAB 2: MATRIZ DE STORIES CON STICKERS */}
                 {planificadorTab === 'STORIES' && (
                    <div className="flex flex-col gap-4">
                       <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-zinc-800 pb-3">
                          <div>
                             <h3 className="text-sm font-black text-sky-400 uppercase tracking-widest flex items-center gap-2">
                                📱 MATRIZ DE STORIES PROGRAMADAS CON STICKERS INTERACTIVOS
                             </h3>
                             <p className="text-zinc-400 text-xs mt-1">
                                Programación diaria de historias efímeras diseñadas para dirigir al DM @BEARDLYREU (X e IG) y al grupo chat oficial de X.com.
                             </p>
                          </div>
                          <span className="text-[10px] bg-sky-950 text-sky-300 border border-sky-800/80 px-2.5 py-1 rounded font-bold self-start sm:self-auto">
                             ⚡ Incluye Link Sticker & Polls
                          </span>
                       </div>

                       <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          {INSTAGRAM_STORIES_SCHEDULE_PLAN.map((story, idx) => (
                             <div key={idx} className="bg-zinc-900/90 border border-zinc-800 hover:border-zinc-700 rounded-xl p-5 flex flex-col justify-between gap-4 shadow-lg transition-all">
                                <div className="flex flex-col gap-3">
                                   <div className="flex items-center justify-between border-b border-zinc-800 pb-2.5">
                                      <span className="bg-sky-600 text-white font-black text-[10px] px-2.5 py-1 rounded uppercase tracking-wider">
                                         {story.slot}
                                      </span>
                                      <span className="text-zinc-300 font-bold text-xs uppercase">
                                         {story.date} · <span className="text-sky-400">{story.time}</span>
                                      </span>
                                   </div>

                                   <div className="flex items-center justify-between text-xs font-bold text-zinc-300">
                                      <span className="text-zinc-400 uppercase text-[10px]">RECOMENDACIÓN VISUAL</span>
                                      <span className="text-amber-400 text-[10px] font-bold">{story.recommendedFlyer}</span>
                                   </div>

                                   {/* COPY STORY */}
                                   <div className="flex flex-col gap-1.5">
                                      <div className="flex items-center justify-between">
                                         <span className="text-[10px] font-black text-zinc-400 uppercase">TEXTO SUGERIDO DENTRO DE LA STORY:</span>
                                         <button 
                                            onClick={() => handleCopyText(story.storyCopyText)}
                                            className="bg-sky-600 hover:bg-sky-500 text-white px-2.5 py-1 rounded text-[10px] font-black uppercase flex items-center gap-1 transition-all active:scale-95 shrink-0"
                                         >
                                            <Copy size={11} /> Copiar Texto
                                         </button>
                                      </div>
                                      <pre className="text-xs text-zinc-100 font-sans whitespace-pre-wrap leading-relaxed bg-black/80 p-3 rounded-lg border border-zinc-800">
                                         {story.storyCopyText}
                                      </pre>
                                   </div>

                                   {/* STICKER HIGHLIGHT */}
                                   <div className="bg-sky-950/60 border border-sky-800/80 p-3 rounded-xl flex flex-col gap-2">
                                      <div className="flex items-center justify-between">
                                         <span className="text-[10px] font-black text-sky-400 uppercase tracking-wider flex items-center gap-1">
                                            🏷️ {story.stickerType}
                                         </span>
                                         <button 
                                            onClick={() => handleCopyText(story.stickerContent)}
                                            className="bg-sky-500 hover:bg-sky-400 text-black px-2 py-0.5 rounded text-[9px] font-black uppercase shrink-0"
                                         >
                                            Copiar Sticker Info
                                         </button>
                                      </div>
                                      <div className="text-xs text-white font-mono bg-black/90 p-2 rounded border border-zinc-800">
                                         {story.stickerContent}
                                      </div>
                                   </div>
                                </div>

                                <div className="bg-zinc-950 p-2.5 rounded-lg border border-zinc-800 text-[11px] text-zinc-400">
                                   💡 <strong className="text-zinc-200">Estrategia:</strong> {story.strategyNotes}
                                </div>
                             </div>
                          ))}
                       </div>

                       <div className="bg-sky-950/30 border border-sky-800/60 rounded-xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                          <div className="min-w-0">
                             <span className="text-xs font-black text-sky-400 uppercase tracking-wider block">
                                🔗 LINK GRUPO CHAT X.COM (STICKER STORY)
                             </span>
                             <span className="text-[11px] text-zinc-300 font-mono truncate block mt-0.5">{X_GROUP_URL}</span>
                          </div>
                          <button
                             onClick={() => handleCopyText(X_GROUP_URL)}
                             className="bg-sky-600 hover:bg-sky-500 text-white px-4 py-2 rounded-lg text-xs font-black uppercase tracking-wider flex items-center gap-1.5 shrink-0"
                          >
                             <Copy size={13} /> COPIAR LINK X
                          </button>
                       </div>
                    </div>
                 )}

                 {/* TAB 3: BIBLIOTECA DE CARRUSELES MAGAZINE */}
                 {planificadorTab === 'CARROUSELS' && (
                    <div className="flex flex-col gap-6">
                       <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-zinc-800 pb-3">
                          <div>
                             <h3 className="text-sm font-black text-amber-400 uppercase tracking-widest flex items-center gap-2">
                                📖 CARRUSELES MAGAZINE BEARDLY · TEMAS ORIGINALES MEJORADOS
                             </h3>
                             <p className="text-zinc-400 text-xs mt-1">
                                Estética raw en cuarto cerrado con latinos velludos en látex (IG) o galería completa ImgBB (+18).
                             </p>
                          </div>
                          <span className="text-[10px] bg-amber-950 text-amber-300 border border-amber-800/80 px-2.5 py-1 rounded font-bold self-start sm:self-auto">
                             8 Láminas · Gancho DM @BEARDLYREU
                          </span>
                       </div>

                       <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                          {/* CARRUSEL 1 */}
                          <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-5 flex flex-col justify-between gap-4 shadow-xl">
                             <div className="flex flex-col gap-3">
                                <span className="bg-amber-500 text-black font-black text-[10px] px-2.5 py-1 rounded-md uppercase tracking-wider self-start">
                                   CARRUSEL #1 · 8 LÁMINAS
                                </span>
                                <h4 className="font-black text-base text-white uppercase italic">
                                   🐻 Guía Beardly: Tipos de Osos
                                </h4>
                                <p className="text-xs text-zinc-400 leading-relaxed font-medium">
                                   Oso Clásico, Muscle Bear, Oso Moreno &amp; Latino, Wolf, Otter, Bear Daddy y Chasers: cultura real de cuarto privado sin poses de disco y cierre al DM.
                                </p>
                             </div>

                             <button 
                                onClick={() => {
                                   setSelectedFormat('CARRUSEL_OSOS');
                                   setCarouselSlide(0);
                                   setCarouselViewMode('ALL');
                                   window.scrollTo({ top: 0, behavior: 'smooth' });
                                }}
                                className="w-full bg-amber-500 hover:bg-amber-400 text-black py-2.5 rounded-lg text-xs font-black uppercase tracking-wider flex items-center justify-center gap-2 transition-all shadow-lg active:scale-95"
                             >
                                🎨 Abrir Carrusel 1 ➔
                             </button>
                          </div>

                          {/* CARRUSEL 2 */}
                          <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-5 flex flex-col justify-between gap-4 shadow-xl">
                             <div className="flex flex-col gap-3">
                                <span className="bg-red-600 text-white font-black text-[10px] px-2.5 py-1 rounded-md uppercase tracking-wider self-start">
                                   CARRUSEL #2 · 8 LÁMINAS
                                </span>
                                <h4 className="font-black text-base text-white uppercase italic">
                                   🔥 Macho Alfa &amp; Código Gangbang
                                </h4>
                                <p className="text-xs text-zinc-400 leading-relaxed font-medium">
                                   Qué define al Macho Alfa, balance ACT/PAS/VERS, cuarto privado vs disco, bañador/arnés de látex, consentimiento, cero cámaras y cierre GANGx2.
                                </p>
                             </div>

                             <button 
                                onClick={() => {
                                   setSelectedFormat('CARRUSEL_MACHO_ALFA');
                                   setCarouselSlide(0);
                                   setCarouselViewMode('ALL');
                                   window.scrollTo({ top: 0, behavior: 'smooth' });
                                }}
                                className="w-full bg-red-600 hover:bg-red-500 text-white py-2.5 rounded-lg text-xs font-black uppercase tracking-wider flex items-center justify-center gap-2 transition-all shadow-lg active:scale-95"
                             >
                                🎨 Abrir Carrusel 2 ➔
                             </button>
                          </div>

                          {/* CARRUSEL 3 */}
                          <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-5 flex flex-col justify-between gap-4 shadow-xl">
                             <div className="flex flex-col gap-3">
                                <span className="bg-emerald-500 text-black font-black text-[10px] px-2.5 py-1 rounded-md uppercase tracking-wider self-start">
                                   CARRUSEL #3 · 8 LÁMINAS
                                </span>
                                <h4 className="font-black text-base text-white uppercase italic">
                                   🌙 After Dulcero &amp; Resistencia
                                </h4>
                                <p className="text-xs text-zinc-400 leading-relaxed font-medium">
                                   Hidratación cada 40m, control de intervalos y cero mezclas temerarias, pausas de 10m, cuidado de látex y reserva previa ⚪🟢🟣 en Reu Dulcera.
                                </p>
                             </div>

                             <button 
                                onClick={() => {
                                   setSelectedFormat('CARRUSEL_CHEM_USERS');
                                   setCarouselSlide(0);
                                   setCarouselViewMode('ALL');
                                   window.scrollTo({ top: 0, behavior: 'smooth' });
                                }}
                                className="w-full bg-emerald-500 hover:bg-emerald-400 text-black py-2.5 rounded-lg text-xs font-black uppercase tracking-wider flex items-center justify-center gap-2 transition-all shadow-lg active:scale-95"
                             >
                                🎨 Abrir Carrusel 3 ➔
                             </button>
                          </div>
                       </div>
                    </div>
                 )}

                 {/* TAB 4: STORIES DESDE PC + IDEAS FORMATOS VISUALES IG & X */}
                 {planificadorTab === 'IDEAS_PC' && (
                    <div className="flex flex-col gap-6">
                       {/* 1. CÓMO SUBIR STORIES A IG DESDE PC SIN MÓVIL */}
                       <div className="bg-zinc-900 border border-sky-700/60 rounded-xl p-5 flex flex-col gap-4">
                          <div className="border-b border-zinc-800 pb-3">
                             <h3 className="text-sm font-black text-sky-400 uppercase tracking-widest">
                                💻 CÓMO SUBIR INSTAGRAM STORIES DESDE PC (SIN MÓVIL)
                             </h3>
                             <p className="text-xs text-zinc-400 mt-1">
                                No necesitas celular ni emuladores pesados para publicar tus piezas 9:16 con buena resolución y stickers.
                             </p>
                          </div>

                          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                             <div className="bg-black/75 border border-zinc-800 rounded-xl p-4 flex flex-col gap-2.5">
                                <span className="text-xs font-black text-emerald-400 uppercase">MÉTODO 1 · DIRECTO EN CHROME / EDGE (RECOMENDADO)</span>
                                <ol className="text-xs text-zinc-200 space-y-2 leading-relaxed list-decimal list-inside">
                                   <li>Abre <strong className="text-white">instagram.com</strong> en Chrome o Edge e inicia sesión.</li>
                                   <li>Presiona <strong className="text-amber-300">F12</strong> (o clic derecho → Inspeccionar).</li>
                                   <li>Presiona <strong className="text-amber-300">Ctrl + Shift + M</strong> (ícono de celular/tablet arriba a la izquierda) y elige <em>Pixel 7</em> o <em>iPhone 14 Pro</em>.</li>
                                   <li>Recarga la página con <strong className="text-amber-300">F5</strong>: aparecerá el botón <strong className="text-white">+</strong> móvil.</li>
                                   <li>Toca <strong className="text-white">+ → Historia</strong>, sube tu JPG 9:16 exportado, agrega Sticker de Encuesta o Enlace y publica.</li>
                                </ol>
                             </div>

                             <div className="bg-black/75 border border-zinc-800 rounded-xl p-4 flex flex-col gap-2.5">
                                <span className="text-xs font-black text-sky-400 uppercase">MÉTODO 2 · META BUSINESS SUITE (PROGRAMAR DESDE ESCRITORIO)</span>
                                <ol className="text-xs text-zinc-200 space-y-2 leading-relaxed list-decimal list-inside">
                                   <li>Pasa tu IG a cuenta <strong className="text-white">Profesional / Creador</strong> y vincúlala a una Página de Facebook privada.</li>
                                   <li>Entra en PC a <strong className="text-white">business.facebook.com</strong> sin tocar DevTools.</li>
                                   <li>Haz clic en <strong className="text-amber-300">Crear historia</strong>, elige Instagram y sube tu JPG 9:16.</li>
                                   <li>Permite agregar enlace/sticker y <strong className="text-white">programar fecha y hora</strong> para toda la semana en un solo lote.</li>
                                </ol>
                             </div>
                          </div>
                       </div>

                       {/* 2. NUEVOS FORMATOS VISUALES IG & X (PROMOCIÓN INDIRECTA) */}
                       <div className="bg-zinc-900 border border-purple-700/60 rounded-xl p-5 flex flex-col gap-4">
                          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-zinc-800 pb-3">
                             <div>
                                <h3 className="text-sm font-black text-purple-300 uppercase tracking-widest">
                                   🎬 NUEVOS FORMATOS VISUALES IG & X (PROMOCIÓN INDIRECTA)
                                </h3>
                                <p className="text-xs text-zinc-400 mt-1">
                                   Más allá de carruseles: piezas diseñadas para generar curiosidad real sin quemar el perfil con flyers repetidos.
                                </p>
                             </div>
                             <div className="flex gap-2">
                                <button
                                   onClick={() => { setSelectedFormat('CONTEO_POV_IG'); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
                                   className="bg-amber-500 hover:bg-amber-400 text-black px-3 py-1.5 rounded-lg text-[10px] font-black uppercase"
                                >
                                   Abrir POV / Reel IG ➔
                                </button>
                                <button
                                   onClick={() => { setSelectedFormat('HILO_VISUAL_X'); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
                                   className="bg-sky-500 hover:bg-sky-400 text-slate-950 px-3 py-1.5 rounded-lg text-[10px] font-black uppercase"
                                >
                                   Abrir Hilo Visual X ➔
                                </button>
                             </div>
                          </div>

                          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
                             <div className="bg-black/75 border border-zinc-800 rounded-xl p-4 flex flex-col gap-1.5">
                                <span className="font-black text-amber-400 uppercase">01 · REEL FIJO POV DE 6 SEGUNDOS (IG DESDE PC)</span>
                                <p className="text-zinc-300 leading-relaxed">
                                   Usa el formato <strong>POV Cuarto &amp; Látex</strong> en 9:16, conviértelo en video corto de 6s en CapCut Web/Canva con audio nocturno y texto: <em>&ldquo;Cuando se cierra la puerta de verdad a las 11 PM...&rdquo;</em>. Cierra con <strong>DM @BEARDLYREU</strong>.
                                </p>
                             </div>
                             <div className="bg-black/75 border border-zinc-800 rounded-xl p-4 flex flex-col gap-1.5">
                                <span className="font-black text-pink-400 uppercase">02 · ENCUESTA FILTRO EN STORY (IG + X)</span>
                                <p className="text-zinc-300 leading-relaxed">
                                   Sube la plantilla <strong>Encuesta Látex</strong> con sticker binario (<em>&ldquo;Bañador látex + arnés&rdquo; vs &ldquo;Solo piel&rdquo;</em>). A cada usuario que vota le escribes un DM casual abriendo conversación hacia el evento sin spamear.
                                </p>
                             </div>
                             <div className="bg-black/75 border border-zinc-800 rounded-xl p-4 flex flex-col gap-1.5">
                                <span className="font-black text-sky-400 uppercase">03 · HILO VISUAL 4 CARTAS EN X (MANIFIESTO +18)</span>
                                <p className="text-zinc-300 leading-relaxed">
                                   Publica las 4 tarjetas de <strong>Hilo Visual X</strong> juntas como cuadrícula 2×2 en un tuit o en hilo encadenado (01/04 a 04/04). En la cuarta tarjeta va el gancho hacia <strong>@BEARDLYREU</strong>.
                                </p>
                             </div>
                             <div className="bg-black/75 border border-zinc-800 rounded-xl p-4 flex flex-col gap-1.5">
                                <span className="font-black text-emerald-400 uppercase">04 · LOOKBOOK &ldquo;MOCHILA PARA EL CUARTO&rdquo;</span>
                                <p className="text-zinc-300 leading-relaxed">
                                   Funciona brutal en IG Feed y X: muestra estética fetish legal (bañador de látex, arnés, cero celulares) sin mencionar precios ni lugar público; el subtexto invita directo a preguntar fecha y cupo al DM.
                                </p>
                             </div>
                          </div>
                       </div>

                       {/* 3. ESPECTRO COMPLETO DE TEMAS BEARDLY (HISTORIAL DE REUNIONES) */}
                       <div className="bg-zinc-900 border border-amber-700/60 rounded-xl p-5 flex flex-col gap-4">
                          <div className="border-b border-zinc-800 pb-3">
                             <h3 className="text-sm font-black text-amber-400 uppercase tracking-widest">
                                🐻 ESPECTRO DE TEMAS BEARDLY (HISTORIAL REAL DE REUNIONES)
                             </h3>
                             <p className="text-xs text-zinc-400 mt-1">
                                Basado en tus ediciones previas de Beardly (BBK Bear, Reu Dulcera, TheBlowers, Leather &amp; Sextuiteros): 6 líneas editoriales para alimentar contenido todo el año.
                             </p>
                          </div>

                          <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs">
                             <div className="bg-black/75 border border-zinc-800 rounded-xl p-3.5 flex flex-col gap-1">
                                <span className="font-black text-amber-400 uppercase">1 · Tipos de Osos &amp; Comunidad</span>
                                <p className="text-zinc-300 leading-relaxed">Oso clásico, muscle bear, oso moreno latino, wolf, otter, daddy y chasers; identidad corporal y cero prejuicios.</p>
                             </div>
                             <div className="bg-black/75 border border-zinc-800 rounded-xl p-3.5 flex flex-col gap-1">
                                <span className="font-black text-red-400 uppercase">2 · Gangbang &amp; Cuarto Cerrado (BBK / GANGx2)</span>
                                <p className="text-zinc-300 leading-relaxed">Dinámica grupal en cuarto privado, rol ACT/PAS/VERS, ingreso filtrado, respeto de límites y cero cámaras.</p>
                             </div>
                             <div className="bg-black/75 border border-zinc-800 rounded-xl p-3.5 flex flex-col gap-1">
                                <span className="font-black text-emerald-400 uppercase">3 · Reu Dulcera &amp; After-Hours</span>
                                <p className="text-zinc-300 leading-relaxed">Cultura dulcera nocturna (⚪ White Ice, 🟢 Green W33d, 🟣 Pink Tutu), reducción de daños, hidratación, pausas y cuidado mutuo.</p>
                             </div>
                             <div className="bg-black/75 border border-zinc-800 rounded-xl p-3.5 flex flex-col gap-1">
                                <span className="font-black text-purple-400 uppercase">4 · Fetish: Látex, Cuero &amp; Arnés</span>
                                <p className="text-zinc-300 leading-relaxed">Bañadores y trusas de látex negro, arneses (@LEATHERPERU), jockstraps, código nocturno apto IG sin desnudez frontal.</p>
                             </div>
                             <div className="bg-black/75 border border-zinc-800 rounded-xl p-3.5 flex flex-col gap-1">
                                <span className="font-black text-sky-400 uppercase">5 · Blowers, Cruising &amp; Discretos</span>
                                <p className="text-zinc-300 leading-relaxed">Temática oral (TheBlowers), códigos para discretos/curiosos sin rostro y filtros por rol físico o resistencia.</p>
                             </div>
                             <div className="bg-black/75 border border-zinc-800 rounded-xl p-3.5 flex flex-col gap-1">
                                <span className="font-black text-pink-400 uppercase">6 · Sextuiteros &amp; Invitados Especiales</span>
                                <p className="text-zinc-300 leading-relaxed">Colaboraciones con talento local (@Oso__Activo, @daimahot, Karlo @LEATHERPERU, Shadow Wolf, Bruno 22cm) y POVs tras bastidores.</p>
                             </div>
                          </div>
                       </div>

                       {/* RESUMEN OPERATIVO DE REGLAS Y TARIFAS (ABSORBE HOJA DE RUTA) */}
                       <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          {SIMPLIFIED_ROADMAP.map((sec, idx) => (
                             <div key={idx} className="bg-zinc-900/60 border border-zinc-800 rounded-xl p-4 flex flex-col gap-2">
                                <span className="text-[11px] font-black text-red-400 uppercase tracking-widest">{sec.step} · {sec.title}</span>
                                <ul className="flex flex-col gap-1.5">
                                   {sec.items.map((item, itemIdx) => (
                                      <li key={itemIdx} className="text-[11px] text-zinc-300 leading-relaxed flex items-start gap-2">
                                         <span className="text-red-500 font-bold shrink-0">•</span>
                                         <span>{item}</span>
                                      </li>
                                   ))}
                                </ul>
                             </div>
                          ))}
                       </div>
                    </div>
                 )}

                 {/* SECCIÓN 3: STORIES DULCERAS & MENÚ DULCERO (SOLO DM / GRUPO X) */}
                 <div className="flex flex-col gap-4 border-t border-zinc-800 pt-6">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-zinc-800 pb-3">
                       <div>
                          <h3 className="text-sm font-black text-amber-400 uppercase tracking-widest flex items-center gap-2">
                             ⚪🟢🟣 STORIES DULCERAS · RESERVA CON ANTICIPACIÓN
                          </h3>
                          <p className="text-zinc-400 text-xs mt-1">
                             Copys para Historias enfocadas en venta individual desde 3G (⚪ White S/30, 🟢 Green S/20, 🟣 Pink S/45) dirigiendo al DM X/IG y Grupo X.
                          </p>
                       </div>
                       <span className="text-[10px] bg-amber-950 text-amber-300 border border-amber-800/80 px-2.5 py-1 rounded font-bold self-start sm:self-auto">
                          📲 Directo a DM X/IG y Grupo X
                       </span>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                       {STORIES_DULCES_SCHEDULE.map((story, idx) => (
                          <div key={idx} className="bg-zinc-900/90 border border-zinc-800 hover:border-zinc-700 rounded-xl p-5 flex flex-col justify-between gap-4 shadow-lg">
                             <div className="flex flex-col gap-3">
                                <div className="flex items-center justify-between gap-2 border-b border-zinc-800 pb-2.5">
                                   <div className="flex items-center gap-2">
                                      <span className="bg-amber-500 text-black font-black text-[10px] px-2 py-0.5 rounded uppercase">
                                         {story.slot}
                                      </span>
                                      <span className="text-white font-black text-xs uppercase">
                                         {story.itemTitle}
                                      </span>
                                   </div>
                                   <span className="bg-black border border-amber-500/80 text-amber-300 text-xs font-black px-2.5 py-0.5 rounded-full">
                                      {story.price}
                                   </span>
                                </div>

                                <div className="flex items-center justify-between text-xs font-bold text-zinc-300">
                                   <span className="text-zinc-400 uppercase text-[10px]">{story.copyTitle}</span>
                                   <button 
                                      onClick={() => handleCopyText(story.copyText)}
                                      className="bg-amber-600 hover:bg-amber-500 text-black px-2.5 py-1 rounded text-[10px] font-black uppercase flex items-center gap-1 transition-all active:scale-95 shrink-0"
                                   >
                                      <Copy size={11} /> Copiar Story
                                   </button>
                                </div>

                                <pre className="text-xs text-zinc-200 font-sans whitespace-pre-wrap leading-relaxed bg-black/80 p-3 rounded-lg border border-zinc-800 font-medium">
                                   {story.copyText}
                                </pre>

                                <div className="bg-black/90 p-2.5 rounded-lg border border-sky-800/60 flex items-center justify-between gap-2">
                                   <div className="flex items-center gap-1.5 text-xs font-bold text-sky-400 truncate">
                                      <span>{story.stickerText}</span>
                                   </div>
                                   <button 
                                      onClick={() => handleCopyText(story.stickerUrl)}
                                      className="bg-sky-600 hover:bg-sky-500 text-white px-2 py-0.5 rounded text-[9px] font-black uppercase shrink-0"
                                   >
                                      Copiar Link
                                   </button>
                                </div>
                             </div>

                             <div className="flex items-center justify-between gap-2 pt-2 border-t border-zinc-800/80 text-[10px]">
                                <span className="text-zinc-400">💡 {story.strategyNotes}</span>
                                <button 
                                   onClick={() => {
                                      setSelectedFormat(story.flyerFormatKey);
                                      window.scrollTo({ top: 0, behavior: 'smooth' });
                                   }}
                                   className="text-amber-400 hover:text-amber-300 font-black uppercase underline shrink-0"
                                >
                                   Ver Visual ➔
                                </button>
                             </div>
                          </div>
                       ))}
                    </div>
                 </div>

              </div>
            )}
            {/* VIEW 2: VISUAL FLYERS + ASSOCIATED COPYS & SEQUENCES */}
            {!isTextOnly && (
               <>
                  {/* Canvas Container */}
                  <div ref={containerRef} className="flex-1 min-w-0 h-full min-h-[420px] relative flex flex-col items-center justify-center p-4 gap-4 overflow-hidden">
                     
                     {/* SMART CAROUSEL BUILDER TOOLBAR + INLINE SLIDE EDITOR */}
                     {(selectedFormat === 'CARRUSEL_OSOS' || selectedFormat === 'CARRUSEL_MACHO_ALFA' || selectedFormat === 'CARRUSEL_CHEM_USERS') && (() => {
                        const slidesList = getSlidesForCarousel(selectedFormat);
                        const safeSlideIdx = Math.min(carouselSlide, Math.max(0, slidesList.length - 1));
                        const activeSlide = slidesList[safeSlideIdx];
                        const seriesMeta =
                          selectedFormat === 'CARRUSEL_OSOS'
                            ? CAROUSEL_CULTURA_BEAR
                            : selectedFormat === 'CARRUSEL_MACHO_ALFA'
                              ? CAROUSEL_MASCULINIDAD_CODIGO
                              : CAROUSEL_AFTER_SESIONES;

                        return (
                        <div className="w-full max-w-4xl flex flex-col gap-2.5 z-20">
                          <div className="bg-zinc-900/90 border border-zinc-700/80 p-3 rounded-2xl flex flex-wrap items-center justify-between gap-3 shadow-2xl backdrop-blur">
                             <div className="flex items-center gap-2">
                                <span className="text-xs font-black text-amber-400 uppercase tracking-widest">
                                   📖 CARRUSEL ({safeSlideIdx + 1}/{slidesList.length})
                                </span>
                                <div className="flex items-center bg-black/80 p-1 rounded-xl border border-zinc-800">
                                   <button
                                      onClick={() => setCarouselViewMode('SINGLE')}
                                      className={`px-3 py-1 rounded-lg text-xs font-black transition-all ${
                                         carouselViewMode === 'SINGLE'
                                            ? 'bg-amber-500 text-black shadow-md'
                                            : 'text-zinc-400 hover:text-white'
                                      }`}
                                   >
                                      📱 Individual
                                   </button>
                                   <button
                                      onClick={() => setCarouselViewMode('ALL')}
                                      className={`px-3 py-1 rounded-lg text-xs font-black transition-all ${
                                         carouselViewMode === 'ALL'
                                            ? 'bg-amber-500 text-black shadow-md'
                                            : 'text-zinc-400 hover:text-white'
                                      }`}
                                   >
                                      🎞️ Tira ({slidesList.length})
                                   </button>
                                </div>
                             </div>

                             <div className="flex flex-wrap items-center gap-1.5">
                                <div className="flex items-center gap-1 bg-black/80 p-1 rounded-xl border border-zinc-800">
                                   {slidesList.map((_, slideNum) => (
                                      <button
                                         key={slideNum}
                                         onClick={() => setCarouselSlide(slideNum)}
                                         className={`px-2 py-1 rounded-lg text-xs font-black transition-all ${
                                            safeSlideIdx === slideNum 
                                               ? 'bg-red-600 text-white shadow-md' 
                                               : 'text-zinc-400 hover:text-white'
                                         }`}
                                      >
                                         {slideNum + 1}
                                      </button>
                                   ))}
                                </div>
                                <button
                                   onClick={() => moveCarouselSlide(selectedFormat, safeSlideIdx, -1)}
                                   disabled={safeSlideIdx === 0}
                                   title="Mover lámina a la izquierda"
                                   className="bg-zinc-800 hover:bg-zinc-700 disabled:opacity-40 text-white px-2 py-1 rounded-lg text-[10px] font-black uppercase"
                                >
                                   ◀ Mover
                                </button>
                                <button
                                   onClick={() => moveCarouselSlide(selectedFormat, safeSlideIdx, 1)}
                                   disabled={safeSlideIdx >= slidesList.length - 1}
                                   title="Mover lámina a la derecha"
                                   className="bg-zinc-800 hover:bg-zinc-700 disabled:opacity-40 text-white px-2 py-1 rounded-lg text-[10px] font-black uppercase"
                                >
                                   Mover ▶
                                </button>
                                <button
                                   onClick={() => duplicateCarouselSlide(selectedFormat, safeSlideIdx)}
                                   className="bg-zinc-800 hover:bg-zinc-700 text-amber-300 px-2 py-1 rounded-lg text-[10px] font-black uppercase flex items-center gap-1"
                                >
                                   <Plus size={11} /> Duplicar
                                </button>
                                <button
                                   onClick={() => resetCarouselSeries(selectedFormat)}
                                   className="bg-zinc-800 hover:bg-zinc-700 text-zinc-300 px-2 py-1 rounded-lg text-[10px] font-black uppercase flex items-center gap-1"
                                >
                                   <RotateCcw size={11} /> Reset
                                </button>
                                <button
                                   onClick={handleExportCarouselZip}
                                   disabled={isExporting}
                                   className="bg-emerald-500 hover:bg-emerald-400 disabled:opacity-50 text-slate-950 px-3 py-1 rounded-lg text-xs font-black uppercase tracking-wider transition-all"
                                >
                                   📦 ZIP ({slidesList.length})
                                </button>
                             </div>
                          </div>

                          {/* Typographic scale + Safe-zone + Mobile frame + Quick Slide Editor */}
                          <div className="bg-zinc-950/90 border border-zinc-800 rounded-xl p-3 flex flex-col gap-2.5">
                            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-zinc-800 pb-2">
                              <div className="flex items-center gap-2 text-[10px] font-black uppercase text-zinc-300">
                                <span>Escala Texto:</span>
                                <input
                                  type="range"
                                  min={0.85}
                                  max={1.15}
                                  step={0.05}
                                  value={carouselFontScale}
                                  onChange={(e) => setCarouselFontScale(Number(e.target.value))}
                                  className="w-24 accent-amber-400"
                                />
                                <span className="font-mono text-amber-400 tabular-nums">{Math.round(carouselFontScale * 100)}%</span>
                              </div>

                              <div className="flex flex-wrap items-center gap-1.5">
                                <button
                                  onClick={() => setCarouselShowSafeZones((v) => !v)}
                                  className={`px-2.5 py-1 rounded text-[10px] font-black uppercase flex items-center gap-1 border ${
                                    carouselShowSafeZones
                                      ? 'bg-emerald-500 text-black border-emerald-400'
                                      : 'bg-zinc-900 text-zinc-300 border-zinc-700'
                                  }`}
                                >
                                  <ShieldCheck size={11} /> Zonas Seguras IG
                                </button>
                                <button
                                  onClick={() => {
                                    setCarouselMobileFrame((v) => !v);
                                    setCarouselViewMode('SINGLE');
                                  }}
                                  className={`px-2.5 py-1 rounded text-[10px] font-black uppercase flex items-center gap-1 border ${
                                    carouselMobileFrame
                                      ? 'bg-sky-500 text-black border-sky-400'
                                      : 'bg-zinc-900 text-zinc-300 border-zinc-700'
                                  }`}
                                >
                                  <Smartphone size={11} /> Vista Móvil
                                </button>
                                <button
                                  onClick={() => handleCopyText(`${seriesMeta.caption}\n\n${seriesMeta.commentQuestion}\n\n${seriesMeta.hashtags}`)}
                                  className="px-2.5 py-1 rounded text-[10px] font-black uppercase bg-amber-500 hover:bg-amber-400 text-black flex items-center gap-1"
                                >
                                  <Copy size={11} /> Caption + Pregunta + Tags
                                </button>
                              </div>
                            </div>

                            {activeSlide && (
                              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2">
                                <input
                                  type="text"
                                  value={activeSlide.chapter}
                                  onChange={(e) =>
                                    updateCarouselSlideField(selectedFormat, safeSlideIdx, (s) => ({ ...s, chapter: e.target.value }))
                                  }
                                  placeholder="Capítulo"
                                  className="bg-black border border-zinc-800 rounded px-2 py-1 text-[11px] text-amber-300 font-bold"
                                />
                                <input
                                  type="text"
                                  value={activeSlide.headline}
                                  onChange={(e) =>
                                    updateCarouselSlideField(selectedFormat, safeSlideIdx, (s) => ({ ...s, headline: e.target.value }))
                                  }
                                  placeholder="Titular"
                                  className="bg-black border border-zinc-800 rounded px-2 py-1 text-[11px] text-white font-bold"
                                />
                                <input
                                  type="text"
                                  value={activeSlide.accentWord}
                                  onChange={(e) =>
                                    updateCarouselSlideField(selectedFormat, safeSlideIdx, (s) => ({ ...s, accentWord: e.target.value }))
                                  }
                                  placeholder="Acento"
                                  className="bg-black border border-zinc-800 rounded px-2 py-1 text-[11px] text-emerald-300 font-bold"
                                />
                                <select
                                  value={activeSlide.layoutStyle || 'EDITORIAL_ASYMMETRIC'}
                                  onChange={(e) =>
                                    updateCarouselSlideField(selectedFormat, safeSlideIdx, (s) => ({
                                      ...s,
                                      layoutStyle: e.target.value as SlideLayoutStyle,
                                    }))
                                  }
                                  className="bg-black border border-zinc-800 rounded px-2 py-1 text-[10px] font-black uppercase text-zinc-200"
                                >
                                  <option value="COVER_SPLIT">Composición: Portada</option>
                                  <option value="EDITORIAL_ASYMMETRIC">Composición: Asimétrica</option>
                                  <option value="TYPE_STATEMENT">Composición: Monumental</option>
                                  <option value="CONTRAST_DUAL">Composición: Dual 2 Columnas</option>
                                  <option value="CHECKLIST_SCENIC">Composición: Escena / Lista</option>
                                  <option value="IDENTITY_CLOSE">Composición: Cierre Marca</option>
                                </select>
                                <input
                                  type="text"
                                  value={activeSlide.lead}
                                  onChange={(e) =>
                                    updateCarouselSlideField(selectedFormat, safeSlideIdx, (s) => ({ ...s, lead: e.target.value }))
                                  }
                                  placeholder="Bajada editorial"
                                  className="sm:col-span-2 bg-black border border-zinc-800 rounded px-2 py-1 text-[11px] text-zinc-200"
                                />
                                <input
                                  type="text"
                                  value={activeSlide.points[0]?.detail || ''}
                                  onChange={(e) =>
                                    updateCarouselSlideField(selectedFormat, safeSlideIdx, (s) => ({
                                      ...s,
                                      points: [{ ...s.points[0], detail: e.target.value }, s.points[1]],
                                    }))
                                  }
                                  placeholder="Punto 1"
                                  className="bg-black border border-zinc-800 rounded px-2 py-1 text-[11px] text-zinc-300"
                                />
                                <input
                                  type="text"
                                  value={activeSlide.closingLine}
                                  onChange={(e) =>
                                    updateCarouselSlideField(selectedFormat, safeSlideIdx, (s) => ({ ...s, closingLine: e.target.value }))
                                  }
                                  placeholder="Cierre de lámina"
                                  className="bg-black border border-zinc-800 rounded px-2 py-1 text-[11px] text-zinc-300"
                                />
                              </div>
                            )}
                          </div>
                        </div>
                        );
                     })()}

                     {/* ALL SLIDES STRIP VIEW */}
                     {(selectedFormat === 'CARRUSEL_OSOS' || selectedFormat === 'CARRUSEL_MACHO_ALFA' || selectedFormat === 'CARRUSEL_CHEM_USERS') && carouselViewMode === 'ALL' ? (
                        <>
                           <div className="w-full overflow-x-auto pb-4 scrollbar-thin max-w-5xl">
                              <div className="flex items-center gap-6 min-w-max p-2">
                                 {getSlidesForCarousel(selectedFormat).map((_, slideNum, arr) => (
                                    <div 
                                       key={slideNum} 
                                       onClick={() => setCarouselSlide(slideNum)}
                                       className={`flex flex-col items-center gap-2 cursor-pointer transition-all ${
                                          carouselSlide === slideNum ? 'ring-2 ring-amber-400 p-2 rounded-2xl bg-amber-950/20 shadow-2xl scale-102' : 'opacity-90 hover:opacity-100 p-2'
                                       }`}
                                    >
                                       <div className="flex items-center justify-between w-full px-2">
                                          <span className={`text-[11px] font-black uppercase tracking-wider px-2.5 py-1 rounded-md ${
                                             carouselSlide === slideNum ? 'bg-amber-500 text-black' : 'bg-zinc-800 text-zinc-300'
                                          }`}>
                                             LÁMINA {slideNum + 1} DE {arr.length}
                                          </span>
                                          {carouselSlide === slideNum && (
                                             <span className="text-[10px] font-black text-amber-400 uppercase tracking-widest bg-black px-2 py-0.5 rounded border border-amber-500">
                                                EN EDICIÓN
                                             </span>
                                          )}
                                       </div>

                                       <div 
                                          className="shadow-2xl rounded-lg overflow-hidden border border-zinc-800"
                                          style={{ 
                                             width: SIZES[currentSize].width * 0.34, 
                                             height: SIZES[currentSize].height * 0.34 
                                          }}
                                       >
                                          <div 
                                             className="w-full h-full origin-top-left"
                                             style={{
                                                width: SIZES[currentSize].width,
                                                height: SIZES[currentSize].height,
                                                transform: 'scale(0.34)'
                                             }}
                                          >
                                             {renderCarouselSlideByFormat(selectedFormat, slideNum)}
                                          </div>
                                       </div>
                                    </div>
                                 ))}
                              </div>
                           </div>

                           {/* Offscreen 1:1 flyerRef node so EXPORTAR JPG & ZIP always export exact full resolution */}
                           <div style={{ position: 'fixed', left: '-12000px', top: 0, pointerEvents: 'none', opacity: 0 }}>
                              <div id="flyer-export-node" ref={flyerRef} style={{ width: SIZES[currentSize].width, height: SIZES[currentSize].height }}>
                                 <div className="w-full h-full bg-black">
                                    {renderComponent()}
                                 </div>
                              </div>
                           </div>
                        </>
                     ) : (
                        /* SINGLE SLIDE CANVAS VIEW (with optional Mobile Viewport Frame) */
                        <div className={carouselMobileFrame ? 'p-4 rounded-[34px] bg-zinc-950 border-2 border-zinc-700 shadow-2xl' : ''}>
                          <div
                            className="relative shrink-0 shadow-[20px_20px_60px_rgba(0,0,0,0.8)] ring-1 ring-white/10 overflow-hidden"
                            style={{
                              width: Math.round(SIZES[currentSize].width * scale),
                              height: Math.round(SIZES[currentSize].height * scale),
                            }}
                          >
                            <div
                              style={{
                                width: SIZES[currentSize].width,
                                height: SIZES[currentSize].height,
                                transform: `scale(${scale})`,
                                transformOrigin: 'top left',
                              }}
                            >
                              <div id="flyer-export-node" ref={flyerRef} className="w-full h-full">
                                <div className="w-full h-full bg-black">
                                  {renderComponent()}
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                     )}

                     {selectedFormat === 'CONTEO_POV_IG' && (
                       <div className="bg-zinc-950/90 border border-zinc-800 rounded-xl px-4 py-2.5 flex flex-wrap items-center justify-between gap-2 w-full max-w-3xl">
                         <span className="text-[11px] text-zinc-300 font-bold">
                           {povCustomHeadline
                             ? `Guion POV activo: "${povCustomHeadline}"`
                             : '¿Quieres editar los planos de los 4 Reels POV (6–9s)?'}
                         </span>
                         <div className="flex items-center gap-2">
                           {povCustomHeadline && (
                             <button
                               onClick={() => {
                                 setPovCustomHeadline('');
                                 setPovCustomSubtitle('');
                               }}
                               className="px-2.5 py-1 rounded bg-zinc-800 hover:bg-zinc-700 text-[10px] font-black uppercase text-zinc-300"
                             >
                               Restaurar Plantilla
                             </button>
                           )}
                           <button
                             onClick={() => setSelectedFormat('REELS_STUDIO')}
                             className="px-2.5 py-1 rounded bg-amber-500 hover:bg-amber-400 text-black text-[10px] font-black uppercase"
                           >
                             Abrir Constructor de Reels ➔
                           </button>
                         </div>
                       </div>
                     )}

                     {/* PHOTO GALLERY PICKER FOR CAROUSELS */}
                     {(selectedFormat === 'CARRUSEL_OSOS' || selectedFormat === 'CARRUSEL_MACHO_ALFA' || selectedFormat === 'CARRUSEL_CHEM_USERS') ? (
                        <div className="bg-zinc-950/90 border border-zinc-800 p-3 rounded-2xl flex flex-col gap-2 w-full max-w-3xl shadow-xl">
                           {(() => {
                             const pool = isCensored ? IMAGES_SFW : [...IMAGES_NSFW, ...IMAGES_SFW];
                             return (
                               <>
                                 <div className="flex items-center justify-between gap-2">
                                    <span className="text-[11px] font-black text-amber-400 uppercase tracking-wider flex items-center gap-1.5">
                                       📸 FOTOS PARA LÁMINA {carouselSlide + 1}/{getSlidesForCarousel(selectedFormat).length} ({isCensored ? 'RAW LÁTEX · IG' : `${IMAGES_NSFW.length} IMGBB +18 + RAW (${pool.length})`})
                                    </span>
                                    <button
                                       onClick={() => {
                                          const randomImg = pool[Math.floor(Math.random() * pool.length)];
                                          setCarouselImageForSlide(selectedFormat, carouselSlide, randomImg);
                                       }}
                                       className="bg-amber-500/20 hover:bg-amber-500/30 text-amber-300 border border-amber-500/50 px-2.5 py-1 rounded-lg text-[10px] font-black uppercase transition-all shrink-0"
                                    >
                                       🎲 Foto Aleatoria
                                    </button>
                                 </div>

                                 <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-hide">
                                    {pool.map((imgUrl, imgIdx) => (
                                       <button
                                          key={imgIdx}
                                          onClick={() => setCarouselImageForSlide(selectedFormat, carouselSlide, imgUrl)}
                                          className={`shrink-0 w-12 h-12 rounded-lg overflow-hidden border-2 transition-all ${
                                             getCarouselImageForSlide(selectedFormat, carouselSlide) === imgUrl
                                                ? 'border-amber-400 ring-2 ring-amber-400/50 scale-105'
                                                : 'border-zinc-800 opacity-65 hover:opacity-100 hover:border-zinc-500'
                                          }`}
                                       >
                                          <img src={imgUrl} alt={`Foto ${imgIdx + 1}`} referrerPolicy="no-referrer" className="w-full h-full object-cover" />
                                       </button>
                                    ))}
                                 </div>
                               </>
                             );
                           })()}
                        </div>
                      ) : selectedFormat === 'FOTO_GRUPO_WSP' ? (
                        /* CURATED SAFE PHOTO PICKER FOR WHATSAPP GROUPS (NO NUDITY / NO SEX / NO SUBSTANCES) */
                        <div className="bg-zinc-950/90 border border-zinc-800 p-3 rounded-2xl flex flex-col gap-2 w-full max-w-3xl shadow-xl">
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <span className="text-[11px] font-black text-emerald-400 uppercase tracking-wider">
                              🛡️ FONDOS VERIFICADOS IMGBB & STUDIO ({SAFE_WHATSAPP_KIT_BACKGROUNDS.length} SEGUROS PARA WSP)
                            </span>
                            <span className="text-[10px] text-zinc-400 font-bold">
                              Editando grupo: <strong className="text-white">{WHATSAPP_GROUPS_DEFAULT[wspGroupVariant].shortLabel}</strong>
                            </span>
                          </div>
                          <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-hide">
                            {SAFE_WHATSAPP_KIT_BACKGROUNDS.map((preset) => {
                              const isActive = wspVariantBg[wspGroupVariant] === preset.url;
                              return (
                                <button
                                  key={preset.id}
                                  title={`${preset.label} (${preset.sourceLabel})`}
                                  onClick={() =>
                                    setWspVariantBg((prev) => ({
                                      ...prev,
                                      [wspGroupVariant]: preset.url,
                                    }))
                                  }
                                  className={`shrink-0 flex flex-col items-center gap-1 p-1 rounded-xl border transition-all ${
                                    isActive
                                      ? 'border-amber-400 bg-amber-500/15 ring-2 ring-amber-400/40'
                                      : 'border-zinc-800 bg-zinc-900/70 opacity-75 hover:opacity-100 hover:border-zinc-500'
                                  }`}
                                >
                                  <div className="w-12 h-12 rounded-full overflow-hidden border border-zinc-700">
                                    <img
                                      src={preset.url}
                                      alt={preset.label}
                                      referrerPolicy="no-referrer"
                                      className="w-full h-full object-cover"
                                    />
                                  </div>
                                  <span className="text-[9px] font-bold text-zinc-300 max-w-[78px] truncate">
                                    {preset.sourceLabel}
                                  </span>
                                </button>
                              );
                            })}
                          </div>
                          <p className="text-[10px] text-zinc-400 leading-relaxed">
                            Fondos auditados de <span className="font-mono text-zinc-300">RECOVERED_IBB_IMAGES</span> y estudio oscuro: sin desnudez explícita, actos sexuales ni sustancias. Sin fechas antiguas ni inventadas.
                          </p>
                        </div>
                      ) : (
                        /* PHOTO GALLERY PICKER FOR FLYERS & CARDS */
                        <div className="bg-zinc-950/90 border border-zinc-800 p-3 rounded-2xl flex flex-col gap-2 w-full max-w-3xl shadow-xl">
                           {(() => {
                             const pool = isCensored ? IMAGES_SFW : IMAGES_NSFW;
                             const activeImg = getCurrentImage();
                             return (
                               <>
                                 <div className="flex items-center justify-between gap-2">
                                    <span className="text-[11px] font-black text-amber-400 uppercase tracking-wider">
                                       📸 GALERÍA {isCensored ? `RAW NOCTURNA + LÁTEX (${pool.length} IG)` : `IMGBB RECUPERADAS (${pool.length} FOTOS +18)`}
                                    </span>
                                    <span className="text-[10px] text-zinc-400 font-bold">
                                       Clic para aplicar al fondo actual
                                    </span>
                                 </div>
                                 <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-hide">
                                    {pool.map((imgUrl, imgIdx) => (
                                       <button
                                          key={imgIdx}
                                          title={`Foto ${imgIdx + 1}`}
                                          onClick={() => {
                                            setCustomBgImages(prev => {
                                              if (!prev[selectedFormat]) return prev;
                                              const next = { ...prev };
                                              delete next[selectedFormat];
                                              return next;
                                            });
                                            setImageIndexes(prev => ({
                                              ...prev,
                                              [selectedFormat]: imgIdx,
                                            }));
                                          }}
                                          className={`shrink-0 w-12 h-12 rounded-lg overflow-hidden border-2 transition-all ${
                                             activeImg === imgUrl
                                                ? 'border-amber-400 ring-2 ring-amber-400/50 scale-105'
                                                : 'border-zinc-800 opacity-65 hover:opacity-100 hover:border-zinc-500'
                                          }`}
                                       >
                                          <img src={imgUrl} alt={`Bg ${imgIdx + 1}`} referrerPolicy="no-referrer" className="w-full h-full object-cover" />
                                       </button>
                                    ))}
                                 </div>
                               </>
                             );
                           })()}
                        </div>
                      )}
                  </div>

                  {/* Right Side Panel: Fused Asset Copy + Full DM Library (Steps 1-4) */}
                  <div className="w-full lg:w-[410px] flex flex-col gap-4 overflow-y-auto max-h-full pb-8 scrollbar-hide shrink-0">
                     
                     {/* 1. WHATSAPP KIT OPERATIONAL COPIES OR FUSED ASSET COPY */}
                     {selectedFormat === 'FOTO_GRUPO_WSP' ? (
                       <div className="flex flex-col gap-3">
                         {(['BEARDLY_GENERAL', 'MACHO_HOTEL'] as WhatsAppGroupVariantId[]).map((variantKey) => {
                           const defaults = WHATSAPP_GROUPS_DEFAULT[variantKey];
                           const copyVal = wspGroupCopies[variantKey];
                           const isActiveVariant = wspGroupVariant === variantKey;
                           return (
                             <div
                               key={variantKey}
                               className={`bg-zinc-950 rounded-xl p-3.5 flex flex-col gap-3 border shadow-xl transition-all ${
                                 isActiveVariant
                                   ? 'border-amber-500/70 ring-1 ring-amber-500/20'
                                   : 'border-zinc-800 opacity-95'
                               }`}
                             >
                               <div className="flex items-center justify-between gap-2 border-b border-zinc-800 pb-2">
                                 <div>
                                   <span className="text-[10px] font-black uppercase tracking-wider text-amber-400 block">
                                     {defaults.shortLabel}
                                   </span>
                                   <span className="text-[10px] text-zinc-400">
                                     {defaults.badge}
                                   </span>
                                 </div>
                                 <div className="flex items-center gap-1.5 shrink-0">
                                   <button
                                     type="button"
                                     onClick={() => {
                                       setWspGroupVariant(variantKey);
                                       setCurrentSize('SQUARE');
                                     }}
                                     className={`px-2 py-1 rounded text-[10px] font-black uppercase ${
                                       isActiveVariant
                                         ? 'bg-emerald-500 text-slate-950'
                                         : 'bg-zinc-800 hover:bg-zinc-700 text-zinc-200'
                                     }`}
                                   >
                                     {isActiveVariant ? 'En Lienzo ✓' : 'Ver Lienzo'}
                                   </button>
                                   <button
                                     type="button"
                                     onClick={() => void handleDownloadPng(variantKey)}
                                     disabled={isExporting}
                                     className="px-2 py-1 rounded text-[10px] font-black uppercase bg-red-600 hover:bg-red-500 disabled:opacity-50 text-white"
                                   >
                                     PNG
                                   </button>
                                   <button
                                     type="button"
                                     onClick={() =>
                                       setWspGroupCopies((prev) => ({
                                         ...prev,
                                         [variantKey]: {
                                           name: defaults.name,
                                           description: defaults.description,
                                           welcome: defaults.welcome,
                                         },
                                       }))
                                     }
                                     title="Restaurar textos originales"
                                     className="p-1 rounded bg-zinc-900 hover:bg-zinc-800 text-zinc-400 hover:text-white border border-zinc-800"
                                   >
                                     <RotateCcw size={12} />
                                   </button>
                                 </div>
                               </div>

                               {/* Field 1: Nombre del grupo */}
                               <div className="flex flex-col gap-1">
                                 <div className="flex items-center justify-between gap-2">
                                   <label className="text-[10px] font-black uppercase tracking-wider text-zinc-400">
                                     Nombre del grupo
                                   </label>
                                   <button
                                     type="button"
                                     onClick={() => handleCopyText(copyVal.name)}
                                     className="px-2 py-0.5 rounded bg-amber-500 hover:bg-amber-400 text-black text-[10px] font-black uppercase flex items-center gap-1"
                                   >
                                     <Copy size={10} /> Copiar
                                   </button>
                                 </div>
                                 <input
                                   type="text"
                                   value={copyVal.name}
                                   onChange={(e) =>
                                     setWspGroupCopies((prev) => ({
                                       ...prev,
                                       [variantKey]: { ...prev[variantKey], name: e.target.value },
                                     }))
                                   }
                                   className="w-full bg-zinc-900/90 border border-zinc-800 focus:border-amber-500 rounded-lg px-2.5 py-1.5 text-xs font-bold text-white outline-none"
                                 />
                               </div>

                               {/* Field 2: Descripción */}
                               <div className="flex flex-col gap-1">
                                 <div className="flex items-center justify-between gap-2">
                                   <label className="text-[10px] font-black uppercase tracking-wider text-zinc-400">
                                     Descripción
                                   </label>
                                   <button
                                     type="button"
                                     onClick={() => handleCopyText(copyVal.description)}
                                     className="px-2 py-0.5 rounded bg-amber-500 hover:bg-amber-400 text-black text-[10px] font-black uppercase flex items-center gap-1"
                                   >
                                     <Copy size={10} /> Copiar
                                   </button>
                                 </div>
                                 <textarea
                                   rows={4}
                                   value={copyVal.description}
                                   onChange={(e) =>
                                     setWspGroupCopies((prev) => ({
                                       ...prev,
                                       [variantKey]: { ...prev[variantKey], description: e.target.value },
                                     }))
                                   }
                                   className="w-full bg-zinc-900/90 border border-zinc-800 focus:border-amber-500 rounded-lg px-2.5 py-1.5 text-xs text-zinc-200 leading-relaxed outline-none resize-y"
                                 />
                               </div>

                               {/* Field 3: Bienvenida */}
                               <div className="flex flex-col gap-1">
                                 <div className="flex items-center justify-between gap-2">
                                   <label className="text-[10px] font-black uppercase tracking-wider text-zinc-400">
                                     Bienvenida
                                   </label>
                                   <button
                                     type="button"
                                     onClick={() => handleCopyText(copyVal.welcome)}
                                     className="px-2 py-0.5 rounded bg-emerald-500 hover:bg-emerald-400 text-slate-950 text-[10px] font-black uppercase flex items-center gap-1"
                                   >
                                     <Copy size={10} /> Copiar
                                   </button>
                                 </div>
                                 <textarea
                                   rows={4}
                                   value={copyVal.welcome}
                                   onChange={(e) =>
                                     setWspGroupCopies((prev) => ({
                                       ...prev,
                                       [variantKey]: { ...prev[variantKey], welcome: e.target.value },
                                     }))
                                   }
                                   className="w-full bg-zinc-900/90 border border-zinc-800 focus:border-emerald-500 rounded-lg px-2.5 py-1.5 text-xs text-zinc-200 leading-relaxed outline-none resize-y"
                                 />
                               </div>
                             </div>
                           );
                         })}
                       </div>
                     ) : (() => {
                        const activeCopy = getFusedPublishCopy(
                          selectedFormat,
                          publishChannel,
                          getCalculatedCountdownCopy(),
                          flyerRole,
                          peruState,
                          principalGuestVariant
                        );
                        return (
                          <div className="bg-zinc-950 border border-zinc-800 rounded-xl p-3.5 flex flex-col gap-2.5 shadow-xl">
                             <div className="flex items-center justify-between gap-2 border-b border-zinc-800 pb-2">
                                <span className="text-[11px] font-black text-amber-400 uppercase tracking-wider truncate">
                                   {activeCopy.title}
                                </span>
                                <button 
                                   onClick={() => handleCopyText(activeCopy.text)}
                                   className="bg-amber-500 hover:bg-amber-400 text-black px-2.5 py-1 rounded text-[10px] font-black uppercase tracking-wider flex items-center gap-1 transition-all active:scale-95 shrink-0"
                                >
                                   <Copy size={11} /> COPIAR
                                </button>
                             </div>

                             {activeCopy.supportsChannelSwitch && (
                               <div className="flex items-center gap-1 bg-black/70 p-1 rounded-lg border border-zinc-800">
                                 {[
                                   { id: 'X' as const, label: '𝕏 Tuit X (+18)' },
                                   { id: 'IG' as const, label: selectedFormat === 'FLYER_ACTIVOS_FINAL' ? '📷 IG Sugestivo' : '📷 Post IG' },
                                   { id: 'BLOWERS' as const, label: '🔗 TheBlowers' },
                                 ].map(ch => (
                                   <button
                                     key={ch.id}
                                     onClick={() => setPublishChannel(ch.id)}
                                     className={`flex-1 py-1 rounded text-[9px] font-black uppercase transition-all ${
                                       publishChannel === ch.id
                                         ? 'bg-zinc-200 text-black shadow'
                                         : 'text-zinc-400 hover:text-white'
                                     }`}
                                   >
                                     {ch.label}
                                   </button>
                                 ))}
                               </div>
                             )}

                             <pre className="text-zinc-200 font-sans text-xs whitespace-pre-wrap leading-relaxed bg-zinc-900/70 p-2.5 rounded-lg border border-zinc-800/80 select-all">
                                {activeCopy.text}
                             </pre>
                          </div>
                        );
                     })()}

                     {/* 2. ALWAYS-VISIBLE FULL DM LIBRARY (STEPS 1-4 · CIERRE CON PLIN) */}
                     <div ref={dmSequenceRef} className="bg-zinc-950 border border-emerald-700/50 rounded-xl p-3.5 flex flex-col gap-3 shadow-2xl">
                        <div className="flex items-center justify-between gap-2 border-b border-zinc-800 pb-2">
                           <div>
                              <span className="text-xs font-black text-emerald-400 uppercase tracking-wider block">
                                 💬 SECUENCIA DM (PASOS 1–4)
                              </span>
                              <span className="text-[10px] text-zinc-400">
                                 Paso 2 entrega Yape/Plin <strong className="text-white">{CAMPAIGN_INFO.payment.number}</strong> · {CAMPAIGN_INFO.payment.holder}
                              </span>
                           </div>
                           <span className="text-[9px] font-black uppercase bg-emerald-950 text-emerald-300 border border-emerald-700/60 px-2 py-0.5 rounded">
                              {filteredDmLibrary.length} MSGS
                           </span>
                        </div>

                        {/* Compact Context Selectors */}
                        <div className="grid grid-cols-2 gap-1.5 bg-zinc-900/80 p-2 rounded-lg border border-zinc-800">
                           <input
                              type="text"
                              placeholder="Nombre / @usuario"
                              value={dmMemberName}
                              onChange={(e) => setDmMemberName(e.target.value)}
                              className="col-span-2 bg-black border border-zinc-700 text-white px-2.5 py-1 rounded text-[11px] outline-none focus:border-emerald-500 font-semibold"
                           />
                           <select
                              value={dmChannel}
                              onChange={(e) => setDmChannel(e.target.value as LeadChannel)}
                              className="bg-black border border-zinc-800 text-zinc-200 px-2 py-1 rounded text-[9px] font-black uppercase"
                           >
                              <option value="X">DM X</option>
                              <option value="IG">DM IG</option>
                           </select>
                           <select
                              value={dmModality}
                              onChange={(e) => setDmModality(e.target.value as ModalityOption)}
                              className="bg-black border border-zinc-800 text-zinc-200 px-2 py-1 rounded text-[9px] font-black uppercase"
                           >
                              <option value="POR_DEFINIR">Mod: Por definir</option>
                              <option value="PAS">Mod: PAS</option>
                              <option value="ACT">Mod: ACT</option>
                           </select>
                           <select
                              value={dmDatesScope}
                              onChange={(e) => setDmDatesScope(e.target.value as DatesScopeOption)}
                              className="bg-black border border-zinc-800 text-zinc-200 px-2 py-1 rounded text-[9px] font-black uppercase"
                           >
                              <option value="POR_DEFINIR">Fechas: Preguntar</option>
                              <option value="AMBAS">2 Fechas (19 & 20)</option>
                              <option value="SAB_19">Solo Sáb 19 Dic</option>
                              <option value="DOM_20">Solo Dom 20 Dic</option>
                           </select>
                           <select
                              value={dmPaymentStatus}
                              onChange={(e) => setDmPaymentStatus(e.target.value as PaymentStatus)}
                              className="bg-black border border-zinc-800 text-zinc-200 px-2 py-1 rounded text-[9px] font-black uppercase"
                           >
                              <option value="SIN_PAGO">Sin pago</option>
                              <option value="CONSTANCIA_ENVIADA">Constancia env.</option>
                              <option value="VERIFICADO">Verificado ✓</option>
                           </select>
                           <select
                              value={dmWspConsent}
                              onChange={(e) => setDmWspConsent(e.target.value as WspConsentStatus)}
                              className="bg-black border border-zinc-800 text-zinc-200 px-2 py-1 rounded text-[9px] font-black uppercase"
                           >
                              <option value="PENDIENTE">WSP: Pend.</option>
                              <option value="OTORGADO">WSP: Acepta ✓</option>
                              <option value="RECHAZADO">WSP: No</option>
                           </select>
                           <button
                              onClick={() => setDmIncludeDulces((v) => !v)}
                              className={`px-2 py-1 rounded text-[9px] font-black uppercase border transition-all ${
                                dmIncludeDulces
                                  ? 'bg-amber-500/20 text-amber-300 border-amber-500/50'
                                  : 'bg-black text-zinc-400 border-zinc-800 hover:text-white'
                              }`}
                           >
                              🍬 {dmIncludeDulces ? 'Dulces ✓' : '+ Dulces'}
                           </button>
                        </div>

                        {/* Case Selector for X.com Group Coordination (Step 3) + Stop Toggle */}
                        <div className="flex flex-wrap items-center justify-between gap-1.5 bg-sky-950/30 border border-sky-800/50 p-2 rounded-lg">
                           <div className="flex items-center gap-1">
                              {[
                                { id: 'BOTH' as const, label: 'Ambos X' },
                                { id: 'IN_GROUP' as const, label: 'Ya en X' },
                                { id: 'NOT_IN_GROUP' as const, label: 'No en X' },
                              ].map((c) => (
                                <button
                                  key={c.id}
                                  onClick={() => setDmXGroupCase(c.id)}
                                  className={`px-2 py-0.5 rounded text-[9px] font-black uppercase transition-all ${
                                    dmXGroupCase === c.id
                                      ? 'bg-sky-500 text-slate-950 shadow'
                                      : 'bg-black text-zinc-400 hover:text-white border border-zinc-800'
                                  }`}
                                >
                                  {c.label}
                                </button>
                              ))}
                           </div>
                           <button
                             onClick={() => setDmStoppedInterest((v) => !v)}
                             className={`px-2 py-0.5 rounded text-[9px] font-black uppercase border ${
                               dmStoppedInterest ? 'bg-red-900/50 text-red-200 border-red-500/60' : 'bg-black text-zinc-400 border-zinc-800'
                             }`}
                           >
                             {dmStoppedInterest ? '⛔ Detenido' : 'Activo'}
                           </button>
                        </div>

                        {/* Step Filter Pills */}
                        <div className="flex items-center gap-1">
                           {(['ALL', 1, 2, 3, 4] as const).map((step) => (
                             <button
                               key={String(step)}
                               onClick={() => setDmStepFilter(step)}
                               className={`flex-1 py-1 rounded text-[9px] font-black uppercase transition-all ${
                                 dmStepFilter === step
                                   ? 'bg-emerald-500 text-slate-950 shadow'
                                   : 'bg-zinc-900 text-zinc-400 hover:text-white border border-zinc-800'
                               }`}
                             >
                               {step === 'ALL' ? 'Todos' : `P${step}`}
                             </button>
                           ))}
                        </div>

                        {/* Official 6-Variant DM Cards */}
                        <div className="flex flex-col gap-2.5">
                           {filteredDmLibrary.map((item) => {
                             const isPaymentStep = item.stepNumber === 2;
                             const isConfirmationStep = item.stepNumber === 3;
                             return (
                               <div
                                 key={item.id}
                                 className={`rounded-lg p-2.5 flex flex-col gap-2 border ${
                                   item.recommended
                                     ? 'bg-emerald-950/35 border-emerald-400 shadow-lg'
                                     : isPaymentStep
                                       ? 'bg-emerald-950/20 border-emerald-600/50'
                                       : isConfirmationStep
                                         ? 'bg-sky-950/20 border-sky-600/50'
                                         : 'bg-zinc-900/70 border-zinc-800'
                                 }`}
                               >
                                  <div className="flex items-center justify-between gap-2">
                                     <div className="flex items-center gap-1.5 min-w-0">
                                        <span className={`text-[9px] font-black uppercase px-1.5 py-0.5 rounded shrink-0 ${
                                          isPaymentStep
                                            ? 'bg-emerald-500 text-slate-950'
                                            : isConfirmationStep
                                              ? 'bg-sky-500 text-slate-950'
                                              : 'bg-zinc-800 text-zinc-300'
                                        }`}>
                                          {item.code}
                                        </span>
                                        <span className={`text-[10px] font-black uppercase truncate ${
                                          isPaymentStep ? 'text-emerald-300' : isConfirmationStep ? 'text-sky-300' : 'text-white'
                                        }`}>
                                          {item.title}
                                        </span>
                                     </div>
                                     <button 
                                        onClick={() => handleCopyText(item.text)}
                                        className={`px-2.5 py-1 rounded text-[10px] font-black uppercase tracking-wider flex items-center gap-1 transition-all active:scale-95 shrink-0 ${
                                          isPaymentStep
                                            ? 'bg-emerald-500 hover:bg-emerald-400 text-slate-950 shadow'
                                            : isConfirmationStep
                                              ? 'bg-sky-500 hover:bg-sky-400 text-slate-950 shadow'
                                              : 'bg-red-600 hover:bg-red-500 text-white'
                                        }`}
                                     >
                                        <Copy size={11} /> {isPaymentStep ? 'COPIAR PLIN' : 'COPIAR'}
                                     </button>
                                  </div>

                                  <pre className="text-zinc-200 font-sans text-[11px] whitespace-pre-wrap leading-relaxed bg-black/70 p-2.5 rounded border border-zinc-800/80 select-all">
                                     {item.text}
                                  </pre>
                               </div>
                             );
                           })}
                        </div>
                     </div>

                  </div>
               </>
            )}
         </div>
       </div>
     </div>
  );
}

export default App;
