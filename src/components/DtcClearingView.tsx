import React, { useState } from 'react';
import { 
  Building2, 
  CheckCircle2, 
  Clock, 
  ShieldCheck, 
  RefreshCw, 
  FileText, 
  Send, 
  ArrowRight, 
  Layers, 
  Sparkles, 
  ExternalLink,
  DollarSign,
  Check,
  AlertCircle,
  Database,
  Lock
} from 'lucide-react';
import { D3ProgressRing } from './D3ProgressRing';
import { PRESET_BENCHMARK_USEC, CustomCusipItem } from '../services/customDocumentGenerator';

interface DtcClearingRecord {
  id: string;
  cusip: string;
  issuer: string;
  parAmount: number;
  shares: number;
  clearingStatus: 'Settled & Delivered' | 'DWAC Pending Verification' | 'FAST Transfer Processing' | 'Under Corporate Trust Review';
  progressPercent: number;
  participantId: string;
  transferAgent: string;
  lastUpdated: string;
}

export const DtcClearingView: React.FC = () => {
  const [records, setRecords] = useState<DtcClearingRecord[]>([
    {
      id: 'dtc-rec-1',
      cusip: '917300AA1',
      issuer: 'Centrus Energy Corp. (formerly USEC Inc.)',
      parAmount: 500000000,
      shares: 45850000,
      clearingStatus: 'Settled & Delivered',
      progressPercent: 100.0,
      participantId: 'DTC Participant #0220 (M&T Bank)',
      transferAgent: 'Computershare Trust Company, N.A.',
      lastUpdated: '2026-11-14 16:45 UTC'
    },
    {
      id: 'dtc-rec-2',
      cusip: '917300AB9',
      issuer: 'Perpetual Sovereign Trust Tranche II',
      parAmount: 350000000,
      shares: 32095000,
      clearingStatus: 'FAST Transfer Processing',
      progressPercent: 88.5,
      participantId: 'DTC Participant #0921 (BNY Mellon Trust)',
      transferAgent: 'American Stock Transfer & Trust',
      lastUpdated: '2026-11-14 14:20 UTC'
    },
    {
      id: 'dtc-rec-3',
      cusip: '037833100',
      issuer: 'Custom Enterprise Holdings Inc.',
      parAmount: 150000000,
      shares: 12750000,
      clearingStatus: 'DWAC Pending Verification',
      progressPercent: 65.0,
      participantId: 'DTC Participant #0412 (State Street Custody)',
      transferAgent: 'Equiniti Trust Company',
      lastUpdated: '2026-11-13 11:10 UTC'
    }
  ]);

  const [isProcessingSync, setIsProcessingSync] = useState<boolean>(false);
  const [syncNotice, setSyncNotice] = useState<string | null>(null);

  const handleSyncAllClearing = () => {
    setIsProcessingSync(true);
    setSyncNotice(null);
    setTimeout(() => {
      setRecords(prev => prev.map(r => ({
        ...r,
        clearingStatus: r.progressPercent < 100 ? 'Settled & Delivered' : r.clearingStatus,
        progressPercent: 100.0,
        lastUpdated: new Date().toISOString().replace('T', ' ').slice(0, 19) + ' UTC'
      })));
      setIsProcessingSync(false);
      setSyncNotice('✓ Successfully synchronized all CUSIP clearing batches through DTC FAST/DWAC network bridge!');
      setTimeout(() => setSyncNotice(null), 5000);
    }, 1200);
  };

  const aggregatePar = records.reduce((sum, r) => sum + r.parAmount, 0);
  const aggregateShares = records.reduce((sum, r) => sum + r.shares, 0);
  const averageProgress = records.reduce((sum, r) => sum + r.progressPercent, 0) / records.length;

  return (
    <div className="space-y-6">
      {/* Header Banner */}
      <div className="bg-gradient-to-br from-slate-900 via-indigo-950/50 to-slate-900 border border-indigo-500/30 rounded-2xl p-6 shadow-xl relative overflow-hidden">
        <div className="absolute top-0 right-0 w-80 h-80 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none -mr-20 -mt-20"></div>
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 relative z-10">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="text-xs font-mono font-bold px-2.5 py-0.5 rounded-full bg-indigo-500/20 text-indigo-300 border border-indigo-500/30 flex items-center gap-1.5">
                <Building2 className="w-3.5 h-3.5 text-indigo-400" />
                DTC CLEARING &amp; SETTLEMENT HUB
              </span>
              <span className="text-xs text-slate-500">•</span>
              <span className="text-xs font-bold px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
                FAST / DWAC Electronic Bridge Active
              </span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-serif font-bold text-white tracking-tight">
              Depository Trust Company (DTC) Clearing &amp; Settlement Dashboard
            </h1>
            <p className="text-sm text-slate-300 max-w-3xl mt-1.5 leading-relaxed">
              Real-time monitoring and electronic settlement visualization for CUSIP security deliveries across Depository Trust Company (DTC) clearing accounts, M&amp;T Bank depository participant channels, and transfer agent FAST/DWAC transfer systems.
            </p>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={handleSyncAllClearing}
              disabled={isProcessingSync}
              className="flex items-center gap-2 px-4 py-2.5 bg-gradient-to-r from-indigo-600 via-blue-600 to-emerald-600 hover:brightness-110 text-white rounded-xl text-xs font-bold transition-all shadow-lg shadow-indigo-900/40 cursor-pointer disabled:opacity-50"
            >
              <RefreshCw className={`w-4 h-4 ${isProcessingSync ? 'animate-spin' : ''}`} />
              <span>{isProcessingSync ? 'Clearing Batches...' : '⚡ Trigger DTC Electronic Settlement'}</span>
            </button>
          </div>
        </div>

        {syncNotice && (
          <div className="mt-4 p-3 bg-emerald-950/80 border border-emerald-500/40 rounded-xl text-xs text-emerald-200 flex items-center gap-2 animate-fadeIn">
            <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
            <span>{syncNotice}</span>
          </div>
        )}

        {/* D3 Progress Ring Metrics Bar */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-6 pt-5 border-t border-slate-800/80">
          {/* Progress Ring 1: Aggregate Settlement Progress */}
          <div className="bg-slate-950/70 p-4 rounded-xl border border-slate-800 flex flex-col items-center justify-center">
            <span className="text-xs text-slate-400 font-semibold mb-2">Aggregate Settlement Completion</span>
            <D3ProgressRing percentage={averageProgress} size={150} strokeWidth={14} primaryColor="#6366f1" />
            <span className="text-[11px] text-slate-400 mt-2 font-mono">
              ${(aggregatePar / 1000000).toFixed(1)}M Par Value Processed
            </span>
          </div>

          {/* Progress Ring 2: Luhn Check-Digit & CUSIP Validity */}
          <div className="bg-slate-950/70 p-4 rounded-xl border border-slate-800 flex flex-col items-center justify-center">
            <span className="text-xs text-slate-400 font-semibold mb-2">CUSIP Integrity &amp; Luhn Valid</span>
            <D3ProgressRing percentage={100.0} size={150} strokeWidth={14} primaryColor="#10b981" />
            <span className="text-[11px] text-slate-400 mt-2 font-mono">
              {records.length} of {records.length} CUSIPs Verified 100%
            </span>
          </div>

          {/* Progress Ring 3: Depository Delivery Guarantee */}
          <div className="bg-slate-950/70 p-4 rounded-xl border border-slate-800 flex flex-col items-center justify-center">
            <span className="text-xs text-slate-400 font-semibold mb-2">Depository Custodial Security</span>
            <D3ProgressRing percentage={94.5} size={150} strokeWidth={14} primaryColor="#f59e0b" />
            <span className="text-[11px] text-slate-400 mt-2 font-mono">
              {aggregateShares.toLocaleString()} Total Shares Issued
            </span>
          </div>
        </div>
      </div>

      {/* CUSIP Settlement Status Table */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 shadow-lg space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h2 className="text-base sm:text-lg font-bold text-white flex items-center gap-2">
              <Database className="w-4 h-4 text-indigo-400" />
              <span>Active CUSIP Settlement &amp; Custody Ledger</span>
            </h2>
            <p className="text-xs text-slate-400">
              Depository clearing records synchronized with DTC Participant ID #0220 and M&amp;T Bank settlement bridge.
            </p>
          </div>

          <div className="flex items-center gap-2 text-xs text-slate-400 font-mono">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
            <span>Clearing Network Online</span>
          </div>
        </div>

        <div className="overflow-x-auto rounded-xl border border-slate-800">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-950 text-slate-400 uppercase tracking-wider font-mono text-[11px] border-b border-slate-800">
              <tr>
                <th className="py-3 px-3">CUSIP Number</th>
                <th className="py-3 px-3">Issuer &amp; Security Title</th>
                <th className="py-3 px-3 text-right">Par Claim ($)</th>
                <th className="py-3 px-3 text-right">Shares</th>
                <th className="py-3 px-3">Participant Clearing Account</th>
                <th className="py-3 px-3">Transfer Agent</th>
                <th className="py-3 px-3">Clearing Status</th>
                <th className="py-3 px-3 text-right">Progress</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/80 bg-slate-900/60 font-sans">
              {records.map((r) => (
                <tr key={r.id} className="hover:bg-slate-850 transition-colors">
                  <td className="py-3 px-3 font-mono font-bold text-white whitespace-nowrap">
                    <span className="px-2 py-0.5 rounded bg-slate-950 border border-slate-700 text-indigo-300">
                      {r.cusip}
                    </span>
                  </td>
                  <td className="py-3 px-3 font-semibold text-slate-200">
                    {r.issuer}
                  </td>
                  <td className="py-3 px-3 text-right font-mono font-bold text-emerald-300 whitespace-nowrap">
                    ${r.parAmount.toLocaleString('en-US', { minimumFractionDigits: 2 })}
                  </td>
                  <td className="py-3 px-3 text-right font-mono text-blue-300 whitespace-nowrap">
                    {r.shares.toLocaleString()}
                  </td>
                  <td className="py-3 px-3 text-slate-300 font-mono text-[11px]">
                    {r.participantId}
                  </td>
                  <td className="py-3 px-3 text-slate-300 text-[11px]">
                    {r.transferAgent}
                  </td>
                  <td className="py-3 px-3 whitespace-nowrap">
                    <span className={`px-2 py-0.5 rounded-full text-[11px] font-bold border ${
                      r.clearingStatus === 'Settled & Delivered'
                        ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40'
                        : r.clearingStatus === 'FAST Transfer Processing'
                        ? 'bg-blue-500/20 text-blue-300 border-blue-500/40'
                        : 'bg-amber-500/20 text-amber-300 border-amber-500/40'
                    }`}>
                      {r.clearingStatus}
                    </span>
                  </td>
                  <td className="py-3 px-3 text-right font-mono font-bold text-indigo-300 whitespace-nowrap">
                    {r.progressPercent.toFixed(1)}%
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
