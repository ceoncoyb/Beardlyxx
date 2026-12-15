import React, { useState } from 'react';
import { CheckCircle2, Circle, Clock, MessageSquare, Send } from 'lucide-react';
import { CAMPAIGN_INFO } from '../src/campaignData';

const Roadmap: React.FC<{ isCensored?: boolean }> = ({ isCensored }) => {
  const [tasks, setTasks] = useState([
    {
      id: 1,
      date: 'Fase 1 · Convocatoria',
      type: 'Lanzamiento',
      action: 'Activar Flyer Principal, Flyer Tarifas y Carruseles IG (NO XXX)',
      canal: 'IG / X / Grupo X',
      status: 'Preventa ACT S/50',
      completed: false,
    },
    {
      id: 2,
      date: 'Hasta Vie 18 Dic',
      type: 'Preventa Extendida',
      action: 'Si pagas hoy: PAS S/80 (S/40 1 fecha) · ACT S/50 (S/27 1 fecha) — ¡aprovecha!',
      canal: 'DM @BEARDLYREU / Stories',
      status: 'Cierre 18 Dic',
      completed: false,
    },
    {
      id: 3,
      date: 'Desde Dom 13 Dic',
      type: 'Entregas Privadas',
      action: 'Entrega individual de dirección y WSP a confirmados · Preventa sigue activa hasta Vie 18',
      canal: 'Solo confirmados verificados',
      status: 'Liberación Controlada',
      completed: false,
    },
    {
      id: 4,
      date: '16 - 18 Dic',
      type: 'Último Flyer Activos',
      action: 'Último flyer "Solo Cupos Activos Alfa" (+18 X e IG sugerente) y cierre preventa Vie 18',
      canal: 'X / IG / Grupo X',
      status: 'Cierre Preventa',
      completed: false,
    },
    {
      id: 5,
      date: 'Sáb 19 & Dom 20 Dic',
      type: 'Fechas Evento',
      action: 'Stories HOY (19 Dic 11 PM / 20 Dic 4 PM) y soporte individual confirmados',
      canal: 'WSP Privado / DM X e IG',
      status: 'En Vivo',
      completed: false,
    },
  ]);

  const groupStructure = [
    {
      name: 'DM Oficial X e Instagram (@BEARDLYREU)',
      type: 'CANAL DE RESERVAS 1 A 1',
      description: 'Único canal para cotizar modalidades (PAS/ACT, 1 o 2 fechas), entregar Yape/Plin y verificar abonos.',
    },
    {
      name: 'Grupo Chat Oficial de X.com',
      type: 'COORDINACIÓN GENERAL',
      description: `Anuncios y comunidad previa (${CAMPAIGN_INFO.xGroupUrl}). Distinto del grupo privado de WhatsApp.`,
    },
    {
      name: 'Grupo Privado de WhatsApp',
      type: 'ACCESO CONTROLADO (DESDE DOM 13 DIC)',
      description: 'Solo participantes verificados con consentimiento expreso a partir del domingo 13 de diciembre.',
    },
  ];

  const toggleTask = (id: number) => {
    setTasks(tasks.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t)));
  };

  return (
    <div className="bg-zinc-950 border border-zinc-800 rounded-2xl p-6 sm:p-8 max-w-5xl mx-auto shadow-2xl relative overflow-hidden">
      {!isCensored && (
        <div className="absolute top-0 right-0 w-64 h-64 bg-[radial-gradient(circle_at_center,rgba(220,38,38,0.08),transparent_70%)] pointer-events-none" />
      )}

      <div className="flex flex-col md:flex-row md:items-center justify-between mb-8 gap-4 border-b border-zinc-800 pb-5">
        <div>
          <h2 className="text-2xl sm:text-3xl font-black text-white uppercase tracking-tight mb-1">
            CRONOGRAMA OFICIAL <span className="text-red-500">GANGx2 · DIC 2026</span>
          </h2>
          <p className="text-zinc-400 font-semibold text-xs sm:text-sm">
            {CAMPAIGN_INFO.date1Long} · {CAMPAIGN_INFO.date2Long}
          </p>
        </div>
        <div className="bg-zinc-900 border border-zinc-800 px-4 py-2 rounded-xl text-xs font-bold text-amber-300">
          Preventa Extendida: ≤ Vie 18 Dic · Liberación Privada: Dom 13 Dic
        </div>
      </div>

      <div className="grid lg:grid-cols-12 gap-8">
        <div className="lg:col-span-7 space-y-4">
          <h3 className="text-zinc-400 font-black text-xs tracking-[0.2em] uppercase flex items-center gap-2">
            <Clock className="w-4 h-4 text-red-500" /> RUTA DE CAMPAÑA (HORA PERÚ)
          </h3>
          <div className="space-y-3">
            {tasks.map((task) => (
              <div
                key={task.id}
                onClick={() => toggleTask(task.id)}
                className={`group flex flex-col p-4 rounded-xl border transition-all cursor-pointer ${
                  task.completed ? 'bg-zinc-900/50 border-emerald-500/30' : 'bg-zinc-900/80 border-zinc-800 hover:border-red-500/50'
                }`}
              >
                <div className="flex items-center justify-between mb-2">
                  <span className="text-red-400 font-black text-xs tracking-wider uppercase">{task.date}</span>
                  <span className={`text-[10px] px-2.5 py-0.5 rounded font-black uppercase ${task.completed ? 'bg-emerald-500/20 text-emerald-400' : 'bg-zinc-800 text-zinc-300'}`}>
                    {task.status}
                  </span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="shrink-0">
                    {task.completed ? <CheckCircle2 size={24} className="text-emerald-400" /> : <Circle size={24} className="text-zinc-600 group-hover:text-red-400 transition-colors" />}
                  </div>
                  <div className="flex flex-col">
                    <span className={`text-white text-sm font-bold leading-snug ${task.completed ? 'line-through opacity-40' : ''}`}>
                      {task.action}
                    </span>
                    <span className="text-zinc-400 text-xs mt-1">{task.canal} · {task.type}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="lg:col-span-5 space-y-6">
          <div className="space-y-3">
            <h3 className="text-zinc-400 font-black text-xs tracking-[0.2em] uppercase flex items-center gap-2">
              <MessageSquare className="w-4 h-4 text-red-500" /> CANALES DIFERENCIADOS
            </h3>
            <div className="grid gap-3">
              {groupStructure.map((group, i) => (
                <div key={i} className="bg-zinc-900/80 p-4 rounded-xl border border-zinc-800">
                  <span className="text-red-400 font-black text-[10px] tracking-widest uppercase block mb-1">{group.type}</span>
                  <h4 className="text-white font-bold text-sm mb-1">{group.name}</h4>
                  <p className="text-zinc-400 text-xs leading-relaxed break-words">{group.description}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="p-5 rounded-xl bg-zinc-900/90 border border-zinc-800 relative overflow-hidden">
            <div className="absolute top-0 right-0 p-3 opacity-10">
              <Send size={56} className="rotate-12" />
            </div>
            <h4 className="text-white font-black text-sm uppercase tracking-wider mb-3">REGLAS OPERATIVAS</h4>
            <ul className="space-y-2 text-xs text-zinc-300">
              <li>• Nunca imprimir Yape/Plin (904 265 831) ni dirección exacta en flyers o posts públicos.</li>
              <li>• Confirmar reserva solo tras verificar el abono en DM de X o IG.</li>
              <li>• Exigir consentimiento expreso antes de compartir enlace del WhatsApp privado (desde 13 Dic).</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Roadmap;
