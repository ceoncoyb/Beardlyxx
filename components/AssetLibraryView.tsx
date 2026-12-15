import React, { useMemo, useState } from 'react';
import { Copy, FolderOpen, Search } from 'lucide-react';
import LOGO_URL from '../src/assets/images/logo_beardly.png';
import { LAYOUT_VARIANT_META, LayoutVariantId } from './themePalette';
import { RecentExportRecord } from '../src/campaignData';

export type AssetCategory =
  | 'ALL'
  | 'Logotipos'
  | 'Fotografías'
  | 'Fondos'
  | 'Atmósferas'
  | 'Tipografías'
  | 'Plantillas'
  | 'Exportaciones';

interface AssetLibraryViewProps {
  sfwImages: string[];
  nsfwImages: string[];
  pinBg: string;
  xBannerBg: string;
  isCensored: boolean;
  recentExports: RecentExportRecord[];
  onApplyBgImage: (url: string) => void;
  onSelectTemplateFormat: (format: string) => void;
  onSelectAtmosphere: (variantId: 1 | 2 | 3 | 4) => void;
  onSelectLayoutMode: (layoutMode: LayoutVariantId) => void;
  onPreviewExport: (dataUrl: string) => void;
  onCopyText: (text: string) => void;
}

const CATEGORIES: AssetCategory[] = [
  'ALL',
  'Logotipos',
  'Fotografías',
  'Fondos',
  'Atmósferas',
  'Tipografías',
  'Plantillas',
  'Exportaciones',
];

