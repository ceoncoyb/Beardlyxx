import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  AlertTriangle,
  Ban,
  CheckCircle2,
  Copy,
  FileUp,
  Info,
  RefreshCw,
  Search,
  ShieldCheck,
  UserCheck,
  UserPlus,
  XCircle,
} from 'lucide-react';
import {
  ParsedContactCandidate,
  ParsedContactsResult,
  WHATSAPP_GROUPS_DEFAULT,
  WhatsAppGroupVariantId,
  parseContactsFile,
} from '../src/whatsappKitData';

interface WhatsAppSuppressionsPanelProps {
  backendConnected: boolean;
  onRefreshReadiness: () => Promise<boolean> | boolean;
}

interface SuppressionRecord {
  id?: string | number;
  external_ref: string;
  reason?: string;
  created_at?: string;
  updated_at?: string;
  source?: string;
  actor?: string;
}

interface BatchImportRow extends ParsedContactCandidate {
  status: 'pending' | 'sending' | 'added' | 'conflict' | 'error';
  message?: string;
  backendRef?: string;
}

interface EligibilityOutcome {
  checkedRef: string;
  groupVariant: WhatsAppGroupVariantId;
  eligible: boolean;
  normalizedRef?: string;
  reason?: string;
  detailMessage: string;
  checkedAt: string;
}

interface JsonFetchResult {
  ok: boolean;
  status: number;
  data?: unknown;
  message: string;
  isConnectionError: boolean;
}

const extractBackendMessage = (payload: unknown, fallback: string): string => {
  if (!payload || typeof payload !== 'object') return fallback;
  const obj = payload as Record<string, unknown>;
  if (typeof obj.detail === 'string' && obj.detail.trim()) return obj.detail;
  if (Array.isArray(obj.detail) && obj.detail.length > 0) {
    const joined = obj.detail
      .map((entry) => {
        if (typeof entry === 'string') return entry;
        if (entry && typeof entry === 'object' && 'msg' in entry) {
          return String((entry as Record<string, unknown>).msg);
        }
        return JSON.stringify(entry);
      })
      .join(' · ');
    if (joined) return joined;
  }
  if (typeof obj.message === 'string' && obj.message.trim()) return obj.message;
  if (typeof obj.error === 'string' && obj.error.trim()) return obj.error;
  if (typeof obj.reason === 'string' && obj.reason.trim()) return obj.reason;
  return fallback;
};

const safeFetchSameOriginJson = async (url: string, init?: RequestInit): Promise<JsonFetchResult> => {
  try {
    const res = await fetch(url, {
      ...init,
      credentials: 'same-origin',
      headers: {
        Accept: 'application/json',
        ...(init?.headers || {}),
      },
    });

    const contentType = (res.headers.get('content-type') || '').toLowerCase();
    const isJson = contentType.includes('application/json') || contentType.includes('+json');

    if (!isJson) {
      return {
        ok: false,
        status: res.status,
        message: 'Backend no disponible o respuesta no JSON desde /api/v1.',
        isConnectionError: true,
      };
    }

    let parsed: unknown = null;
    try {
      parsed = await res.json();
    } catch {
      return {
        ok: false,
        status: res.status,
        message: 'Respuesta JSON inválida desde el backend.',
        isConnectionError: res.status >= 500 || res.status === 0,
      };
    }

    if (!res.ok) {
      return {
        ok: false,
        status: res.status,
        data: parsed,
        message: extractBackendMessage(parsed, `Error HTTP ${res.status}`),
        isConnectionError: res.status >= 502 && res.status <= 504,
      };
    }

    return { ok: true, status: res.status, data: parsed, message: '', isConnectionError: false };
  } catch {
    return {
      ok: false,
      status: 0,
      message: 'No se pudo conectar same-origin con /api/v1.',
      isConnectionError: true,
    };
  }
};

const normalizeSuppressionList = (payload: unknown): SuppressionRecord[] => {
  const root = payload && typeof payload === 'object' ? (payload as Record<string, unknown>) : null;
  const rawArr = Array.isArray(payload)
    ? payload
    : Array.isArray(root?.items)
      ? root.items
      : Array.isArray(root?.suppressions)
        ? root.suppressions
        : Array.isArray(root?.data)
          ? root.data
          : [];

  return rawArr
    .filter((entry): entry is Record<string, unknown> => Boolean(entry && typeof entry === 'object'))
    .map((entry) => ({
      id:
        typeof entry.id === 'string' || typeof entry.id === 'number'
          ? entry.id
          : undefined,
      external_ref: String(
        entry.external_ref ?? entry.normalized_ref ?? entry.phone ?? entry.ref ?? ''
      ),
      reason: typeof entry.reason === 'string' ? entry.reason : undefined,
      created_at:
        typeof entry.created_at === 'string'
          ? entry.created_at
          : typeof entry.timestamp === 'string'
            ? entry.timestamp
            : undefined,
      updated_at: typeof entry.updated_at === 'string' ? entry.updated_at : undefined,
      source: typeof entry.source === 'string' ? entry.source : undefined,
      actor: typeof entry.actor === 'string' ? entry.actor : undefined,
    }))
    .filter((item) => item.external_ref.trim().length > 0);
};

