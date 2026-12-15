import React, { useState, useEffect, useMemo } from 'react';
import {
  Copy,
  Check,
  TrendingUp,
  CheckCircle2,
  DollarSign,
  Users,
  Shield,
  Plus,
  Trash2,
  Download,
  Upload,
  Search,
  MessageSquare,
  AlertTriangle,
  Lock,
} from 'lucide-react';
import {
  CAMPAIGN_INFO,
  CRM_CAPACITY_STORAGE_KEY,
  CRM_STORAGE_KEY,
  CrmLead,
  DatesScopeOption,
  FollowUpStatus,
  LeadChannel,
  ModalityOption,
  PaymentStatus,
  PeruCampaignState,
  WspConsentStatus,
  calculateLeadTariff,
  getPeruCampaignState,
  normalizeHandle,
} from '../src/campaignData';

interface Props {
  onCopyText?: (text: string) => void;
  peruState?: PeruCampaignState;
  onOpenDmForLead?: (lead: CrmLead) => void;
}

const loadInitialLeads = (): CrmLead[] => {
  try {
    const raw = localStorage.getItem(CRM_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
};

const loadInitialCapacity = (): number => {
  try {
    const raw = localStorage.getItem(CRM_CAPACITY_STORAGE_KEY);
    const num = Number(raw);
    return Number.isFinite(num) && num > 0 ? num : 24;
  } catch {
    return 24;
  }
};

export const MachoHotelCRM: React.FC<Props> = ({ onCopyText, peruState, onOpenDmForLead }) => {
  const state = peruState ?? getPeruCampaignState();

  const [leads, setLeads] = useState<CrmLead[]>(loadInitialLeads);
  const [aforoMaximo, setAforoMaximo] = useState<number>(loadInitialCapacity);
  const [searchQuery, setSearchQuery] = useState('');
  const [filterPayment, setFilterPayment] = useState<'ALL' | PaymentStatus>('ALL');
  const [filterModality, setFilterModality] = useState<'ALL' | ModalityOption>('ALL');
  const [formError, setFormError] = useState<string | null>(null);
  const [feedbackNotice, setFeedbackNotice] = useState<string | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  // New Lead Form
  const [newHandle, setNewHandle] = useState('');
  const [newChannel, setNewChannel] = useState<LeadChannel>('X');
  const [newDatesScope, setNewDatesScope] = useState<DatesScopeOption>('AMBAS');
  const [newModality, setNewModality] = useState<ModalityOption>('POR_DEFINIR');
  const [newInXGroup, setNewInXGroup] = useState(false);
  const [newNotes, setNewNotes] = useState('');

  // Simulator State (explicitly separated from verified CRM totals)
  const [simPasBoth, setSimPasBoth] = useState(6);
  const [simActBoth, setSimActBoth] = useState(10);
  const [simPasSingle, setSimPasSingle] = useState(2);
  const [simActSingle, setSimActSingle] = useState(3);
  const [simFixedExpenses, setSimFixedExpenses] = useState(250);

  useEffect(() => {
    try {
      localStorage.setItem(CRM_STORAGE_KEY, JSON.stringify(leads));
    } catch {
      // ignore storage quota errors
    }
  }, [leads]);

  useEffect(() => {
    try {
      localStorage.setItem(CRM_CAPACITY_STORAGE_KEY, String(aforoMaximo));
    } catch {
      // ignore
    }
  }, [aforoMaximo]);

  const showTempNotice = (msg: string) => {
    setFeedbackNotice(msg);
    setTimeout(() => setFeedbackNotice(null), 3000);
  };

  const copyValue = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    if (onCopyText) onCopyText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 1800);
  };

  const handleAddLead = (e: React.FormEvent) => {
    e.preventDefault();
    setFormError(null);
    const cleaned = normalizeHandle(newHandle);
    if (!cleaned) {
      setFormError('Ingresa un @usuario válido antes de registrar.');
      return;
    }
    const duplicate = leads.some((l) => normalizeHandle(l.handle) === cleaned);
    if (duplicate) {
      setFormError(`El usuario @${cleaned} ya está registrado en el CRM. Edita su fila existente para evitar duplicados.`);
      return;
    }

    const quote = calculateLeadTariff(newModality, newDatesScope, state.isPresaleActive);
    const lead: CrmLead = {
      id: `lead-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      handle: `@${cleaned}`,
      channel: newChannel,
      datesScope: newDatesScope,
      modality: newModality,
      presaleAtRegistration: state.isPresaleActive,
      expectedAmount: quote.expectedAmount,
      amountPaid: 0,
      paymentStatus: 'SIN_PAGO',
      reservationConfirmed: false,
      pendingBalance: quote.expectedAmount ?? 0,
      inXGroup: newInXGroup,
      wspConsent: 'PENDIENTE',
      wspAccessShared: false,
      locationDelivered: false,
      followUpStatus: 'NINGUNO',
      notes: newNotes.trim(),
      updatedAt: new Date().toISOString(),
    };

    setLeads((prev) => [lead, ...prev]);
    setNewHandle('');
    setNewNotes('');
    setNewModality('POR_DEFINIR');
    showTempNotice(`Interesado ${lead.handle} registrado localmente.`);
  };

  const updateLead = (id: string, patch: Partial<CrmLead>) => {
    setLeads((prev) =>
      prev.map((lead) => {
        if (lead.id !== id) return lead;
        const merged: CrmLead = { ...lead, ...patch, updatedAt: new Date().toISOString() };

        // Recalculate official expectedAmount using lead's presale snapshot
        const quote = calculateLeadTariff(merged.modality, merged.datesScope, merged.presaleAtRegistration);
        merged.expectedAmount = quote.expectedAmount;

        // Strict verification gate: reservationConfirmed CANNOT be true without VERIFICADO payment + valid tariff + positive abono
        if (merged.paymentStatus !== 'VERIFICADO' || merged.expectedAmount === null || merged.amountPaid <= 0) {
          merged.reservationConfirmed = false;
        }

        // Strict location release & consent gates for location & private WhatsApp (unlocked from Dom 13 Dic)
        if (!state.isLocationReleaseOpen || !merged.reservationConfirmed) {
          merged.locationDelivered = false;
          merged.wspAccessShared = false;
        }
        if (merged.wspConsent !== 'OTORGADO') {
          merged.wspAccessShared = false;
        }

        if (merged.expectedAmount !== null) {
          merged.pendingBalance = Math.max(0, merged.expectedAmount - merged.amountPaid);
        } else {
          merged.pendingBalance = 0;
        }

        return merged;
      })
    );
  };

  const deleteLead = (id: string) => {
    setLeads((prev) => prev.filter((l) => l.id !== id));
    showTempNotice('Registro eliminado del CRM.');
  };

  const handleExportJson = () => {
    const payload = {
      app: 'Studio Flyer Generator — GANGx2 CRM Backup',
      exportedAt: new Date().toISOString(),
      aforoMaximo,
      leads,
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `GANGx2_CRM_Respaldo_${state.effectiveDateIso}.json`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    showTempNotice('Respaldo JSON descargado.');
  };

  const handleImportJson = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(String(reader.result || '{}'));
        const importedLeads: CrmLead[] = Array.isArray(parsed)
          ? parsed
          : Array.isArray(parsed.leads)
            ? parsed.leads
            : [];
        if (typeof parsed.aforoMaximo === 'number' && parsed.aforoMaximo > 0) {
          setAforoMaximo(parsed.aforoMaximo);
        }
        const seen = new Set<string>();
        const cleanLeads: CrmLead[] = [];
        for (const item of importedLeads) {
          if (!item || typeof item.handle !== 'string') continue;
          const norm = normalizeHandle(item.handle);
          if (!norm || seen.has(norm)) continue;
          seen.add(norm);
          cleanLeads.push({
            ...item,
            handle: `@${norm}`,
            reservationConfirmed:
              item.paymentStatus === 'VERIFICADO' && item.amountPaid > 0 ? Boolean(item.reservationConfirmed) : false,
          });
        }
        setLeads(cleanLeads);
        setFormError(null);
        showTempNotice(`Se importaron ${cleanLeads.length} registros desde el respaldo JSON.`);
      } catch {
        setFormError('El archivo JSON no tiene un formato de respaldo CRM válido.');
      }
    };
    reader.readAsText(file);
    e.target.value = '';
  };

  const stats = useMemo(() => {
    const confirmed = leads.filter((l) => l.reservationConfirmed && l.paymentStatus === 'VERIFICADO');
    const pendingVerify = leads.filter((l) => l.paymentStatus === 'CONSTANCIA_ENVIADA');
    const unpaid = leads.filter((l) => l.paymentStatus === 'SIN_PAGO' && l.followUpStatus !== 'DETENIDO_SIN_INTERES');
    const verifiedCollected = leads
      .filter((l) => l.paymentStatus === 'VERIFICADO')
      .reduce((acc, l) => acc + (Number(l.amountPaid) || 0), 0);
    const pendingBalances = confirmed.reduce((acc, l) => acc + (Number(l.pendingBalance) || 0), 0);
    const pasConfirmed = confirmed.filter((l) => l.modality === 'PAS').length;
    const actConfirmed = confirmed.filter((l) => l.modality === 'ACT').length;
    const remainingSpots = Math.max(0, aforoMaximo - confirmed.length);

    return {
      total: leads.length,
      confirmedCount: confirmed.length,
      pendingVerifyCount: pendingVerify.length,
      unpaidCount: unpaid.length,
      verifiedCollected,
      pendingBalances,
      pasConfirmed,
      actConfirmed,
      remainingSpots,
    };
  }, [leads, aforoMaximo]);

  const filteredLeads = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return leads.filter((l) => {
      if (filterPayment !== 'ALL' && l.paymentStatus !== filterPayment) return false;
      if (filterModality !== 'ALL' && l.modality !== filterModality) return false;
      if (q && !l.handle.toLowerCase().includes(q) && !l.notes.toLowerCase().includes(q)) return false;
      return true;
    });
  }, [leads, filterPayment, filterModality, searchQuery]);

  // Official Simulator math using official Dec 2026 tariffs (synced to Peru presale cutoff)
  const simPasBothIncome = simPasBoth * state.pasBothPrice;
  const simActBothIncome = simActBoth * state.actBothPrice;
  const simPasSingleIncome = simPasSingle * state.pasSinglePrice;
  const simActSingleIncome = simActSingle * state.actSinglePrice;
  const simTotalIncome = simPasBothIncome + simActBothIncome + simPasSingleIncome + simActSingleIncome;
  const simNetMargin = simTotalIncome - simFixedExpenses;

  return (
    <div className="bg-zinc-950 text-white rounded-2xl p-4 sm:p-6 border border-zinc-800 space-y-6 max-w-6xl mx-auto shadow-2xl">
      {/* Header Banner */}
      <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-5 sm:p-6 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div>
          <div className="flex flex-wrap items-center gap-2 mb-2">
            <span className="bg-red-600 text-white font-black text-[10px] px-2.5 py-1 rounded uppercase tracking-widest">
              CRM OPERATIVO &amp; AFORO REAL
            </span>
            <span className="bg-zinc-800 text-amber-300 border border-amber-500/40 text-[10px] font-bold px-2.5 py-1 rounded uppercase">
              {state.statusBannerLabel}
            </span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-black uppercase tracking-tight text-white">
            REGISTRO DE INTERESADOS, PAGOS Y AFORO — GANGx2
          </h2>
          <p className="text-zinc-400 text-xs sm:text-sm mt-1 max-w-2xl">
            Guardado local automático en navegador con respaldo JSON. Ningún cupo se marca confirmado sin verificación previa del abono ni se libera dirección/WSP antes del domingo 13 de diciembre.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={handleExportJson}
            className="bg-zinc-800 hover:bg-zinc-700 text-zinc-100 border border-zinc-700 px-3 py-2 rounded-lg text-xs font-black uppercase flex items-center gap-1.5 transition-all"
          >
            <Download size={14} /> Exportar JSON
          </button>
          <label className="cursor-pointer bg-emerald-600 hover:bg-emerald-500 text-slate-950 px-3 py-2 rounded-lg text-xs font-black uppercase flex items-center gap-1.5 transition-all">
            <Upload size={14} /> Importar JSON
            <input type="file" accept="application/json" onChange={handleImportJson} className="hidden" />
          </label>
        </div>
      </div>

      {feedbackNotice && (
        <div className="bg-emerald-950/70 border border-emerald-500/60 text-emerald-200 px-4 py-2.5 rounded-xl text-xs font-bold flex items-center gap-2">
          <CheckCircle2 size={16} className="text-emerald-400 shrink-0" />
          <span>{feedbackNotice}</span>
        </div>
      )}

      {/* Real CRM KPI Strip (No fabricated availability) */}
      <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-6 gap-3">
        <div className="bg-zinc-900/90 border border-zinc-800 rounded-xl p-3.5">
          <div className="text-[10px] font-bold text-zinc-400 uppercase">Interesados</div>
          <div className="text-2xl font-black font-mono tabular-nums text-white mt-1">{stats.total}</div>
          <div className="text-[10px] text-zinc-500 mt-0.5">{stats.unpaidCount} por cerrar</div>
        </div>
        <div className="bg-zinc-900/90 border border-amber-500/40 rounded-xl p-3.5">
          <div className="text-[10px] font-bold text-amber-300 uppercase">Por Verificar</div>
          <div className="text-2xl font-black font-mono tabular-nums text-amber-400 mt-1">{stats.pendingVerifyCount}</div>
          <div className="text-[10px] text-zinc-400 mt-0.5">Constancia recibida</div>
        </div>
        <div className="bg-zinc-900/90 border border-emerald-500/50 rounded-xl p-3.5">
          <div className="text-[10px] font-bold text-emerald-300 uppercase">Confirmados</div>
          <div className="text-2xl font-black font-mono tabular-nums text-emerald-400 mt-1">{stats.confirmedCount}</div>
          <div className="text-[10px] text-zinc-400 mt-0.5">
            PAS {stats.pasConfirmed} · ACT {stats.actConfirmed}
          </div>
        </div>
        <div className="bg-zinc-900/90 border border-zinc-800 rounded-xl p-3.5">
          <div className="text-[10px] font-bold text-zinc-400 uppercase">Aforo Máx / Cupos</div>
          <div className="flex items-center gap-2 mt-1">
            <input
              type="number"
              min={1}
              max={200}
              value={aforoMaximo}
              onChange={(e) => setAforoMaximo(Math.max(1, Number(e.target.value) || 1))}
              className="w-16 bg-black border border-zinc-700 rounded px-2 py-0.5 text-lg font-black font-mono tabular-nums text-white"
              aria-label="Aforo máximo real"
            />
            <span className="text-xs font-mono tabular-nums text-sky-400 font-bold">
              {stats.remainingSpots} libres
            </span>
          </div>
        </div>
        <div className="bg-zinc-900/90 border border-emerald-700/50 rounded-xl p-3.5">
          <div className="text-[10px] font-bold text-zinc-400 uppercase">Recaudado Verificado</div>
          <div className="text-2xl font-black font-mono tabular-nums text-emerald-300 mt-1">
            S/ {stats.verifiedCollected.toFixed(0)}
          </div>
          <div className="text-[10px] text-zinc-500 mt-0.5">Solo abonos revisados</div>
        </div>
        <div className="bg-zinc-900/90 border border-zinc-800 rounded-xl p-3.5">
          <div className="text-[10px] font-bold text-zinc-400 uppercase">Saldos Pendientes</div>
          <div className="text-2xl font-black font-mono tabular-nums text-amber-300 mt-1">
            S/ {stats.pendingBalances.toFixed(0)}
          </div>
          <div className="text-[10px] text-zinc-500 mt-0.5">Diferencia por completar</div>
        </div>
      </div>

      {/* Add New Lead Form */}
      <form onSubmit={handleAddLead} className="bg-zinc-900/90 border border-zinc-800 rounded-xl p-4 sm:p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-zinc-800 pb-3">
          <h3 className="text-sm font-black text-amber-400 uppercase tracking-wider flex items-center gap-2">
            <Users size={16} /> Registrar Nuevo Interesado (DM X / IG)
          </h3>
          <span className="text-[11px] text-zinc-400">
            🔒 No guardar direcciones exactas ni datos sensibles privados en notas.
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-3">
          <div>
            <label className="block text-[10px] font-bold text-zinc-400 uppercase mb-1">Usuario (@)</label>
            <input
              type="text"
              placeholder="@usuario"
              value={newHandle}
              onChange={(e) => setNewHandle(e.target.value)}
              className="w-full bg-black border border-zinc-700 rounded-lg px-3 py-2 text-xs text-white focus:border-amber-400 outline-none"
            />
          </div>
          <div>
            <label className="block text-[10px] font-bold text-zinc-400 uppercase mb-1">Canal</label>
            <select
              value={newChannel}
              onChange={(e) => setNewChannel(e.target.value as LeadChannel)}
              className="w-full bg-black border border-zinc-700 rounded-lg px-2.5 py-2 text-xs text-white outline-none"
            >
              <option value="X">DM X (@BEARDLYREU)</option>
              <option value="IG">DM IG (@BEARDLYREU)</option>
            </select>
          </div>
          <div>
            <label className="block text-[10px] font-bold text-zinc-400 uppercase mb-1">Fechas</label>
            <select
              value={newDatesScope}
              onChange={(e) => setNewDatesScope(e.target.value as DatesScopeOption)}
              className="w-full bg-black border border-zinc-700 rounded-lg px-2.5 py-2 text-xs text-white outline-none"
            >
              <option value="AMBAS">Ambas (19 &amp; 20 Dic)</option>
              <option value="SAB_19">Solo Sáb 19 Dic</option>
              <option value="DOM_20">Solo Dom 20 Dic</option>
              <option value="POR_DEFINIR">Por definir</option>
            </select>
          </div>
          <div>
            <label className="block text-[10px] font-bold text-zinc-400 uppercase mb-1">Modalidad</label>
            <select
              value={newModality}
              onChange={(e) => setNewModality(e.target.value as ModalityOption)}
              className="w-full bg-black border border-zinc-700 rounded-lg px-2.5 py-2 text-xs text-white outline-none"
            >
              <option value="POR_DEFINIR">Por definir</option>
              <option value="PAS">PAS</option>
              <option value="ACT">ACT</option>
            </select>
          </div>
          <div>
            <label className="block text-[10px] font-bold text-zinc-400 uppercase mb-1">Nota breve (pública/interna)</label>
            <input
              type="text"
              placeholder="Ej: pidió info Dulcero"
              value={newNotes}
              onChange={(e) => setNewNotes(e.target.value)}
              className="w-full bg-black border border-zinc-700 rounded-lg px-3 py-2 text-xs text-white focus:border-amber-400 outline-none"
            />
          </div>
          <div className="flex flex-col justify-end gap-2">
            <label className="flex items-center gap-2 text-[11px] text-zinc-300 cursor-pointer">
              <input
                type="checkbox"
                checked={newInXGroup}
                onChange={(e) => setNewInXGroup(e.target.checked)}
                className="accent-sky-500"
              />
              <span>Ya está en Grupo X</span>
            </label>
            <button
              type="submit"
              className="w-full bg-amber-400 hover:bg-amber-300 text-black font-black text-xs uppercase py-2 px-3 rounded-lg flex items-center justify-center gap-1.5 transition-all"
            >
              <Plus size={14} /> Agregar
            </button>
          </div>
        </div>

        {formError && (
          <div className="bg-red-950/70 border border-red-500/60 text-red-200 px-3 py-2 rounded-lg text-xs font-bold flex items-center gap-2">
            <AlertTriangle size={14} className="text-red-400 shrink-0" />
            <span>{formError}</span>
          </div>
        )}
      </form>

      {/* CRM Lead Table */}
      <div className="bg-zinc-900/90 border border-zinc-800 rounded-xl p-4 sm:p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-zinc-800 pb-3">
          <div className="flex items-center gap-2 flex-1 min-w-[220px]">
            <Search size={14} className="text-zinc-500" />
            <input
              type="text"
              placeholder="Buscar @usuario o nota..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="bg-black border border-zinc-800 rounded-lg px-3 py-1.5 text-xs text-white w-full max-w-xs outline-none focus:border-amber-400"
            />
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <select
              value={filterPayment}
              onChange={(e) => setFilterPayment(e.target.value as 'ALL' | PaymentStatus)}
              className="bg-black border border-zinc-800 rounded-lg px-2.5 py-1.5 text-xs text-zinc-200 outline-none"
            >
              <option value="ALL">Todos los pagos</option>
              <option value="SIN_PAGO">Sin pago</option>
              <option value="CONSTANCIA_ENVIADA">Constancia enviada</option>
              <option value="VERIFICADO">Verificado</option>
            </select>
            <select
              value={filterModality}
              onChange={(e) => setFilterModality(e.target.value as 'ALL' | ModalityOption)}
              className="bg-black border border-zinc-800 rounded-lg px-2.5 py-1.5 text-xs text-zinc-200 outline-none"
            >
              <option value="ALL">Todas modalidades</option>
              <option value="PAS">PAS</option>
              <option value="ACT">ACT</option>
              <option value="POR_DEFINIR">Por definir</option>
            </select>
          </div>
        </div>

        {filteredLeads.length === 0 ? (
          <div className="text-center py-10 text-zinc-500 text-xs">
            No hay registros que coincidan. Agrega tu primer interesado arriba o importa un respaldo JSON.
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs border-collapse">
              <thead>
                <tr className="bg-black/80 text-zinc-400 uppercase text-[10px] border-b border-zinc-800">
                  <th className="p-2.5">Usuario / Canal</th>
                  <th className="p-2.5">Fechas &amp; Modalidad</th>
                  <th className="p-2.5">Tarifa &amp; Abono</th>
                  <th className="p-2.5">Estado Pago / Confirmación</th>
                  <th className="p-2.5">Grupo X / WSP / Ubicación</th>
                  <th className="p-2.5">Seguimiento</th>
                  <th className="p-2.5 text-right">Acciones</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-800/70">
                {filteredLeads.map((lead) => {
                  const quote = calculateLeadTariff(lead.modality, lead.datesScope, lead.presaleAtRegistration);
                  const canConfirm = lead.paymentStatus === 'VERIFICADO' && quote.valid && lead.amountPaid > 0;
                  const canDeliverWsp = canConfirm && state.isLocationReleaseOpen && lead.wspConsent === 'OTORGADO';
                  const canDeliverLoc = canConfirm && state.isLocationReleaseOpen;

                  return (
                    <tr key={lead.id} className="hover:bg-black/40 align-top">
                      <td className="p-2.5 space-y-1">
                        <div className="font-bold text-white">{lead.handle}</div>
                        <select
                          value={lead.channel}
                          onChange={(e) => updateLead(lead.id, { channel: e.target.value as LeadChannel })}
                          className="bg-black border border-zinc-800 rounded px-1.5 py-0.5 text-[10px] text-zinc-300"
                        >
                          <option value="X">X</option>
                          <option value="IG">IG</option>
                        </select>
                        {lead.notes && <div className="text-[10px] text-zinc-400 max-w-[160px]">{lead.notes}</div>}
                      </td>

                      <td className="p-2.5 space-y-1.5">
                        <select
                          value={lead.datesScope}
                          onChange={(e) => updateLead(lead.id, { datesScope: e.target.value as DatesScopeOption })}
                          className="block w-full bg-black border border-zinc-800 rounded px-2 py-1 text-[11px] text-zinc-200"
                        >
                          <option value="AMBAS">Ambas (19 &amp; 20)</option>
                          <option value="SAB_19">Solo Sáb 19</option>
                          <option value="DOM_20">Solo Dom 20</option>
                          <option value="POR_DEFINIR">Por definir</option>
                        </select>
                        <div className="flex items-center gap-1.5">
                          <select
                            value={lead.modality}
                            onChange={(e) => updateLead(lead.id, { modality: e.target.value as ModalityOption })}
                            className="bg-black border border-zinc-800 rounded px-2 py-1 text-[11px] text-zinc-200"
                          >
                            <option value="POR_DEFINIR">Por definir</option>
                            <option value="PAS">PAS</option>
                            <option value="ACT">ACT</option>
                          </select>
                          <label className="text-[10px] text-zinc-400 flex items-center gap-1" title="Tarifa tomada en preventa extendida (<= 18 Dic)">
                            <input
                              type="checkbox"
                              checked={lead.presaleAtRegistration}
                              onChange={(e) => updateLead(lead.id, { presaleAtRegistration: e.target.checked })}
                              className="accent-amber-400"
                            />
                            Prev.
                          </label>
                        </div>
                      </td>

                      <td className="p-2.5 space-y-1">
                        <div className="font-mono tabular-nums text-[11px] text-amber-300 font-bold">
                          {quote.valid ? `Total: S/${quote.expectedAmount}` : 'Sin definir'}
                        </div>
                        <div className="flex items-center gap-1">
                          <span className="text-[10px] text-zinc-400">Abonó S/</span>
                          <input
                            type="number"
                            min={0}
                            step={1}
                            value={lead.amountPaid}
                            onChange={(e) => updateLead(lead.id, { amountPaid: Math.max(0, Number(e.target.value) || 0) })}
                            className="w-16 bg-black border border-zinc-800 rounded px-1.5 py-0.5 font-mono tabular-nums text-xs text-white"
                          />
                        </div>
                        {quote.valid && lead.pendingBalance > 0 && (
                          <div className="text-[10px] font-mono tabular-nums text-red-400">
                            Saldo: S/{lead.pendingBalance}
                          </div>
                        )}
                      </td>

                      <td className="p-2.5 space-y-1.5">
                        <select
                          value={lead.paymentStatus}
                          onChange={(e) => updateLead(lead.id, { paymentStatus: e.target.value as PaymentStatus })}
                          className={`block w-full bg-black border rounded px-2 py-1 text-[11px] font-bold ${
                            lead.paymentStatus === 'VERIFICADO'
                              ? 'border-emerald-500 text-emerald-300'
                              : lead.paymentStatus === 'CONSTANCIA_ENVIADA'
                                ? 'border-amber-500 text-amber-300'
                                : 'border-zinc-700 text-zinc-300'
                          }`}
                        >
                          <option value="SIN_PAGO">Sin pago</option>
                          <option value="CONSTANCIA_ENVIADA">Constancia enviada</option>
                          <option value="VERIFICADO">Verificado</option>
                        </select>
                        <label
                          className={`flex items-center gap-1.5 text-[11px] ${
                            canConfirm ? 'text-emerald-300 cursor-pointer' : 'text-zinc-500 cursor-not-allowed'
                          }`}
                          title={canConfirm ? 'Marcar reserva confirmada' : 'Requiere pago VERIFICADO, abono > 0 y tarifa definida'}
                        >
                          <input
                            type="checkbox"
                            disabled={!canConfirm}
                            checked={lead.reservationConfirmed}
                            onChange={(e) => updateLead(lead.id, { reservationConfirmed: e.target.checked })}
                            className="accent-emerald-500"
                          />
                          <span>{lead.reservationConfirmed ? 'Reserva Confirmada ✓' : 'No confirmado'}</span>
                        </label>
                      </td>

                      <td className="p-2.5 space-y-1 text-[10px]">
                        <label className="flex items-center gap-1.5 text-zinc-300 cursor-pointer">
                          <input
                            type="checkbox"
                            checked={lead.inXGroup}
                            onChange={(e) => updateLead(lead.id, { inXGroup: e.target.checked })}
                            className="accent-sky-500"
                          />
                          <span>En Grupo X</span>
                        </label>
                        <div className="flex items-center gap-1">
                          <span className="text-zinc-400">WSP:</span>
                          <select
                            value={lead.wspConsent}
                            onChange={(e) => updateLead(lead.id, { wspConsent: e.target.value as WspConsentStatus })}
                            className="bg-black border border-zinc-800 rounded px-1 py-0.5 text-[10px] text-zinc-200"
                          >
                            <option value="PENDIENTE">Pendiente</option>
                            <option value="OTORGADO">Autorizó</option>
                            <option value="RECHAZADO">Rechazó</option>
                          </select>
                        </div>
                        <label
                          className={`flex items-center gap-1.5 ${
                            canDeliverWsp ? 'text-emerald-300 cursor-pointer' : 'text-zinc-600 cursor-not-allowed'
                          }`}
                          title={!state.isLocationReleaseOpen ? 'Bloqueado hasta Dom 13 Dic' : 'Requiere confirmación + consentimiento WSP'}
                        >
                          <input
                            type="checkbox"
                            disabled={!canDeliverWsp}
                            checked={lead.wspAccessShared}
                            onChange={(e) => updateLead(lead.id, { wspAccessShared: e.target.checked })}
                            className="accent-emerald-500"
                          />
                          <span>Acceso WSP dado</span>
                        </label>
                        <label
                          className={`flex items-center gap-1.5 ${
                            canDeliverLoc ? 'text-amber-300 cursor-pointer' : 'text-zinc-600 cursor-not-allowed'
                          }`}
                          title={!state.isLocationReleaseOpen ? 'Bloqueado hasta Dom 13 Dic' : 'Requiere pago confirmado'}
                        >
                          <input
                            type="checkbox"
                            disabled={!canDeliverLoc}
                            checked={lead.locationDelivered}
                            onChange={(e) => updateLead(lead.id, { locationDelivered: e.target.checked })}
                            className="accent-amber-400"
                          />
                          <span>Ubicación dada (≥13 Dic)</span>
                        </label>
                      </td>

                      <td className="p-2.5">
                        <select
                          value={lead.followUpStatus}
                          onChange={(e) => updateLead(lead.id, { followUpStatus: e.target.value as FollowUpStatus })}
                          className={`bg-black border rounded px-2 py-1 text-[10px] font-bold ${
                            lead.followUpStatus === 'DETENIDO_SIN_INTERES'
                              ? 'border-red-500/60 text-red-300'
                              : 'border-zinc-800 text-zinc-300'
                          }`}
                        >
                          <option value="NINGUNO">Pendiente</option>
                          <option value="ENVIADO">Recordatorio enviado</option>
                          <option value="DETENIDO_SIN_INTERES">Detenido (sin interés)</option>
                        </select>
                      </td>

                      <td className="p-2.5 text-right space-y-1.5">
                        {onOpenDmForLead && (
                          <button
                            type="button"
                            onClick={() => onOpenDmForLead(lead)}
                            className="bg-emerald-600 hover:bg-emerald-500 text-slate-950 px-2.5 py-1 rounded text-[10px] font-black uppercase inline-flex items-center gap-1"
                          >
                            <MessageSquare size={11} /> DM
                          </button>
                        )}
                        <button
                          type="button"
                          onClick={() => deleteLead(lead.id)}
                          className="ml-1.5 bg-zinc-800 hover:bg-red-700 text-zinc-300 hover:text-white p-1.5 rounded inline-flex items-center"
                          title="Eliminar registro"
                        >
                          <Trash2 size={12} />
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Official Tariffs & Simulator Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Official Tariffs Matrix */}
        <div className="bg-zinc-900/90 border border-zinc-800 rounded-xl p-5 space-y-4">
          <h3 className="text-sm font-black text-amber-400 uppercase tracking-wider flex items-center gap-2 border-b border-zinc-800 pb-3">
            <Shield size={16} /> Tarifas Oficiales GANGx2 (19 &amp; 20 Dic 2026)
          </h3>

          <div className="overflow-x-auto">
            <table className="w-full text-xs text-left border-collapse">
              <thead>
                <tr className="bg-black text-zinc-400 uppercase text-[10px] border-b border-zinc-800">
                  <th className="p-2">Modalidad / Alcance</th>
                  <th className="p-2">Importe</th>
                  <th className="p-2">Condición de Confirmación</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-800/70 text-zinc-200">
                <tr>
                  <td className="p-2 font-bold text-white">PAS · Ambas Fechas (≤ Vie 18 Dic)</td>
                  <td className="p-2 font-mono tabular-nums text-emerald-300 font-bold">S/ 80</td>
                  <td className="p-2 text-zinc-300">Preventa extendida hasta 18 Dic · Si pagas hoy pagas S/80 (aprovecha).</td>
                </tr>
                <tr>
                  <td className="p-2 font-bold text-white">PAS · Ambas Fechas (≥ Sáb 19 Dic)</td>
                  <td className="p-2 font-mono tabular-nums text-amber-300 font-bold">S/ 100</td>
                  <td className="p-2 text-zinc-300">Tarifa regular en puerta · Confirmado tras verificar abono.</td>
                </tr>
                <tr>
                  <td className="p-2 font-bold text-white">ACT · Ambas Fechas (≤ Vie 18 Dic)</td>
                  <td className="p-2 font-mono tabular-nums text-emerald-300 font-bold">S/ 50</td>
                  <td className="p-2 text-zinc-300">Preventa extendida hasta 18 Dic · Si pagas hoy pagas S/50.</td>
                </tr>
                <tr>
                  <td className="p-2 font-bold text-white">ACT · Ambas Fechas (≥ Sáb 19 Dic)</td>
                  <td className="p-2 font-mono tabular-nums text-sky-300 font-bold">S/ 60</td>
                  <td className="p-2 text-zinc-300">Tarifa regular en puerta · Pago completo.</td>
                </tr>
                <tr>
                  <td className="p-2 font-bold text-white">PAS · Una Sola Fecha</td>
                  <td className="p-2 font-mono tabular-nums text-amber-300 font-bold">S/ 40 / S/ 60</td>
                  <td className="p-2 text-zinc-300">Si pagas hoy ≤18 Dic: S/40 · Desde 19 Dic: S/60.</td>
                </tr>
                <tr>
                  <td className="p-2 font-bold text-white">ACT · Una Sola Fecha</td>
                  <td className="p-2 font-mono tabular-nums text-emerald-300 font-bold">S/ 27 / S/ 35</td>
                  <td className="p-2 text-zinc-300">Si pagas hoy ≤18 Dic: S/27 · Desde 19 Dic: S/35.</td>
                </tr>
              </tbody>
            </table>
          </div>

          <div className="bg-black/80 border border-emerald-700/50 rounded-xl p-3.5 space-y-1.5">
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-black text-emerald-400 uppercase flex items-center gap-1.5">
                <Lock size={13} /> Dato Privado Solo para DM Paso 2 (Nunca en Flyers)
              </span>
              <button
                type="button"
                onClick={() => copyValue(`${CAMPAIGN_INFO.payment.method}: ${CAMPAIGN_INFO.payment.number} (${CAMPAIGN_INFO.payment.holder})`, 'plin-priv')}
                className="bg-emerald-500 hover:bg-emerald-400 text-slate-950 px-2 py-0.5 rounded text-[10px] font-black uppercase flex items-center gap-1"
              >
                {copiedId === 'plin-priv' ? <Check size={11} /> : <Copy size={11} />}
                {copiedId === 'plin-priv' ? 'Copiado' : 'Copiar'}
              </button>
            </div>
            <div className="font-mono text-xs text-white">
              {CAMPAIGN_INFO.payment.method}: {CAMPAIGN_INFO.payment.number} · {CAMPAIGN_INFO.payment.holder}
            </div>
          </div>
        </div>

        {/* Unit Economics Projection Simulator */}
        <div className="bg-zinc-900/90 border border-zinc-800 rounded-xl p-5 space-y-4">
          <div className="flex items-center justify-between border-b border-zinc-800 pb-3">
            <h3 className="text-sm font-black text-emerald-400 uppercase tracking-wider flex items-center gap-2">
              <TrendingUp size={16} /> Simulador de Proyección (Escenario Hipotético)
            </h3>
            <span className="text-[10px] bg-zinc-800 text-zinc-300 px-2 py-0.5 rounded font-bold uppercase">
              {state.isPresaleActive ? 'Preventa Todos (PAS S/80 · ACT S/50)' : 'Post-Preventa (PAS S/100 · ACT S/60)'}
            </span>
          </div>

          <div className="grid grid-cols-2 gap-3 text-xs">
            <label className="bg-black/60 p-2.5 rounded-lg border border-zinc-800 space-y-1">
              <span className="text-zinc-400 block">PAS 2 Fechas (S/{state.pasBothPrice}):</span>
              <input
                type="number"
                min={0}
                value={simPasBoth}
                onChange={(e) => setSimPasBoth(Math.max(0, Number(e.target.value) || 0))}
                className="w-full bg-zinc-950 border border-zinc-700 rounded px-2 py-1 font-mono tabular-nums text-white font-bold"
              />
            </label>
            <label className="bg-black/60 p-2.5 rounded-lg border border-zinc-800 space-y-1">
              <span className="text-zinc-400 block">ACT 2 Fechas (S/{state.actBothPrice}):</span>
              <input
                type="number"
                min={0}
                value={simActBoth}
                onChange={(e) => setSimActBoth(Math.max(0, Number(e.target.value) || 0))}
                className="w-full bg-zinc-950 border border-zinc-700 rounded px-2 py-1 font-mono tabular-nums text-white font-bold"
              />
            </label>
            <label className="bg-black/60 p-2.5 rounded-lg border border-zinc-800 space-y-1">
              <span className="text-zinc-400 block">PAS 1 Fecha (S/{state.pasSinglePrice}):</span>
              <input
                type="number"
                min={0}
                value={simPasSingle}
                onChange={(e) => setSimPasSingle(Math.max(0, Number(e.target.value) || 0))}
                className="w-full bg-zinc-950 border border-zinc-700 rounded px-2 py-1 font-mono tabular-nums text-white font-bold"
              />
            </label>
            <label className="bg-black/60 p-2.5 rounded-lg border border-zinc-800 space-y-1">
              <span className="text-zinc-400 block">ACT 1 Fecha (S/{state.actSinglePrice}):</span>
              <input
                type="number"
                min={0}
                value={simActSingle}
                onChange={(e) => setSimActSingle(Math.max(0, Number(e.target.value) || 0))}
                className="w-full bg-zinc-950 border border-zinc-700 rounded px-2 py-1 font-mono tabular-nums text-white font-bold"
              />
            </label>
          </div>

          <label className="flex items-center justify-between bg-black/60 p-2.5 rounded-lg border border-zinc-800 text-xs">
            <span className="text-zinc-300 font-bold">Presupuesto Referencial Operativo (S/):</span>
            <input
              type="number"
              min={0}
              value={simFixedExpenses}
              onChange={(e) => setSimFixedExpenses(Math.max(0, Number(e.target.value) || 0))}
              className="w-24 bg-zinc-950 border border-zinc-700 rounded px-2 py-1 text-right font-mono tabular-nums text-red-300 font-bold"
            />
          </label>

          <div className="bg-black border border-emerald-500/50 rounded-xl p-4 flex items-center justify-between">
            <div>
              <div className="text-[10px] font-black text-emerald-400 uppercase flex items-center gap-1">
                <DollarSign size={13} /> Resultado Proyectado (Bruto S/ {simTotalIncome})
              </div>
              <div className="text-[11px] text-zinc-400 mt-0.5">
                Simulación hipotética · Ingresos reales arriba dependen solo de abonos verificados.
              </div>
            </div>
            <div className={`text-2xl font-black font-mono tabular-nums ${simNetMargin >= 0 ? 'text-emerald-300' : 'text-red-400'}`}>
              S/ {simNetMargin.toFixed(0)}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MachoHotelCRM;
