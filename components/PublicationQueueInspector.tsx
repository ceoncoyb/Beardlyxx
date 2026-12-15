import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  AlertTriangle,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Clock,
  FileSearch,
  RefreshCw,
  ShieldAlert,
  XCircle,
} from 'lucide-react';

export interface PublicationAuditEntry {
  id?: string | number;
  actor?: string;
  action?: string;
  resource_type?: string;
  resource_id?: string;
  detail?: Record<string, unknown> | string | null;
  decision?: string;
  reason?: string;
  evidence?: string;
  external_post_id?: string | null;
  extraDetail?: Record<string, unknown> | string | null;
  from_status?: string;
  to_status?: string;
  status?: string;
  created_at?: string;
  timestamp?: string;
  [key: string]: unknown;
}

export interface PublicationJobRecord {
  id?: string;
  uuid: string;
  status: string;
  provider?: string;
  channel?: string;
  action?: string;
  target?: string;
  campaign_id?: string;
  attempt_count?: number;
  max_attempts?: number;
  lease_owner?: string | null;
  lease_expires_at?: string | null;
  external_post_id?: string | null;
  scheduled_at?: string | null;
  created_at?: string | null;
  updated_at?: string | null;
  reconciled_at?: string | null;
  error_message?: string | null;
  last_error?: string | null;
  error?: string | null;
  payload?: Record<string, unknown> | null;
  metadata?: Record<string, unknown> | null;
  audit_events?: PublicationAuditEntry[];
  audit?: PublicationAuditEntry[];
  audits?: PublicationAuditEntry[];
  audit_log?: PublicationAuditEntry[];
  audit_logs?: PublicationAuditEntry[];
  audit_trail?: PublicationAuditEntry[];
  history?: PublicationAuditEntry[];
  events?: PublicationAuditEntry[];
  [key: string]: unknown;
}

interface PublicationQueueInspectorProps {
  backendConnected: boolean;
  onRefreshReadiness: () => Promise<boolean> | boolean;
}

interface JsonParseResult {
  ok: boolean;
  status: number;
  data?: unknown;
  message: string;
  isConnectionError: boolean;
}

const STATUS_OPTIONS = [
  { value: '', label: 'Todos los estados' },
  { value: 'needs_reconciliation', label: 'needs_reconciliation' },
  { value: 'queued', label: 'queued' },
  { value: 'claimed', label: 'claimed' },
  { value: 'dispatching', label: 'dispatching' },
  { value: 'succeeded', label: 'succeeded' },
  { value: 'retryable', label: 'retryable' },
  { value: 'failed', label: 'failed' },
  { value: 'cancelled', label: 'cancelled' },
];

const PROVIDER_SUGGESTIONS = ['x', 'instagram', 'theblowers', 'whatsapp'];

const extractErrorMessage = (payload: unknown, fallback: string): string => {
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
  return fallback;
};

const safeFetchJson = async (input: string, init?: RequestInit): Promise<JsonParseResult> => {
  try {
    const res = await fetch(input, {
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
        message: extractErrorMessage(parsed, `Error HTTP ${res.status}`),
        isConnectionError: res.status >= 502 && res.status <= 504,
      };
    }

    return { ok: true, status: res.status, data: parsed, message: '', isConnectionError: false };
  } catch {
    return {
      ok: false,
      status: 0,
      message: 'Sin conexión con /api/v1.',
      isConnectionError: true,
    };
  }
};

const getJobUuid = (job: Record<string, unknown>): string => {
  if (typeof job.id === 'string' && job.id) return job.id;
  if (typeof job.uuid === 'string' && job.uuid) return job.uuid;
  if (typeof job.job_id === 'string' && job.job_id) return job.job_id;
  return String(job.id ?? '');
};

const normalizeJobsList = (data: unknown): {
  items: PublicationJobRecord[];
  total: number | null;
  hasMore: boolean | null;
} => {
  if (Array.isArray(data)) {
    const items = data
      .filter((item): item is Record<string, unknown> => Boolean(item && typeof item === 'object'))
      .map((item) => ({ ...item, uuid: getJobUuid(item), status: String(item.status ?? 'unknown') }));
    return { items, total: items.length, hasMore: null };
  }

  if (!data || typeof data !== 'object') {
    return { items: [], total: null, hasMore: null };
  }

  const obj = data as Record<string, unknown>;
  const rawList =
    (Array.isArray(obj.items) && obj.items) ||
    (Array.isArray(obj.jobs) && obj.jobs) ||
    (Array.isArray(obj.results) && obj.results) ||
    (Array.isArray(obj.data) && obj.data) ||
    [];

  const items = rawList
    .filter((item): item is Record<string, unknown> => Boolean(item && typeof item === 'object'))
    .map((item) => ({ ...item, uuid: getJobUuid(item), status: String(item.status ?? 'unknown') }));

  const totalCandidate =
    typeof obj.total === 'number'
      ? obj.total
      : typeof obj.total_count === 'number'
        ? obj.total_count
        : typeof obj.count === 'number'
          ? obj.count
          : obj.pagination && typeof obj.pagination === 'object' && typeof (obj.pagination as Record<string, unknown>).total === 'number'
            ? ((obj.pagination as Record<string, unknown>).total as number)
            : null;

  const hasMoreCandidate =
    typeof obj.has_more === 'boolean'
      ? obj.has_more
      : typeof obj.has_next === 'boolean'
        ? obj.has_next
        : typeof obj.offset === 'number' && typeof totalCandidate === 'number'
          ? obj.offset + items.length < totalCandidate
          : obj.next !== undefined
            ? Boolean(obj.next)
            : null;

  return { items, total: totalCandidate, hasMore: hasMoreCandidate };
};