const parseEligibilityPayload = (
  payload: unknown,
  fallbackRef: string
): { eligible: boolean; normalizedRef?: string; reason?: string; detailMessage: string } => {
  const root =
    payload && typeof payload === 'object' && !Array.isArray(payload)
      ? (payload as Record<string, unknown>)
      : {};
  const nested =
    root.result && typeof root.result === 'object' && !Array.isArray(root.result)
      ? (root.result as Record<string, unknown>)
      : root.data && typeof root.data === 'object' && !Array.isArray(root.data)
        ? (root.data as Record<string, unknown>)
        : root;

  const suppressedFlag =
    nested.suppressed === true ||
    nested.is_suppressed === true ||
    nested.blocked === true ||
    nested.excluded === true;

  const statusText = typeof nested.status === 'string' ? nested.status.toLowerCase() : '';
  const statusBlocked =
    statusText === 'suppressed' ||
    statusText === 'blocked' ||
    statusText === 'ineligible' ||
    statusText === 'excluded';

  const explicitEligible =
    typeof nested.eligible === 'boolean'
      ? nested.eligible
      : typeof nested.is_eligible === 'boolean'
        ? nested.is_eligible
        : typeof nested.allowed === 'boolean'
          ? nested.allowed
          : statusText === 'eligible'
            ? true
            : false;

  const eligible = explicitEligible && !suppressedFlag && !statusBlocked;
  const normalizedRef =
    typeof nested.external_ref === 'string'
      ? nested.external_ref
      : typeof nested.normalized_ref === 'string'
        ? nested.normalized_ref
        : typeof root.external_ref === 'string'
          ? root.external_ref
          : fallbackRef;

  const reason =
    typeof nested.reason === 'string'
      ? nested.reason
      : typeof nested.suppression_reason === 'string'
        ? nested.suppression_reason
        : typeof root.reason === 'string'
          ? root.reason
          : undefined;

  const detailMessage = eligible
    ? 'Contacto elegible: no figura en la lista de exclusiones NO BEARDLY.'
    : reason
      ? `Contacto NO elegible: ${reason}`
      : 'Contacto NO elegible o excluido en NO BEARDLY · WhatsApp.';

  return { eligible, normalizedRef, reason, detailMessage };
};

const formatDateTime = (raw?: string): string => {
  if (!raw) return '—';
  const parsed = new Date(raw);
  if (Number.isNaN(parsed.getTime())) return raw;
  return parsed.toLocaleString('es-PE');
};