const AssetLibraryView: React.FC<AssetLibraryViewProps> = ({
  sfwImages,
  nsfwImages,
  pinBg,
  xBannerBg,
  isCensored,
  recentExports,
  onApplyBgImage,
  onSelectTemplateFormat,
  onSelectAtmosphere,
  onSelectLayoutMode,
  onPreviewExport,
  onCopyText,
}) => {
  const [category, setCategory] = useState<AssetCategory>('ALL');
  const [query, setQuery] = useState('');
  const [brokenUrls, setBrokenUrls] = useState<Record<string, boolean>>({});
  const [photoChannelFilter, setPhotoChannelFilter] = useState<'ALL' | 'IG' | 'X/WSP'>('ALL');

  const normalizedQuery = query.trim().toLowerCase();

  const atmospheres = [
    { id: 1 as const, label: '🟢 W33D Verde', hex: '#BEF264 / #D9F99D', mood: 'After nocturno intenso' },
    { id: 2 as const, label: '⚪ Ice C-C Cyan', hex: '#BAE6FD / #7DD3FC', mood: 'Frío limpio nocturno' },
    { id: 3 as const, label: '🟣 Pink Tus1 Fucsia', hex: '#F472B6 / #FBCFE8', mood: 'Tensión neón sobria' },
    { id: 4 as const, label: '🔥 Free Pass Rojo/Ámbar', hex: '#FCA5A5 / #F87171', mood: 'Urgencia y cierre de cupos' },
  ];

  const typographySpecs = [
    {
      name: 'Syne (800 Extrabold)',
      role: 'Display Monumental',
      usage: 'Titulares GANGx2, números de tarifas, portadas de carrusel.',
    },
    {
      name: 'Outfit (600–900)',
      role: 'Sans Editorial Limpia',
      usage: 'Lectura principal en flyers, tarjetas, cuerpos de texto y listados.',
    },
    {
      name: 'JetBrains Mono (700–800)',
      role: 'Acento Técnico y Fechas',
      usage: 'Códigos, horarios (11 PM / 4 PM), numeración 01/08 y métricas.',
    },
  ];

  const templateEntries = [
    { key: 'FLYER_PRINCIPAL', label: 'Flyer Principal (@Oso__Activo & @daimahot)', tag: 'Story 9:16' },
    { key: 'FLYER_ACTIVOS_FINAL', label: 'Último Flyer Solo Activos Alfa', tag: 'Story 9:16' },
    { key: 'FLYER_TARIFAS', label: 'Flyer Tarifas Oficiales PAS & ACT', tag: 'Feed 4:5' },
    { key: 'CARRUSEL_OSOS', label: 'Carrusel 1 · Cultura Bear (8 láminas)', tag: 'Feed 4:5' },
    { key: 'CARRUSEL_MACHO_ALFA', label: 'Carrusel 2 · Masculinidad y Código (8 láminas)', tag: 'Feed 4:5' },
    { key: 'CARRUSEL_CHEM_USERS', label: 'Carrusel 3 · After y Sesiones Largas (8 láminas)', tag: 'Feed 4:5' },
    { key: 'CONTEO_POV_IG', label: 'Reels Cover / POV Cuarto & Encuestas', tag: 'Story 9:16' },
    { key: 'HILO_VISUAL_X', label: 'Hilo Visual X (4 Cartas)', tag: 'Feed 4:5' },
  ];

  const photoItems = useMemo(() => {
    const sfwList = sfwImages.map((url, idx) => ({
      url,
      title: `Escena Látex / Cuarto IG #${idx + 1}`,
      tag: 'IG Seguro · NO XXX',
      channel: 'IG' as const,
      usageLabel: 'Apto Instagram · clasificación de contenido',
      rightsLabel: 'Derechos: sin ficha verificada',
    }));
    if (isCensored) return sfwList;
    const nsfwList = nsfwImages.map((url, idx) => ({
      url,
      title: `Foto Archivo X/WSP #${idx + 1}`,
      tag: '+18 X / WSP',
      channel: 'X/WSP' as const,
      usageLabel: 'Uso +18 restringido',
      rightsLabel: 'Derechos: sin ficha verificada',
    }));
    return [...sfwList, ...nsfwList];
  }, [sfwImages, nsfwImages, isCensored]);

  const matches = (text: string) =>
    !normalizedQuery || text.toLowerCase().includes(normalizedQuery);

  const showSection = (cat: AssetCategory) => category === 'ALL' || category === cat;
  const effectivePhotoChannelFilter = isCensored && photoChannelFilter === 'X/WSP' ? 'ALL' : photoChannelFilter;

  return (
    <div className="w-full max-w-6xl bg-zinc-950 border border-zinc-800 rounded-2xl p-6 flex flex-col gap-6 shadow-2xl">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-zinc-800 pb-4">
        <div>
          <h2 className="text-xl md:text-2xl font-display font-extrabold uppercase tracking-wide text-white flex items-center gap-2">
            <FolderOpen size={20} className="text-purple-400" /> Biblioteca de Activos Beardly
          </h2>
          <p className="text-xs text-zinc-400 mt-1">
            Inventario real del proyecto. Filtra por categoría y aplica fotografías o variantes directo al lienzo.
          </p>
          <p className="text-[10px] text-amber-200/80 mt-2">La clasificación IG / +18 describe el contenido, no acredita derechos de imagen. Los activos sin ficha aparecen como derechos no verificados.</p>
        </div>

        <div className="relative w-full md:w-72">
          <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-500" />
          <input
            type="text"
            placeholder="Buscar activo, fuente o formato..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="w-full bg-black border border-zinc-700 rounded-lg pl-9 pr-3 py-2 text-xs text-white outline-none focus:border-purple-500"
          />
        </div>
      </div>

      {/* Category Filter */}
      <div className="flex flex-wrap items-center gap-1.5">
        {CATEGORIES.map((cat) => (
          <button
            key={cat}
            onClick={() => setCategory(cat)}
            className={`px-3 py-1.5 rounded-lg text-[10px] font-black uppercase tracking-wider transition-all ${
              category === cat
                ? 'bg-purple-500 text-white shadow'
                : 'bg-zinc-900 text-zinc-400 hover:text-white border border-zinc-800'
            }`}
          >
            {cat === 'ALL' ? 'Todos' : cat}
          </button>
        ))}
      </div>

      {/* LOGOTIPOS */}
      {showSection('Logotipos') && matches('logo beardly marca') && (
        <section className="flex flex-col gap-3">
          <h3 className="text-xs font-black uppercase tracking-widest text-zinc-300">Logotipos</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="bg-black border border-zinc-800 rounded-xl p-4 flex items-center justify-between gap-4">
              <img src={LOGO_URL} alt="Logo BEARDLY" className="h-12 object-contain" />
              <div className="text-right">
                <span className="text-xs font-black text-white block">BEARDLY Oficial PNG</span>
                <span className="text-[10px] text-zinc-400 block">Trazo nítido + halo exterior sutil</span>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* ATMÓSFERAS Y VARIANTES A/B/C/D */}
      {showSection('Atmósferas') && (
        <section className="flex flex-col gap-3">
          <h3 className="text-xs font-black uppercase tracking-widest text-zinc-300">
            Atmósferas Cromáticas y Variantes de Diseño
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {atmospheres
              .filter((a) => matches(`${a.label} ${a.mood} ${a.hex}`))
              .map((atm) => (
                <button
                  key={atm.id}
                  onClick={() => onSelectAtmosphere(atm.id)}
                  className="text-left bg-black/70 hover:bg-zinc-900 border border-zinc-800 hover:border-amber-500/60 rounded-xl p-4 flex flex-col gap-1 transition-all"
                >
                  <span className="text-xs font-black text-white">{atm.label}</span>
                  <span className="text-[10px] font-mono text-amber-300">{atm.hex}</span>
                  <span className="text-[11px] text-zinc-400 mt-1">{atm.mood} · Clic para aplicar</span>
                </button>
              ))}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 mt-1">
            {(Object.keys(LAYOUT_VARIANT_META) as LayoutVariantId[])
              .filter((k) => matches(`${LAYOUT_VARIANT_META[k].label} ${LAYOUT_VARIANT_META[k].description}`))
              .map((k) => {
                const v = LAYOUT_VARIANT_META[k];
                return (
                  <button
                    key={v.id}
                    onClick={() => onSelectLayoutMode(v.id)}
                    className="text-left bg-zinc-900/70 hover:bg-zinc-900 border border-zinc-800 hover:border-zinc-600 rounded-xl p-3.5 flex flex-col gap-1 transition-all"
                  >
                    <span className="text-xs font-black text-amber-400">{v.label}</span>
                    <span className="text-[11px] text-zinc-300">{v.description}</span>
                  </button>
                );
              })}
          </div>
        </section>
      )}

      {/* TIPOGRAFÍAS */}
      {showSection('Tipografías') && (
        <section className="flex flex-col gap-3">
          <h3 className="text-xs font-black uppercase tracking-widest text-zinc-300">Tipografías del Sistema</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            {typographySpecs
              .filter((t) => matches(`${t.name} ${t.role} ${t.usage}`))
              .map((t) => (
                <div key={t.name} className="bg-black/70 border border-zinc-800 rounded-xl p-4 flex flex-col gap-1.5">
                  <span className="text-xs font-black text-white">{t.name}</span>
                  <span className="text-[10px] font-mono text-amber-400 uppercase">{t.role}</span>
                  <span className="text-[11px] text-zinc-400">{t.usage}</span>
                </div>
              ))}
          </div>
        </section>
      )}

      {/* FONDOS DEDICADOS */}
      {showSection('Fondos') && matches('fondo pin portada oscuro latex') && (
        <section className="flex flex-col gap-3">
          <h3 className="text-xs font-black uppercase tracking-widest text-zinc-300">Fondos Oscuros Dedicados</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {[
              { url: pinBg, title: 'Fondo Pin 1:1 Oscuro Dedicado' },
              { url: xBannerBg, title: 'Fondo Portada X 3:1 Oscuro' },
            ].map((bg) => (
              <div key={bg.title} className="bg-black border border-zinc-800 rounded-xl p-3 flex items-center gap-3">
                <img src={bg.url} alt={bg.title} className="w-20 h-16 object-cover rounded-lg border border-zinc-800 shrink-0" />
                <div className="min-w-0 flex-1">
                  <span className="text-xs font-black text-white block truncate">{bg.title}</span>
                  <button
                    onClick={() => onApplyBgImage(bg.url)}
                    className="mt-1.5 px-2.5 py-1 rounded bg-zinc-900 hover:bg-zinc-800 border border-zinc-700 text-[10px] font-black uppercase text-amber-300"
                  >
                    Aplicar al lienzo actual
                  </button>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* FOTOGRAFÍAS */}
      {showSection('Fotografías') && (
        <section className="flex flex-col gap-3">
          <h3 className="text-xs font-black uppercase tracking-widest text-zinc-300">
            Fotografías ({photoItems.length}) · {isCensored ? 'Filtrado Modo IG (NO XXX)' : 'Incluye archivo +18 X/WSP'}
          </h3>
          <div className="flex flex-wrap items-center justify-between gap-3 bg-black/50 border border-zinc-800 rounded-lg p-3">
            <label htmlFor="asset-photo-channel" className="text-[10px] uppercase font-bold tracking-wider text-zinc-400">Filtrar canal previsto</label>
            <select id="asset-photo-channel" value={effectivePhotoChannelFilter} onChange={(e) => setPhotoChannelFilter(e.target.value as 'ALL' | 'IG' | 'X/WSP')} className="bg-zinc-900 border border-zinc-700 text-zinc-200 rounded-lg px-3 py-2 text-xs">
              <option value="ALL">Todos los canales visibles</option>
              <option value="IG">Instagram · contenido seguro</option>
              {!isCensored && <option value="X/WSP">X / WSP · +18 restringido</option>}
            </select>
            <span className="text-[10px] text-amber-200/70">Derechos por verificar salvo ficha específica.</span>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3">
            {photoItems
              .filter((p) => (effectivePhotoChannelFilter === 'ALL' || p.channel === effectivePhotoChannelFilter) && matches(p.title + ' ' + p.tag + ' ' + p.usageLabel + ' ' + p.rightsLabel))
              .map((photo, idx) => (
                <div key={`${photo.url}-${idx}`} className="bg-black border border-zinc-800 rounded-xl overflow-hidden flex flex-col">
                  <div className="h-28 bg-zinc-900 flex items-center justify-center overflow-hidden">
                    {!brokenUrls[photo.url] ? (
                      <img
                        src={photo.url}
                        alt={photo.title}
                        referrerPolicy="no-referrer"
                        onError={() => setBrokenUrls((prev) => ({ ...prev, [photo.url]: true }))}
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <span className="text-[10px] font-mono text-zinc-500 px-2 text-center">Imagen no disponible</span>
                    )}
                  </div>
                  <div className="p-2 flex flex-col gap-1.5">
                    <span className="text-[10px] font-bold text-white truncate">{photo.title}</span>
                    <span className="text-[9px] text-sky-300">{photo.usageLabel}</span>
                    <span className="text-[9px] text-amber-200/70">{photo.rightsLabel}</span>
                    <button
                      onClick={() => onApplyBgImage(photo.url)}
                      className="w-full py-1 rounded bg-zinc-900 hover:bg-amber-500 hover:text-black text-[9px] font-black uppercase text-zinc-300 border border-zinc-800 transition-all"
                    >
                      Usar de Fondo
                    </button>
                  </div>
                </div>
              ))}
          </div>
        </section>
      )}

      {/* PLANTILLAS */}
      {showSection('Plantillas') && (
        <section className="flex flex-col gap-3">
          <h3 className="text-xs font-black uppercase tracking-widest text-zinc-300">Plantillas del Studio</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {templateEntries
              .filter((t) => matches(`${t.label} ${t.tag}`))
              .map((tpl) => (
                <button
                  key={tpl.key}
                  onClick={() => onSelectTemplateFormat(tpl.key)}
                  className="text-left bg-black/70 hover:bg-zinc-900 border border-zinc-800 hover:border-red-500/60 rounded-xl p-3.5 flex flex-col justify-between gap-2 transition-all"
                >
                  <span className="text-xs font-black text-white">{tpl.label}</span>
                  <span className="text-[10px] font-mono text-red-400 uppercase">{tpl.tag} · Abrir ➔</span>
                </button>
              ))}
          </div>
        </section>
      )}

      {/* EXPORTACIONES */}
      {showSection('Exportaciones') && (
        <section className="flex flex-col gap-3">
          <h3 className="text-xs font-black uppercase tracking-widest text-zinc-300">
            Historial Real de Exportaciones ({recentExports.length})
          </h3>
          {recentExports.length === 0 ? (
            <div className="bg-black/50 border border-zinc-800 rounded-xl p-4 text-xs text-zinc-400">
              Aún no has exportado JPG ni ZIP en esta sesión.
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
              {recentExports
                .filter((e) => matches(`${e.fileName} ${e.formatLabel} ${e.atmosphereLabel}`))
                .map((exp) => (
                  <div key={exp.id} className="bg-black border border-zinc-800 rounded-xl p-3 flex items-center gap-3">
                    {exp.thumbnailDataUrl ? (
                      <button
                        onClick={() => onPreviewExport(exp.thumbnailDataUrl!)}
                        className="w-12 h-14 rounded overflow-hidden border border-zinc-700 shrink-0"
                      >
                        <img src={exp.thumbnailDataUrl} alt={exp.fileName} className="w-full h-full object-cover" />
                      </button>
                    ) : (
                      <div className="w-12 h-14 rounded bg-zinc-900 border border-zinc-800 flex items-center justify-center text-[10px] font-mono font-bold text-emerald-400 shrink-0">
                        {exp.type}
                      </div>
                    )}
                    <div className="min-w-0 flex-1">
                      <span className="text-xs font-black text-white block truncate">{exp.formatLabel}</span>
                      <span className="text-[10px] text-zinc-400 block truncate">{exp.fileName}</span>
                      <button
                        onClick={() => onCopyText(exp.fileName)}
                        className="mt-1 text-[10px] font-mono text-zinc-400 hover:text-white flex items-center gap-1"
                      >
                        <Copy size={10} /> Copiar nombre
                      </button>
                    </div>
                  </div>
                ))}
            </div>
          )}
        </section>
      )}
    </div>
  );
};

export default AssetLibraryView;
