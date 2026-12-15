import React, { useCallback, useEffect, useState } from 'react';
import { Activity, AlertCircle, CheckCircle2, RefreshCw, ShieldCheck } from 'lucide-react';
import PublicationQueueInspector from './PublicationQueueInspector';
import WhatsAppSuppressionsPanel from './WhatsAppSuppressionsPanel';

interface ReadinessSnapshot {
  connected: boolean;
  label: 'CONECTADO' | 'SIN CONEXIÓN';
  httpStatus: number | null;
  checkedAt: string | null;
  detail: string;
  payloadSummary: Record<string, string>;
}

const summarizeReadinessPayload = (data: unknown): Record<string, string> => {
  if (!data || typeof data !== 'object' || Array.isArray(data)) return {};
  const obj = data as Record<string, unknown>;
  const summary: Record<string, string> = {};
  for (const [key, val] of Object.entries(obj)) {
    if (val === null || val === undefined) continue;
    if (typeof val === 'string' || typeof val === 'number' || typeof val === 'boolean') {
      summary[key] = String(val);
    }
  }
  return summary;
};

const GrowthOpsPanel: React.FC = () => {
  const [readiness, setReadiness] = useState<ReadinessSnapshot>({
    connected: false,
    label: 'SIN CONEXIÓN',
    httpStatus: null,
    checkedAt: null,
    detail: 'Verificando /api/v1/readiness...',
    payloadSummary: {},
  });
  const [checkingReadiness, setCheckingReadiness] = useState<boolean>(false);

  const checkReadiness = useCallback(async (): Promise<boolean> => {
    setCheckingReadiness(true);
    const checkedAt = new Date().toLocaleTimeString('es-PE');
    try {
      const res = await fetch('/api/v1/readiness', {
        method: 'GET',
        credentials: 'same-origin',
        headers: {
          Accept: 'application/json',
        },
      });

      const contentType = (res.headers.get('content-type') || '').toLowerCase();
      const isJson = contentType.includes('application/json') || contentType.includes('+json');

      if (!res.ok || !isJson) {
        setReadiness({
          connected: false,
          label: 'SIN CONEXIÓN',
          httpStatus: res.status,
          checkedAt,
          detail: !isJson
            ? 'El endpoint /api/v1/readiness no devolvió JSON válido (sin backend conectado).'
            : `El endpoint /api/v1/readiness respondió HTTP ${res.status}.`,
          payloadSummary: {},
        });
        setCheckingReadiness(false);
        return false;
      }

      const data: unknown = await res.json();
      const obj = data && typeof data === 'object' ? (data as Record<string, unknown>) : null;
      const explicitlyNotReady =
        obj?.ready === false ||
        obj?.status === 'not_ready' ||
        obj?.status === 'unavailable' ||
        obj?.status === 'error';

      if (explicitlyNotReady) {
        setReadiness({
          connected: false,
          label: 'SIN CONEXIÓN',
          httpStatus: res.status,
          checkedAt,
          detail: 'El backend respondió pero reportó readiness no disponible.',
          payloadSummary: summarizeReadinessPayload(data),
        });
        setCheckingReadiness(false);
        return false;
      }

      setReadiness({
        connected: true,
        label: 'CONECTADO',
        httpStatus: res.status,
        checkedAt,
        detail: 'Backend Growth Ops disponible vía same-origin (/api/v1/readiness).',
        payloadSummary: summarizeReadinessPayload(data),
      });
      setCheckingReadiness(false);
      return true;
    } catch {
      setReadiness({
        connected: false,
        label: 'SIN CONEXIÓN',
        httpStatus: null,
        checkedAt,
        detail: 'No se pudo establecer conexión same-origin con /api/v1/readiness.',
        payloadSummary: {},
      });
      setCheckingReadiness(false);
      return false;
    }
  }, []);

  useEffect(() => {
    void checkReadiness();
  }, [checkReadiness]);

  return (
    <div className="w-full max-w-6xl bg-zinc-950 border border-zinc-800 rounded-2xl p-5 md:p-6 flex flex-col gap-6 shadow-2xl">
      {/* Header + Backend Connection Status */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 border-b border-zinc-800 pb-4">
        <div>
          <span className="font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-amber-400 block">
            BEARDLY STUDIO · OPERACIONES INTERNAS
          </span>
          <h2 className="text-xl md:text-2xl font-display font-extrabold uppercase tracking-wide text-white flex items-center gap-2 mt-0.5">
            <Activity size={20} className="text-red-400" /> Growth Ops
          </h2>
          <p className="text-xs text-zinc-400 mt-1">
            Supervisión same-origin contra <span className="font-mono text-zinc-300">/api/v1</span> con credenciales de sesión (sin tokens en navegador ni localStorage).
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 shrink-0">
          <div
            className={`px-3 py-1.5 rounded-lg border text-xs font-mono font-bold flex items-center gap-2 ${
              readiness.connected
                ? 'bg-emerald-950/60 border-emerald-500/60 text-emerald-300'
                : 'bg-red-950/60 border-red-500/60 text-red-300'
            }`}
          >
            {readiness.connected ? <CheckCircle2 size={14} /> : <AlertCircle size={14} />}
            <span>{readiness.label}</span>
          </div>

          <button
            type="button"
            onClick={() => void checkReadiness()}
            disabled={checkingReadiness}
            className="px-3 py-1.5 rounded-lg bg-zinc-900 hover:bg-zinc-800 disabled:opacity-50 border border-zinc-700 text-[11px] font-black uppercase text-zinc-200 flex items-center gap-1.5"
          >
            <RefreshCw size={12} className={checkingReadiness ? 'animate-spin' : ''} />
            Verificar conexión
          </button>
        </div>
      </div>

      {/* Readiness Detail Banner */}
      <section className="grid grid-cols-1 lg:grid-cols-3 gap-3">
        <div className="lg:col-span-2 bg-black/60 border border-zinc-800 rounded-xl p-4 flex flex-col gap-2">
          <div className="flex items-center justify-between gap-2">
            <span className="text-[10px] font-mono uppercase tracking-wider text-zinc-400">
              Estado `/api/v1/readiness`
            </span>
            {readiness.checkedAt && (
              <span className="text-[10px] font-mono text-zinc-500 tabular-nums">
                Última comprobación: {readiness.checkedAt}
                {readiness.httpStatus !== null ? ` · HTTP ${readiness.httpStatus}` : ''}
              </span>
            )}
          </div>
          <p className="text-xs text-zinc-200">{readiness.detail}</p>
          {Object.keys(readiness.payloadSummary).length > 0 && (
            <div className="flex flex-wrap gap-2 pt-1">
              {Object.entries(readiness.payloadSummary).map(([k, v]) => (
                <span
                  key={k}
                  className="px-2 py-0.5 rounded bg-zinc-900 border border-zinc-800 text-[10px] font-mono text-zinc-300"
                >
                  {k}: {v}
                </span>
              ))}
            </div>
          )}
        </div>

        <div className="bg-black/60 border border-zinc-800 rounded-xl p-4 flex flex-col gap-1.5">
          <span className="text-[10px] font-mono uppercase tracking-wider text-amber-400 flex items-center gap-1.5">
            <ShieldCheck size={13} /> Reglas de Integridad
          </span>
          <p className="text-[11px] text-zinc-400 leading-relaxed">
            No se simulan colas, métricas ni auditorías cuando el backend está{' '}
            <strong className="text-zinc-200">SIN CONEXIÓN</strong>. El CRM y calendario locales permanecen independientes en sus vistas propias.
          </p>
        </div>
      </section>

      {/* Queue Inspector & Human Reconciliation */}
      <PublicationQueueInspector
        backendConnected={readiness.connected}
        onRefreshReadiness={checkReadiness}
      />

      {/* NO BEARDLY · WhatsApp Suppressions & Assisted Group Onboarding */}
      <WhatsAppSuppressionsPanel
        backendConnected={readiness.connected}
        onRefreshReadiness={checkReadiness}
      />
    </div>
  );
};

export default GrowthOpsPanel;