const WhatsAppSuppressionsPanel: React.FC<WhatsAppSuppressionsPanelProps> = ({
  backendConnected,
  onRefreshReadiness,
}) => {
  // Lista permanente de exclusiones (GET /api/v1/suppressions)
  const [suppressions, setSuppressions] = useState<SuppressionRecord[]>([]);
  const [loadingList, setLoadingList] = useState<boolean>(false);
  const [listError, setListError] = useState<string | null>(null);
  const [listFilter, setListFilter] = useState<string>('');

  // Alta individual (POST /api/v1/suppressions)
  const [singleRef, setSingleRef] = useState<string>('');
  const [singleReason, setSingleReason] = useState<string>('no_beardly_whatsapp');
  const [submittingSingle, setSubmittingSingle] = useState<boolean>(false);
  const [singleFeedback, setSingleFeedback] = useState<{
    type: 'success' | 'error';
    text: string;
  } | null>(null);

  // Carga CSV / VCF + envío secuencial (POST /api/v1/suppressions)
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [batchFileName, setBatchFileName] = useState<string>('');
  const [batchSummary, setBatchSummary] = useState<ParsedContactsResult | null>(null);
  const [batchRows, setBatchRows] = useState<BatchImportRow[]>([]);
  const [batchReason, setBatchReason] = useState<string>('no_beardly_whatsapp');
  const [submittingBatch, setSubmittingBatch] = useState<boolean>(false);
  const [batchProgress, setBatchProgress] = useState<{ done: number; total: number } | null>(null);

  // Flujo asistido de altas en grupos (Objetivo 4)
  const [targetGroup, setTargetGroup] = useState<WhatsAppGroupVariantId>('BEARDLY_GENERAL');
  const [onboardingRef, setOnboardingRef] = useState<string>('');
  const [onboardingName, setOnboardingName] = useState<string>('');
  const [onboardingReason, setOnboardingReason] = useState<string>('alta_grupo_whatsapp');
  const [checkingEligibility, setCheckingEligibility] = useState<boolean>(false);
  const [eligibilityError, setEligibilityError] = useState<string | null>(null);
  const [eligibilityOutcome, setEligibilityOutcome] = useState<EligibilityOutcome | null>(null);
  const [prependNameGreeting, setPrependNameGreeting] = useState<boolean>(false);
  const [copiedWelcome, setCopiedWelcome] = useState<boolean>(false);

  const loadSuppressions = useCallback(async () => {
    setLoadingList(true);
    setListError(null);
    const res = await safeFetchSameOriginJson('/api/v1/suppressions', { method: 'GET' });
    if (!res.ok) {
      setSuppressions([]);
      setListError(res.message);
      if (res.isConnectionError) {
        void onRefreshReadiness();
      }
      setLoadingList(false);
      return;
    }

    setSuppressions(normalizeSuppressionList(res.data));
    setLoadingList(false);
  }, [onRefreshReadiness]);

  useEffect(() => {
    if (backendConnected) {
      void loadSuppressions();
    } else {
      setSuppressions([]);
    }
  }, [backendConnected, loadSuppressions]);

  const filteredSuppressions = useMemo(() => {
    const q = listFilter.trim().toLowerCase();
    if (!q) return suppressions;
    return suppressions.filter(
      (item) =>
        item.external_ref.toLowerCase().includes(q) ||
        (item.reason || '').toLowerCase().includes(q)
    );
  }, [suppressions, listFilter]);

  const handleAddSingleSuppression = async (e: React.FormEvent) => {
    e.preventDefault();
    if (submittingSingle || !backendConnected) return;

    const cleanRef = singleRef.trim();
    const cleanReason = singleReason.trim();
    if (!cleanRef) {
      setSingleFeedback({ type: 'error', text: 'Ingresa un número telefónico o referencia.' });
      return;
    }
    if (!cleanReason) {
      setSingleFeedback({ type: 'error', text: 'El motivo (reason) es obligatorio.' });
      return;
    }

    setSubmittingSingle(true);
    setSingleFeedback(null);

    const res = await safeFetchSameOriginJson('/api/v1/suppressions', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        external_ref: cleanRef,
        reason: cleanReason,
      }),
    });

    if (!res.ok) {
      setSingleFeedback({
        type: 'error',
        text:
          res.status === 409
            ? `Este contacto ya estaba excluido (${res.message}).`
            : `No se pudo registrar (${res.status || 'SIN CONEXIÓN'}): ${res.message}`,
      });
      if (res.isConnectionError) {
        void onRefreshReadiness();
      }
      setSubmittingSingle(false);
      return;
    }

    const body =
      res.data && typeof res.data === 'object' ? (res.data as Record<string, unknown>) : {};
    const returnedRef =
      typeof body.external_ref === 'string'
        ? body.external_ref
        : typeof body.normalized_ref === 'string'
          ? body.normalized_ref
          : cleanRef;

    setSingleRef('');
    setSingleFeedback({
      type: 'success',
      text: `Exclusión permanente registrada para ${returnedRef}.`,
    });
    setSubmittingSingle(false);
    await loadSuppressions();
  };

  const handleContactsFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = () => {
      const text = typeof reader.result === 'string' ? reader.result : '';
      const parsed = parseContactsFile(text, file.name);
      setBatchFileName(file.name);
      setBatchSummary(parsed);
      setBatchProgress(null);
      setBatchRows(
        parsed.uniqueContacts.map((c) => ({
          ...c,
          status: 'pending',
        }))
      );
    };
    reader.readAsText(file);
    e.target.value = '';
  };

  const handleSubmitBatchOneByOne = async () => {
    if (submittingBatch || !backendConnected || batchRows.length === 0) return;
    const cleanReason = batchReason.trim();
    if (!cleanReason) return;

    setSubmittingBatch(true);
    setBatchProgress({ done: 0, total: batchRows.length });

    for (let i = 0; i < batchRows.length; i++) {
      const row = batchRows[i];
      if (row.status === 'added' || row.status === 'conflict') {
        setBatchProgress({ done: i + 1, total: batchRows.length });
        continue;
      }

      setBatchRows((prev) =>
        prev.map((r, idx) => (idx === i ? { ...r, status: 'sending', message: undefined } : r))
      );

      const res = await safeFetchSameOriginJson('/api/v1/suppressions', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          external_ref: row.normalizedKey || row.rawValue,
          reason: cleanReason,
        }),
      });

      if (res.ok) {
        const body =
          res.data && typeof res.data === 'object' ? (res.data as Record<string, unknown>) : {};
        const backendRef =
          typeof body.external_ref === 'string'
            ? body.external_ref
            : typeof body.normalized_ref === 'string'
              ? body.normalized_ref
              : undefined;
        setBatchRows((prev) =>
          prev.map((r, idx) =>
            idx === i
              ? {
                  ...r,
                  status: 'added',
                  backendRef,
                  message: backendRef ? `Registrado (${backendRef})` : 'Registrado',
                }
              : r
          )
        );
      } else if (res.status === 409) {
        setBatchRows((prev) =>
          prev.map((r, idx) =>
            idx === i
              ? { ...r, status: 'conflict', message: `Ya excluido (${res.message})` }
              : r
          )
        );
      } else {
        setBatchRows((prev) =>
          prev.map((r, idx) =>
            idx === i
              ? {
                  ...r,
                  status: 'error',
                  message: `HTTP ${res.status || 'ERR'}: ${res.message}`,
                }
              : r
          )
        );
        if (res.isConnectionError) {
          void onRefreshReadiness();
          break;
        }
      }

      setBatchProgress({ done: i + 1, total: batchRows.length });
    }

    setSubmittingBatch(false);
    await loadSuppressions();
  };

  const handleCheckEligibility = async (e: React.FormEvent) => {
    e.preventDefault();
    if (checkingEligibility || !backendConnected) return;

    const cleanRef = onboardingRef.trim();
    const cleanReason = onboardingReason.trim() || `alta_${targetGroup.toLowerCase()}`;
    if (!cleanRef) {
      setEligibilityError('Ingresa el número o referencia del contacto antes de verificar.');
      setEligibilityOutcome(null);
      return;
    }

    setCheckingEligibility(true);
    setEligibilityError(null);
    setEligibilityOutcome(null);
    setCopiedWelcome(false);

    const res = await safeFetchSameOriginJson('/api/v1/contacts/check-eligibility', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        external_ref: cleanRef,
        reason: cleanReason,
      }),
    });

    if (!res.ok) {
      setEligibilityError(
        `No se pudo verificar elegibilidad (${res.status || 'SIN CONEXIÓN'}): ${res.message}`
      );
      if (res.isConnectionError) {
        void onRefreshReadiness();
      }
      setCheckingEligibility(false);
      return;
    }

    const parsed = parseEligibilityPayload(res.data, cleanRef);
    setEligibilityOutcome({
      checkedRef: cleanRef,
      groupVariant: targetGroup,
      eligible: parsed.eligible,
      normalizedRef: parsed.normalizedRef,
      reason: parsed.reason,
      detailMessage: parsed.detailMessage,
      checkedAt: new Date().toLocaleTimeString('es-PE'),
    });
    setCheckingEligibility(false);
  };

  const isEligibilityCurrent =
    Boolean(eligibilityOutcome) &&
    eligibilityOutcome?.checkedRef === onboardingRef.trim() &&
    eligibilityOutcome?.groupVariant === targetGroup;

  const baseWelcomeText = WHATSAPP_GROUPS_DEFAULT[targetGroup].welcome;
  const finalWelcomeText =
    prependNameGreeting && onboardingName.trim()
      ? `Hola ${onboardingName.trim()} — ${baseWelcomeText}`
      : baseWelcomeText;

  const handleCopyWelcome = () => {
    if (!isEligibilityCurrent || !eligibilityOutcome?.eligible) return;
    navigator.clipboard.writeText(finalWelcomeText);
    setCopiedWelcome(true);
    setTimeout(() => setCopiedWelcome(false), 2000);
  };

  return (
    <div className="flex flex-col gap-6">
      {/* OBJETIVO 3 — NO BEARDLY · WhatsApp (Exclusiones Permanentes) */}
      <section className="bg-black/60 border border-zinc-800 rounded-xl p-4 md:p-5 flex flex-col gap-4">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 border-b border-zinc-800 pb-3">
          <div>
            <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-red-400 block">
              OBJETIVO 3 · LISTA DE EXCLUSIONES PERMANENTE
            </span>
            <h3 className="text-base md:text-lg font-display font-extrabold uppercase text-white flex items-center gap-2 mt-0.5">
              <Ban size={18} className="text-red-400" /> NO BEARDLY · WhatsApp
            </h3>
            <p className="text-xs text-zinc-400 mt-0.5">
              Registro irreversible en <span className="font-mono text-zinc-300">/api/v1/suppressions</span>. El backend normaliza móviles peruanos al prefijo{' '}
              <strong className="text-zinc-200">+51</strong>. WhatsApp no sincroniza listas automáticamente.
            </p>
          </div>

          <button
            type="button"
            onClick={() => void loadSuppressions()}
            disabled={!backendConnected || loadingList}
            className="px-3 py-1.5 rounded-lg bg-zinc-900 hover:bg-zinc-800 disabled:opacity-45 border border-zinc-700 text-[11px] font-black uppercase text-zinc-200 flex items-center gap-1.5 shrink-0"
          >
            <RefreshCw size={12} className={loadingList ? 'animate-spin' : ''} />
            Actualizar exclusiones
          </button>
        </div>

        {!backendConnected && (
          <div className="rounded-lg border border-red-700/60 bg-red-950/35 px-3.5 py-2.5 text-xs text-red-200 flex items-center gap-2">
            <AlertTriangle size={15} className="shrink-0 text-red-400" />
            <span>
              Backend <strong>SIN CONEXIÓN</strong>: no se simulan exclusiones ni verificaciones localmente. Conecta <span className="font-mono">/api/v1</span> para operar <span className="font-mono">NO BEARDLY · WhatsApp</span>.
            </span>
          </div>
        )}

        {/* Two-column input area: Single add + Bulk CSV/VCF */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {/* 1. Alta individual */}
          <form
            onSubmit={handleAddSingleSuppression}
            className="bg-zinc-950 border border-zinc-800 rounded-xl p-4 flex flex-col gap-3"
          >
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-black uppercase tracking-wider text-white flex items-center gap-1.5">
                <UserPlus size={14} className="text-red-400" /> Agregar número individual
              </span>
              <span className="text-[10px] font-mono text-zinc-500">POST /api/v1/suppressions</span>
            </div>

            <div className="flex flex-col gap-1">
              <label className="text-[10px] font-black uppercase text-zinc-400">
                Teléfono / referencia (external_ref)
              </label>
              <input
                type="text"
                value={singleRef}
                onChange={(e) => setSingleRef(e.target.value)}
                placeholder="Ej: 987654321 o +51 987 654 321"
                disabled={!backendConnected || submittingSingle}
                className="bg-black border border-zinc-700 focus:border-red-500 rounded-lg px-3 py-2 text-xs text-white outline-none disabled:opacity-50"
              />
              <span className="text-[10px] text-zinc-500">
                Móviles de Perú (9 dígitos) se normalizan en el backend a <strong className="text-zinc-300">+51</strong>.
              </span>
            </div>

            <div className="flex flex-col gap-1">
              <label className="text-[10px] font-black uppercase text-zinc-400">
                Motivo (reason)
              </label>
              <input
                type="text"
                value={singleReason}
                onChange={(e) => setSingleReason(e.target.value)}
                placeholder="no_beardly_whatsapp"
                disabled={!backendConnected || submittingSingle}
                className="bg-black border border-zinc-700 focus:border-red-500 rounded-lg px-3 py-2 text-xs text-white outline-none disabled:opacity-50"
              />
            </div>

            {singleFeedback && (
              <div
                className={`rounded-lg px-3 py-2 text-xs border flex items-center gap-2 ${
                  singleFeedback.type === 'success'
                    ? 'bg-emerald-950/40 border-emerald-600/60 text-emerald-200'
                    : 'bg-red-950/40 border-red-600/60 text-red-200'
                }`}
              >
                {singleFeedback.type === 'success' ? (
                  <CheckCircle2 size={14} className="shrink-0" />
                ) : (
                  <XCircle size={14} className="shrink-0" />
                )}
                <span>{singleFeedback.text}</span>
              </div>
            )}

            <button
              type="submit"
              disabled={!backendConnected || submittingSingle}
              className="mt-auto px-3.5 py-2 rounded-lg bg-red-600 hover:bg-red-500 disabled:bg-zinc-900 disabled:text-zinc-500 text-white text-xs font-black uppercase tracking-wider transition-all"
            >
              {submittingSingle ? 'Registrando...' : 'Excluir permanentemente'}
            </button>
          </form>

          {/* 2. Carga CSV / VCF */}
          <div className="bg-zinc-950 border border-zinc-800 rounded-xl p-4 flex flex-col gap-3">
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-black uppercase tracking-wider text-white flex items-center gap-1.5">
                <FileUp size={14} className="text-amber-400" /> Importar CSV / VCF (WhatsApp / Contactos)
              </span>
              <span className="text-[10px] font-mono text-zinc-500">1×1 con dedup</span>
            </div>

            <p className="text-[11px] text-zinc-400 leading-relaxed">
              Sube un archivo <span className="font-mono text-zinc-300">.csv</span> o{' '}
              <span className="font-mono text-zinc-300">.vcf</span> exportado manualmente de WhatsApp Business o tu libreta de contactos. Normalizamos y deduplicamos antes de enviar cada registro uno a uno.
            </p>

            <div className="flex flex-wrap items-center gap-2">
              <label className="cursor-pointer px-3 py-2 rounded-lg bg-zinc-900 hover:bg-zinc-800 border border-zinc-700 text-xs font-black uppercase text-amber-300 flex items-center gap-1.5">
                <FileUp size={13} />
                <span>Seleccionar CSV o VCF</span>
                <input
                  ref={fileInputRef}
                  type="file"
                  accept=".csv,.vcf,text/csv,text/vcard,text/x-vcard"
                  onChange={handleContactsFileChange}
                  className="hidden"
                />
              </label>

              {batchRows.length > 0 && (
                <button
                  type="button"
                  onClick={() => {
                    setBatchFileName('');
                    setBatchSummary(null);
                    setBatchRows([]);
                    setBatchProgress(null);
                  }}
                  disabled={submittingBatch}
                  className="px-2.5 py-2 rounded-lg bg-zinc-900 hover:bg-zinc-800 disabled:opacity-45 border border-zinc-700 text-[10px] font-black uppercase text-zinc-300"
                >
                  Limpiar archivo
                </button>
              )}
            </div>

            {batchSummary && (
              <div className="bg-black/70 border border-zinc-800 rounded-lg p-3 flex flex-col gap-2.5">
                <div className="flex flex-wrap items-center justify-between gap-2 text-[11px]">
                  <span className="font-bold text-zinc-200 truncate">{batchFileName}</span>
                  <div className="flex flex-wrap gap-2 font-mono text-[10px]">
                    <span className="text-emerald-400">{batchSummary.uniqueContacts.length} únicos</span>
                    <span className="text-amber-400">{batchSummary.duplicateCount} duplicados omitidos</span>
                    <span className="text-zinc-500">{batchSummary.invalidCount} inválidos</span>
                  </div>
                </div>

                {batchRows.length > 0 && (
                  <>
                    <div className="flex flex-col gap-1">
                      <label className="text-[10px] font-black uppercase text-zinc-400">
                        Motivo para todo el lote (reason)
                      </label>
                      <input
                        type="text"
                        value={batchReason}
                        onChange={(e) => setBatchReason(e.target.value)}
                        disabled={submittingBatch}
                        className="bg-zinc-950 border border-zinc-700 rounded px-2.5 py-1.5 text-xs text-white outline-none"
                      />
                    </div>

                    <div className="max-h-40 overflow-y-auto border border-zinc-800 rounded-lg divide-y divide-zinc-800/70">
                      {batchRows.map((row, idx) => (
                        <div
                          key={`${row.normalizedKey}-${idx}`}
                          className="px-2.5 py-1.5 text-[11px] flex items-center justify-between gap-2 bg-zinc-950/60"
                        >
                          <div className="min-w-0">
                            <span className="font-mono text-zinc-100">{row.normalizedKey}</span>
                            {row.displayName && (
                              <span className="text-zinc-400 ml-2 truncate">({row.displayName})</span>
                            )}
                          </div>
                          <span
                            className={`text-[10px] font-mono shrink-0 ${
                              row.status === 'added'
                                ? 'text-emerald-400'
                                : row.status === 'conflict'
                                  ? 'text-amber-400'
                                  : row.status === 'error'
                                    ? 'text-red-400'
                                    : row.status === 'sending'
                                      ? 'text-sky-400'
                                      : 'text-zinc-500'
                            }`}
                          >
                            {row.message || (row.status === 'sending' ? 'Enviando...' : 'Listo')}
                          </span>
                        </div>
                      ))}
                    </div>

                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[10px] font-mono text-zinc-400">
                        {batchProgress
                          ? `Progreso: ${batchProgress.done}/${batchProgress.total}`
                          : `${batchRows.length} listos para enviar`}
                      </span>
                      <button
                        type="button"
                        onClick={() => void handleSubmitBatchOneByOne()}
                        disabled={!backendConnected || submittingBatch || !batchReason.trim()}
                        className="px-3 py-1.5 rounded-lg bg-amber-500 hover:bg-amber-400 disabled:bg-zinc-900 disabled:text-zinc-500 text-black text-[11px] font-black uppercase tracking-wider"
                      >
                        {submittingBatch
                          ? 'Enviando uno a uno...'
                          : `Enviar ${batchRows.length} exclusiones`}
                      </button>
                    </div>
                  </>
                )}
              </div>
            )}
          </div>
        </div>

        {/* 3. Lista permanente de exclusiones (SIN botón de eliminar) */}
        <div className="bg-zinc-950 border border-zinc-800 rounded-xl p-4 flex flex-col gap-3">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-zinc-800 pb-2.5">
            <div className="flex items-center gap-2">
              <span className="text-xs font-black uppercase tracking-wider text-zinc-200">
                Lista permanente de exclusiones ({filteredSuppressions.length})
              </span>
              <span className="px-2 py-0.5 rounded bg-red-950/60 border border-red-700/50 text-[10px] font-mono text-red-300">
                SIN ELIMINACIÓN
              </span>
            </div>

            <div className="relative w-full sm:w-64">
              <Search size={13} className="absolute left-2.5 top-1/2 -translate-y-1/2 text-zinc-500" />
              <input
                type="text"
                value={listFilter}
                onChange={(e) => setListFilter(e.target.value)}
                placeholder="Filtrar número o motivo..."
                className="w-full bg-black border border-zinc-800 focus:border-zinc-600 rounded-lg pl-8 pr-3 py-1.5 text-xs text-white outline-none"
              />
            </div>
          </div>

          {listError && backendConnected && (
            <div className="rounded-lg border border-amber-700/50 bg-amber-950/30 px-3 py-2 text-xs text-amber-200">
              {listError}
            </div>
          )}

          {!backendConnected ? (
            <p className="text-xs text-zinc-500 py-3">
              Sin conexión a <span className="font-mono">/api/v1/suppressions</span>.
            </p>
          ) : loadingList ? (
            <p className="text-xs text-zinc-400 py-3">Cargando exclusiones...</p>
          ) : filteredSuppressions.length === 0 ? (
            <p className="text-xs text-zinc-500 py-3">
              No hay registros en la lista o no coinciden con el filtro.
            </p>
          ) : (
            <div className="max-h-64 overflow-y-auto border border-zinc-800/80 rounded-lg">
              <table className="w-full text-left border-collapse text-xs">
                <thead className="bg-zinc-900/90 text-[10px] font-mono uppercase text-zinc-400 sticky top-0">
                  <tr>
                    <th className="px-3 py-2 border-b border-zinc-800">Contacto / Ref</th>
                    <th className="px-3 py-2 border-b border-zinc-800">Motivo</th>
                    <th className="px-3 py-2 border-b border-zinc-800">Registrado</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-zinc-800/70">
                  {filteredSuppressions.map((item, idx) => (
                    <tr key={`${item.id ?? item.external_ref}-${idx}`} className="hover:bg-zinc-900/40">
                      <td className="px-3 py-2 font-mono text-zinc-100">{item.external_ref}</td>
                      <td className="px-3 py-2 text-zinc-300">{item.reason || '—'}</td>
                      <td className="px-3 py-2 text-zinc-400 font-mono text-[11px]">
                        {formatDateTime(item.created_at || item.updated_at)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </section>

      {/* OBJETIVO 4 — FLUJO ASISTIDO DE ALTAS MANUALES EN GRUPOS */}
      <section className="bg-black/60 border border-zinc-800 rounded-xl p-4 md:p-5 flex flex-col gap-4">
        <div className="border-b border-zinc-800 pb-3">
          <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-emerald-400 block">
            OBJETIVO 4 · ALTA MANUAL ASISTIDA EN WHATSAPP
          </span>
          <h3 className="text-base md:text-lg font-display font-extrabold uppercase text-white flex items-center gap-2 mt-0.5">
            <UserCheck size={18} className="text-emerald-400" /> Flujo de Altas en Grupos (Pre-verificación + Bienvenida)
          </h3>
          <p className="text-xs text-zinc-400 mt-0.5">
            Verifica primero en <span className="font-mono text-zinc-300">POST /api/v1/contacts/check-eligibility</span> que la persona no esté en <strong className="text-zinc-200">NO BEARDLY · WhatsApp</strong> antes de copiar la bienvenida correspondiente.
          </p>
        </div>

        {/* Honest operational disclaimer */}
        <div className="rounded-xl border border-amber-600/45 bg-amber-950/25 px-3.5 py-2.5 text-[11px] text-amber-100 flex items-start gap-2.5 leading-relaxed">
          <Info size={16} className="text-amber-400 shrink-0 mt-0.5" />
          <div>
            <strong>Flujo manual asistido (sin automatización activa):</strong> esta herramienta{' '}
            <strong>no envía mensajes por WhatsApp</strong>, <strong>no aplica etiquetas</strong> y{' '}
            <strong>no sincroniza listas automáticamente</strong>.{' '}
            <strong>No existe trigger persistente para nuevos miembros</strong> porque la conexión con WhatsApp Web / WhatsApp Business API aún no está implementada.
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {/* Left: Step 1 & 2 */}
          <form
            onSubmit={handleCheckEligibility}
            className="bg-zinc-950 border border-zinc-800 rounded-xl p-4 flex flex-col gap-3"
          >
            <div className="flex flex-col gap-1.5">
              <label className="text-[10px] font-black uppercase text-zinc-400">
                1. Elegir grupo destino
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {(['BEARDLY_GENERAL', 'MACHO_HOTEL'] as WhatsAppGroupVariantId[]).map((gid) => {
                  const g = WHATSAPP_GROUPS_DEFAULT[gid];
                  const active = targetGroup === gid;
                  return (
                    <button
                      key={gid}
                      type="button"
                      onClick={() => {
                        setTargetGroup(gid);
                        setCopiedWelcome(false);
                      }}
                      className={`text-left p-2.5 rounded-lg border transition-all ${
                        active
                          ? 'bg-emerald-950/40 border-emerald-500 text-white'
                          : 'bg-black border-zinc-800 text-zinc-400 hover:border-zinc-600 hover:text-zinc-200'
                      }`}
                    >
                      <span className="text-[10px] font-black uppercase block text-emerald-400">
                        {gid === 'BEARDLY_GENERAL' ? 'Grupo General' : 'Grupo Edición'}
                      </span>
                      <span className="text-xs font-bold block mt-0.5 truncate">{g.name}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              <div className="flex flex-col gap-1">
                <label className="text-[10px] font-black uppercase text-zinc-400">
                  2. Teléfono / referencia *
                </label>
                <input
                  type="text"
                  value={onboardingRef}
                  onChange={(e) => {
                    setOnboardingRef(e.target.value);
                    setCopiedWelcome(false);
                  }}
                  placeholder="987654321 o +51987654321"
                  disabled={!backendConnected || checkingEligibility}
                  className="bg-black border border-zinc-700 focus:border-emerald-500 rounded-lg px-3 py-2 text-xs text-white outline-none disabled:opacity-50"
                />
              </div>

              <div className="flex flex-col gap-1">
                <label className="text-[10px] font-black uppercase text-zinc-400">
                  Nombre (solo vista previa)
                </label>
                <input
                  type="text"
                  value={onboardingName}
                  onChange={(e) => setOnboardingName(e.target.value)}
                  placeholder="Opcional"
                  className="bg-black border border-zinc-700 focus:border-emerald-500 rounded-lg px-3 py-2 text-xs text-white outline-none"
                />
              </div>
            </div>

            <div className="flex flex-col gap-1">
              <label className="text-[10px] font-black uppercase text-zinc-400">
                Motivo / contexto de verificación (reason)
              </label>
              <input
                type="text"
                value={onboardingReason}
                onChange={(e) => setOnboardingReason(e.target.value)}
                placeholder="alta_grupo_whatsapp"
                disabled={!backendConnected || checkingEligibility}
                className="bg-black border border-zinc-700 focus:border-emerald-500 rounded-lg px-3 py-2 text-xs text-white outline-none disabled:opacity-50"
              />
              <span className="text-[10px] text-zinc-500">
                El backend normaliza móviles peruanos a <strong className="text-zinc-300">+51</strong> al evaluar elegibilidad.
              </span>
            </div>

            {eligibilityError && (
              <div className="rounded-lg border border-red-600/60 bg-red-950/40 px-3 py-2 text-xs text-red-200 flex items-center gap-2">
                <XCircle size={14} className="shrink-0" />
                <span>{eligibilityError}</span>
              </div>
            )}

            <button
              type="submit"
              disabled={!backendConnected || checkingEligibility}
              className="mt-auto px-3.5 py-2.5 rounded-lg bg-emerald-500 hover:bg-emerald-400 disabled:bg-zinc-900 disabled:text-zinc-500 text-slate-950 text-xs font-black uppercase tracking-wider transition-all flex items-center justify-center gap-1.5"
            >
              <ShieldCheck size={15} />
              {checkingEligibility
                ? 'Verificando elegibilidad...'
                : '3. Verificar elegibilidad antes de dar la bienvenida'}
            </button>
          </form>

          {/* Right: Eligibility Result + Gated Welcome Copy */}
          <div className="bg-zinc-950 border border-zinc-800 rounded-xl p-4 flex flex-col gap-3">
            <div className="flex items-center justify-between gap-2 border-b border-zinc-800 pb-2">
              <span className="text-xs font-black uppercase tracking-wider text-zinc-200">
                Resultado y Bienvenida ({WHATSAPP_GROUPS_DEFAULT[targetGroup].name})
              </span>
              {isEligibilityCurrent && eligibilityOutcome && (
                <span
                  className={`px-2 py-0.5 rounded text-[10px] font-mono font-bold ${
                    eligibilityOutcome.eligible
                      ? 'bg-emerald-950 text-emerald-300 border border-emerald-600/60'
                      : 'bg-red-950 text-red-300 border border-red-600/60'
                  }`}
                >
                  {eligibilityOutcome.eligible ? 'ELEGIBLE' : 'BLOQUEADO'}
                </span>
              )}
            </div>

            {!backendConnected ? (
              <div className="rounded-lg border border-zinc-800 bg-black/60 p-4 text-xs text-zinc-400">
                Requiere conexión con <span className="font-mono text-zinc-300">/api/v1/contacts/check-eligibility</span> para habilitar el mensaje de bienvenida.
              </div>
            ) : !isEligibilityCurrent || !eligibilityOutcome ? (
              <div className="rounded-lg border border-zinc-800 bg-black/60 p-4 text-xs text-zinc-400 leading-relaxed">
                Ingresa el teléfono, selecciona el grupo y pulsa{' '}
                <strong className="text-zinc-200">Verificar elegibilidad</strong>. La bienvenida permanece bloqueada hasta confirmar que el contacto no está excluido.
              </div>
            ) : !eligibilityOutcome.eligible ? (
              <div className="rounded-lg border border-red-600/70 bg-red-950/35 p-4 flex flex-col gap-1.5 text-xs text-red-200">
                <div className="font-black uppercase flex items-center gap-1.5 text-red-300">
                  <Ban size={15} /> No preparar bienvenida — contacto excluido
                </div>
                <p>
                  Referencia evaluada:{' '}
                  <span className="font-mono text-white">
                    {eligibilityOutcome.normalizedRef || eligibilityOutcome.checkedRef}
                  </span>
                </p>
                <p>{eligibilityOutcome.detailMessage}</p>
              </div>
            ) : (
              <div className="flex flex-col gap-3">
                <div className="rounded-lg border border-emerald-600/50 bg-emerald-950/30 px-3 py-2 text-xs text-emerald-200 flex items-center justify-between gap-2">
                  <span>
                    Elegible:{' '}
                    <strong className="font-mono text-white">
                      {eligibilityOutcome.normalizedRef || eligibilityOutcome.checkedRef}
                    </strong>
                  </span>
                  <span className="text-[10px] font-mono text-emerald-400">
                    {eligibilityOutcome.checkedAt}
                  </span>
                </div>

                {onboardingName.trim() && (
                  <label className="flex items-center gap-2 text-xs text-zinc-300 cursor-pointer select-none">
                    <input
                      type="checkbox"
                      checked={prependNameGreeting}
                      onChange={(e) => setPrependNameGreeting(e.target.checked)}
                      className="accent-emerald-500"
                    />
                    <span>Anteponer saludo con nombre ({onboardingName.trim()})</span>
                  </label>
                )}

                <pre className="bg-black/80 border border-zinc-800 rounded-lg p-3 text-xs text-zinc-200 font-sans whitespace-pre-wrap leading-relaxed select-all">
                  {finalWelcomeText}
                </pre>

                <button
                  type="button"
                  onClick={handleCopyWelcome}
                  className="px-3.5 py-2 rounded-lg bg-emerald-500 hover:bg-emerald-400 text-slate-950 text-xs font-black uppercase tracking-wider flex items-center justify-center gap-1.5"
                >
                  <Copy size={14} />
                  {copiedWelcome ? '¡Bienvenida copiada!' : 'Copiar bienvenida para pegar manualmente'}
                </button>
              </div>
            )}
          </div>
        </div>
      </section>
    </div>
  );
};

export default WhatsAppSuppressionsPanel;