const normalizeAuditEvent = (raw: Record<string, unknown>): PublicationAuditEntry => {
  let detailObj: Record<string, unknown> | null = null;
  let extraDetail: Record<string, unknown> | string | null = null;

  if (raw.detail && typeof raw.detail === 'object' && !Array.isArray(raw.detail)) {
    detailObj = raw.detail as Record<string, unknown>;
  } else if (typeof raw.detail === 'string' && raw.detail.trim()) {
    try {
      const parsed = JSON.parse(raw.detail);
      if (parsed && typeof parsed === 'object' && !Array.isArray(parsed)) {
        detailObj = parsed as Record<string, unknown>;
      } else {
        extraDetail = raw.detail;
      }
    } catch {
      extraDetail = raw.detail;
    }
  } else if (raw.detail !== undefined && raw.detail !== null) {
    extraDetail = JSON.stringify(raw.detail);
  }

  const decision =
    typeof detailObj?.decision === 'string'
      ? detailObj.decision
      : typeof raw.decision === 'string'
        ? raw.decision
        : undefined;
  const reason =
    typeof detailObj?.reason === 'string'
      ? detailObj.reason
      : typeof raw.reason === 'string'
        ? raw.reason
        : undefined;
  const evidence =
    typeof detailObj?.evidence === 'string'
      ? detailObj.evidence
      : typeof raw.evidence === 'string'
        ? raw.evidence
        : undefined;
  const externalPostId =
    detailObj && detailObj.external_post_id !== undefined
      ? (detailObj.external_post_id as string | null)
      : (raw.external_post_id as string | null | undefined);

  if (detailObj) {
    const rest: Record<string, unknown> = {};
    for (const [k, v] of Object.entries(detailObj)) {
      if (k !== 'decision' && k !== 'reason' && k !== 'evidence' && k !== 'external_post_id') {
        rest[k] = v;
      }
    }
    if (Object.keys(rest).length > 0) {
      extraDetail = rest;
    }
  }

  return {
    ...raw,
    id: raw.id as string | number | undefined,
    actor: typeof raw.actor === 'string' ? raw.actor : undefined,
    action: typeof raw.action === 'string' ? raw.action : undefined,
    resource_type: typeof raw.resource_type === 'string' ? raw.resource_type : undefined,
    resource_id: typeof raw.resource_id === 'string' ? raw.resource_id : undefined,
    detail: (detailObj ?? (raw.detail as string | null | undefined)) ?? null,
    decision,
    reason,
    evidence,
    external_post_id: externalPostId ?? null,
    extraDetail,
    created_at: typeof raw.created_at === 'string' ? raw.created_at : undefined,
    timestamp: typeof raw.timestamp === 'string' ? raw.timestamp : undefined,
  };
};

const normalizeJobDetail = (data: unknown): {
  job: PublicationJobRecord | null;
  audits: PublicationAuditEntry[];
} => {
  if (!data || typeof data !== 'object') {
    return { job: null, audits: [] };
  }
  const root = data as Record<string, unknown>;
  const candidate =
    root.job && typeof root.job === 'object'
      ? (root.job as Record<string, unknown>)
      : root.data && typeof root.data === 'object' && !Array.isArray(root.data)
        ? (root.data as Record<string, unknown>)
        : root;

  const job: PublicationJobRecord = {
    ...candidate,
    uuid: getJobUuid(candidate),
    status: String(candidate.status ?? 'unknown'),
  };

  const auditSources = [
    root.audit_events,
    root.audit,
    root.audits,
    root.audit_log,
    root.audit_logs,
    root.audit_trail,
    root.history,
    root.events,
    root.reconciliations,
    candidate.audit_events,
    candidate.audit,
    candidate.audits,
    candidate.audit_log,
    candidate.audit_logs,
    candidate.audit_trail,
    candidate.history,
    candidate.events,
    candidate.reconciliations,
  ];

  const foundAudit = auditSources.find((src) => Array.isArray(src)) as unknown[] | undefined;
  const audits = (foundAudit || [])
    .filter((entry): entry is Record<string, unknown> => Boolean(entry && typeof entry === 'object'))
    .map(normalizeAuditEvent);

  return { job, audits };
};

const formatDateTime = (value?: string | null): string => {
  if (!value) return '—';
  const d = new Date(value);
  if (Number.isNaN(d.getTime())) return value;
  return d.toLocaleString('es-PE');
};

