import React, { useState, useEffect } from 'react';
import {
  GitMerge,
  Scale,
  Building2,
  ExternalLink,
  RefreshCw,
  Search,
  Filter,
  CheckCircle2,
  Clock,
  AlertTriangle,
  Calendar,
  ChevronRight,
  Gavel,
  ShieldCheck,
  FileText,
  UserCheck,
  Layers,
  ArrowRight,
  Send,
  Zap,
  Info
} from 'lucide-react';
import { 
  TylerCaseRecord, 
  CaseMappingNode, 
  TylerDocketEvent, 
  TylerExtractedHearing 
} from '../types/tylerCaseTracking';
import { tylerCaseTrackingService } from '../services/tylerCaseTrackingService';

interface Props {
  onSelectMilestoneForScheduling?: (hearing: TylerExtractedHearing) => void;
  onNavigateToSchedulingTab?: () => void;
}

export const CaseMappingDashboard: React.FC<Props> = ({
  onSelectMilestoneForScheduling,
  onNavigateToSchedulingTab
}) => {
  const [cases, setCases] = useState<TylerCaseRecord[]>([]);
  const [mappingNodes, setMappingNodes] = useState<CaseMappingNode[]>([]);
  const [selectedDocket, setSelectedDocket] = useState<string>('C-03-CV-26-004128');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [filterLevel, setFilterLevel] = useState<string>('all');
  const [isSyncing, setIsSyncing] = useState<boolean>(false);
  const [syncFeedback, setSyncFeedback] = useState<string | null>(null);

  useEffect(() => {
    const unsubscribe = tylerCaseTrackingService.subscribe((updatedCases) => {
      setCases(updatedCases);
    });
    setMappingNodes(tylerCaseTrackingService.getMappingNodes());
    return () => unsubscribe();
  }, []);

  const selectedCase = cases.find(c => c.docketNumber === selectedDocket) || cases[0];

  const handleSyncDocket = async (docketNum: string) => {
    setIsSyncing(true);
    setSyncFeedback(null);
    try {
      const res = await tylerCaseTrackingService.syncDocketUpdates(docketNum);
      setSyncFeedback(`Successfully synchronized ${res.caseRecord.courtName}! (${res.newEventsCount} new events checked)`);
      setTimeout(() => setSyncFeedback(null), 5000);
    } catch (err: any) {
      setSyncFeedback(`Sync failed: ${err.message}`);
    } finally {
      setIsSyncing(false);
    }
  };

  const filteredNodes = mappingNodes.filter(node => {
    const matchesSearch = node.docketNumber.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          node.courtName.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          node.primaryRelief.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesLevel = filterLevel === 'all' || node.courtLevel === filterLevel;
    return matchesSearch && matchesLevel;
  });

  return (
    <div className="space-y-6">
      {/* Top Banner */}
      <div className="bg-gradient-to-r from-slate-900 via-blue-950/80 to-slate-900 border border-blue-500/30 rounded-2xl p-5 shadow-xl">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div>
            <div className="flex flex-wrap items-center gap-2 mb-1.5">
              <span className="text-[10px] font-mono uppercase px-2.5 py-0.5 rounded-full bg-blue-500/20 text-blue-300 border border-blue-500/30 font-bold">
                Maryland Tyler Tech MDEC &amp; Multi-Court Topology
              </span>
              <span className="text-[10px] font-mono uppercase px-2.5 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 font-bold">
                Real-Time Docket Sync
              </span>
              <span className="text-[10px] font-mono uppercase px-2.5 py-0.5 rounded-full bg-amber-500/20 text-amber-300 border border-amber-500/30 font-bold">
                $500M / 45.85M LEU Shares
              </span>
            </div>
            <h3 className="text-xl sm:text-2xl font-black text-white tracking-tight flex items-center gap-2.5">
              <span>⚖️ Maryland Case Mapping &amp; MDEC Docket Tracking Dashboard</span>
            </h3>
            <p className="text-xs sm:text-sm text-slate-300 mt-1 max-w-4xl leading-relaxed">
              Real-time synchronization interface tracking cross-jurisdictional filings across the Circuit Court for Baltimore County, Baltimore City Circuit Court, Appellate Court of Maryland, D.C. Circuit Court of Appeals, and BNY Mellon Corporate Trust depository endpoints.
            </p>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              onClick={() => handleSyncDocket(selectedDocket)}
              disabled={isSyncing}
              className="px-4 py-2 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 hover:brightness-110 text-white text-xs font-bold shadow-md flex items-center gap-2 transition-all cursor-pointer disabled:opacity-50"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${isSyncing ? 'animate-spin' : ''}`} />
              <span>{isSyncing ? 'Syncing MDEC API...' : 'Sync MDEC Filings'}</span>
            </button>
            <a
              href="https://maryland.tylertech.cloud/OfsWeb/Home"
              target="_blank"
              rel="noreferrer"
              className="px-3.5 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold border border-slate-700 flex items-center gap-1.5 transition-colors cursor-pointer"
            >
              <span>Tyler OFS Web</span>
              <ExternalLink className="w-3.5 h-3.5 text-blue-400" />
            </a>
          </div>
        </div>

        {syncFeedback && (
          <div className="mt-3 py-1.5 px-3 rounded-lg bg-emerald-950/80 border border-emerald-800 text-emerald-300 text-xs font-mono flex items-center gap-2 animate-in fade-in duration-150">
            <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
            <span>{syncFeedback}</span>
          </div>
        )}
      </div>

      {/* Visual Jurisdiction Topology Map */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 shadow-xl space-y-4">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
          <div>
            <h4 className="text-xs font-bold text-slate-300 uppercase tracking-wider flex items-center gap-2">
              <GitMerge className="w-4 h-4 text-blue-400" />
              <span>Multi-Jurisdictional Cross-Docket Topology</span>
            </h4>
            <p className="text-[11px] text-slate-400">
              Click any court or depository node to inspect live filings, assigned judges, and extracted appearance dates
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2 text-xs">
            <div className="relative">
              <Search className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Filter dockets..."
                className="pl-8 pr-3 py-1 bg-slate-950 border border-slate-700 rounded-lg text-slate-200 text-xs focus:outline-none focus:border-blue-500"
              />
            </div>

            <select
              value={filterLevel}
              onChange={(e) => setFilterLevel(e.target.value)}
              className="px-2.5 py-1 bg-slate-950 border border-slate-700 rounded-lg text-slate-300 text-xs focus:outline-none focus:border-blue-500"
            >
              <option value="all">All Jurisdictions</option>
              <option value="State Circuit Court">State Circuit Courts</option>
              <option value="State Appellate">State Appellate</option>
              <option value="Federal Appellate">Federal Appellate</option>
              <option value="Corporate Trust Venue">Corporate Trust Venue</option>
            </select>
          </div>
        </div>

        {/* Nodes Grid View */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
          {filteredNodes.map(node => {
            const isSelected = selectedDocket === node.docketNumber;
            return (
              <div
                key={node.id}
                onClick={() => setSelectedDocket(node.docketNumber)}
                className={`p-4 rounded-xl border transition-all cursor-pointer relative overflow-hidden flex flex-col justify-between ${
                  isSelected
                    ? 'bg-blue-950/80 border-blue-400 shadow-lg shadow-blue-950/60 ring-1 ring-blue-400'
                    : 'bg-slate-950/70 hover:bg-slate-850 border-slate-800'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-1.5">
                    <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-slate-800 text-slate-300 border border-slate-700">
                      {node.courtLevel}
                    </span>
                    <span className={`text-[10px] font-mono font-bold px-2 py-0.5 rounded border ${
                      node.status === 'Show Cause Ordered' ? 'bg-red-500/20 text-red-300 border-red-500/30' :
                      node.status === 'Stay Granted' ? 'bg-blue-500/20 text-blue-300 border-blue-500/30' :
                      node.status === 'Under Ministerial Review' ? 'bg-purple-500/20 text-purple-300 border-purple-500/30' :
                      'bg-emerald-500/20 text-emerald-300 border-emerald-500/30'
                    }`}>
                      {node.status.toUpperCase()}
                    </span>
                  </div>

                  <h5 className="text-sm font-bold text-white leading-snug">
                    {node.shortLabel}
                  </h5>
                  <div className="text-xs font-mono font-bold text-blue-400 mt-0.5">
                    {node.docketNumber}
                  </div>
                  <div className="text-[11px] text-slate-400 mt-1 line-clamp-2">
                    {node.primaryRelief}
                  </div>
                </div>

                <div className="mt-3 pt-2.5 border-t border-slate-800/80 flex items-center justify-between text-[11px]">
                  <span className="text-slate-500 font-mono">{node.geographicLocation}</span>
                  <span className="text-indigo-400 font-bold flex items-center gap-1">
                    <span>Inspect</span>
                    <ArrowRight className="w-3 h-3" />
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Selected Case Deep Dive Panel */}
      {selectedCase && (
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 shadow-xl space-y-6">
          {/* Case Header Details */}
          <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4 pb-4 border-b border-slate-800">
            <div>
              <div className="flex flex-wrap items-center gap-2 mb-1">
                <span className="text-[10px] font-mono uppercase px-2 py-0.5 rounded bg-blue-500/20 text-blue-300 border border-blue-500/30 font-bold">
                  {selectedCase.courtName}
                </span>
                <span className={`text-[10px] font-mono uppercase px-2 py-0.5 rounded border font-bold ${selectedCase.statusBadgeColor}`}>
                  {selectedCase.caseStatus}
                </span>
                <span className="text-[10px] text-slate-500 font-mono">
                  Updated: {new Date(selectedCase.lastDocketUpdate).toLocaleString()}
                </span>
              </div>
              <h4 className="text-base sm:text-lg font-bold text-white">
                {selectedCase.docketNumber}: {selectedCase.caseTitle}
              </h4>
              <p className="text-xs text-slate-400 mt-0.5">
                Category: <span className="text-slate-300">{selectedCase.caseCategory}</span> | Type: <span className="text-slate-300">{selectedCase.caseType}</span>
              </p>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <button
                onClick={() => handleSyncDocket(selectedCase.docketNumber)}
                disabled={isSyncing}
                className="px-3 py-1.5 rounded-lg bg-blue-600 hover:bg-blue-500 text-white text-xs font-semibold flex items-center gap-1.5 transition-colors cursor-pointer"
              >
                <RefreshCw className={`w-3.5 h-3.5 ${isSyncing ? 'animate-spin' : ''}`} />
                <span>Pull Latest Filings</span>
              </button>
            </div>
          </div>

          {/* Key Parameters 4-Box Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            <div className="bg-slate-950 p-3 rounded-xl border border-slate-800">
              <div className="text-[10px] text-slate-500 uppercase font-mono">Presiding Jurist</div>
              <div className="text-xs font-bold text-white mt-0.5 truncate">{selectedCase.presidingJudge}</div>
            </div>
            <div className="bg-slate-950 p-3 rounded-xl border border-slate-800">
              <div className="text-[10px] text-slate-500 uppercase font-mono">Courtroom &amp; Venue</div>
              <div className="text-xs font-bold text-slate-300 mt-0.5 truncate">{selectedCase.courtroom}</div>
            </div>
            <div className="bg-slate-950 p-3 rounded-xl border border-slate-800">
              <div className="text-[10px] text-slate-500 uppercase font-mono">Total Capitalization</div>
              <div className="text-xs font-bold text-emerald-400 font-mono mt-0.5">
                ${selectedCase.financialValuationDollars?.toLocaleString('en-US', { minimumFractionDigits: 2 }) || '500,000,000.00'}
              </div>
            </div>
            <div className="bg-slate-950 p-3 rounded-xl border border-slate-800">
              <div className="text-[10px] text-slate-500 uppercase font-mono">Extracted Hearings</div>
              <div className="text-xs font-bold text-amber-300 font-mono mt-0.5">
                {selectedCase.extractedHearings.length} Scheduled Appearance(s)
              </div>
            </div>
          </div>

          {/* EXTRACTED HEARINGS & COURT SCHEDULING AUTO-POPULATION */}
          <div className="bg-slate-950 border border-slate-800 rounded-xl p-4 space-y-3">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-2 border-b border-slate-800">
              <div className="flex items-center gap-2">
                <Calendar className="w-4 h-4 text-amber-400" />
                <h5 className="text-xs font-bold text-white uppercase tracking-wider">
                  Auto-Populated Court Appearance Dates (MDEC Docket Extraction)
                </h5>
              </div>

              {onNavigateToSchedulingTab && (
                <button
                  onClick={onNavigateToSchedulingTab}
                  className="text-xs text-amber-400 hover:text-amber-300 font-bold flex items-center gap-1 cursor-pointer"
                >
                  <span>Open Court Scheduling Hub</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              )}
            </div>

            {selectedCase.extractedHearings.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pt-1">
                {selectedCase.extractedHearings.map(hearing => {
                  const hearingDate = new Date(hearing.scheduledDate);
                  const isFuture = hearingDate.getTime() > Date.now();
                  return (
                    <div
                      key={hearing.id}
                      className="bg-slate-900 border border-slate-800 hover:border-amber-500/40 rounded-xl p-3.5 flex flex-col justify-between space-y-3 transition-colors"
                    >
                      <div>
                        <div className="flex items-center justify-between gap-2 mb-1">
                          <span className="text-[10px] font-mono uppercase px-2 py-0.5 rounded bg-amber-500/20 text-amber-300 border border-amber-500/30 font-bold">
                            {hearing.eventType}
                          </span>
                          <span className="text-[10px] font-mono text-slate-400">
                            Docket Seq #{hearing.autoPopulatedFromDocketSeq}
                          </span>
                        </div>

                        <h6 className="text-xs font-bold text-white leading-snug">{hearing.title}</h6>
                        <p className="text-[11px] text-slate-400 mt-1 line-clamp-2 leading-relaxed">{hearing.description}</p>
                      </div>

                      <div className="space-y-2 pt-2 border-t border-slate-800/80 text-[11px]">
                        <div className="flex items-center justify-between text-slate-300">
                          <span className="flex items-center gap-1 text-amber-300 font-semibold">
                            <Clock className="w-3.5 h-3.5" />
                            <span>{hearingDate.toLocaleString('en-US', { dateStyle: 'medium', timeStyle: 'short' })}</span>
                          </span>
                          <span className="text-slate-500 font-mono">({hearing.durationMinutes} min)</span>
                        </div>
                        <div className="text-[10px] text-slate-400 font-mono truncate">
                          Venue: {hearing.location}
                        </div>

                        {onSelectMilestoneForScheduling && (
                          <button
                            onClick={() => onSelectMilestoneForScheduling(hearing)}
                            className="w-full py-1.5 rounded-lg bg-amber-600 hover:bg-amber-500 text-white font-bold text-[11px] shadow-sm flex items-center justify-center gap-1.5 transition-colors cursor-pointer mt-1"
                          >
                            <Calendar className="w-3 h-3" />
                            <span>Sync to Google Calendar &amp; Send Invitations</span>
                          </button>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            ) : (
              <div className="text-center py-6 text-slate-500 text-xs font-mono">
                No appearance dates currently scheduled for this docket. All filings are under active ministerial review.
              </div>
            )}
          </div>

          {/* RECENT DOCKET FILINGS & ORDERS TIMELINE */}
          <div className="space-y-3">
            <h5 className="text-xs font-bold text-slate-300 uppercase tracking-wider flex items-center justify-between">
              <span>Verified MDEC Docket Events &amp; Filings Timeline</span>
              <span className="text-[10px] font-mono text-slate-500">{selectedCase.docketEvents.length} Entries</span>
            </h5>

            <div className="space-y-2.5">
              {selectedCase.docketEvents.map(evt => (
                <div
                  key={evt.id}
                  className="bg-slate-950 p-3 rounded-xl border border-slate-800/80 flex flex-col sm:flex-row sm:items-start justify-between gap-3 text-xs"
                >
                  <div className="space-y-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="text-[10px] font-mono font-bold px-1.5 py-0.2 rounded bg-blue-500/20 text-blue-300 border border-blue-500/30">
                        Seq #{evt.docketSequence}
                      </span>
                      <span className="text-[10px] font-mono px-1.5 py-0.2 rounded bg-slate-800 text-slate-400">
                        {evt.eventCode}
                      </span>
                      <span className="text-[10px] text-slate-500 font-mono">
                        {new Date(evt.filingDate).toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' })}
                      </span>
                      {evt.urgency === 'critical' && (
                        <span className="text-[9px] font-bold px-1.5 py-0.2 rounded bg-red-500/20 text-red-300 border border-red-500/30">
                          CRITICAL
                        </span>
                      )}
                    </div>
                    <p className="text-slate-200 leading-relaxed font-sans mt-0.5">{evt.eventDescription}</p>
                    <div className="text-[10px] text-slate-400 font-mono">
                      Filed By: <span className="text-slate-300">{evt.filedBy}</span>
                      {evt.documentTitle && ` • ${evt.documentTitle}`}
                      {evt.batesRange && ` [${evt.batesRange}]`}
                    </div>
                  </div>

                  {evt.hasScheduledDate && evt.scheduledDate && (
                    <div className="bg-amber-950/40 p-2.5 rounded-lg border border-amber-800/60 shrink-0 text-right space-y-0.5 self-start sm:self-auto">
                      <div className="text-[10px] text-amber-400 font-bold uppercase font-mono">Hearing Date</div>
                      <div className="text-xs font-bold text-white font-mono">
                        {new Date(evt.scheduledDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                      </div>
                      <div className="text-[10px] text-slate-400 font-mono">
                        {new Date(evt.scheduledDate).toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' })}
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
