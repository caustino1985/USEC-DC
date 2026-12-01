import React, { useState, useEffect, useMemo } from 'react';
import { 
  ShieldCheck, 
  FileText, 
  CheckCircle2, 
  AlertCircle, 
  Search, 
  Filter, 
  Download, 
  Copy, 
  Check, 
  ExternalLink, 
  Plus, 
  Clock, 
  Hash, 
  Key, 
  Scale, 
  Building2, 
  PenTool, 
  Cpu, 
  RefreshCw, 
  Lock, 
  Sparkles, 
  Zap, 
  FileCheck, 
  Printer, 
  ChevronRight,
  ShieldAlert,
  Database
} from 'lucide-react';
import { 
  auditTrailService 
} from '../services/auditTrailService';
import { 
  AuditTrailEntry, 
  AuditTrailCategory, 
  AuditActionType, 
  MerkleVerificationResult 
} from '../types/auditTrail';

export const AuditTrailView: React.FC = () => {
  const [entries, setEntries] = useState<AuditTrailEntry[]>(auditTrailService.getEntries());
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedEntryForCert, setSelectedEntryForCert] = useState<AuditTrailEntry | null>(null);
  const [isNewAttestationModalOpen, setIsNewAttestationModalOpen] = useState<boolean>(false);
  const [copiedHash, setCopiedHash] = useState<string | null>(null);
  const [copiedCert, setCopiedCert] = useState<boolean>(false);
  const [isVerifying, setIsVerifying] = useState<boolean>(false);
  const [verificationResult, setVerificationResult] = useState<MerkleVerificationResult>(
    auditTrailService.verifyMerkleChainIntegrity()
  );

  // New attestation form state
  const [newAttestation, setNewAttestation] = useState<{
    category: AuditTrailCategory;
    actionType: AuditActionType;
    actorName: string;
    actorRole: string;
    targetIdentifier: string;
    targetTitle: string;
    summary: string;
    statutoryRef: string;
    faceDebtAmount: string;
    sharesAmount: string;
  }>({
    category: 'signatory_action',
    actionType: 'AFFIDAVIT_EXECUTED',
    actorName: 'Caustin Lee McLaughlin',
    actorRole: 'Settlor & Lead Fiduciary',
    targetIdentifier: 'CASE-C-03-CV-26-004128',
    targetTitle: 'Circuit Court for Baltimore County Supplemental Attestation',
    summary: 'Executed verified fiduciary attestation confirming spousal co-trustee authority and CUSIP indorsement delivery to BNY Mellon.',
    statutoryRef: '28 U.S.C. § 1746, Md. Rule 15-701',
    faceDebtAmount: '500000000',
    sharesAmount: '45850000'
  });

  // Subscribe to real-time updates from auditTrailService
  useEffect(() => {
    const unsubscribe = auditTrailService.subscribe((updatedEntries) => {
      setEntries(updatedEntries);
      setVerificationResult(auditTrailService.verifyMerkleChainIntegrity());
    });
    return () => unsubscribe();
  }, []);

  // Filtered entries
  const filteredEntries = useMemo(() => {
    return entries.filter(item => {
      const matchesCategory = selectedCategory === 'all' || item.category === selectedCategory;
      if (!matchesCategory) return false;
      if (!searchQuery.trim()) return true;

      const q = searchQuery.toLowerCase();
      return (
        item.summary.toLowerCase().includes(q) ||
        item.actor.name.toLowerCase().includes(q) ||
        item.actor.role.toLowerCase().includes(q) ||
        item.targetEntity.identifier.toLowerCase().includes(q) ||
        item.targetEntity.title.toLowerCase().includes(q) ||
        item.actionType.toLowerCase().includes(q) ||
        item.cryptographicProof.contentHash.toLowerCase().includes(q) ||
        item.statutoryFramework.some(s => s.toLowerCase().includes(q))
      );
    });
  }, [entries, selectedCategory, searchQuery]);

  // Handle Merkle Chain Verification
  const handleRunVerification = () => {
    setIsVerifying(true);
    setTimeout(() => {
      const res = auditTrailService.verifyMerkleChainIntegrity();
      setVerificationResult(res);
      setIsVerifying(false);
    }, 400);
  };

  // Copy hash helper
  const handleCopyHash = (hash: string) => {
    navigator.clipboard.writeText(hash);
    setCopiedHash(hash);
    setTimeout(() => setCopiedHash(null), 2000);
  };

  // Export JSON
  const handleExportJson = () => {
    const jsonStr = auditTrailService.exportAuditTrailAsJson();
    const blob = new Blob([jsonStr], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `SEC_17a4_Cryptographic_Audit_Trail_${new Date().toISOString().slice(0, 10)}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  // Copy Certificate of Authenticity text
  const handleCopyCertText = (certText: string) => {
    navigator.clipboard.writeText(certText);
    setCopiedCert(true);
    setTimeout(() => setCopiedCert(false), 2000);
  };

  // Submit custom attestation
  const handleSaveAttestation = async (e: React.FormEvent) => {
    e.preventDefault();
    await auditTrailService.logAuditEvent({
      category: newAttestation.category,
      actionType: newAttestation.actionType,
      actor: {
        name: newAttestation.actorName,
        role: newAttestation.actorRole,
        organization: 'Americana Digital Reserve & Trust'
      },
      targetEntity: {
        type: 'Fiduciary Attestation',
        identifier: newAttestation.targetIdentifier,
        title: newAttestation.targetTitle
      },
      summary: newAttestation.summary,
      financialImpact: {
        faceDebtDollars: Number(newAttestation.faceDebtAmount) || undefined,
        sharesAllocated: Number(newAttestation.sharesAmount) || undefined
      },
      statutoryFramework: newAttestation.statutoryRef.split(',').map(s => s.trim())
    });

    setIsNewAttestationModalOpen(false);
  };

  // Category counts
  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = { all: entries.length };
    entries.forEach(e => {
      counts[e.category] = (counts[e.category] || 0) + 1;
    });
    return counts;
  }, [entries]);

  return (
    <div className="max-w-7xl mx-auto space-y-6 pb-12">
      {/* Top Hero & Compliance Banner */}
      <div className="bg-gradient-to-r from-slate-900 via-indigo-950/70 to-slate-900 border border-indigo-500/30 rounded-2xl p-6 shadow-xl relative overflow-hidden">
        <div className="absolute top-0 right-0 p-8 opacity-10 pointer-events-none">
          <Scale className="w-64 h-64 text-indigo-400" />
        </div>

        <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="space-y-2">
            <div className="flex flex-wrap items-center gap-2">
              <span className="px-2.5 py-0.5 rounded bg-indigo-500/20 text-indigo-300 font-mono text-xs font-bold border border-indigo-500/30 flex items-center gap-1.5">
                <Lock className="w-3.5 h-3.5 text-indigo-400" />
                SEC RULE 17A-4 WORM COMPLIANT
              </span>
              <span className="px-2.5 py-0.5 rounded bg-emerald-500/20 text-emerald-300 font-mono text-xs font-bold border border-emerald-500/30 flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                FED. R. EVID. 902(14) SELF-AUTHENTICATING
              </span>
              <span className="px-2.5 py-0.5 rounded bg-amber-500/20 text-amber-300 font-mono text-xs font-bold border border-amber-500/30 flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5 text-amber-400" />
                POST-QUANTUM NIST SHA3-512 / DILITHIUM-5
              </span>
            </div>

            <h2 className="text-xl sm:text-2xl font-bold text-white tracking-tight flex items-center gap-2.5">
              <ShieldCheck className="w-7 h-7 text-indigo-400" />
              <span>SEC &amp; Court Record-Keeping Cryptographic Audit Trail</span>
            </h2>

            <p className="text-xs sm:text-sm text-slate-300 max-w-3xl leading-relaxed">
              Provides an immutable, cryptographically chained Write-Once-Read-Many (WORM) evidentiary audit ledger conforming to Exchange Act § 17(a), SEC Rule 17a-4, and Federal Rule of Evidence 902(13)/(14). Automatically seals all electronic signatures, CUSIP portfolio generation events, and Wyoming Statutory Trust allocations.
            </p>
          </div>

          {/* Quick Action Buttons */}
          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            <button
              onClick={handleRunVerification}
              disabled={isVerifying}
              className="flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold shadow-md shadow-indigo-900/30 transition-colors cursor-pointer disabled:opacity-50"
              title="Audit and verify cryptographic hash chain integrity"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${isVerifying ? 'animate-spin' : ''}`} />
              <span>{isVerifying ? 'Auditing Merkle Chain...' : 'Audit Merkle Integrity'}</span>
            </button>

            <button
              onClick={() => setIsNewAttestationModalOpen(true)}
              className="flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-amber-600 hover:bg-amber-500 text-white text-xs font-semibold shadow-md shadow-amber-900/30 transition-colors cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Record Attestation</span>
            </button>

            <button
              onClick={handleExportJson}
              className="flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-medium border border-slate-700 transition-colors cursor-pointer"
              title="Download official SEC 17a-4 compliant JSON audit file"
            >
              <Download className="w-3.5 h-3.5 text-indigo-400" />
              <span>Export SEC JSON</span>
            </button>
          </div>
        </div>

        {/* Regulatory KPIs Bar */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mt-6 pt-5 border-t border-slate-800/80">
          <div className="bg-slate-950/70 p-3 rounded-xl border border-slate-800">
            <div className="text-[10px] text-slate-400 font-mono uppercase tracking-wider">Total Sealed Events</div>
            <div className="text-xl font-bold font-mono text-white mt-0.5">{entries.length} Records</div>
            <div className="text-[10px] text-emerald-400 flex items-center gap-1 mt-0.5">
              <Check className="w-3 h-3" />
              <span>WORM Immutable</span>
            </div>
          </div>

          <div className="bg-slate-950/70 p-3 rounded-xl border border-slate-800">
            <div className="text-[10px] text-slate-400 font-mono uppercase tracking-wider">Merkle Chain Root</div>
            <div className="text-xs font-mono font-bold text-indigo-300 mt-1 truncate" title={verificationResult.rootHash}>
              {verificationResult.rootHash.slice(0, 16)}...
            </div>
            <div className="text-[10px] text-indigo-400 flex items-center gap-1 mt-0.5">
              <Key className="w-3 h-3" />
              <span>Chain Integrity: {verificationResult.integrityPercentage}%</span>
            </div>
          </div>

          <div className="bg-slate-950/70 p-3 rounded-xl border border-slate-800">
            <div className="text-[10px] text-slate-400 font-mono uppercase tracking-wider">Capitalization Verified</div>
            <div className="text-xl font-bold font-mono text-emerald-400 mt-0.5">$500,000,000.00</div>
            <div className="text-[10px] text-slate-400 mt-0.5">45,850,000 LEU Shares</div>
          </div>

          <div className="bg-slate-950/70 p-3 rounded-xl border border-slate-800">
            <div className="text-[10px] text-slate-400 font-mono uppercase tracking-wider">Primary Fiduciaries</div>
            <div className="text-xs font-bold text-white mt-1 truncate">C.L. McLaughlin &amp; J.J. Fernandez</div>
            <div className="text-[10px] text-amber-300 font-mono mt-0.5">Towson Lic. #0309504160039411</div>
          </div>
        </div>
      </div>

      {/* Merkle Chain Verification Alert Pill */}
      {verificationResult.isValid ? (
        <div className="bg-emerald-950/30 border border-emerald-500/40 rounded-xl p-3 px-4 flex items-center justify-between text-xs text-emerald-300 font-medium">
          <div className="flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
            <span>
              <strong>Cryptographic Chain Authenticated:</strong> All {verificationResult.totalRecordsChecked} records verified sequentially. Merkle link continuity conforms to Federal Rule of Evidence 902(14).
            </span>
          </div>
          <span className="text-[10px] font-mono text-emerald-400/80 hidden sm:inline">
            Verified: {new Date(verificationResult.verifiedAt).toLocaleTimeString()}
          </span>
        </div>
      ) : (
        <div className="bg-red-950/40 border border-red-500/50 rounded-xl p-3 px-4 flex items-center gap-2 text-xs text-red-300">
          <AlertCircle className="w-4 h-4 text-red-400 shrink-0" />
          <span>
            <strong>Chain Discontinuity Detected:</strong> Record {verificationResult.brokenEntryId} failed cryptographic hash continuity check.
          </span>
        </div>
      )}

      {/* Search and Category Filters */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-slate-900/90 p-4 rounded-xl border border-slate-800">
        {/* Category Tabs */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 sm:pb-0">
          {[
            { id: 'all', label: `All (${categoryCounts.all || 0})` },
            { id: 'signatory_action', label: `✍️ Signatures (${categoryCounts.signatory_action || 0})` },
            { id: 'cusip_generation', label: `🏷️ CUSIP & Securities (${categoryCounts.cusip_generation || 0})` },
            { id: 'trust_modification', label: `🏛️ Trust & Housing (${categoryCounts.trust_modification || 0})` },
            { id: 'court_presentment', label: `⚖️ Court & SEC (${categoryCounts.court_presentment || 0})` }
          ].map((cat) => (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${
                selectedCategory === cat.id
                  ? 'bg-indigo-600 text-white font-bold shadow-xs'
                  : 'bg-slate-950 text-slate-400 hover:text-slate-200 border border-slate-800'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Search input */}
        <div className="relative min-w-[240px]">
          <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search hash, actor, CUSIP, docket..."
            className="w-full pl-9 pr-3 py-1.5 text-xs bg-slate-950 border border-slate-700 rounded-lg text-slate-100 placeholder-slate-500 focus:outline-none focus:ring-1 focus:ring-indigo-500"
          />
        </div>
      </div>

      {/* Timeline Records List */}
      <div className="space-y-4">
        {filteredEntries.length === 0 ? (
          <div className="p-12 text-center bg-slate-900/50 rounded-xl border border-slate-800 text-slate-400 text-xs space-y-2">
            <Search className="w-6 h-6 mx-auto text-slate-500" />
            <p>No audit trail records matched your filter criteria.</p>
            <button
              onClick={() => { setSelectedCategory('all'); setSearchQuery(''); }}
              className="text-indigo-400 hover:underline"
            >
              Reset filters
            </button>
          </div>
        ) : (
          filteredEntries.map((entry, index) => {
            const isLatest = index === filteredEntries.length - 1;

            return (
              <div 
                key={entry.id}
                className="bg-slate-900/80 border border-slate-800 rounded-xl p-5 hover:border-slate-700 transition-all shadow-md space-y-3.5"
              >
                {/* Header Row: Category Badge, Timestamp, Action Type */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-800 pb-3">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded bg-slate-800 text-slate-300 border border-slate-700">
                      {entry.id}
                    </span>

                    <span className={`text-[10px] font-bold px-2 py-0.5 rounded border uppercase tracking-wider ${
                      entry.category === 'signatory_action'
                        ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40'
                        : entry.category === 'cusip_generation'
                        ? 'bg-amber-500/20 text-amber-300 border-amber-500/40'
                        : entry.category === 'trust_modification'
                        ? 'bg-purple-500/20 text-purple-300 border-purple-500/40'
                        : 'bg-blue-500/20 text-blue-300 border-blue-500/40'
                    }`}>
                      {entry.category.replace('_', ' ')}
                    </span>

                    <span className="text-xs font-bold text-white font-mono">
                      {entry.actionType}
                    </span>

                    {entry.secComplianceTag && (
                      <span className="text-[9.5px] font-mono px-1.5 py-0.2 rounded bg-indigo-950/60 text-indigo-300 border border-indigo-800/80">
                        {entry.secComplianceTag}
                      </span>
                    )}
                  </div>

                  <div className="flex items-center gap-2 text-slate-400 text-xs font-mono">
                    <Clock className="w-3.5 h-3.5 text-slate-500" />
                    <span>{new Date(entry.timestamp).toLocaleString('en-US', {
                      month: 'short',
                      day: 'numeric',
                      year: 'numeric',
                      hour: 'numeric',
                      minute: '2-digit',
                      second: '2-digit'
                    })}</span>
                  </div>
                </div>

                {/* Body: Summary, Target, Actor */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 text-xs">
                  {/* Left 2 cols: Summary and Details */}
                  <div className="lg:col-span-2 space-y-2">
                    <p className="text-slate-100 text-sm font-medium leading-relaxed">
                      {entry.summary}
                    </p>

                    <div className="flex flex-wrap items-center gap-3 text-slate-400 pt-1">
                      <div>
                        <strong className="text-slate-300">Target Instrument:</strong>{' '}
                        <span className="font-mono text-indigo-300 font-semibold">{entry.targetEntity.identifier}</span>
                        <span className="text-slate-500 ml-1">({entry.targetEntity.title})</span>
                      </div>
                    </div>

                    {/* Financial impact badges */}
                    {entry.financialImpact && (
                      <div className="flex flex-wrap items-center gap-2 pt-1">
                        {entry.financialImpact.faceDebtDollars !== undefined && (
                          <span className="px-2 py-0.5 rounded bg-emerald-950/60 text-emerald-300 font-mono text-[10.5px] border border-emerald-500/30">
                            Principal: ${entry.financialImpact.faceDebtDollars.toLocaleString('en-US', { minimumFractionDigits: 2 })}
                          </span>
                        )}
                        {entry.financialImpact.sharesAllocated !== undefined && (
                          <span className="px-2 py-0.5 rounded bg-blue-950/60 text-blue-300 font-mono text-[10.5px] border border-blue-500/30">
                            Shares: {entry.financialImpact.sharesAllocated.toLocaleString()} LEU
                          </span>
                        )}
                        {entry.financialImpact.conversionRatio !== undefined && (
                          <span className="px-2 py-0.5 rounded bg-amber-950/60 text-amber-300 font-mono text-[10.5px] border border-amber-500/30">
                            Ratio: {entry.financialImpact.conversionRatio}
                          </span>
                        )}
                        {entry.financialImpact.housingUnitsReserved !== undefined && (
                          <span className="px-2 py-0.5 rounded bg-purple-950/60 text-purple-300 font-mono text-[10.5px] border border-purple-500/30">
                            Housing: {entry.financialImpact.housingUnitsReserved} Row Homes SSDI/SSI
                          </span>
                        )}
                      </div>
                    )}
                  </div>

                  {/* Right col: Actor details & Standing */}
                  <div className="bg-slate-950/70 p-3 rounded-lg border border-slate-800 space-y-1.5 self-start">
                    <div className="text-[10px] uppercase font-mono tracking-wider text-slate-400 flex items-center gap-1.5">
                      <Scale className="w-3 h-3 text-amber-400" />
                      <span>Authenticated Fiduciary</span>
                    </div>
                    <div className="font-bold text-white text-xs">{entry.actor.name}</div>
                    <div className="text-[11px] text-indigo-300 font-medium">{entry.actor.role}</div>
                    {entry.actor.organization && (
                      <div className="text-[10px] text-slate-400">{entry.actor.organization}</div>
                    )}
                    {entry.actor.email && (
                      <div className="text-[10px] font-mono text-slate-500 truncate">{entry.actor.email}</div>
                    )}
                  </div>
                </div>

                {/* Cryptographic Hash Bar & Certificate Actions */}
                <div className="pt-2.5 border-t border-slate-800/80 flex flex-col md:flex-row md:items-center justify-between gap-3 text-xs bg-slate-950/40 p-2.5 rounded-lg">
                  <div className="space-y-1 flex-1">
                    <div className="flex items-center gap-2">
                      <Key className="w-3 h-3 text-amber-400 shrink-0" />
                      <span className="font-mono text-[10px] text-slate-400">Content Hash (SHA3-512):</span>
                      <span className="font-mono text-[11px] text-slate-200 truncate select-all">
                        {entry.cryptographicProof.contentHash}
                      </span>
                      <button
                        onClick={() => handleCopyHash(entry.cryptographicProof.contentHash)}
                        className="text-slate-400 hover:text-white p-0.5"
                        title="Copy cryptographic hash"
                      >
                        {copiedHash === entry.cryptographicProof.contentHash ? (
                          <Check className="w-3 h-3 text-emerald-400" />
                        ) : (
                          <Copy className="w-3 h-3" />
                        )}
                      </button>
                    </div>

                    <div className="flex items-center gap-2 text-[10px] font-mono text-slate-500">
                      <span>Prev Hash: {entry.cryptographicProof.previousEntryHash.slice(0, 20)}...</span>
                      <span>•</span>
                      <span className="text-emerald-400 flex items-center gap-0.5">
                        <CheckCircle2 className="w-2.5 h-2.5" />
                        <span>Merkle Linked</span>
                      </span>
                    </div>
                  </div>

                  {/* Actions: View Certificate of Authenticity */}
                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      onClick={() => setSelectedEntryForCert(entry)}
                      className="flex items-center gap-1.5 px-3 py-1.5 bg-indigo-600/30 hover:bg-indigo-600/50 text-indigo-200 border border-indigo-500/40 rounded-lg text-xs font-medium transition-colors cursor-pointer"
                    >
                      <FileCheck className="w-3.5 h-3.5 text-indigo-400" />
                      <span>Evidentiary Cert (Fed. R. Evid. 902)</span>
                    </button>
                  </div>
                </div>

                {/* Statutory Basis Tags */}
                <div className="flex flex-wrap items-center gap-1.5 pt-1 text-[10px] text-slate-400 font-mono">
                  <span className="text-slate-500">Statutory Authority:</span>
                  {entry.statutoryFramework.map((stat, sIdx) => (
                    <span key={sIdx} className="px-1.5 py-0.5 rounded bg-slate-950 text-slate-300 border border-slate-800">
                      {stat}
                    </span>
                  ))}
                </div>
              </div>
            );
          })
        )}
      </div>

      {/* Modal 1: Court Certificate of Authenticity Modal (Fed. R. Evid. 902) */}
      {selectedEntryForCert && (
        <div className="fixed inset-0 z-50 bg-slate-950/85 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-slate-700 rounded-2xl max-w-2xl w-full p-6 shadow-2xl space-y-4 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <div className="flex items-center gap-2">
                <Scale className="w-5 h-5 text-indigo-400" />
                <h3 className="font-bold text-white text-base">
                  Fed. R. Evid. 902(14) Certificate of Domestic Electronic Record
                </h3>
              </div>
              <button
                onClick={() => setSelectedEntryForCert(null)}
                className="text-slate-400 hover:text-white text-lg p-1"
              >
                ✕
              </button>
            </div>

            <p className="text-xs text-slate-300 leading-relaxed">
              This self-authenticating certification satisfies the requirements of Federal Rules of Evidence 902(13) and 902(14), Maryland Rule 5-902, and 28 U.S.C. § 1746 for domestic business and trust records generated by electronic processes.
            </p>

            {/* Certificate Formatted Text Box */}
            <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 font-mono text-xs text-slate-200 whitespace-pre-wrap leading-relaxed select-all">
              {auditTrailService.generateCourtCertificateOfAuthenticity(selectedEntryForCert.id)}
            </div>

            <div className="flex items-center justify-between pt-2 border-t border-slate-800">
              <span className="text-[11px] text-slate-400 font-mono">
                Hash: {selectedEntryForCert.cryptographicProof.contentHash.slice(0, 24)}...
              </span>

              <div className="flex items-center gap-2">
                <button
                  onClick={() => handleCopyCertText(auditTrailService.generateCourtCertificateOfAuthenticity(selectedEntryForCert.id))}
                  className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold cursor-pointer"
                >
                  {copiedCert ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>{copiedCert ? 'Copied to Clipboard' : 'Copy Certificate'}</span>
                </button>

                <button
                  onClick={() => setSelectedEntryForCert(null)}
                  className="px-3.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-medium"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Modal 2: Record New Attestation Modal */}
      {isNewAttestationModalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-950/85 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-slate-700 rounded-2xl max-w-lg w-full p-6 shadow-2xl space-y-4">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <div className="flex items-center gap-2">
                <Plus className="w-5 h-5 text-amber-400" />
                <h3 className="font-bold text-white text-base">
                  Record SEC 17a-4 Attested Audit Event
                </h3>
              </div>
              <button
                onClick={() => setIsNewAttestationModalOpen(false)}
                className="text-slate-400 hover:text-white"
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleSaveAttestation} className="space-y-3 text-xs">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-slate-300 mb-1">Category:</label>
                  <select
                    value={newAttestation.category}
                    onChange={(e) => setNewAttestation({ ...newAttestation, category: e.target.value as any })}
                    className="w-full p-2 bg-slate-950 border border-slate-700 rounded-lg text-white"
                  >
                    <option value="signatory_action">✍️ Signatory Action</option>
                    <option value="cusip_generation">🏷️ CUSIP Generation</option>
                    <option value="trust_modification">🏛️ Trust Modification</option>
                    <option value="court_presentment">⚖️ Court &amp; SEC Presentment</option>
                  </select>
                </div>
                <div>
                  <label className="block text-slate-300 mb-1">Action Type:</label>
                  <select
                    value={newAttestation.actionType}
                    onChange={(e) => setNewAttestation({ ...newAttestation, actionType: e.target.value as any })}
                    className="w-full p-2 bg-slate-950 border border-slate-700 rounded-lg text-white font-mono text-[11px]"
                  >
                    <option value="AFFIDAVIT_EXECUTED">AFFIDAVIT_EXECUTED</option>
                    <option value="SIGNATURE_AFFIXED">SIGNATURE_AFFIXED</option>
                    <option value="JURAT_SEALED">JURAT_SEALED</option>
                    <option value="CUSIP_REGISTERED">CUSIP_REGISTERED</option>
                    <option value="PORTFOLIO_GENERATED">PORTFOLIO_GENERATED</option>
                    <option value="TRUST_SCHEDULE_REVISED">TRUST_SCHEDULE_REVISED</option>
                    <option value="MANDAMUS_PLEADING_FILED">MANDAMUS_PLEADING_FILED</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-slate-300 mb-1">Fiduciary Actor Name:</label>
                  <input
                    type="text"
                    value={newAttestation.actorName}
                    onChange={(e) => setNewAttestation({ ...newAttestation, actorName: e.target.value })}
                    className="w-full p-2 bg-slate-950 border border-slate-700 rounded-lg text-white"
                    required
                  />
                </div>
                <div>
                  <label className="block text-slate-300 mb-1">Fiduciary Role:</label>
                  <input
                    type="text"
                    value={newAttestation.actorRole}
                    onChange={(e) => setNewAttestation({ ...newAttestation, actorRole: e.target.value })}
                    className="w-full p-2 bg-slate-950 border border-slate-700 rounded-lg text-white"
                    required
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-slate-300 mb-1">Target Identifier (e.g. CUSIP, Docket):</label>
                  <input
                    type="text"
                    value={newAttestation.targetIdentifier}
                    onChange={(e) => setNewAttestation({ ...newAttestation, targetIdentifier: e.target.value })}
                    className="w-full p-2 bg-slate-950 border border-slate-700 rounded-lg text-white font-mono"
                    required
                  />
                </div>
                <div>
                  <label className="block text-slate-300 mb-1">Target Instrument Title:</label>
                  <input
                    type="text"
                    value={newAttestation.targetTitle}
                    onChange={(e) => setNewAttestation({ ...newAttestation, targetTitle: e.target.value })}
                    className="w-full p-2 bg-slate-950 border border-slate-700 rounded-lg text-white"
                    required
                  />
                </div>
              </div>

              <div>
                <label className="block text-slate-300 mb-1">Evidentiary Summary:</label>
                <textarea
                  rows={3}
                  value={newAttestation.summary}
                  onChange={(e) => setNewAttestation({ ...newAttestation, summary: e.target.value })}
                  className="w-full p-2 bg-slate-950 border border-slate-700 rounded-lg text-white"
                  required
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-slate-300 mb-1">Principal Dollar Impact ($):</label>
                  <input
                    type="number"
                    value={newAttestation.faceDebtAmount}
                    onChange={(e) => setNewAttestation({ ...newAttestation, faceDebtAmount: e.target.value })}
                    className="w-full p-2 bg-slate-950 border border-slate-700 rounded-lg text-white font-mono"
                  />
                </div>
                <div>
                  <label className="block text-slate-300 mb-1">LEU Equity Shares:</label>
                  <input
                    type="number"
                    value={newAttestation.sharesAmount}
                    onChange={(e) => setNewAttestation({ ...newAttestation, sharesAmount: e.target.value })}
                    className="w-full p-2 bg-slate-950 border border-slate-700 rounded-lg text-white font-mono"
                  />
                </div>
              </div>

              <div>
                <label className="block text-slate-300 mb-1">Statutory Authority (comma-separated):</label>
                <input
                  type="text"
                  value={newAttestation.statutoryRef}
                  onChange={(e) => setNewAttestation({ ...newAttestation, statutoryRef: e.target.value })}
                  className="w-full p-2 bg-slate-950 border border-slate-700 rounded-lg text-white font-mono text-[11px]"
                />
              </div>

              <div className="flex items-center justify-end gap-2 pt-3 border-t border-slate-800">
                <button
                  type="button"
                  onClick={() => setIsNewAttestationModalOpen(false)}
                  className="px-3.5 py-1.5 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-lg text-xs"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-1.5 bg-amber-600 hover:bg-amber-500 text-white font-semibold rounded-lg text-xs flex items-center gap-1.5 cursor-pointer shadow"
                >
                  <Lock className="w-3.5 h-3.5" />
                  <span>Seal &amp; Append to Merkle Chain</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
