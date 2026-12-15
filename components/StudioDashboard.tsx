import React from 'react';
import {
  Calendar,
  Copy,
  Download,
  FileText,
  Film,
  FolderOpen,
  Layers,
  LayoutGrid,
  Megaphone,
  TrendingUp,
  Users,
} from 'lucide-react';
import {
  CAMPAIGN_INFO,
  EditorialCampaignItem,
  PeruCampaignState,
  RecentExportRecord,
} from '../src/campaignData';

interface StudioDashboardProps {
  peruState: PeruCampaignState;
  editorialCalendar: EditorialCampaignItem[];
  recentExports: RecentExportRecord[];
  isCensored: boolean;
  onNavigateFormat: (format: string) => void;
  onOpenComparator: () => void;
  onPreviewExport: (dataUrl: string) => void;
  onCopyText: (text: string) => void;
}

const StudioDashboard: React.FC<StudioDashboardProps> = ({
  peruState,
  editorialCalendar,
  recentExports,
  isCensored,
  onNavigateFormat,
  onOpenComparator,
  onPreviewExport,
  onCopyText,
}) => {
  const statusCounts = {
    borrador: editorialCalendar.filter((i) => i.status === 'borrador').length,
    aprobado: editorialCalendar.filter((i) => i.status === 'aprobado').length,
    programado: editorialCalendar.filter((i) => i.status === 'programado').length,
    publicado: editorialCalendar.filter((i) => i.status === 'publicado').length,
  };

  const formatCards = [
    { label: 'Feed 4:5 (1080×1350)', desc: 'Carruseles, Tarifas ACT (Privado) y Hilo Visual X' },
    { label: 'Story / Reel 9:16 (1080×1920)', desc: 'Flyer Principal, Activos, WhatsApp, Telegram, Grupo X y POV' },
    { label: 'Cuadrado 1:1 (1080×1080)', desc: 'Avatares WSP (archivo + general) y piezas cuadradas' },
    { label: 'Header X 3:1 (1500×500)', desc: 'Portada X.com de alto contraste' },
  ];

  const milestones = [
    {
      date: 'Dom 13 Dic',
      title: 'Apertura punto LIMA NORTE y canales oficiales',
      detail: 'Ubicación reservada entregada únicamente tras confirmación por DM.',
      active: peruState.isLocationReleaseOpen,
    },
    {
      date: 'Hasta Vie 18 Dic',
      title: 'Preventa ACT vigente · PAS Agotado',
      detail: 'Solo cupos ACT: S/50 ambas fechas o S/27 una fecha (desde 19/12: S/60 o S/35).',
      active: peruState.isPresaleActive,
    },
    {
      date: 'Sáb 19 Dic · 11:00 PM',
      title: 'Jornada 1 · GANGx2 Encuentro Privado +18',
      detail: 'A puerta cerrada en LIMA NORTE · Solo cupos ACT.',
      active: peruState.isDay1,
    },
    {
      date: 'Dom 20 Dic · 4:00 PM',
      title: 'Jornada 2 · GANGx2 Encuentro Privado +18',
      detail: 'A puerta cerrada en LIMA NORTE · Tarifas ACT y acceso por DM.',
      active: peruState.isDay2,
    },
  ];

  const officialWebUrl = 'https://web.beardly.workers.dev/';

  return (
    <div className="w-full max-w-6xl flex flex-col gap-6 pb-10">
      {/* Campaign Header */}
      <section className="bg-zinc-950 border border-zinc-800 rounded-2xl p-6 md:p-7 flex flex-col gap-5 shadow-2xl">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 border-b border-zinc-800 pb-5">
          <div className="flex flex-col gap-1.5">
            <span className="font-mono text-[11px] font-bold uppercase tracking-[0.2em] text-amber-400">
              BEARDLY STUDIO · EDICIÓN VIGENTE · {CAMPAIGN_INFO.handle}
            </span>
            <h2 className="font-display text-2xl md:text-3xl font-extrabold uppercase tracking-tight text-white">
              {CAMPAIGN_INFO.eventName} · SÁB 19 &amp; DOM 20 DIC
            </h2>
            <p className="text-xs md:text-sm text-zinc-400 max-w-2xl">
              {CAMPAIGN_INFO.locationLabel} · PAS agotado, quedan cupos ACT. Kit vigente con los dos grupos WhatsApp, Telegram y web oficial. Modo activo:{' '}
              <strong className="text-zinc-200">
                {isCensored ? 'Modo IG (NO XXX)' : 'Modo X / WSP (+18)'}
              </strong>
              .
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <button
              onClick={onOpenComparator}
              className="px-3.5 py-2 rounded-lg text-xs font-black uppercase tracking-wider bg-zinc-900 hover:bg-zinc-800 text-amber-300 border border-amber-500/40 flex items-center gap-1.5 transition-all"
            >
              <LayoutGrid size={14} /> Comparador A/B/C/D
            </button>
            <button
              onClick={() => onNavigateFormat('CARRUSEL_OSOS')}
              className="px-3.5 py-2 rounded-lg text-xs font-black uppercase tracking-wider bg-red-600 hover:bg-red-500 text-white flex items-center gap-1.5 transition-all"
            >
              <Layers size={14} /> Abrir Carruseles
            </button>
          </div>
        </div>

        {/* Live Peru Status & Tariff Strip */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          <div className="bg-black/70 border border-zinc-800 rounded-xl p-4 flex flex-col gap-1">
            <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-zinc-400">
              Estado y simulación · hora Perú
            </span>
            <span className="text-base font-black text-white tabular-nums">
              {peruState.effectiveDateIso} · {peruState.isPreview ? 'Fecha simulada' : 'Corte operativo 13/12'}
            </span>
            <span className="text-xs text-amber-400 font-semibold">Snapshot: preventa finalizó 12/12; extensión al 18/12 por confirmar.</span>
          </div>

          <div className="bg-black/70 border border-zinc-800 rounded-xl p-4 flex flex-col gap-1">
            <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-zinc-400">
              Tarifas auditadas · 2 fechas
            </span>
            <span className="text-base font-black text-white tabular-nums">
              PAS S/100 · ACT S/60 · 19 y 20 Dic
            </span>
            <span className="text-xs text-zinc-400">
              Una fecha: por confirmar · fuente operativa 13/12.
            </span>
          </div>

          <div className="bg-black/70 border border-zinc-800 rounded-xl p-4 flex flex-col justify-between gap-2">
            <div>
              <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-zinc-400 block">
                Web Oficial &amp; TheBlowers
              </span>
              <span className="text-xs font-mono font-bold text-emerald-400 block truncate">{officialWebUrl}</span>
              <span className="text-xs font-mono font-bold text-red-400 block truncate mt-0.5">{CAMPAIGN_INFO.blowersUrl}</span>
            </div>
            <div className="flex items-center gap-2 flex-wrap">
              <button
                onClick={() => onCopyText(officialWebUrl)}
                className="px-2.5 py-1 rounded bg-zinc-900 hover:bg-zinc-800 border border-zinc-700 text-[10px] font-black uppercase text-emerald-300 flex items-center gap-1"
              >
                <Copy size={11} /> Web oficial
              </button>
              <button
                onClick={() => onCopyText(CAMPAIGN_INFO.blowersUrl)}
                className="px-2.5 py-1 rounded bg-zinc-900 hover:bg-zinc-800 border border-zinc-700 text-[10px] font-black uppercase text-zinc-200 flex items-center gap-1"
              >
                <Copy size={11} /> TheBlowers
              </button>
            </div>
          </div>
        </div>

        {/* Active Kit: GANGx2 + 2 WhatsApp Groups + Telegram */}
        <div className="border-t border-zinc-800 pt-4 flex flex-col gap-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="text-[11px] font-black uppercase tracking-widest text-emerald-400">
              Kit Vigente GANGx2 · WhatsApp (2 Grupos) &amp; Telegram
            </span>
            <span className="text-[10px] font-mono text-zinc-400">
              DM X/IG: {CAMPAIGN_INFO.handle} · Web: {officialWebUrl}
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3">
            <div className="bg-black/75 border border-emerald-500/40 rounded-xl p-3.5 flex flex-col justify-between gap-2.5">
              <div>
                <span className="text-[10px] font-mono font-bold uppercase text-emerald-400 block">
                  WhatsApp General
                </span>
                <strong className="text-xs font-black text-white block mt-0.5">
                  {CAMPAIGN_INFO.whatsappGeneralName}
                </strong>
                <span className="text-[10px] font-mono text-zinc-400 break-all block mt-1">
                  {CAMPAIGN_INFO.whatsappGeneralUrl}
                </span>
              </div>
              <div className="flex items-center gap-1.5 flex-wrap">
                <button
                  onClick={() => onNavigateFormat('FLYER_INVITACION_WSP')}
                  className="px-2 py-1 rounded bg-emerald-500 hover:bg-emerald-400 text-slate-950 text-[10px] font-black uppercase"
                >
                  Flyer WSP
                </button>
                <button
                  onClick={() => onCopyText(CAMPAIGN_INFO.whatsappGeneralUrl)}
                  className="px-2 py-1 rounded bg-zinc-900 hover:bg-zinc-800 border border-zinc-700 text-zinc-200 text-[10px] font-black uppercase flex items-center gap-1"
                >
                  <Copy size={10} /> Link
                </button>
              </div>
            </div>

            <div className="bg-black/75 border border-amber-500/40 rounded-xl p-3.5 flex flex-col justify-between gap-2.5">
              <div>
                <span className="text-[10px] font-mono font-bold uppercase text-amber-300 block">
                  WhatsApp Informes GANGx2
                </span>
                <strong className="text-xs font-black text-white block mt-0.5">
                  {CAMPAIGN_INFO.whatsappGangx2Name}
                </strong>
                <span className="text-[10px] font-mono text-zinc-400 break-all block mt-1">
                  {CAMPAIGN_INFO.whatsappGangx2Url}
                </span>
              </div>
              <div className="flex items-center gap-1.5 flex-wrap">
                <button
                  onClick={() => onNavigateFormat('FLYER_INVITACION_WSP')}
                  className="px-2 py-1 rounded bg-amber-400 hover:bg-amber-300 text-slate-950 text-[10px] font-black uppercase"
                >
                  Flyer WSP
                </button>
                <button
                  onClick={() => onCopyText(CAMPAIGN_INFO.whatsappGangx2Url)}
                  className="px-2 py-1 rounded bg-zinc-900 hover:bg-zinc-800 border border-zinc-700 text-zinc-200 text-[10px] font-black uppercase flex items-center gap-1"
                >
                  <Copy size={10} /> Link
                </button>
              </div>
            </div>

            <div className="bg-black/75 border border-sky-500/40 rounded-xl p-3.5 flex flex-col justify-between gap-2.5">
              <div>
                <span className="text-[10px] font-mono font-bold uppercase text-sky-300 block">
                  Telegram Grupo &amp; Usuario
                </span>
                <strong className="text-xs font-black text-white block mt-0.5">
                  BEARDLY | GANGx2 +18
                </strong>
                <span className="text-[10px] font-mono text-sky-300 block mt-1">
                  Grupo: {CAMPAIGN_INFO.telegramGroupUrl}
                </span>
                <span className="text-[10px] font-mono text-amber-300 block">
                  Usuario: {CAMPAIGN_INFO.telegramHandle}
                </span>
              </div>
              <div className="flex items-center gap-1.5 flex-wrap">
                <button
                  onClick={() => onNavigateFormat('FLYER_INVITACION_TELEGRAM')}
                  className="px-2 py-1 rounded bg-sky-500 hover:bg-sky-400 text-slate-950 text-[10px] font-black uppercase"
                >
                  Flyer TG
                </button>
                <button
                  onClick={() => onCopyText(`${CAMPAIGN_INFO.telegramGroupUrl} | ${CAMPAIGN_INFO.telegramHandle}`)}
                  className="px-2 py-1 rounded bg-zinc-900 hover:bg-zinc-800 border border-zinc-700 text-zinc-200 text-[10px] font-black uppercase flex items-center gap-1"
                >
                  <Copy size={10} /> Datos
                </button>
              </div>
            </div>

            <div className="bg-black/75 border border-zinc-700 rounded-xl p-3.5 flex flex-col justify-between gap-2.5">
              <div>
                <span className="text-[10px] font-mono font-bold uppercase text-zinc-400 block">
                  Grupo X.com (Independiente)
                </span>
                <strong className="text-xs font-black text-white block mt-0.5">
                  Chat X.com · @BEARDLYREU
                </strong>
                <span className="text-[10px] font-mono text-zinc-400 block mt-1">
                  Pieza separada sin mezclar con WSP o Telegram.
                </span>
              </div>
              <div className="flex items-center gap-1.5 flex-wrap">
                <button
                  onClick={() => onNavigateFormat('FLYER_GRUPO_X')}
                  className="px-2 py-1 rounded bg-zinc-200 hover:bg-white text-slate-950 text-[10px] font-black uppercase"
                >
                  Flyer Grupo X
                </button>
                <button
                  onClick={() => onCopyText(CAMPAIGN_INFO.xGroupUrl)}
                  className="px-2 py-1 rounded bg-zinc-900 hover:bg-zinc-800 border border-zinc-700 text-zinc-200 text-[10px] font-black uppercase flex items-center gap-1"
                >
                  <Copy size={10} /> Link X
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Editorial Calendar Counters (Real Data Only) */}
      <section className="grid grid-cols-2 lg:grid-cols-5 gap-3">
        <div className="bg-zinc-950 border border-zinc-800 rounded-xl p-4">
          <span className="text-[10px] font-mono uppercase tracking-wider text-zinc-400 block">Piezas en Calendario</span>
          <span className="text-2xl font-display font-extrabold text-white tabular-nums mt-1 block">
            {editorialCalendar.length}
          </span>
        </div>
        <div className="bg-zinc-950 border border-zinc-800 rounded-xl p-4">
          <span className="text-[10px] font-mono uppercase tracking-wider text-zinc-400 block">Borrador</span>
          <span className="text-2xl font-display font-extrabold text-zinc-200 tabular-nums mt-1 block">
            {statusCounts.borrador}
          </span>
        </div>
        <div className="bg-zinc-950 border border-zinc-800 rounded-xl p-4">
          <span className="text-[10px] font-mono uppercase tracking-wider text-amber-400 block">Aprobado</span>
          <span className="text-2xl font-display font-extrabold text-amber-300 tabular-nums mt-1 block">
            {statusCounts.aprobado}
          </span>
        </div>
        <div className="bg-zinc-950 border border-zinc-800 rounded-xl p-4">
          <span className="text-[10px] font-mono uppercase tracking-wider text-sky-400 block">Programado</span>
          <span className="text-2xl font-display font-extrabold text-sky-300 tabular-nums mt-1 block">
            {statusCounts.programado}
          </span>
        </div>
        <div className="bg-zinc-950 border border-zinc-800 rounded-xl p-4 col-span-2 lg:col-span-1">
          <span className="text-[10px] font-mono uppercase tracking-wider text-emerald-400 block">Publicado</span>
          <span className="text-2xl font-display font-extrabold text-emerald-300 tabular-nums mt-1 block">
            {statusCounts.publicado}
          </span>
        </div>
      </section>

      {/* Quick Launch Studio Grid */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <button
          onClick={() => onNavigateFormat('FLYER_PRINCIPAL')}
          className="text-left bg-zinc-950 hover:bg-zinc-900 border border-zinc-800 hover:border-zinc-700 rounded-xl p-5 flex flex-col gap-2 transition-all"
        >
          <div className="flex items-center justify-between text-red-400">
            <Megaphone size={18} />
            <span className="text-[10px] font-mono uppercase">Flyers +18 / IG</span>
          </div>
          <h3 className="text-sm font-black uppercase text-white">Flyers y Convocatoria GANGx2</h3>
          <p className="text-xs text-zinc-400">
            Principal, Solo Cupos ACT, Tarifas (Privado), Invitación WhatsApp (2 grupos), Telegram y Grupo X.
          </p>
        </button>

        <button
          onClick={() => onNavigateFormat('CARRUSEL_OSOS')}
          className="text-left bg-zinc-950 hover:bg-zinc-900 border border-zinc-800 hover:border-zinc-700 rounded-xl p-5 flex flex-col gap-2 transition-all"
        >
          <div className="flex items-center justify-between text-amber-400">
            <Layers size={18} />
            <span className="text-[10px] font-mono uppercase">3 Series × 8 Láminas</span>
          </div>
          <h3 className="text-sm font-black uppercase text-white">Constructor de Carruseles</h3>
          <p className="text-xs text-zinc-400">
            Cultura Bear, Código del Cuarto y After Consciente con edición por lámina y exportación ZIP.
          </p>
        </button>

        <button
          onClick={() => onNavigateFormat('REELS_STUDIO')}
          className="text-left bg-zinc-950 hover:bg-zinc-900 border border-zinc-800 hover:border-zinc-700 rounded-xl p-5 flex flex-col gap-2 transition-all"
        >
          <div className="flex items-center justify-between text-sky-400">
            <Film size={18} />
            <span className="text-[10px] font-mono uppercase">4 Reels (6–9s)</span>
          </div>
          <h3 className="text-sm font-black uppercase text-white">Constructor de Reels</h3>
          <p className="text-xs text-zinc-400">
            Guiones por plano, movimiento de cámara, gancho sin audio 0s y aplicación directa al lienzo 9:16.
          </p>
        </button>

        <button
          onClick={() => onNavigateFormat('BANCO_COPYS')}
          className="text-left bg-zinc-950 hover:bg-zinc-900 border border-zinc-800 hover:border-zinc-700 rounded-xl p-5 flex flex-col gap-2 transition-all"
        >
          <div className="flex items-center justify-between text-emerald-400">
            <FileText size={18} />
            <span className="text-[10px] font-mono uppercase">WSP · TG · X · IG</span>
          </div>
          <h3 className="text-sm font-black uppercase text-white">Hub de Copywriting y Stories</h3>
          <p className="text-xs text-zinc-400">
            Copys listos para WhatsApp (general e informes), Telegram, X, Instagram y TheBlowers.
          </p>
        </button>

        <button
          onClick={() => onNavigateFormat('BIBLIOTECA_ACTIVOS')}
          className="text-left bg-zinc-950 hover:bg-zinc-900 border border-zinc-800 hover:border-zinc-700 rounded-xl p-5 flex flex-col gap-2 transition-all"
        >
          <div className="flex items-center justify-between text-purple-400">
            <FolderOpen size={18} />
            <span className="text-[10px] font-mono uppercase">Inventario Real</span>
          </div>
          <h3 className="text-sm font-black uppercase text-white">Biblioteca de Activos</h3>
          <p className="text-xs text-zinc-400">
            Logos, fotografías, fondos nocturnos, atmósferas cromáticas, tipografías y exportaciones.
          </p>
        </button>

        <button
          onClick={() => onNavigateFormat('CRM_DECISION_BOARD')}
          className="text-left bg-zinc-950 hover:bg-zinc-900 border border-zinc-800 hover:border-zinc-700 rounded-xl p-5 flex flex-col gap-2 transition-all"
        >
          <div className="flex items-center justify-between text-pink-400">
            <Users size={18} />
            <span className="text-[10px] font-mono uppercase">Leads + Calendario</span>
          </div>
          <h3 className="text-sm font-black uppercase text-white">CRM y Analítica Manual</h3>
          <p className="text-xs text-zinc-400">
            Control real de cupos PAS/ACT, verificación de pagos Yape/Plin y registro de métricas en calendario.
          </p>
        </button>
      </section>

      {/* Formats & Lima Milestones */}
      <section className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        <div className="bg-zinc-950 border border-zinc-800 rounded-2xl p-5 flex flex-col gap-3">
          <div className="flex items-center justify-between border-b border-zinc-800 pb-2.5">
            <h3 className="text-xs font-black uppercase tracking-widest text-zinc-200 flex items-center gap-2">
              <TrendingUp size={15} className="text-amber-400" /> Formatos Disponibles en Studio
            </h3>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            {formatCards.map((fc) => (
              <div key={fc.label} className="bg-black/60 border border-zinc-800 rounded-xl p-3">
                <span className="text-xs font-black text-white block">{fc.label}</span>
                <span className="text-[11px] text-zinc-400 block mt-0.5">{fc.desc}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-zinc-950 border border-zinc-800 rounded-2xl p-5 flex flex-col gap-3">
          <div className="flex items-center justify-between border-b border-zinc-800 pb-2.5">
            <h3 className="text-xs font-black uppercase tracking-widest text-zinc-200 flex items-center gap-2">
              <Calendar size={15} className="text-emerald-400" /> Próximos Hitos en Lima Norte
            </h3>
            <button
              onClick={() => onNavigateFormat('PLANIFICADOR_INSTAGRAM')}
              className="text-[10px] font-black uppercase text-emerald-400 hover:underline"
            >
              Ver calendario ➔
            </button>
          </div>
          <div className="flex flex-col gap-2">
            {milestones.map((m) => (
              <div
                key={m.date}
                className={`rounded-xl p-3 border flex items-start justify-between gap-3 ${
                  m.active ? 'bg-amber-950/25 border-amber-500/60' : 'bg-black/60 border-zinc-800'
                }`}
              >
                <div>
                  <span className="text-xs font-black text-white block">{m.title}</span>
                  <span className="text-[11px] text-zinc-400 block mt-0.5">{m.detail}</span>
                </div>
                <span className="text-[10px] font-mono font-bold text-amber-300 shrink-0 tabular-nums">
                  {m.date}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Real Recent Exports (LocalStorage only, never mocked) */}
      <section className="bg-zinc-950 border border-zinc-800 rounded-2xl p-5 flex flex-col gap-3">
        <div className="flex items-center justify-between border-b border-zinc-800 pb-2.5">
          <h3 className="text-xs font-black uppercase tracking-widest text-zinc-200 flex items-center gap-2">
            <Download size={15} className="text-red-400" /> Exportaciones Recientes ({recentExports.length})
          </h3>
          <span className="text-[10px] text-zinc-500 font-mono">Registro local real de JPG y ZIP</span>
        </div>

        {recentExports.length === 0 ? (
          <div className="bg-black/50 border border-zinc-800 rounded-xl p-5 text-center text-xs text-zinc-400">
            Aún no hay exportaciones registradas en este navegador. Al exportar cualquier flyer JPG o carrusel ZIP aparecerá aquí con sus metadatos reales.
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
            {recentExports.slice(0, 6).map((exp) => (
              <div
                key={exp.id}
                className="bg-black/70 border border-zinc-800 rounded-xl p-3 flex items-center gap-3"
              >
                {exp.thumbnailDataUrl ? (
                  <button
                    onClick={() => onPreviewExport(exp.thumbnailDataUrl!)}
                    className="w-12 h-14 rounded-lg overflow-hidden border border-zinc-700 shrink-0 bg-zinc-900"
                    title="Ver vista previa"
                  >
                    <img
                      src={exp.thumbnailDataUrl}
                      alt={exp.fileName}
                      className="w-full h-full object-cover"
                    />
                  </button>
                ) : (
                  <div className="w-12 h-14 rounded-lg border border-zinc-800 bg-zinc-900 flex items-center justify-center shrink-0 text-[10px] font-mono font-bold text-emerald-400">
                    {exp.type}
                  </div>
                )}
                <div className="min-w-0 flex-1">
                  <span className="text-xs font-black text-white truncate block">{exp.formatLabel}</span>
                  <span className="text-[10px] text-zinc-400 block truncate">
                    {exp.sizeLabel} · {exp.layoutVariant} · {exp.atmosphereLabel}
                  </span>
                  <span className="text-[10px] font-mono text-zinc-500 block mt-0.5 tabular-nums">
                    {new Date(exp.exportedAt).toLocaleString('es-PE')}
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>


      <section className="grid grid-cols-1 xl:grid-cols-2 gap-4">
        <article className="bg-zinc-950 border border-zinc-800 rounded-2xl p-5 flex flex-col gap-4">
          <div className="flex items-start justify-between gap-3 border-b border-zinc-800 pb-3">
            <div><h3 className="text-xs font-black uppercase tracking-widest text-amber-300">Estado operativo verificado</h3><p className="text-[10px] text-zinc-500 mt-1">Corte 13/12/2026 · auditoría interna</p></div>
            <span className="text-[10px] font-mono text-zinc-400 border border-zinc-700 rounded px-2 py-1">SNAPSHOT</span>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div className="bg-black/60 border border-zinc-800 rounded-xl p-3"><span className="text-[10px] uppercase tracking-wider text-zinc-500">ACT · 2 fechas</span><strong className="block text-2xl text-white mt-1 tabular-nums">S/60</strong></div>
            <div className="bg-black/60 border border-zinc-800 rounded-xl p-3"><span className="text-[10px] uppercase tracking-wider text-zinc-500">PAS · 2 fechas</span><strong className="block text-2xl text-white mt-1 tabular-nums">S/100</strong><span className="text-[10px] text-zinc-500">S/70 depósito + S/30 saldo</span></div>
          </div>
          <div className="space-y-2 text-xs">
            <div className="flex justify-between gap-3 border-b border-zinc-800/70 pb-2"><span className="text-zinc-400">Tarifa de una fecha</span><strong className="text-amber-300">Por confirmar</strong></div>
            <div className="flex justify-between gap-3 border-b border-zinc-800/70 pb-2"><span className="text-zinc-400">Preventa del snapshot</span><strong className="text-zinc-200">Terminó 12/12</strong></div>
            <div className="flex justify-between gap-3"><span className="text-zinc-400">Filas de reservas/pagos en esta base</span><strong className="text-zinc-200 tabular-nums">0 / 0</strong></div>
          </div>
          <p className="text-[10px] leading-relaxed text-amber-200/80 bg-amber-950/20 border border-amber-900/50 rounded-lg p-3">El Studio aún conserva una fecha de preventa distinta (18/12). No usar ese estado ni precios de una fecha como vigentes hasta contrastarlos con una fuente operativa posterior. Cero filas en esta base no equivale a cero conversaciones o ventas externas.</p>
        </article>

        <article className="bg-zinc-950 border border-zinc-800 rounded-2xl p-5 flex flex-col gap-4">
          <div className="border-b border-zinc-800 pb-3"><h3 className="text-xs font-black uppercase tracking-widest text-sky-300">Instagram Insights · cuenta</h3><p className="text-[10px] text-zinc-500 mt-1">Importado manualmente · últimos 30 días · lectura 13/12/2026</p></div>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
            {[
              ['Visualizaciones', '909'], ['Espectadores', '202'], ['Acciones del perfil', '106'],
              ['Visitas al perfil', '103'], ['Toques de enlace', '3'], ['Interacciones agregadas', '26'],
              ['Cuentas que interactuaron', '22'],
            ].map(([label, value]) => <div key={label} className="bg-black/60 border border-zinc-800 rounded-xl p-3"><span className="text-[10px] text-zinc-500 block">{label}</span><strong className="text-xl text-white tabular-nums">{value}</strong></div>)}
          </div>
          <div className="bg-black/50 border border-zinc-800 rounded-lg p-3">
            <div className="flex justify-between text-[11px] mb-2"><span className="text-zinc-400">Seguidores</span><strong className="text-zinc-100">63,4%</strong></div>
            <div className="h-2 rounded-full bg-zinc-800 overflow-hidden"><div className="h-full bg-amber-400" style={{ width: '63.4%' }} /></div>
            <div className="flex justify-between text-[11px] mt-2"><span className="text-zinc-400">No seguidores</span><strong className="text-zinc-100">36,6%</strong></div>
          </div>
        </article>

        <article className="bg-zinc-950 border border-zinc-800 rounded-2xl p-5 flex flex-col gap-3">
          <div className="border-b border-zinc-800 pb-3"><h3 className="text-xs font-black uppercase tracking-widest text-emerald-300">Contenido individual · 7 diciembre</h3><p className="text-[10px] text-zinc-500 mt-1">Ficha de publicación · no sumar al total de cuenta</p></div>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
            {[
              ['Visualizaciones', '586'], ['Espectadores', '252'], ['Interacciones', '30'],
              ['Me gusta', '20'], ['Guardados', '4'], ['Compartidos', '2'],
              ['Cuentas que interactuaron', '22'], ['Visitas al perfil', '33'], ['Follows atribuidos', '3'],
            ].map(([label, value]) => <div key={label} className="bg-black/60 border border-zinc-800 rounded-xl p-3"><span className="text-[10px] text-zinc-500 block">{label}</span><strong className="text-xl text-white tabular-nums">{value}</strong></div>)}
          </div>
          <p className="text-[10px] text-zinc-500 leading-relaxed">La ficha individual muestra 30 interacciones y 252 espectadores; el resumen de cuenta muestra 26 interacciones y 202 espectadores. Son vistas diferentes y se mantienen separadas.</p>
        </article>

        <article className="bg-zinc-950 border border-zinc-800 rounded-2xl p-5 flex flex-col gap-3">
          <div className="border-b border-zinc-800 pb-3"><h3 className="text-xs font-black uppercase tracking-widest text-purple-300">Audiencia y canales</h3><p className="text-[10px] text-zinc-500 mt-1">Exportación oficial Instagram · 12/12/2026</p></div>
          <div className="grid grid-cols-2 gap-2">
            <div className="bg-black/60 border border-zinc-800 rounded-xl p-3"><span className="text-[10px] text-zinc-500">Seguidores exportados</span><strong className="block text-2xl text-white tabular-nums">328</strong></div>
            <div className="bg-black/60 border border-zinc-800 rounded-xl p-3"><span className="text-[10px] text-zinc-500">Seguidos únicos</span><strong className="block text-2xl text-white tabular-nums">1.547</strong></div>
            <div className="bg-black/60 border border-zinc-800 rounded-xl p-3"><span className="text-[10px] text-zinc-500">Recíprocos</span><strong className="block text-2xl text-white tabular-nums">306</strong></div>
            <div className="bg-black/60 border border-zinc-800 rounded-xl p-3"><span className="text-[10px] text-zinc-500">Solo seguidos</span><strong className="block text-2xl text-white tabular-nums">1.241</strong></div>
          </div>
          <p className="text-[11px] leading-relaxed text-amber-200/80 bg-amber-950/20 border border-amber-900/50 rounded-lg p-3">Discrepancia del perfil: Instagram mostraba 329 seguidores y 1.416 seguidos. El ZIP contiene 328 y 1.547. Diferencia: 1 seguidor y 131 seguidos; causa no determinada.</p>
          <p className="text-[11px] text-zinc-400">X: limitación temporal de inicio de sesión; no hay evidencia de suspensión. Inventario parcial: 19 listas, 8 rosters parciales y 260 usuarios únicos.</p>
        </article>

        <article className="bg-zinc-950 border border-zinc-800 rounded-2xl p-5 flex flex-col gap-3 xl:col-span-2">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 border-b border-zinc-800 pb-3"><div><h3 className="text-xs font-black uppercase tracking-widest text-amber-300">Contexto de mercado</h3><p className="text-[10px] text-zinc-500 mt-1">Investigación pública · consulta 13/12/2026 · no representa ventas ni tamaño total del mercado</p></div><span className="text-[10px] font-mono text-zinc-500">REFERENCIAS, NO API</span></div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            <div className="bg-black/60 border border-zinc-800 rounded-xl p-3"><strong className="text-sm text-white">OSADO</strong><p className="text-[11px] text-zinc-400 mt-1">Referencia directa del nicho bear. OSADO FEST fue listado en QLIST en octubre de 2026; OSADO BEAR WEEK figura anunciado para abril de 2027.</p><div className="flex flex-wrap gap-3 mt-3 text-[10px]"><a className="text-amber-300 underline" href="https://osado.pe/" target="_blank" rel="noreferrer">Sitio</a><a className="text-amber-300 underline" href="https://osado.pe/eventos/" target="_blank" rel="noreferrer">Eventos</a><a className="text-amber-300 underline" href="https://qlist.app/events/Lima/OSADO-FEST/45700/es" target="_blank" rel="noreferrer">OSADO FEST</a></div></div>
            <div className="bg-black/60 border border-zinc-800 rounded-xl p-3"><strong className="text-sm text-white">Noches LGBTQ+ de Lima</strong><p className="text-[11px] text-zinc-400 mt-1">ValeTodo y otras propuestas compiten por calendario y gasto disponible; son eventos distintos y no equivalentes.</p><div className="flex flex-wrap gap-3 mt-3 text-[10px]"><a className="text-amber-300 underline" href="https://www.passline.com/eventos/popperas-valetodo-downtown-587150" target="_blank" rel="noreferrer">ValeTodo · Passline</a><a className="text-amber-300 underline" href="https://www.gayout.com/south-america/peru/lima/events" target="_blank" rel="noreferrer">Agenda Lima</a></div></div>
            <div className="bg-black/60 border border-zinc-800 rounded-xl p-3"><strong className="text-sm text-white">Radar en observación · LimaGayPal</strong><p className="text-[11px] text-zinc-400 mt-1">Cuenta de X incorporada a la lista de seguimiento. Perfil y publicaciones pendientes de revisión directa; no atribuirle todavía eventos, precios, audiencia, actividad comercial ni competencia directa sin evidencia verificable.</p><div className="flex flex-wrap gap-3 mt-3 text-[10px]"><a className="text-amber-300 underline" href="https://x.com/LimaGayPal" target="_blank" rel="noreferrer">Perfil en X</a><a className="text-amber-300 underline" href="https://x.com/search?q=%40LimaGayPal&src=typed_query" target="_blank" rel="noreferrer">Buscar menciones</a></div></div>
            <div className="bg-black/60 border border-zinc-800 rounded-xl p-3"><strong className="text-sm text-white">Referencias de entrada pública</strong><p className="text-[11px] text-zinc-400 mt-1">Entradas observadas: S/20–25 general y S/35–50 VIP. No son comparables directamente. No hay evidencia suficiente para estimar TAM ni ventas de competidores.</p></div>
          </div>
        </article>
      </section>
    </div>
  );
};

export default StudioDashboard;