const getStatusBadgeClass = (status: string): string => {
  switch (status) {
    case 'needs_reconciliation':
      return 'bg-amber-950/70 text-amber-300 border-amber-500/60';
    case 'succeeded':
      return 'bg-emerald-950/70 text-emerald-300 border-emerald-500/60';
    case 'failed':
      return 'bg-red-950/70 text-red-300 border-red-500/60';
    case 'claimed':
    case 'dispatching':
      return 'bg-sky-950/70 text-sky-300 border-sky-500/60';
    case 'retryable':
      return 'bg-purple-950/70 text-purple-300 border-purple-500/60';
    default:
      return 'bg-zinc-900 text-zinc-300 border-zinc-700';
  }
};

const PublicationQueueInspector: React.FC<PublicationQueueInspectorProps> = ({
  backendConnected,
  onRefreshReadiness,
}) => {
  const [statusFilter, setStatusFilter] = useState<string>('');
  const [providerFilter, setProviderFilter] = useState<string>('');
  const [page, setPage] = useState<number>(1);
  const [limit, setLimit] = useState<number>(20);

  const [jobs, setJobs] = useState<PublicationJobRecord[]>([]);
  const [totalJobs, setTotalJobs] = useState<number | null>(null);
  const [hasMoreJobs, setHasMoreJobs] = useState<boolean | null>(null);
  const [loadingList, setLoadingList] = useState<boolean>(false);
  const [listError, setListError] = useState<string | null>(null);

  const [selectedUuid, setSelectedUuid] = useState<string | null>(null);
  const [jobDetail, setJobDetail] = useState<PublicationJobRecord | null>(null);
  const [auditEntries, setAuditEntries] = useState<PublicationAuditEntry[]>([]);
  const [loadingDetail, setLoadingDetail] = useState<boolean>(false);
  const [detailError, setDetailError] = useState<string | null>(null);

  // Reconciliation form state (human review only)
  const [actor, setActor] = useState<string>('');
  const [reason, setReason] = useState<string>('');
  const [evidence, setEvidence] = useState<string>('');
  const [externalPostId, setExternalPostId] = useState<string>('');
  const [formError, setFormError] = useState<string | null>(null);
  const [formSuccess, setFormSuccess] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const submitLockRef = useRef<boolean>(false);

  const fetchJobs = useCallback(async () => {
    setLoadingList(true);
    setListError(null);

    const params = new URLSearchParams();
    if (statusFilter.trim()) params.set('status', statusFilter.trim());
    if (providerFilter.trim()) params.set('provider', providerFilter.trim());
    params.set('limit', String(limit));
    params.set('offset', String((page - 1) * limit));

    const result = await safeFetchJson(`/api/v1/publication-jobs?${params.toString()}`);

    if (!result.ok) {
      setJobs([]);
      setTotalJobs(null);
      setHasMoreJobs(null);
      if (result.status === 404) {
        setListError('Endpoint /api/v1/publication-jobs no encontrado (404).');
      } else {
        setListError(result.message);
      }
      if (result.isConnectionError) {
        await onRefreshReadiness();
      }
      setLoadingList(false);
      return;
    }

    const normalized = normalizeJobsList(result.data);
    setJobs(normalized.items);
    setTotalJobs(normalized.total);
    setHasMoreJobs(normalized.hasMore);
    setLoadingList(false);
  }, [statusFilter, providerFilter, page, limit, onRefreshReadiness]);

  const fetchJobDetail = useCallback(
    async (uuid: string) => {
      if (!uuid) return;
      setSelectedUuid(uuid);
      setLoadingDetail(true);
      setDetailError(null);

      const result = await safeFetchJson(`/api/v1/publication-jobs/${encodeURIComponent(uuid)}`);
      if (!result.ok) {
        setJobDetail(null);
        setAuditEntries([]);
        if (result.status === 404) {
          setDetailError(`Job ${uuid} no encontrado (404).`);
        } else {
          setDetailError(result.message);
        }
        if (result.isConnectionError) {
          await onRefreshReadiness();
        }
        setLoadingDetail(false);
        return;
      }

      const normalized = normalizeJobDetail(result.data);
      setJobDetail(normalized.job);
      setAuditEntries(normalized.audits);
      setLoadingDetail(false);
    },
    [onRefreshReadiness]
  );

  useEffect(() => {
    void fetchJobs();
  }, [fetchJobs]);

  const handleSelectJob = (uuid: string) => {
    setFormError(null);
    setFormSuccess(null);
    setExternalPostId('');
    void fetchJobDetail(uuid);
  };

  const handleReconcile = async (decision: 'confirmed_succeeded' | 'confirmed_not_sent') => {
    if (submitLockRef.current || isSubmitting || !jobDetail?.uuid) return;

    setFormError(null);
    setFormSuccess(null);

    const trimmedActor = actor.trim();
    const trimmedReason = reason.trim();
    const trimmedEvidence = evidence.trim();
    const trimmedExternalPostId = externalPostId.trim();

    if (jobDetail.status !== 'needs_reconciliation') {
      setFormError('Solo se puede reconciliar un job en estado needs_reconciliation.');
      return;
    }

    if (!trimmedActor) {
      setFormError('El campo actor (etiqueta de auditoría declarada) es obligatorio.');
      return;
    }
    if (!trimmedReason) {
      setFormError('El campo reason (motivo) es obligatorio.');
      return;
    }
    if (!trimmedEvidence) {
      setFormError('El campo evidence (evidencia) es obligatorio.');
      return;
    }
    if (decision === 'confirmed_succeeded' && !trimmedExternalPostId) {
      setFormError('El campo external_post_id es obligatorio para Confirmar publicado (confirmed_succeeded).');
      return;
    }

    const actionLabel =
      decision === 'confirmed_succeeded'
        ? 'Confirmar publicado (confirmed_succeeded)'
        : 'Confirmar no enviado (confirmed_not_sent → failed terminal)';

    const confirmText =
      decision === 'confirmed_succeeded'
        ? `¿Confirmar reconciliación manual?\n\nAcción: ${actionLabel}\nJob UUID: ${jobDetail.uuid}\nActor declarado: ${trimmedActor}\nExternal Post ID: ${trimmedExternalPostId}\n\nEsta acción solo registra la decisión humana y NO ejecuta publicación, reintento ni llamada al proveedor.`
        : `¿Confirmar reconciliación manual?\n\nAcción: ${actionLabel}\nJob UUID: ${jobDetail.uuid}\nActor declarado: ${trimmedActor}\n\nEl job quedará en estado failed terminal y NO se reintentará, reencolará ni llamará al proveedor.`;

    if (!window.confirm(confirmText)) {
      return;
    }

    submitLockRef.current = true;
    setIsSubmitting(true);

    const bodyPayload: Record<string, string> = {
      decision,
      actor: trimmedActor,
      reason: trimmedReason,
      evidence: trimmedEvidence,
    };
    if (decision === 'confirmed_succeeded') {
      bodyPayload.external_post_id = trimmedExternalPostId;
    }

    const result = await safeFetchJson(
      `/api/v1/publication-jobs/${encodeURIComponent(jobDetail.uuid)}/reconcile`,
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(bodyPayload),
      }
    );

    submitLockRef.current = false;
    setIsSubmitting(false);

    if (!result.ok) {
      if (result.status === 409) {
        setFormError(`Conflicto (409): ${result.message}. Refresca el detalle para ver el estado actual.`);
      } else if (result.status === 422) {
        setFormError(`Validación rechazada (422): ${result.message}`);
      } else if (result.status === 404) {
        setFormError(`No encontrado (404): ${result.message}`);
      } else {
        setFormError(result.message);
      }
      if (result.isConnectionError) {
        await onRefreshReadiness();
      }
      return;
    }

    setReason('');
    setEvidence('');
    setExternalPostId('');
    setFormSuccess(
      decision === 'confirmed_succeeded'
        ? 'Reconciliación registrada: Confirmar publicado (confirmed_succeeded).'
        : 'Reconciliación registrada: Confirmar no enviado (confirmed_not_sent · failed terminal).'
    );

    await Promise.all([fetchJobDetail(jobDetail.uuid), fetchJobs()]);
  };

  const canGoPrev = page > 1;
  const canGoNext =
    hasMoreJobs !== null
      ? hasMoreJobs
      : totalJobs !== null
        ? page * limit < totalJobs
        : jobs.length >= limit;

  return (
    <div className="flex flex-col gap-5">
      {/* Filters & Toolbar */}
      <div className="bg-black/60 border border-zinc-800 rounded-xl p-4 flex flex-col gap-3">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 border-b border-zinc-800 pb-3">
          <div>
            <h3 className="text-xs font-black uppercase tracking-widest text-zinc-200 flex items-center gap-2">
              <FileSearch size={15} className="text-amber-400" /> Inspector de Cola de Publicaciones (`/api/v1/publication-jobs`)
            </h3>
            <p className="text-[11px] text-zinc-400 mt-0.5">
              Consulta en tiempo real por estado/proveedor, auditoría de jobs y reconciliación humana sin reencolado automático.
            </p>
          </div>
          <button
            type="button"
            onClick={() => void fetchJobs()}
            disabled={loadingList}
            className="self-start md:self-auto px-3 py-1.5 rounded-lg bg-zinc-900 hover:bg-zinc-800 disabled:opacity-50 border border-zinc-700 text-[11px] font-black uppercase text-zinc-200 flex items-center gap-1.5"
          >
            <RefreshCw size={12} className={loadingList ? 'animate-spin' : ''} />
            {loadingList ? 'Consultando...' : 'Actualizar lista'}
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          <label className="flex flex-col gap-1 text-[10px]">
            <span className="font-mono font-bold uppercase text-zinc-400">Filtro status</span>
            <select
              value={statusFilter}
              onChange={(e) => {
                setStatusFilter(e.target.value);
                setPage(1);
              }}
              className="bg-zinc-950 border border-zinc-700 rounded-lg px-3 py-2 text-xs text-white outline-none focus:border-amber-500"
            >
              {STATUS_OPTIONS.map((opt) => (
                <option key={opt.value || 'ALL'} value={opt.value} className="bg-zinc-950">
                  {opt.label}
                </option>
              ))}
            </select>
          </label>

          <label className="flex flex-col gap-1 text-[10px]">
            <span className="font-mono font-bold uppercase text-zinc-400">Filtro provider</span>
            <input
              type="text"
              list="growth-ops-providers"
              value={providerFilter}
              onChange={(e) => {
                setProviderFilter(e.target.value);
                setPage(1);
              }}
              placeholder="Todos (ej. x, instagram, theblowers)"
              className="bg-zinc-950 border border-zinc-700 rounded-lg px-3 py-2 text-xs text-white outline-none focus:border-amber-500"
            />
            <datalist id="growth-ops-providers">
              {PROVIDER_SUGGESTIONS.map((p) => (
                <option key={p} value={p} />
              ))}
            </datalist>
          </label>

          <label className="flex flex-col gap-1 text-[10px]">
            <span className="font-mono font-bold uppercase text-zinc-400">Tamaño de página</span>
            <select
              value={limit}
              onChange={(e) => {
                setLimit(Number(e.target.value) || 20);
                setPage(1);
              }}
              className="bg-zinc-950 border border-zinc-700 rounded-lg px-3 py-2 text-xs text-white outline-none focus:border-amber-500 tabular-nums"
            >
              <option value={10}>10 por página</option>
              <option value={20}>20 por página</option>
              <option value={50}>50 por página</option>
            </select>
          </label>

          <div className="flex items-end gap-2">
            <button
              type="button"
              onClick={() => {
                setStatusFilter('');
                setProviderFilter('');
                setPage(1);
              }}
              className="w-full px-3 py-2 rounded-lg bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 text-[11px] font-black uppercase text-zinc-300"
            >
              Limpiar filtros
            </button>
          </div>
        </div>
      </div>

      {/* Split Workspace: Queue Table (left) + Detail & Reconciliation (right) */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-5">
        {/* Queue List */}
        <section className="xl:col-span-6 bg-black/60 border border-zinc-800 rounded-xl p-4 flex flex-col gap-3">
          <div className="flex items-center justify-between border-b border-zinc-800 pb-2.5">
            <span className="text-[11px] font-black uppercase tracking-wider text-zinc-300">
              Jobs de Publicación {totalJobs !== null ? `(${totalJobs})` : ''}
            </span>
            <span className="text-[10px] font-mono text-zinc-500 tabular-nums">
              Página {page}
            </span>
          </div>

          {listError ? (
            <div className="bg-red-950/20 border border-red-900/50 rounded-xl p-4 text-xs text-red-200 flex items-start gap-2.5">
              <AlertTriangle size={16} className="text-red-400 shrink-0 mt-0.5" />
              <div>
                <strong className="block uppercase text-[11px]">
                  {backendConnected ? 'Error al consultar la cola' : 'SIN CONEXIÓN con el backend'}
                </strong>
                <p className="text-red-200/80 mt-1">{listError}</p>
              </div>
            </div>
          ) : loadingList ? (
            <div className="py-10 text-center text-xs text-zinc-400 font-mono">
              Cargando jobs desde /api/v1/publication-jobs...
            </div>
          ) : jobs.length === 0 ? (
            <div className="bg-zinc-950/70 border border-dashed border-zinc-800 rounded-xl p-6 text-center text-xs text-zinc-400">
              No se encontraron jobs para los filtros seleccionados.
            </div>
          ) : (
            <div className="flex flex-col gap-2">
              {jobs.map((job) => {
                const isSelected = selectedUuid === job.uuid;
                return (
                  <button
                    type="button"
                    key={job.uuid}
                    onClick={() => handleSelectJob(job.uuid)}
                    className={`text-left rounded-xl p-3 border transition-all flex flex-col gap-1.5 ${
                      isSelected
                        ? 'bg-red-600/10 border-red-500/70'
                        : 'bg-zinc-950/80 hover:bg-zinc-900 border-zinc-800'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2 flex-wrap">
                      <span className="font-mono text-[11px] font-bold text-white truncate">
                        {job.uuid}
                      </span>
                      <span
                        className={`px-2 py-0.5 rounded-full text-[10px] font-mono font-bold border ${getStatusBadgeClass(
                          job.status
                        )}`}
                      >
                        {job.status}
                      </span>
                    </div>
                    <div className="flex flex-wrap items-center gap-3 text-[10px] text-zinc-400 font-mono">
                      <span>provider: {job.provider || '—'}</span>
                      <span>
                        intentos: {job.attempt_count ?? '—'}
                        {job.max_attempts !== undefined ? ` / ${job.max_attempts}` : ''}
                      </span>
                      {job.lease_owner && <span>lease: {job.lease_owner}</span>}
                      <span>actualizado: {formatDateTime(job.updated_at || job.created_at)}</span>
                    </div>
                  </button>
                );
              })}
            </div>
          )}

          {/* Pagination */}
          <div className="flex items-center justify-between border-t border-zinc-800 pt-3 mt-auto">
            <button
              type="button"
              onClick={() => setPage((p) => Math.max(1, p - 1))}
              disabled={!canGoPrev || loadingList}
              className="px-3 py-1.5 rounded-lg bg-zinc-900 hover:bg-zinc-800 disabled:opacity-40 border border-zinc-700 text-[10px] font-black uppercase text-zinc-200 flex items-center gap-1"
            >
              <ChevronLeft size={13} /> Anterior
            </button>
            <span className="text-[10px] font-mono text-zinc-400 tabular-nums">
              Página {page}
              {totalJobs !== null ? ` · Total ${totalJobs}` : ''}
            </span>
            <button
              type="button"
              onClick={() => setPage((p) => p + 1)}
              disabled={!canGoNext || loadingList}
              className="px-3 py-1.5 rounded-lg bg-zinc-900 hover:bg-zinc-800 disabled:opacity-40 border border-zinc-700 text-[10px] font-black uppercase text-zinc-200 flex items-center gap-1"
            >
              Siguiente <ChevronRight size={13} />
            </button>
          </div>
        </section>

        {/* Job Detail, Audit History & Reconciliation */}
        <section className="xl:col-span-6 bg-black/60 border border-zinc-800 rounded-xl p-4 flex flex-col gap-4">
          <div className="flex items-center justify-between border-b border-zinc-800 pb-2.5">
            <span className="text-[11px] font-black uppercase tracking-wider text-zinc-300">
              Detalle del Job y Auditoría
            </span>
            {selectedUuid && (
              <button
                type="button"
                onClick={() => void fetchJobDetail(selectedUuid)}
                disabled={loadingDetail}
                className="text-[10px] font-black uppercase text-amber-400 hover:underline flex items-center gap-1"
              >
                <RefreshCw size={11} className={loadingDetail ? 'animate-spin' : ''} /> Refrescar detalle
              </button>
            )}
          </div>

          {!selectedUuid ? (
            <div className="bg-zinc-950/70 border border-dashed border-zinc-800 rounded-xl p-8 text-center text-xs text-zinc-400">
              Selecciona un job de la lista para inspeccionar su detalle, trazabilidad de auditoría y acciones disponibles.
            </div>
          ) : loadingDetail ? (
            <div className="py-10 text-center text-xs text-zinc-400 font-mono">
              Cargando detalle /api/v1/publication-jobs/{selectedUuid}...
            </div>
          ) : detailError ? (
            <div className="bg-red-950/20 border border-red-900/50 rounded-xl p-4 text-xs text-red-200">
              {detailError}
            </div>
          ) : jobDetail ? (
            <>
              {/* Job Summary Grid */}
              <div className="bg-zinc-950 border border-zinc-800 rounded-xl p-3.5 flex flex-col gap-3">
                <div className="flex items-start justify-between gap-2 flex-wrap border-b border-zinc-800 pb-2.5">
                  <div className="min-w-0">
                    <span className="text-[10px] font-mono uppercase text-zinc-500 block">UUID</span>
                    <span className="text-xs font-mono font-bold text-white break-all">
                      {jobDetail.uuid}
                    </span>
                  </div>
                  <span
                    className={`px-2.5 py-1 rounded-full text-[10px] font-mono font-bold border ${getStatusBadgeClass(
                      jobDetail.status
                    )}`}
                  >
                    {jobDetail.status}
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-2.5 text-[11px]">
                  <div>
                    <span className="text-[10px] font-mono uppercase text-zinc-500 block">Provider</span>
                    <span className="font-mono text-zinc-200">{jobDetail.provider || '—'}</span>
                  </div>
                  <div>
                    <span className="text-[10px] font-mono uppercase text-zinc-500 block">External Post ID</span>
                    <span className="font-mono text-zinc-200 break-all">
                      {jobDetail.external_post_id || '—'}
                    </span>
                  </div>
                  <div>
                    <span className="text-[10px] font-mono uppercase text-zinc-500 block">Intentos</span>
                    <span className="font-mono text-zinc-300 tabular-nums">
                      {jobDetail.attempt_count ?? '—'}
                      {jobDetail.max_attempts !== undefined ? ` / ${jobDetail.max_attempts}` : ''}
                    </span>
                  </div>
                  <div>
                    <span className="text-[10px] font-mono uppercase text-zinc-500 block">Lease</span>
                    <span className="font-mono text-zinc-300 break-all">
                      {jobDetail.lease_owner
                        ? `${jobDetail.lease_owner} (exp: ${formatDateTime(jobDetail.lease_expires_at)})`
                        : '—'}
                    </span>
                  </div>
                  <div>
                    <span className="text-[10px] font-mono uppercase text-zinc-500 block">Creado</span>
                    <span className="font-mono text-zinc-300 tabular-nums">
                      {formatDateTime(jobDetail.created_at)}
                    </span>
                  </div>
                  <div>
                    <span className="text-[10px] font-mono uppercase text-zinc-500 block">Actualizado</span>
                    <span className="font-mono text-zinc-300 tabular-nums">
                      {formatDateTime(jobDetail.updated_at)}
                    </span>
                  </div>
                </div>

                {(jobDetail.error_message || jobDetail.last_error || jobDetail.error) && (
                  <div className="bg-red-950/25 border border-red-900/60 rounded-lg p-2.5 text-[11px] text-red-200">
                    <span className="font-mono text-[10px] uppercase text-red-400 block">Último error registrado</span>
                    {String(jobDetail.error_message || jobDetail.last_error || jobDetail.error)}
                  </div>
                )}
              </div>

              {/* Human Reconciliation Workflow (ONLY when needs_reconciliation) */}
              {jobDetail.status === 'needs_reconciliation' && (
                <div className="bg-amber-950/15 border border-amber-500/50 rounded-xl p-4 flex flex-col gap-4">
                  <div className="flex items-start gap-2 border-b border-amber-500/30 pb-3">
                    <ShieldAlert size={18} className="text-amber-400 shrink-0 mt-0.5" />
                    <div>
                      <h4 className="text-xs font-black uppercase tracking-wider text-amber-300">
                        Reconciliación Humana Requerida (`needs_reconciliation`)
                      </h4>
                      <p className="text-[11px] text-amber-100/80 mt-1 leading-relaxed">
                        Esta decisión registra únicamente el cierre manual en auditoría: <strong>no ejecuta publicación, reintento, reencolado ni llamadas al proveedor</strong>.
                      </p>
                    </div>
                  </div>

                  {formError && (
                    <div className="bg-red-950/50 border border-red-500/60 rounded-lg p-3 text-xs text-red-200">
                      {formError}
                    </div>
                  )}

                  {formSuccess && (
                    <div className="bg-emerald-950/50 border border-emerald-500/60 rounded-lg p-3 text-xs text-emerald-200 flex items-center gap-2">
                      <CheckCircle2 size={15} className="text-emerald-400 shrink-0" />
                      <span>{formSuccess}</span>
                    </div>
                  )}

                  {/* Common Mandatory Fields */}
                  <div className="flex flex-col gap-3">
                    <label className="flex flex-col gap-1 text-[11px]">
                      <span className="font-black uppercase text-zinc-200">
                        Actor (etiqueta de auditoría) *
                      </span>
                      <input
                        type="text"
                        value={actor}
                        onChange={(e) => setActor(e.target.value)}
                        disabled={isSubmitting}
                        placeholder="Ej. operador_turno_noche"
                        className="bg-zinc-950 border border-zinc-700 rounded-lg px-3 py-2 text-xs text-white outline-none focus:border-amber-400"
                      />
                      <span className="text-[10px] text-amber-300/90">
                        Aviso: el actor es una etiqueta declarada manualmente para auditoría, no una identidad verificada por sí sola.
                      </span>
                    </label>

                    <label className="flex flex-col gap-1 text-[11px]">
                      <span className="font-black uppercase text-zinc-200">
                        Motivo (reason) *
                      </span>
                      <textarea
                        rows={2}
                        value={reason}
                        onChange={(e) => setReason(e.target.value)}
                        disabled={isSubmitting}
                        placeholder="Describe por qué se confirma o descarta el envío tras verificar al proveedor..."
                        className="bg-zinc-950 border border-zinc-700 rounded-lg px-3 py-2 text-xs text-white outline-none focus:border-amber-400"
                      />
                    </label>

                    <label className="flex flex-col gap-1 text-[11px]">
                      <span className="font-black uppercase text-zinc-200">
                        Evidencia (evidence) *
                      </span>
                      <textarea
                        rows={2}
                        value={evidence}
                        onChange={(e) => setEvidence(e.target.value)}
                        disabled={isSubmitting}
                        placeholder="URL verificada, marca temporal o referencia de revisión en la plataforma..."
                        className="bg-zinc-950 border border-zinc-700 rounded-lg px-3 py-2 text-xs text-white outline-none focus:border-amber-400"
                      />
                    </label>
                  </div>

                  {/* Two Separated Human Actions */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pt-1">
                    {/* Action 1: confirmed_succeeded (includes external_post_id) */}
                    <div className="bg-zinc-950 border border-emerald-700/60 rounded-xl p-3 flex flex-col justify-between gap-3">
                      <div className="flex flex-col gap-2">
                        <span className="text-[10px] font-mono font-bold uppercase text-emerald-400">
                          Decisión: confirmed_succeeded
                        </span>
                        <label className="flex flex-col gap-1 text-[11px]">
                          <span className="font-bold text-zinc-200">
                            external_post_id * (solo si publicado)
                          </span>
                          <input
                            type="text"
                            value={externalPostId}
                            onChange={(e) => setExternalPostId(e.target.value)}
                            disabled={isSubmitting}
                            placeholder="ID externo del post en proveedor"
                            className="bg-black border border-zinc-700 rounded-lg px-2.5 py-1.5 text-xs font-mono text-white outline-none focus:border-emerald-400"
                          />
                        </label>
                      </div>
                      <button
                        type="button"
                        disabled={isSubmitting}
                        onClick={() => void handleReconcile('confirmed_succeeded')}
                        className="w-full py-2 px-3 rounded-lg bg-emerald-600 hover:bg-emerald-500 disabled:opacity-50 text-white text-[11px] font-black uppercase tracking-wider flex items-center justify-center gap-1.5"
                      >
                        <CheckCircle2 size={13} />
                        {isSubmitting ? 'Enviando...' : 'Confirmar publicado'}
                      </button>
                    </div>

                    {/* Action 2: confirmed_not_sent (no external_post_id, terminal failed) */}
                    <div className="bg-zinc-950 border border-red-700/60 rounded-xl p-3 flex flex-col justify-between gap-3">
                      <div className="flex flex-col gap-1.5">
                        <span className="text-[10px] font-mono font-bold uppercase text-red-400">
                          Decisión: confirmed_not_sent
                        </span>
                        <p className="text-[11px] text-zinc-300 leading-snug">
                          Confirma que la publicación no salió. Deja el job en estado <strong>failed terminal</strong> (no requiere `external_post_id` ni reintenta).
                        </p>
                      </div>
                      <button
                        type="button"
                        disabled={isSubmitting}
                        onClick={() => void handleReconcile('confirmed_not_sent')}
                        className="w-full py-2 px-3 rounded-lg bg-red-600 hover:bg-red-500 disabled:opacity-50 text-white text-[11px] font-black uppercase tracking-wider flex items-center justify-center gap-1.5"
                      >
                        <XCircle size={13} />
                        {isSubmitting ? 'Enviando...' : 'Confirmar no enviado'}
                      </button>
                    </div>
                  </div>
                </div>
              )}

              {/* Success notice if job already transitioned out of needs_reconciliation */}
              {jobDetail.status !== 'needs_reconciliation' && formSuccess && (
                <div className="bg-emerald-950/40 border border-emerald-600/60 rounded-xl p-3 text-xs text-emerald-200 flex items-center gap-2">
                  <CheckCircle2 size={15} className="text-emerald-400 shrink-0" />
                  <span>{formSuccess}</span>
                </div>
              )}

              {/* Audit Trail */}
              <div className="bg-zinc-950 border border-zinc-800 rounded-xl p-3.5 flex flex-col gap-2.5">
                <span className="text-[11px] font-black uppercase tracking-wider text-zinc-300 flex items-center gap-1.5">
                  <Clock size={13} className="text-sky-400" /> Registro de Auditoría ({auditEntries.length})
                </span>
                {auditEntries.length === 0 ? (
                  <p className="text-xs text-zinc-500 py-2">
                    Sin eventos de auditoría registrados para este job.
                  </p>
                ) : (
                  <div className="flex flex-col gap-2">
                    {auditEntries.map((entry, idx) => (
                      <div
                        key={String(entry.id ?? idx)}
                        className="bg-black/70 border border-zinc-800 rounded-lg p-2.5 flex flex-col gap-1 text-[11px]"
                      >
                        <div className="flex items-center justify-between gap-2 flex-wrap">
                          <span className="font-mono font-bold text-sky-300">
                            {entry.action || entry.decision || entry.to_status || 'evento'}
                            {entry.decision && entry.action && entry.decision !== entry.action
                              ? ` · ${entry.decision}`
                              : ''}
                          </span>
                          <span className="font-mono text-[10px] text-zinc-500 tabular-nums">
                            {formatDateTime(entry.created_at || entry.timestamp)}
                          </span>
                        </div>
                        {entry.actor && (
                          <span className="text-[10px] font-mono text-amber-300">
                            actor declarado: {entry.actor}
                          </span>
                        )}
                        {(entry.resource_type || entry.resource_id) && (
                          <span className="text-[10px] font-mono text-zinc-400 break-all">
                            recurso: {[entry.resource_type, entry.resource_id].filter(Boolean).join(' · ')}
                          </span>
                        )}
                        {entry.decision && (
                          <p className="text-zinc-200">
                            <span className="text-zinc-500">decision:</span> {entry.decision}
                          </p>
                        )}
                        {entry.reason && (
                          <p className="text-zinc-200">
                            <span className="text-zinc-500">reason:</span> {entry.reason}
                          </p>
                        )}
                        {entry.evidence && (
                          <p className="text-zinc-300 break-all">
                            <span className="text-zinc-500">evidence:</span> {entry.evidence}
                          </p>
                        )}
                        {entry.external_post_id && (
                          <span className="text-[10px] font-mono text-emerald-300 break-all">
                            external_post_id: {entry.external_post_id}
                          </span>
                        )}
                        {entry.extraDetail && (
                          <pre className="mt-1 bg-zinc-950 border border-zinc-800/80 rounded p-2 text-[10px] font-mono text-zinc-300 whitespace-pre-wrap break-all">
                            {typeof entry.extraDetail === 'string'
                              ? entry.extraDetail
                              : JSON.stringify(entry.extraDetail, null, 2)}
                          </pre>
                        )}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </>
          ) : null}
        </section>
      </div>
    </div>
  );
};

export default PublicationQueueInspector;
