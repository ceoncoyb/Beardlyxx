import React, { useState } from 'react';
import { Copy, FileText, MessageSquare, Search } from 'lucide-react';
import {
  CAROUSEL_AFTER_SESIONES,
  CAROUSEL_CULTURA_BEAR,
  CAROUSEL_MASCULINIDAD_CODIGO,
  COPYWRITING_HUB_ITEMS,
  INTERACTIVE_STORIES_DATA,
} from '../src/editorialContent';

interface CopywritingHubViewProps {
  onCopyText: (text: string) => void;
  onOpenCarousel: (format: 'CARRUSEL_OSOS' | 'CARRUSEL_MACHO_ALFA' | 'CARRUSEL_CHEM_USERS') => void;
}

const CopywritingHubView: React.FC<CopywritingHubViewProps> = ({
  onCopyText,
  onOpenCarousel,
}) => {
  const [channelFilter, setChannelFilter] = useState<
    | 'ALL'
    | 'WhatsApp (+18)'
    | 'Telegram (+18)'
    | 'X.com (+18)'
    | 'Instagram (NO XXX)'
    | 'TheBlowers (+18)'
    | 'Stories Interactivas'
  >('ALL');
  const [searchQuery, setSearchQuery] = useState('');
  const normalizedQuery = searchQuery.trim().toLowerCase();

  const carouselSeries = [
    CAROUSEL_CULTURA_BEAR,
    CAROUSEL_MASCULINIDAD_CODIGO,
    CAROUSEL_AFTER_SESIONES,
  ];

  const filteredItems = COPYWRITING_HUB_ITEMS.filter((item) => {
    const channelMatches = channelFilter === 'ALL' || item.channel === channelFilter;
    const searchable = [item.channel, item.title, item.purpose, item.text].join(' ').toLowerCase();
    return channelMatches && (!normalizedQuery || searchable.includes(normalizedQuery));
  });

  const channelQuickLinks = [
    {
      label: 'WSP General · BEARDLY · Comunidad +18',
      value: 'https://chat.whatsapp.com/FfRZZ5PdDUm2Aj1tZpfQvG',
    },
    {
      label: 'WSP Informes · BEARDLY · GANGx2 INFORMES +18',
      value: 'https://chat.whatsapp.com/BjedTwd2aOI03hkcXls5vl',
    },
    {
      label: 'Telegram Grupo · BEARDLY | GANGx2 +18',
      value: 'https://t.me/beardlyreugr',
    },
    {
      label: 'Usuario Telegram',
      value: '@beardlyxxx',
    },
    {
      label: 'Web oficial',
      value: 'https://web.beardly.workers.dev/',
    },
    {
      label: 'DM X / Instagram',
      value: '@BEARDLYREU',
    },
  ];

  return (
    <div className="w-full max-w-6xl bg-zinc-950 border border-zinc-800 rounded-2xl p-6 flex flex-col gap-7 shadow-2xl">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-zinc-800 pb-4">
        <div>
          <h2 className="text-xl md:text-2xl font-display font-extrabold uppercase tracking-wide text-white flex items-center gap-2">
            <FileText size={20} className="text-emerald-400" /> Hub de Copywriting Orgánico &amp; Comercial
          </h2>
          <p className="text-xs text-zinc-400 mt-1">
            Copys diferenciados por canal: WhatsApp (General e Informes GANGx2), Telegram, X.com +18, Instagram NO XXX, TheBlowers y Stories.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          {(
            [
              'ALL',
              'WhatsApp (+18)',
              'Telegram (+18)',
              'X.com (+18)',
              'Instagram (NO XXX)',
              'TheBlowers (+18)',
              'Stories Interactivas',
            ] as const
          ).map((ch) => (
            <button
              key={ch}
              onClick={() => setChannelFilter(ch)}
              className={`px-2.5 py-1.5 rounded-lg text-[10px] font-black uppercase transition-all ${
                channelFilter === ch
                  ? 'bg-emerald-500 text-slate-950 shadow'
                  : 'bg-zinc-900 text-zinc-400 hover:text-white border border-zinc-800'
              }`}
            >
              {ch === 'ALL' ? 'Todos los canales' : ch}
            </button>
          ))}
          <div className="relative min-w-[220px] flex-1 max-w-sm">
            <Search size={13} className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-500" />
            <input
              type="search"
              aria-label="Buscar copys por título, canal, objetivo o contenido"
              placeholder="Buscar dentro de los copys..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-black border border-zinc-700 rounded-lg pl-9 pr-3 py-2 text-xs text-white outline-none focus:border-emerald-500"
            />
          </div>
        </div>
      </div>

      {/* Official Channels & Links Strip */}
      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
        {channelQuickLinks.map((entry) => (
          <div
            key={entry.label}
            className="bg-black/70 border border-zinc-800 rounded-xl px-3.5 py-2.5 flex items-center justify-between gap-2"
          >
            <div className="min-w-0">
              <span className="text-[10px] font-mono uppercase text-zinc-400 block truncate">
                {entry.label}
              </span>
              <span className="text-xs font-mono font-bold text-emerald-300 block truncate">
                {entry.value}
              </span>
            </div>
            <button
              onClick={() => onCopyText(entry.value)}
              className="px-2 py-1 rounded bg-zinc-900 hover:bg-zinc-800 border border-zinc-700 text-[10px] font-black uppercase text-zinc-200 flex items-center gap-1 shrink-0"
            >
              <Copy size={10} /> Copiar
            </button>
          </div>
        ))}
      </section>

      {/* Multi-Channel Copy Cards */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {filteredItems.map((item) => (
          <div key={item.id} className="bg-black/60 border border-zinc-800 rounded-xl p-4 flex flex-col justify-between gap-3">
            <div className="flex flex-col gap-2">
              <div className="flex items-center justify-between gap-2 border-b border-zinc-800 pb-2">
                <div>
                  <span className="text-[10px] font-mono font-bold uppercase text-amber-400 block">
                    {item.channel}
                  </span>
                  <h3 className="text-sm font-black text-white">{item.title}</h3>
                </div>
                <button
                  onClick={() => onCopyText(item.text)}
                  className="px-2.5 py-1.5 rounded bg-red-600 hover:bg-red-500 text-white text-[10px] font-black uppercase flex items-center gap-1 shrink-0"
                >
                  <Copy size={11} /> Copiar
                </button>
              </div>
              <pre className="text-xs text-zinc-200 font-sans whitespace-pre-wrap leading-relaxed bg-zinc-950 p-3 rounded-lg border border-zinc-800/80 select-all">
                {item.text}
              </pre>
            </div>
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="text-[11px] text-zinc-400">Objetivo: {item.purpose}</span>
              <span className="text-[10px] font-mono text-zinc-500 tabular-nums">{item.text.length.toLocaleString('es-PE')} caracteres · {item.text.trim().split(/\s+/).filter(Boolean).length} palabras</span>
            </div>
          </div>
        ))}
        {filteredItems.length === 0 && (
          <div className="md:col-span-2 bg-black/50 border border-dashed border-zinc-700 rounded-xl p-5 text-center text-xs text-zinc-400">
            No hay copys que coincidan con el canal y la búsqueda actuales.
          </div>
        )}
      </section>

      {/* Independent Carousel Captions + Comment Questions + Hashtags */}
      <section className="flex flex-col gap-3 border-t border-zinc-800 pt-5">
        <h3 className="text-sm font-black uppercase tracking-widest text-amber-400">
          Captions Independientes, Preguntas de Comentario y Hashtags de Carruseles
        </h3>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          {carouselSeries.map((series) => (
            <div key={series.id} className="bg-black/60 border border-zinc-800 rounded-xl p-4 flex flex-col justify-between gap-3">
              <div className="flex flex-col gap-2.5">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <span className="text-[10px] font-mono text-zinc-400 uppercase block">{series.concept}</span>
                    <h4 className="text-xs font-black uppercase text-white mt-0.5">{series.title}</h4>
                  </div>
                  <button
                    onClick={() => onOpenCarousel(series.id)}
                    className="text-[10px] font-black uppercase text-amber-400 hover:underline shrink-0"
                  >
                    Abrir ➔
                  </button>
                </div>

                <div className="flex flex-col gap-1">
                  <div className="flex items-center justify-between text-[10px] text-zinc-400 font-bold uppercase">
                    <span>Caption</span>
                    <button
                      onClick={() => onCopyText(`${series.caption}\n\n${series.commentQuestion}\n\n${series.hashtags}`)}
                      className="text-emerald-400 hover:underline flex items-center gap-1"
                    >
                      <Copy size={10} /> Todo
                    </button>
                  </div>
                  <pre className="text-[11px] text-zinc-200 font-sans whitespace-pre-wrap bg-zinc-950 p-2.5 rounded border border-zinc-800">
                    {series.caption}
                  </pre>
                </div>

                <div className="bg-zinc-950 border border-zinc-800 rounded p-2.5">
                  <div className="flex items-center justify-between text-[10px] text-sky-400 font-bold uppercase mb-1">
                    <span>Pregunta para comentarios</span>
                    <button onClick={() => onCopyText(series.commentQuestion)} className="hover:underline">
                      Copiar
                    </button>
                  </div>
                  <p className="text-[11px] text-zinc-200">{series.commentQuestion}</p>
                </div>

                <div className="bg-zinc-950 border border-zinc-800 rounded p-2.5">
                  <div className="flex items-center justify-between text-[10px] text-purple-300 font-bold uppercase mb-1">
                    <span>Hashtags</span>
                    <button onClick={() => onCopyText(series.hashtags)} className="hover:underline">
                      Copiar
                    </button>
                  </div>
                  <p className="text-[11px] font-mono text-zinc-300">{series.hashtags}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Interactive Stories Funnel */}
      <section className="flex flex-col gap-3 border-t border-zinc-800 pt-5">
        <h3 className="text-sm font-black uppercase tracking-widest text-sky-400 flex items-center gap-2">
          <MessageSquare size={15} /> Sistema de Stories Interactivas (Atraer · Interactuar · Segmentar · Convertir)
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
          {INTERACTIVE_STORIES_DATA.map((st) => (
            <div key={st.id} className="bg-black/60 border border-zinc-800 rounded-xl p-4 flex flex-col justify-between gap-2.5">
              <div className="flex flex-col gap-1.5">
                <span className="text-[10px] font-mono font-bold uppercase text-sky-400">
                  {st.stage} · {st.stickerType}
                </span>
                <h4 className="text-xs font-black uppercase text-white">{st.title}</h4>
                <p className="text-[11px] text-zinc-400">{st.visualPrompt}</p>
                <div className="bg-zinc-950 border border-zinc-800 rounded p-2 text-[11px] text-zinc-200">
                  {st.optionsOrPrompt}
                </div>
              </div>
              <div className="flex items-center justify-between gap-2 pt-2 border-t border-zinc-800/80">
                <span className="text-[10px] text-zinc-400">{st.followUpDmRule}</span>
                <button
                  onClick={() => onCopyText(st.optionsOrPrompt)}
                  className="px-2 py-1 rounded bg-sky-600 hover:bg-sky-500 text-white text-[9px] font-black uppercase shrink-0"
                >
                  Copiar
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default CopywritingHubView;
