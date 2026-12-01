import React, { useState } from 'react';
import {
  Activity,
  Cpu,
  Dna,
  ShieldCheck,
  Zap,
  Atom,
  Layers,
  ChevronRight,
  Info,
  CheckCircle2,
  AlertTriangle,
  Search,
  Download,
  Share2,
  Lock,
  Sparkles,
  ArrowRight,
  BarChart3,
  ExternalLink,
  RefreshCw,
  Compass,
  FileCheck,
  Microscope,
  Stethoscope,
  BookOpen
} from 'lucide-react';
import {
  CLOSED_LOOP_STEPS,
  ClosedLoopStep,
  DOPAMINE_LIGANDS,
  DopamineLigand,
  SNP_TLMEM_CATALOG,
  SnpTlmemVariant,
  ENGINEERING_SYSTEMS,
  EngineeringSystem,
  ZINC_MECHANISMS
} from '../data/neurotechBioData';

type SubView = 'closedLoop' | 'dopamineSar' | 'zincMod' | 'snpTlmem' | 'engineeringCatalog';

export const NeurotechBioSystemsView: React.FC = () => {
  const [activeSubView, setActiveSubView] = useState<SubView>('closedLoop');

  // Closed Loop state
  const [selectedStepIndex, setSelectedStepIndex] = useState<number>(0);
  const [isSimulatingCycle, setIsSimulatingCycle] = useState<boolean>(false);
  const [simulatedMetrics, setSimulatedMetrics] = useState({
    daCleft: 42.8,
    odmrFreq: 2.87,
    cognitiveStress: 0.34,
    ligandDose: 0.22,
    clearanceTurnover: 1.24
  });

  // Dopamine SAR state
  const [selectedLigandId, setSelectedLigandId] = useState<string>('l-745870');
  const [sarFilterClass, setSarFilterClass] = useState<string>('All');
  const [sarSearch, setSarSearch] = useState<string>('');

  // SNP-TLMEM state
  const [selectedVariantIndex, setSelectedVariantIndex] = useState<number>(0);
  const [activeCascadeStep, setActiveCascadeStep] = useState<number>(1);
  const [generated504Doc, setGenerated504Doc] = useState<boolean>(false);

  // Engineering Catalog state
  const [catalogCategory, setCatalogCategory] = useState<string>('All');
  const [catalogSearch, setCatalogSearch] = useState<string>('');
  const [selectedSystem, setSelectedSystem] = useState<EngineeringSystem | null>(null);

  // Simulation handler for closed loop
  const handleTriggerSimulation = () => {
    setIsSimulatingCycle(true);
    let step = 0;
    const interval = setInterval(() => {
      setSelectedStepIndex(step);
      step++;
      // Jitter metrics slightly
      setSimulatedMetrics({
        daCleft: Number((38 + Math.random() * 12).toFixed(1)),
        odmrFreq: Number((2.85 + Math.random() * 0.04).toFixed(3)),
        cognitiveStress: Number((0.25 + Math.random() * 0.2).toFixed(2)),
        ligandDose: Number((0.18 + Math.random() * 0.1).toFixed(2)),
        clearanceTurnover: Number((1.1 + Math.random() * 0.3).toFixed(2))
      });
      if (step >= CLOSED_LOOP_STEPS.length) {
        clearInterval(interval);
        setTimeout(() => setIsSimulatingCycle(false), 800);
      }
    }, 600);
  };

  const currentStep = CLOSED_LOOP_STEPS[selectedStepIndex];
  const currentLigand = DOPAMINE_LIGANDS.find(l => l.id === selectedLigandId) || DOPAMINE_LIGANDS[0];
  const currentVariant = SNP_TLMEM_CATALOG[selectedVariantIndex];

  const filteredLigands = DOPAMINE_LIGANDS.filter(lig => {
    const matchesSearch = lig.name.toLowerCase().includes(sarSearch.toLowerCase()) ||
                          lig.code.toLowerCase().includes(sarSearch.toLowerCase()) ||
                          lig.targetFocus.toLowerCase().includes(sarSearch.toLowerCase());
    const matchesFilter = sarFilterClass === 'All' || lig.class === sarFilterClass || lig.targetFocus.includes(sarFilterClass);
    return matchesSearch && matchesFilter;
  });

  const filteredSystems = ENGINEERING_SYSTEMS.filter(sys => {
    const matchesSearch = sys.name.toLowerCase().includes(catalogSearch.toLowerCase()) ||
                          sys.purpose.toLowerCase().includes(catalogSearch.toLowerCase()) ||
                          sys.components.toLowerCase().includes(catalogSearch.toLowerCase()) ||
                          sys.cryptoStandards.toLowerCase().includes(catalogSearch.toLowerCase());
    const matchesCat = catalogCategory === 'All' || sys.category === catalogCategory;
    return matchesSearch && matchesCat;
  });

  return (
    <div className="space-y-6">
      {/* Top Banner / Merged Project Header */}
      <div className="bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900 border border-indigo-500/30 rounded-2xl p-5 shadow-2xl relative overflow-hidden">
        <div className="absolute -right-16 -top-16 w-64 h-64 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 relative z-10">
          <div>
            <div className="flex flex-wrap items-center gap-2 mb-2">
              <span className="text-[10px] font-mono uppercase px-2.5 py-0.5 rounded-full bg-indigo-500/20 text-indigo-300 border border-indigo-400/30 font-bold">
                Merged Applet: 01f279c9-14bd-4d5a-9e1f-833810b9d60f
              </span>
              <span className="text-[10px] font-mono uppercase px-2.5 py-0.5 rounded-full bg-cyan-500/20 text-cyan-300 border border-cyan-400/30 font-bold">
                Bio-Inorganic &amp; Neurotech Portal
              </span>
              <span className="text-[10px] font-mono uppercase px-2.5 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-400/30 font-bold">
                NIST PQC Agility (FIPS 203/204)
              </span>
            </div>
            <h2 className="text-xl sm:text-2xl font-black text-white tracking-tight flex items-center gap-2.5">
              <span>🧠 Neurotechnology, Bioinformatics &amp; Engineering Systems</span>
            </h2>
            <p className="text-xs sm:text-sm text-slate-300 mt-1 max-w-4xl leading-relaxed">
              Consolidated operational suite unifying closed-loop indirect neurotransmitter modulation, D<sub>4</sub>/D<sub>5</sub> GPCR phenethylamine SAR, bioinorganic zinc-modulated HIV-1 eradication (ZINC-MOD), the 5-tier SNP-TLMEM genomic evidence matrix for ADA § 504 / § 1983, and the 38 Proposed Technical Systems taxonomy.
            </p>
          </div>

          <div className="flex items-center gap-2 self-start lg:self-center shrink-0">
            <a
              href="/assets/aistudio/downloaded-image_454469ea.jpeg"
              target="_blank"
              rel="noreferrer"
              className="px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold border border-slate-700 flex items-center gap-1.5 transition-colors"
            >
              <ExternalLink className="w-3.5 h-3.5 text-indigo-400" />
              <span>Diagram Spec</span>
            </a>
          </div>
        </div>

        {/* Sub-navigation Tabs */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2 mt-5 pt-4 border-t border-slate-800/80">
          <button
            onClick={() => setActiveSubView('closedLoop')}
            className={`flex items-center justify-center gap-2 px-3 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
              activeSubView === 'closedLoop'
                ? 'bg-gradient-to-r from-indigo-600 to-blue-600 text-white shadow-lg shadow-indigo-950/60 border border-indigo-400/50'
                : 'bg-slate-900/80 hover:bg-slate-850 text-slate-300 border border-slate-800'
            }`}
          >
            <Zap className="w-3.5 h-3.5 text-amber-300" />
            <span className="truncate">1. Closed-Loop Circuit</span>
          </button>

          <button
            onClick={() => setActiveSubView('dopamineSar')}
            className={`flex items-center justify-center gap-2 px-3 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
              activeSubView === 'dopamineSar'
                ? 'bg-gradient-to-r from-teal-700 to-emerald-600 text-white shadow-lg shadow-teal-950/60 border border-teal-400/50'
                : 'bg-slate-900/80 hover:bg-slate-850 text-slate-300 border border-slate-800'
            }`}
          >
            <Atom className="w-3.5 h-3.5 text-teal-300" />
            <span className="truncate">2. D4/D5 SAR Explorer</span>
          </button>

          <button
            onClick={() => setActiveSubView('zincMod')}
            className={`flex items-center justify-center gap-2 px-3 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
              activeSubView === 'zincMod'
                ? 'bg-gradient-to-r from-cyan-600 to-blue-600 text-white shadow-lg shadow-cyan-950/60 border border-cyan-400/50'
                : 'bg-slate-900/80 hover:bg-slate-850 text-slate-300 border border-slate-800'
            }`}
          >
            <Microscope className="w-3.5 h-3.5 text-cyan-300" />
            <span className="truncate">3. ZINC-MOD Adjuvant</span>
          </button>

          <button
            onClick={() => setActiveSubView('snpTlmem')}
            className={`flex items-center justify-center gap-2 px-3 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
              activeSubView === 'snpTlmem'
                ? 'bg-gradient-to-r from-purple-600 to-pink-600 text-white shadow-lg shadow-purple-950/60 border border-purple-400/50'
                : 'bg-slate-900/80 hover:bg-slate-850 text-slate-300 border border-slate-800'
            }`}
          >
            <Dna className="w-3.5 h-3.5 text-pink-300" />
            <span className="truncate">4. SNP-TLMEM (ADA 504)</span>
          </button>

          <button
            onClick={() => setActiveSubView('engineeringCatalog')}
            className={`flex items-center justify-center gap-2 px-3 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
              activeSubView === 'engineeringCatalog'
                ? 'bg-gradient-to-r from-amber-600 to-orange-600 text-white shadow-lg shadow-amber-950/60 border border-amber-400/50'
                : 'bg-slate-900/80 hover:bg-slate-850 text-slate-300 border border-slate-800'
            }`}
          >
            <Layers className="w-3.5 h-3.5 text-amber-300" />
            <span className="truncate">5. 38 Systems Taxonomy</span>
          </button>
        </div>
      </div>

      {/* ========================================================================= */}
      {/* 1. CLOSED-LOOP INDIRECT NEUROTRANSMITTER MODULATION SYSTEM ARCHITECTURE */}
      {/* ========================================================================= */}
      {activeSubView === 'closedLoop' && (
        <div className="space-y-6">
          {/* Controls & Status Bar */}
          <div className="bg-slate-900 border border-slate-800 rounded-xl p-4 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
            <div>
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse" />
                <h3 className="text-sm font-bold text-white uppercase tracking-wider">
                  Closed-Loop Biosensing &amp; Targeted Delivery Architecture
                </h3>
              </div>
              <p className="text-xs text-slate-400 mt-0.5">
                Real-time feedback loop linking interstitial aptamer detection, NV nanodiamond optical readout, edge AI deliberation, and receptor release.
              </p>
            </div>

            <div className="flex items-center gap-3">
              <button
                onClick={handleTriggerSimulation}
                disabled={isSimulatingCycle}
                className="px-4 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold shadow-md shadow-indigo-900/40 flex items-center gap-2 transition-all cursor-pointer disabled:opacity-50"
              >
                <RefreshCw className={`w-3.5 h-3.5 ${isSimulatingCycle ? 'animate-spin' : ''}`} />
                <span>{isSimulatingCycle ? 'Simulating Dynamic Cycle...' : 'Run 7-Stage Feedback Cycle'}</span>
              </button>
            </div>
          </div>

          {/* Live Telemetry KPI Bar */}
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
            <div className="bg-slate-900/90 border border-slate-800 rounded-xl p-3">
              <div className="text-[10px] text-slate-400 font-mono">1. DA Cleft Conc.</div>
              <div className="text-lg font-bold text-emerald-400 mt-1">{simulatedMetrics.daCleft} <span className="text-xs text-slate-500">nM</span></div>
              <div className="text-[10px] text-slate-500 mt-0.5">Aptamer Biosensor</div>
            </div>
            <div className="bg-slate-900/90 border border-slate-800 rounded-xl p-3">
              <div className="text-[10px] text-slate-400 font-mono">2. NV-ODMR Resonance</div>
              <div className="text-lg font-bold text-cyan-400 mt-1">{simulatedMetrics.odmrFreq} <span className="text-xs text-slate-500">GHz</span></div>
              <div className="text-[10px] text-slate-500 mt-0.5">Nanodiamond Spin</div>
            </div>
            <div className="bg-slate-900/90 border border-slate-800 rounded-xl p-3">
              <div className="text-[10px] text-slate-400 font-mono">4. Cognitive Stress Index</div>
              <div className="text-lg font-bold text-amber-400 mt-1">{simulatedMetrics.cognitiveStress} <span className="text-xs text-slate-500">ratio</span></div>
              <div className="text-[10px] text-slate-500 mt-0.5">Edge LLM Scaffolding</div>
            </div>
            <div className="bg-slate-900/90 border border-slate-800 rounded-xl p-3">
              <div className="text-[10px] text-slate-400 font-mono">5. Micro-Dose Delivery</div>
              <div className="text-lg font-bold text-pink-400 mt-1">{simulatedMetrics.ligandDose} <span className="text-xs text-slate-500">pmol</span></div>
              <div className="text-[10px] text-slate-500 mt-0.5">Electrophoretic Array</div>
            </div>
            <div className="bg-slate-900/90 border border-slate-800 rounded-xl p-3">
              <div className="text-[10px] text-slate-400 font-mono">7. Metabolite Turnover</div>
              <div className="text-lg font-bold text-purple-400 mt-1">{simulatedMetrics.clearanceTurnover} <span className="text-xs text-slate-500">µM/min</span></div>
              <div className="text-[10px] text-slate-500 mt-0.5">HVA / DOPAC Loop</div>
            </div>
          </div>

          {/* Interactive Flowchart / Circuit Visualizer */}
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 shadow-xl">
            <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-4 flex items-center justify-between">
              <span>Interactive 7-Stage Architectural Pipeline</span>
              <span className="text-slate-500 lowercase font-normal">Click any step to inspect hardware &amp; legal specs</span>
            </h4>

            {/* Stepper Buttons */}
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-2">
              {CLOSED_LOOP_STEPS.map((step, idx) => {
                const isSelected = selectedStepIndex === idx;
                return (
                  <button
                    key={step.id}
                    onClick={() => setSelectedStepIndex(idx)}
                    className={`text-left p-3 rounded-xl border transition-all cursor-pointer relative overflow-hidden ${
                      isSelected
                        ? 'bg-indigo-950 border-indigo-400 text-white shadow-md shadow-indigo-950 ring-1 ring-indigo-400'
                        : 'bg-slate-950/60 hover:bg-slate-850 border-slate-800 text-slate-300'
                    }`}
                  >
                    <div className="flex items-center justify-between mb-1">
                      <span className={`text-[10px] font-mono font-bold px-1.5 py-0.2 rounded ${
                        isSelected ? 'bg-indigo-600 text-white' : 'bg-slate-800 text-slate-400'
                      }`}>
                        Stage {step.stepNumber}
                      </span>
                      {isSelected && <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />}
                    </div>
                    <div className="text-xs font-bold line-clamp-1">{step.shortLabel}</div>
                    <div className="text-[10px] text-slate-400 mt-1 line-clamp-1 capitalize">{step.category} node</div>
                  </button>
                );
              })}
            </div>

            {/* Selected Step Deep Dive Card */}
            <div className="mt-6 bg-slate-950 border border-slate-800 rounded-xl p-5">
              <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-3 pb-4 border-b border-slate-800">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-indigo-600/30 border border-indigo-500/40 flex items-center justify-center text-indigo-300 font-bold text-lg">
                    {currentStep.stepNumber}
                  </div>
                  <div>
                    <span className="text-[10px] uppercase font-mono px-2 py-0.5 rounded bg-indigo-500/20 text-indigo-300 border border-indigo-500/30">
                      {currentStep.category.toUpperCase()} NODE
                    </span>
                    <h3 className="text-base sm:text-lg font-bold text-white mt-0.5">{currentStep.name}</h3>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <span className="text-xs text-slate-400">Step {selectedStepIndex + 1} of 7</span>
                  <div className="flex items-center gap-1">
                    <button
                      onClick={() => setSelectedStepIndex(Math.max(0, selectedStepIndex - 1))}
                      disabled={selectedStepIndex === 0}
                      className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 disabled:opacity-30 cursor-pointer"
                    >
                      ←
                    </button>
                    <button
                      onClick={() => setSelectedStepIndex(Math.min(CLOSED_LOOP_STEPS.length - 1, selectedStepIndex + 1))}
                      disabled={selectedStepIndex === CLOSED_LOOP_STEPS.length - 1}
                      className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 disabled:opacity-30 cursor-pointer"
                    >
                      →
                    </button>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mt-4">
                <div className="lg:col-span-2 space-y-4">
                  <div>
                    <h5 className="text-xs font-bold text-slate-300 uppercase tracking-wider mb-1">Functional Description</h5>
                    <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">{currentStep.description}</p>
                  </div>

                  <div>
                    <h5 className="text-xs font-bold text-slate-300 uppercase tracking-wider mb-1">Biophysical &amp; Algorithmic Mechanism</h5>
                    <p className="text-xs sm:text-sm text-slate-400 leading-relaxed bg-slate-900/60 p-3 rounded-lg border border-slate-800/80 font-mono">
                      {currentStep.technicalMechanism}
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                    <div className="bg-slate-900/80 p-3 rounded-lg border border-slate-800">
                      <div className="text-[10px] text-slate-500 font-mono uppercase">Hardware Substrate</div>
                      <div className="text-xs font-bold text-slate-200 mt-1">{currentStep.hardwareSubstrate}</div>
                    </div>
                    <div className="bg-slate-900/80 p-3 rounded-lg border border-slate-800">
                      <div className="text-[10px] text-slate-500 font-mono uppercase">Security &amp; Cryptography</div>
                      <div className="text-xs font-bold text-amber-300 mt-1">{currentStep.securityStandard}</div>
                    </div>
                  </div>

                  <div className="bg-indigo-950/40 border border-indigo-800/60 p-3.5 rounded-lg">
                    <div className="text-[10px] text-indigo-400 font-bold uppercase tracking-wider flex items-center gap-1.5 mb-1">
                      <ShieldCheck className="w-3.5 h-3.5" />
                      <span>Evidentiary &amp; Legal Significance</span>
                    </div>
                    <p className="text-xs text-indigo-200 leading-snug">{currentStep.legalSignificance}</p>
                  </div>
                </div>

                {/* Right: Live Step Telemetry Panel */}
                <div className="bg-slate-900 p-4 rounded-xl border border-slate-800 space-y-4">
                  <h5 className="text-xs font-bold text-slate-200 uppercase tracking-wider flex items-center justify-between">
                    <span>Node Telemetry Metrics</span>
                    <span className="text-[10px] font-mono text-emerald-400">ONLINE</span>
                  </h5>

                  <div className="space-y-3">
                    {currentStep.telemetryMetrics.map((met, i) => (
                      <div key={i} className="bg-slate-950 p-2.5 rounded-lg border border-slate-800/80">
                        <div className="text-[10px] text-slate-400 font-mono">{met.label}</div>
                        <div className="text-base font-bold text-white mt-0.5 flex items-baseline justify-between">
                          <span>{met.value} <span className="text-xs text-slate-500 font-normal">{met.unit}</span></span>
                          <span className="text-[9px] font-mono px-1.5 py-0.2 rounded bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
                            {met.status.toUpperCase()}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="pt-2 border-t border-slate-800 text-[10px] text-slate-500 space-y-1">
                    <div>• Closed-Loop Duty Cycle: <span className="text-slate-300 font-mono">12.5%</span></div>
                    <div>• Cryptographic Envelope: <span className="text-slate-300 font-mono">ML-KEM-1024</span></div>
                    <div>• Audit Trail Destination: <span className="text-indigo-400 font-mono">OSI-P WORM Log</span></div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* 2. D4 & D5 DOPAMINE RECEPTOR PHENETHYLAMINE SAR EXPLORER */}
      {/* ========================================================================= */}
      {activeSubView === 'dopamineSar' && (
        <div className="space-y-6">
          {/* Header Description */}
          <div className="bg-slate-900 border border-slate-800 rounded-xl p-5">
            <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
              <div>
                <span className="text-[10px] font-mono uppercase px-2 py-0.5 rounded bg-teal-500/20 text-teal-300 border border-teal-500/30 font-bold">
                  Class A GPCR Structure-Activity Relationship (SAR) Engine
                </span>
                <h3 className="text-lg font-bold text-white mt-1">
                  D<sub>4</sub> &amp; D<sub>5</sub> Receptor Phenethylamine SAR &amp; Subtype Selectivity
                </h3>
                <p className="text-xs text-slate-400 mt-1 max-w-3xl leading-relaxed">
                  Decoupling therapeutic prefrontal cognitive enhancement from striatal extrapyramidal motor dysfunction. Exploring why D<sub>4</sub> diverges at 53% homology with an expanded Secondary Binding Pocket (SBP), whereas D<sub>5</sub> requires rigid dihedral locks to discriminate against D<sub>1</sub>.
                </p>
              </div>

              <div className="flex items-center gap-2">
                <span className="text-xs font-mono px-2.5 py-1 rounded-lg bg-teal-950 text-teal-300 border border-teal-800">
                  Asp<sup>3.32</sup> Anchor Active
                </span>
              </div>
            </div>
          </div>

          {/* Homology Comparison Cards: D2-like vs D1-like */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="bg-slate-900/90 rounded-xl p-5 border border-teal-500/30 space-y-3">
              <div className="flex justify-between items-start">
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-wider text-teal-300 bg-teal-500/20 px-2 py-0.5 rounded border border-teal-500/30">
                    Gαi/o Coupled • Prefrontal Gating
                  </span>
                  <h4 className="text-base font-bold text-white mt-1">D<sub>2</sub>-like Subfamily (D<sub>2</sub>, D<sub>3</sub>, D<sub>4</sub>)</h4>
                </div>
                <span className="text-2xl">⚡</span>
              </div>
              <p className="text-xs text-slate-300 leading-relaxed">
                While D<sub>2</sub> and D<sub>3</sub> share ~75% transmembrane homology, D<sub>4</sub> diverges drastically with only <strong>53% homology</strong>. This evolutionary gap creates a uniquely spacious and flexible Secondary Binding Pocket (SBP) along EL2 and TM7.
              </p>
              <div className="space-y-1.5 text-xs pt-1 border-t border-slate-800">
                <div className="flex justify-between py-1 border-b border-slate-800/80">
                  <span className="text-slate-400">Primary Anchor:</span>
                  <span className="font-mono text-white">Asp<sup>3.32</sup> (TM3 Salt Bridge)</span>
                </div>
                <div className="flex justify-between py-1 border-b border-slate-800/80">
                  <span className="text-slate-400">D<sub>4</sub> SBP Pocket Divergence:</span>
                  <span className="font-mono text-teal-300 font-semibold">Phe<sup>186</sup> (EL2) &amp; Phe<sup>339</sup>/Phe<sup>340</sup> (TM7)</span>
                </div>
                <div className="flex justify-between py-1">
                  <span className="text-slate-400">Selectivity Driver:</span>
                  <span className="text-slate-200">Bulky N-aralkyl / 4-arylpiperazine extensions</span>
                </div>
              </div>
            </div>

            <div className="bg-slate-900/90 rounded-xl p-5 border border-amber-500/30 space-y-3">
              <div className="flex justify-between items-start">
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-wider text-amber-300 bg-amber-500/20 px-2 py-0.5 rounded border border-amber-500/30">
                    Gαs/olf Coupled • LTP &amp; Synaptic Plasticity
                  </span>
                  <h4 className="text-base font-bold text-white mt-1">D<sub>1</sub>-like Subfamily (D<sub>1</sub>, D<sub>5</sub>)</h4>
                </div>
                <span className="text-2xl">🔥</span>
              </div>
              <p className="text-xs text-slate-300 leading-relaxed">
                D<sub>1</sub> and D<sub>5</sub> share <strong>&gt;80% overall identity</strong> and &gt;90% homology within the TM ligand binding domain. Discriminating D<sub>5</sub> over D<sub>1</sub> with flexible molecules is notoriously difficult, requiring rigid dihedral constraint.
              </p>
              <div className="space-y-1.5 text-xs pt-1 border-t border-slate-800">
                <div className="flex justify-between py-1 border-b border-slate-800/80">
                  <span className="text-slate-400">Catechol Anchor:</span>
                  <span className="font-mono text-white">Ser<sup>5.42</sup> &amp; Ser<sup>5.46</sup> (TM5 H-Bonds)</span>
                </div>
                <div className="flex justify-between py-1 border-b border-slate-800/80">
                  <span className="text-slate-400">Orthosteric Lid Feature:</span>
                  <span className="font-mono text-amber-300 font-semibold">Tightly constrained pocket ceiling</span>
                </div>
                <div className="flex justify-between py-1">
                  <span className="text-slate-400">Selectivity Driver:</span>
                  <span className="text-slate-200">Dihedral lock (3-benzazepines) &amp; non-catechol biaryls</span>
                </div>
              </div>
            </div>
          </div>

          {/* Ligand Database & Affinity Comparison */}
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 space-y-4">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
              <div>
                <h4 className="text-sm font-bold text-white uppercase tracking-wider flex items-center gap-2">
                  <BarChart3 className="w-4 h-4 text-teal-400" />
                  <span>Curated GPCR Benchmark Ligand Suite</span>
                </h4>
                <p className="text-xs text-slate-400">Ki (nM) affinity profile across all 5 dopamine receptor subtypes</p>
              </div>

              {/* Filters */}
              <div className="flex flex-wrap items-center gap-2">
                <div className="relative">
                  <Search className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={sarSearch}
                    onChange={(e) => setSarSearch(e.target.value)}
                    placeholder="Search ligand..."
                    className="pl-8 pr-3 py-1 text-xs bg-slate-950 border border-slate-700 rounded-lg text-slate-200 focus:outline-none focus:border-teal-500"
                  />
                </div>

                <select
                  value={sarFilterClass}
                  onChange={(e) => setSarFilterClass(e.target.value)}
                  className="px-2.5 py-1 text-xs bg-slate-950 border border-slate-700 rounded-lg text-slate-300 focus:outline-none focus:border-teal-500"
                >
                  <option value="All">All Classes</option>
                  <option value="D4 Selective">D4 Selective</option>
                  <option value="D1/D5 Agonist">D1/D5 Agonist</option>
                  <option value="Agonist">Full Agonists</option>
                  <option value="Antagonist">Antagonists</option>
                </select>
              </div>
            </div>

            {/* Ligand Selection Table */}
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs border-collapse">
                <thead>
                  <tr className="border-b border-slate-800 text-[10px] text-slate-400 uppercase font-mono">
                    <th className="py-2 px-3">Ligand</th>
                    <th className="py-2 px-3">Class</th>
                    <th className="py-2 px-3 text-right">D<sub>1</sub> Ki (nM)</th>
                    <th className="py-2 px-3 text-right">D<sub>2</sub> Ki (nM)</th>
                    <th className="py-2 px-3 text-right">D<sub>3</sub> Ki (nM)</th>
                    <th className="py-2 px-3 text-right font-bold text-teal-400">D<sub>4</sub> Ki (nM)</th>
                    <th className="py-2 px-3 text-right font-bold text-amber-400">D<sub>5</sub> Ki (nM)</th>
                    <th className="py-2 px-3">Selectivity Ratio</th>
                    <th className="py-2 px-3 text-center">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800/60 font-mono">
                  {filteredLigands.map(lig => {
                    const isSelected = lig.id === selectedLigandId;
                    return (
                      <tr
                        key={lig.id}
                        onClick={() => setSelectedLigandId(lig.id)}
                        className={`transition-colors cursor-pointer ${
                          isSelected ? 'bg-teal-950/60 text-white font-semibold' : 'hover:bg-slate-850/50 text-slate-300'
                        }`}
                      >
                        <td className="py-2.5 px-3">
                          <div className="font-sans font-bold text-white">{lig.name}</div>
                          <div className="text-[10px] text-slate-400 font-mono">{lig.code} • {lig.targetFocus}</div>
                        </td>
                        <td className="py-2.5 px-3">
                          <span className={`text-[10px] font-sans px-2 py-0.5 rounded ${
                            lig.class === 'Agonist' ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30' :
                            lig.class === 'Antagonist' ? 'bg-red-500/20 text-red-300 border border-red-500/30' :
                            'bg-amber-500/20 text-amber-300 border border-amber-500/30'
                          }`}>
                            {lig.class}
                          </span>
                        </td>
                        <td className="py-2.5 px-3 text-right">{lig.d1Ki.toLocaleString()}</td>
                        <td className="py-2.5 px-3 text-right">{lig.d2Ki.toLocaleString()}</td>
                        <td className="py-2.5 px-3 text-right">{lig.d3Ki.toLocaleString()}</td>
                        <td className="py-2.5 px-3 text-right font-bold text-teal-400">{lig.d4Ki.toLocaleString()}</td>
                        <td className="py-2.5 px-3 text-right font-bold text-amber-400">{lig.d5Ki.toLocaleString()}</td>
                        <td className="py-2.5 px-3 font-sans text-[11px] text-slate-300">{lig.selectivityRatio}</td>
                        <td className="py-2.5 px-3 text-center">
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              setSelectedLigandId(lig.id);
                            }}
                            className={`px-2 py-1 rounded text-[10px] font-sans font-bold cursor-pointer ${
                              isSelected ? 'bg-teal-600 text-white' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
                            }`}
                          >
                            Inspect
                          </button>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>

            {/* Selected Ligand Deep Dive */}
            <div className="mt-4 bg-slate-950 p-5 rounded-xl border border-slate-800 space-y-4">
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 pb-3 border-b border-slate-800">
                <div>
                  <div className="flex items-center gap-2">
                    <h5 className="text-base font-bold text-white">{currentLigand.name} ({currentLigand.code})</h5>
                    <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-teal-500/20 text-teal-300 border border-teal-500/30">
                      {currentLigand.targetFocus}
                    </span>
                  </div>
                  <p className="text-xs text-slate-400 mt-0.5">{currentLigand.clinicalSignificance}</p>
                </div>

                <div className="text-right">
                  <div className="text-[10px] text-slate-500 uppercase font-mono">Intrinsic Efficacy (Emax)</div>
                  <div className="text-sm font-bold text-white font-mono">{currentLigand.emax}%</div>
                </div>
              </div>

              {/* Visual Affinity Bar Chart (Log Scale Ki) */}
              <div className="space-y-2">
                <div className="text-xs font-bold text-slate-300 uppercase tracking-wider">Subtype Binding Affinities (Ki in nM, lower is tighter)</div>
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
                  <div className="bg-slate-900 p-3 rounded-lg border border-slate-800">
                    <div className="flex justify-between text-xs mb-1">
                      <span className="text-slate-400">D<sub>4</sub> Affinity (Target)</span>
                      <span className="font-mono font-bold text-teal-400">{currentLigand.d4Ki} nM</span>
                    </div>
                    <div className="w-full bg-slate-850 h-2 rounded-full overflow-hidden">
                      <div
                        className="bg-teal-400 h-full rounded-full"
                        style={{ width: `${Math.min(100, Math.max(5, (1 / Math.log10(currentLigand.d4Ki + 2)) * 60))}%` }}
                      />
                    </div>
                  </div>

                  <div className="bg-slate-900 p-3 rounded-lg border border-slate-800">
                    <div className="flex justify-between text-xs mb-1">
                      <span className="text-slate-400">D<sub>2</sub> Affinity (Off-Target Motor)</span>
                      <span className="font-mono font-bold text-red-400">{currentLigand.d2Ki} nM</span>
                    </div>
                    <div className="w-full bg-slate-850 h-2 rounded-full overflow-hidden">
                      <div
                        className="bg-red-400 h-full rounded-full"
                        style={{ width: `${Math.min(100, Math.max(5, (1 / Math.log10(currentLigand.d2Ki + 2)) * 60))}%` }}
                      />
                    </div>
                  </div>

                  <div className="bg-slate-900 p-3 rounded-lg border border-slate-800">
                    <div className="flex justify-between text-xs mb-1">
                      <span className="text-slate-400">D<sub>5</sub> Affinity</span>
                      <span className="font-mono font-bold text-amber-400">{currentLigand.d5Ki} nM</span>
                    </div>
                    <div className="w-full bg-slate-850 h-2 rounded-full overflow-hidden">
                      <div
                        className="bg-amber-400 h-full rounded-full"
                        style={{ width: `${Math.min(100, Math.max(5, (1 / Math.log10(currentLigand.d5Ki + 2)) * 60))}%` }}
                      />
                    </div>
                  </div>
                </div>
              </div>

              {/* Binding Coordinates & SBP Engagement */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                <div className="bg-slate-900 p-3 rounded-lg border border-slate-800">
                  <div className="text-[10px] text-slate-500 uppercase font-mono">Secondary Binding Pocket (SBP) Status</div>
                  <div className="text-xs font-bold text-white mt-1 flex items-center gap-2">
                    <span>Engagement Level:</span>
                    <span className="px-2 py-0.5 rounded bg-teal-500/20 text-teal-300 border border-teal-500/30">
                      {currentLigand.sbpEngagement}
                    </span>
                  </div>
                </div>

                <div className="bg-slate-900 p-3 rounded-lg border border-slate-800">
                  <div className="text-[10px] text-slate-500 uppercase font-mono">Primary Interacting Residues</div>
                  <div className="flex flex-wrap gap-1 mt-1">
                    {currentLigand.primaryResidues.map((res, idx) => (
                      <span key={idx} className="text-[10px] font-mono px-2 py-0.5 rounded bg-slate-800 text-slate-300 border border-slate-700">
                        {res}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* 3. BIOINORGANIC & ZINC-MODULATED HIV-1 ERADICATION (ZINC-MOD) */}
      {/* ========================================================================= */}
      {activeSubView === 'zincMod' && (
        <div className="space-y-6">
          {/* Header Banner */}
          <div className="bg-slate-900 border border-cyan-500/30 rounded-xl p-5">
            <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
              <div>
                <span className="text-[10px] font-mono uppercase px-2 py-0.5 rounded bg-cyan-500/20 text-cyan-300 border border-cyan-500/30 font-bold">
                  Bioinorganic &amp; Host-Directed Adjuvant Therapy (ZINC-MOD)
                </span>
                <h3 className="text-lg font-bold text-white mt-1">
                  Targeting Retroviral Capsid Assembly &amp; Reconstituting Exhausted Dendritic Cells
                </h3>
                <p className="text-xs text-slate-400 mt-1 max-w-3xl leading-relaxed">
                  Defensive architectural disclosure dedicated to public domain under CC0 1.0 Universal. Combines NCp7 zinc finger ejection, autologous monocyte-derived adjuvant cells (Zn-MDAC), and epigenetic latent reservoir shock &amp; kill without genotoxic double-strand DNA cleavage.
                </p>
              </div>

              <div className="flex items-center gap-2">
                <span className="text-xs font-mono px-2.5 py-1 rounded-lg bg-cyan-950 text-cyan-300 border border-cyan-800">
                  Non-Genotoxic • No Cas9
                </span>
              </div>
            </div>
          </div>

          {/* 4 Pillars of Zinc Modulation */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {ZINC_MECHANISMS.map(mech => (
              <div key={mech.id} className="bg-slate-900 border border-slate-800 hover:border-cyan-500/40 rounded-xl p-5 space-y-3 transition-colors">
                <div className="flex items-start justify-between">
                  <div>
                    <h4 className="text-sm font-bold text-white">{mech.title}</h4>
                    <p className="text-[11px] text-cyan-400 font-semibold">{mech.subtitle}</p>
                  </div>
                  <div className="w-8 h-8 rounded-lg bg-cyan-950 border border-cyan-800 flex items-center justify-center text-cyan-300 shrink-0">
                    <Atom className="w-4 h-4" />
                  </div>
                </div>

                <p className="text-xs text-slate-300 leading-relaxed">{mech.description}</p>

                <div className="bg-slate-950 p-3 rounded-lg border border-slate-800/80 text-xs font-mono text-slate-400">
                  <div className="text-[10px] text-slate-500 uppercase font-sans font-bold mb-1">Molecular Mechanism:</div>
                  {mech.biochemicalDetails}
                </div>

                <div className="pt-2 border-t border-slate-800 flex items-center justify-between text-xs">
                  <span className="text-slate-400">Clinical Efficacy:</span>
                  <span className="text-emerald-300 font-medium text-right max-w-xs text-[11px]">{mech.clinicalImpact}</span>
                </div>
              </div>
            ))}
          </div>

          {/* Comparative Matrix: ZINC-MOD vs CRISPR/Cas9 */}
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 space-y-4">
            <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider">
              Comparative Safety &amp; Mechanism Matrix: Bioinorganic ZINC-MOD vs Gene Editing
            </h4>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs border-collapse">
                <thead>
                  <tr className="border-b border-slate-800 text-[10px] text-slate-400 uppercase font-mono">
                    <th className="py-2.5 px-3">Evaluation Parameter</th>
                    <th className="py-2.5 px-3 text-cyan-300 font-bold bg-cyan-950/30">ZINC-MOD Adjuvant Platform</th>
                    <th className="py-2.5 px-3 text-slate-400">CRISPR/Cas9 Inactivation</th>
                    <th className="py-2.5 px-3 text-slate-400">Zinc Finger Nucleases (ZFN)</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800/60 font-mono text-[11px]">
                  <tr>
                    <td className="py-2.5 px-3 font-sans font-semibold text-white">Mechanism of Action</td>
                    <td className="py-2.5 px-3 text-cyan-200 bg-cyan-950/20">Protein-level NCp7 disruption &amp; Zn-MDAC DC priming</td>
                    <td className="py-2.5 px-3 text-slate-400">Endonuclease DNA double-strand breaks (DSBs)</td>
                    <td className="py-2.5 px-3 text-slate-400">FokI catalytic cleavage of host DNA</td>
                  </tr>
                  <tr>
                    <td className="py-2.5 px-3 font-sans font-semibold text-white">Off-Target Mutagenesis Risk</td>
                    <td className="py-2.5 px-3 text-emerald-300 font-bold bg-cyan-950/20">Zero (Non-genotoxic, no genomic cuts)</td>
                    <td className="py-2.5 px-3 text-red-400">High (Off-target cleavage &amp; translocations)</td>
                    <td className="py-2.5 px-3 text-amber-400">Moderate to High (FokI homodimer cleavage)</td>
                  </tr>
                  <tr>
                    <td className="py-2.5 px-3 font-sans font-semibold text-white">Immunogenicity to Delivery Vector</td>
                    <td className="py-2.5 px-3 text-emerald-300 font-bold bg-cyan-950/20">Minimal (Autologous cells &amp; physiological zinc)</td>
                    <td className="py-2.5 px-3 text-red-400">Severe (Pre-existing anti-Cas9 antibodies)</td>
                    <td className="py-2.5 px-3 text-amber-400">Moderate (Foreign protein neutralization)</td>
                  </tr>
                  <tr>
                    <td className="py-2.5 px-3 font-sans font-semibold text-white">Reconstitution of INR Patients</td>
                    <td className="py-2.5 px-3 text-cyan-200 bg-cyan-950/20">Directly rescues CD80/CD86 &amp; IL-12 signaling</td>
                    <td className="py-2.5 px-3 text-slate-400">No intrinsic immunologic reconstitution</td>
                    <td className="py-2.5 px-3 text-slate-400">No intrinsic immunologic reconstitution</td>
                  </tr>
                  <tr>
                    <td className="py-2.5 px-3 font-sans font-semibold text-white">Patent &amp; Regulatory Status</td>
                    <td className="py-2.5 px-3 text-cyan-200 bg-cyan-950/20">CC0 1.0 Universal Defensive Publication</td>
                    <td className="py-2.5 px-3 text-slate-400">Complex proprietary patent thickets</td>
                    <td className="py-2.5 px-3 text-slate-400">Restricted proprietary licensing</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* 4. SNP-TLMEM GENOMIC EVIDENCE MATRIX & ADA § 504 / § 1983 ENGINE */}
      {/* ========================================================================= */}
      {activeSubView === 'snpTlmem' && (
        <div className="space-y-6">
          {/* Header Banner */}
          <div className="bg-slate-900 border border-purple-500/30 rounded-xl p-5">
            <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
              <div>
                <span className="text-[10px] font-mono uppercase px-2 py-0.5 rounded bg-purple-500/20 text-purple-300 border border-purple-500/30 font-bold">
                  Technical-Legal-Medical Evidence Matrix (TLMEM)
                </span>
                <h3 className="text-lg font-bold text-white mt-1">
                  Genomic-to-Statutory Causation &amp; Section 504 / ADA Title II Accommodations
                </h3>
                <p className="text-xs text-slate-400 mt-1 max-w-3xl leading-relaxed">
                  Rebuts allegations of "willful failure" or bad faith by establishing objective biological etiology for executive dysfunction, working memory collapse, and processing speed deficits under 29 U.S.C. § 794, 42 U.S.C. § 12132, and 42 U.S.C. § 1983.
                </p>
              </div>

              <button
                onClick={() => setGenerated504Doc(!generated504Doc)}
                className="px-3.5 py-2 rounded-lg bg-purple-600 hover:bg-purple-500 text-white text-xs font-bold shadow-md shadow-purple-950 flex items-center gap-2 transition-all cursor-pointer shrink-0"
              >
                <FileCheck className="w-3.5 h-3.5" />
                <span>{generated504Doc ? 'Hide Certificate' : 'Generate Formal 504 Plan Exhibit'}</span>
              </button>
            </div>
          </div>

          {/* 5-Step TLMEM Cascade Visualizer */}
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 space-y-4">
            <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider">
              The 5-Step TLMEM Cascade Engine: Biological Causation Flow
            </h4>

            <div className="grid grid-cols-1 sm:grid-cols-5 gap-2">
              {[
                { num: 1, title: '1. Genomic Level', subtitle: 'SNP Variant Genotype', color: 'indigo' },
                { num: 2, title: '2. Neurochemical', subtitle: 'Transmitter Flux & Clearance', color: 'blue' },
                { num: 3, title: '3. Neuroanatomical', subtitle: 'PFC / Striatal Activation', color: 'cyan' },
                { num: 4, title: '4. Psychometric', subtitle: 'WCST & IVA-CPT Impact', color: 'amber' },
                { num: 5, title: '5. Statutory Legal', subtitle: '§ 504 / ADA / § 1983 Claims', color: 'purple' }
              ].map(step => (
                <button
                  key={step.num}
                  onClick={() => setActiveCascadeStep(step.num)}
                  className={`text-left p-3 rounded-xl border transition-all cursor-pointer ${
                    activeCascadeStep === step.num
                      ? 'bg-purple-950 border-purple-400 text-white shadow-md ring-1 ring-purple-400'
                      : 'bg-slate-950/60 hover:bg-slate-850 border-slate-800 text-slate-300'
                  }`}
                >
                  <div className="text-[10px] font-mono font-bold text-purple-400">{step.title}</div>
                  <div className="text-xs font-bold text-white mt-0.5">{step.subtitle}</div>
                </button>
              ))}
            </div>

            {/* Step Explanation Banner */}
            <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 text-xs text-slate-300 leading-relaxed">
              {activeCascadeStep === 1 && (
                <div>
                  <span className="font-bold text-purple-300">Level 1 (Genomics):</span> High-throughput variant sequencing isolates functional missense or promoter polymorphisms (e.g., COMT rs4680, BDNF rs6265, DAT1 VNTR) with established biological penetrance.
                </div>
              )}
              {activeCascadeStep === 2 && (
                <div>
                  <span className="font-bold text-purple-300">Level 2 (Neurochemical):</span> Genotype translates directly to altered enzyme clearance rates (e.g., 400% accelerated dopamine breakdown via Val/Val COMT) or impaired activity-dependent trophic factor secretion.
                </div>
              )}
              {activeCascadeStep === 3 && (
                <div>
                  <span className="font-bold text-purple-300">Level 3 (Neuroanatomical):</span> Documented hypoactivation of the dorsolateral prefrontal cortex (DLPFC) and anterior cingulate cortex (ACC) under high cognitive load on functional neuroimaging (fMRI).
                </div>
              )}
              {activeCascadeStep === 4 && (
                <div>
                  <span className="font-bold text-purple-300">Level 4 (Psychometric):</span> Objective deficits quantified via standardized neuropsychological batteries: perseverative errors on Wisconsin Card Sorting Test (WCST), reaction time variability on IVA-CPT.
                </div>
              )}
              {activeCascadeStep === 5 && (
                <div>
                  <span className="font-bold text-purple-300">Level 5 (Statutory Legal Claim):</span> Fully authenticating evidence cascade under Daubert / FRE 702 that refutes LEA/court claims of "willful failure," proving non-volitional disability impairment requiring mandatory accommodation.
                </div>
              )}
            </div>
          </div>

          {/* Interactive SNP Catalog Table */}
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 space-y-4">
            <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider">
              Core SNP Catalog &amp; Phenotype Crosswalk (Tiers 1–4)
            </h4>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
              {SNP_TLMEM_CATALOG.map((variant, idx) => {
                const isSelected = selectedVariantIndex === idx;
                return (
                  <button
                    key={variant.rsid}
                    onClick={() => setSelectedVariantIndex(idx)}
                    className={`text-left p-4 rounded-xl border transition-all cursor-pointer ${
                      isSelected
                        ? 'bg-purple-950/80 border-purple-400 text-white shadow-lg ring-1 ring-purple-400'
                        : 'bg-slate-950 hover:bg-slate-850 border-slate-800 text-slate-300'
                    }`}
                  >
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-purple-500/20 text-purple-300 border border-purple-500/30">
                        {variant.tierName.split(':')[0]}
                      </span>
                      <span className="text-xs font-mono font-bold text-pink-300">{variant.genotype}</span>
                    </div>
                    <div className="text-sm font-bold text-white">{variant.gene} ({variant.rsid})</div>
                    <p className="text-xs text-slate-400 mt-1 line-clamp-2">{variant.neurobiologicalEffect}</p>
                  </button>
                );
              })}
            </div>

            {/* Selected Variant Deep Dive */}
            <div className="bg-slate-950 p-5 rounded-xl border border-slate-800 space-y-4">
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 pb-3 border-b border-slate-800">
                <div>
                  <span className="text-[10px] font-mono uppercase px-2 py-0.5 rounded bg-purple-500/20 text-purple-300 border border-purple-500/30 font-bold">
                    {currentVariant.tierName}
                  </span>
                  <h4 className="text-base font-bold text-white mt-1">
                    {currentVariant.gene} — {currentVariant.rsid} ({currentVariant.genotype})
                  </h4>
                </div>

                <div className="text-right">
                  <div className="text-[10px] text-slate-500 uppercase font-mono">Alleles</div>
                  <div className="text-xs font-mono font-bold text-slate-300">{currentVariant.alleles}</div>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
                <div className="space-y-3">
                  <div className="bg-slate-900 p-3 rounded-lg border border-slate-800">
                    <div className="text-[10px] text-slate-500 uppercase font-mono mb-1">Neurobiological &amp; Synaptic Effect</div>
                    <p className="text-slate-300 leading-relaxed">{currentVariant.neurobiologicalEffect}</p>
                  </div>

                  <div className="bg-slate-900 p-3 rounded-lg border border-slate-800">
                    <div className="text-[10px] text-slate-500 uppercase font-mono mb-1">Functional &amp; Psychometric Limitation</div>
                    <p className="text-slate-300 leading-relaxed">{currentVariant.functionalPsychometricImpact}</p>
                  </div>
                </div>

                <div className="space-y-3">
                  <div className="bg-purple-950/40 p-3 rounded-lg border border-purple-800/60">
                    <div className="text-[10px] text-purple-400 uppercase font-mono mb-1">Statutory Legal Claim Mapping</div>
                    <p className="text-purple-200 leading-relaxed font-medium">{currentVariant.legalClaimMapping}</p>
                    <div className="mt-2 pt-2 border-t border-purple-800/40 text-[10px] text-purple-300 font-mono">
                      Basis: {currentVariant.statutoryBasis}
                    </div>
                  </div>

                  <div className="bg-slate-900 p-3 rounded-lg border border-slate-800">
                    <div className="text-[10px] text-slate-500 uppercase font-mono mb-1.5">Mandatory Section 504 / ADA Accommodation Bed</div>
                    <ul className="space-y-1">
                      {currentVariant.recommendedAccommodations.map((acc, i) => (
                        <li key={i} className="flex items-center gap-1.5 text-slate-300">
                          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                          <span>{acc}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </div>

            {/* Generated 504 Plan Certificate Modal/Card */}
            {generated504Doc && (
              <div className="bg-slate-950 border-2 border-purple-500/60 rounded-2xl p-6 shadow-2xl animate-in fade-in duration-200 space-y-4 font-mono text-xs">
                <div className="flex items-center justify-between pb-3 border-b border-purple-800">
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 rounded-lg bg-purple-600 flex items-center justify-center text-white font-bold text-sm">
                      §
                    </div>
                    <div>
                      <div className="text-xs font-bold text-white uppercase">Form 504-TLMEM Official Evidentiary Determination</div>
                      <div className="text-[10px] text-purple-300">Office of Civil Rights &amp; Federal District Court Docket Companion</div>
                    </div>
                  </div>
                  <span className="text-[10px] px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
                    CERTIFIED FRE 902(13)
                  </span>
                </div>

                <div className="bg-slate-900 p-4 rounded-xl border border-slate-800 space-y-2 text-slate-300">
                  <p className="text-slate-100 font-bold">
                    RE: Mandatory Section 504 Plan &amp; ADA Title II Reasonable Modification Bed
                  </p>
                  <p className="text-[11px] leading-relaxed">
                    Based on verified post-quantum signed genomic sequencing, Subject exhibits the homozygous <span className="text-purple-300 font-bold">{currentVariant.gene} {currentVariant.genotype}</span> variant ({currentVariant.rsid}). This objective biomarker establishes a Medically Determinable Impairment (MDI) under 20 CFR § 404.1521, causing accelerated prefrontal neurotransmitter clearance and executive working memory collapse under sustained stress.
                  </p>
                  <p className="text-[11px] text-amber-200">
                    FINDING: Any adverse academic, administrative, or disciplinary actions asserting "willful failure to comply" or "contempt" are hereby legally rebutted by demonstrable neurobiological etiology.
                  </p>
                  <div className="pt-2 border-t border-slate-800 text-[10px] text-slate-400">
                    Mandatory Accommodations: {currentVariant.recommendedAccommodations.join('; ')}.
                  </div>
                </div>

                <div className="flex justify-end gap-2 pt-2">
                  <button
                    onClick={() => setGenerated504Doc(false)}
                    className="px-3 py-1.5 rounded-lg bg-slate-800 text-slate-300 hover:bg-slate-700 text-xs cursor-pointer"
                  >
                    Close
                  </button>
                  <button
                    onClick={() => window.print()}
                    className="px-3 py-1.5 rounded-lg bg-purple-600 hover:bg-purple-500 text-white text-xs font-bold shadow-md cursor-pointer flex items-center gap-1.5"
                  >
                    <Download className="w-3.5 h-3.5" />
                    <span>Print 504 Instrument</span>
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* 5. 38 PROPOSED TECHNICAL SYSTEMS & ENGINEERING FRAMEWORKS TAXONOMY */}
      {/* ========================================================================= */}
      {activeSubView === 'engineeringCatalog' && (
        <div className="space-y-6">
          {/* Header Banner */}
          <div className="bg-slate-900 border border-amber-500/30 rounded-xl p-5">
            <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
              <div>
                <span className="text-[10px] font-mono uppercase px-2 py-0.5 rounded bg-amber-500/20 text-amber-300 border border-amber-500/30 font-bold">
                  Proposed Technical Systems &amp; Engineering Frameworks Repository
                </span>
                <h3 className="text-lg font-bold text-white mt-1">
                  Master Taxonomy of 38 Sovereign Trust, Post-Quantum &amp; Bio-Adaptive Systems
                </h3>
                <p className="text-xs text-slate-400 mt-1 max-w-3xl leading-relaxed">
                  Complete indexed technical specifications encompassing the PSDLEF Sovereign Trust, 300-House Municipal Solar Microgrid, Baltimore Secure Backbone (BSBS), Open Diamond Neuroprosthetic, HSPA v3.0, HARMONI-X, and continuous-time DYREO capital sweeps.
                </p>
              </div>

              <div className="flex items-center gap-2">
                <span className="text-xs font-mono px-2.5 py-1 rounded-lg bg-amber-950 text-amber-300 border border-amber-800">
                  {ENGINEERING_SYSTEMS.length} Systems Cataloged
                </span>
              </div>
            </div>
          </div>

          {/* Search & Category Filter Bar */}
          <div className="bg-slate-900 border border-slate-800 rounded-xl p-4 flex flex-col md:flex-row items-start md:items-center justify-between gap-3">
            <div className="relative w-full md:w-80">
              <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={catalogSearch}
                onChange={(e) => setCatalogSearch(e.target.value)}
                placeholder="Search systems, PQC standards, algorithms..."
                className="w-full pl-9 pr-3 py-1.5 text-xs bg-slate-950 border border-slate-700 rounded-lg text-slate-200 focus:outline-none focus:border-amber-500"
              />
            </div>

            <div className="flex flex-wrap items-center gap-1.5">
              {['All', 'Trust & Governance', 'Post-Quantum & Hardware', 'Bioinformatics & Neural', 'Municipal & Solar', 'Pleading & Legal'].map(cat => (
                <button
                  key={cat}
                  onClick={() => setCatalogCategory(cat)}
                  className={`px-2.5 py-1 rounded-lg text-[11px] font-medium transition-all cursor-pointer ${
                    catalogCategory === cat
                      ? 'bg-amber-600 text-white font-bold shadow-xs'
                      : 'bg-slate-950 hover:bg-slate-800 text-slate-400'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          {/* Systems Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredSystems.map(sys => (
              <div
                key={sys.id}
                onClick={() => setSelectedSystem(sys)}
                className="bg-slate-900 border border-slate-800 hover:border-amber-500/40 rounded-xl p-4 flex flex-col justify-between space-y-3 transition-all cursor-pointer group"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-1.5">
                    <span className="text-[9px] font-mono px-2 py-0.5 rounded bg-slate-800 text-slate-300 border border-slate-700">
                      {sys.category}
                    </span>
                    <span className="text-[10px] font-mono text-amber-400">{sys.source}</span>
                  </div>
                  <h4 className="text-sm font-bold text-white group-hover:text-amber-300 transition-colors">
                    {sys.name}
                  </h4>
                  <div className="text-[10px] text-slate-400 font-mono mt-0.5">{sys.classification}</div>
                  <p className="text-xs text-slate-300 mt-2 line-clamp-3 leading-relaxed">{sys.purpose}</p>
                </div>

                <div className="space-y-2 pt-2 border-t border-slate-800/80 text-[10px]">
                  <div className="line-clamp-1 text-slate-400">
                    <strong className="text-slate-500">PQC:</strong> <span className="font-mono text-amber-300">{sys.cryptoStandards}</span>
                  </div>
                  <div className="flex items-center justify-between pt-1">
                    <span className="text-indigo-400 font-semibold group-hover:underline flex items-center gap-1">
                      <span>View Specifications</span>
                      <ArrowRight className="w-3 h-3" />
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* System Detail Modal */}
          {selectedSystem && (
            <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4">
              <div className="bg-slate-900 border border-slate-700 rounded-2xl max-w-3xl w-full p-6 shadow-2xl space-y-5 animate-in zoom-in-95 duration-150">
                <div className="flex items-start justify-between pb-3 border-b border-slate-800">
                  <div>
                    <span className="text-[10px] font-mono uppercase px-2 py-0.5 rounded bg-amber-500/20 text-amber-300 border border-amber-500/30 font-bold">
                      {selectedSystem.category} • {selectedSystem.classification}
                    </span>
                    <h3 className="text-lg font-bold text-white mt-1">{selectedSystem.name}</h3>
                  </div>
                  <button
                    onClick={() => setSelectedSystem(null)}
                    className="p-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-white cursor-pointer"
                  >
                    ✕
                  </button>
                </div>

                <div className="space-y-4 text-xs">
                  <div>
                    <h5 className="font-bold text-slate-300 uppercase tracking-wider mb-1">Primary Purpose &amp; Operational Functionality</h5>
                    <p className="text-slate-300 leading-relaxed bg-slate-950 p-3 rounded-lg border border-slate-800">
                      {selectedSystem.purpose}
                    </p>
                  </div>

                  <div>
                    <h5 className="font-bold text-slate-300 uppercase tracking-wider mb-1">Key Technical Components &amp; Architecture</h5>
                    <p className="text-slate-400 leading-relaxed bg-slate-950 p-3 rounded-lg border border-slate-800 font-mono text-[11px]">
                      {selectedSystem.components}
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div className="bg-slate-950 p-3 rounded-lg border border-slate-800">
                      <div className="text-[10px] text-amber-400 uppercase font-mono font-bold mb-1">Security &amp; Cryptography</div>
                      <p className="text-slate-300 font-mono text-[11px]">{selectedSystem.cryptoStandards}</p>
                    </div>

                    <div className="bg-slate-950 p-3 rounded-lg border border-slate-800">
                      <div className="text-[10px] text-indigo-400 uppercase font-mono font-bold mb-1">Accessibility &amp; Cognitive Accommodations</div>
                      <p className="text-slate-300 text-[11px]">{selectedSystem.accessibility}</p>
                    </div>
                  </div>
                </div>

                <div className="flex justify-between items-center pt-3 border-t border-slate-800 text-xs">
                  <span className="text-slate-500 font-mono">Citation Reference: {selectedSystem.source}</span>
                  <button
                    onClick={() => setSelectedSystem(null)}
                    className="px-4 py-1.5 rounded-lg bg-amber-600 hover:bg-amber-500 text-white font-bold cursor-pointer"
                  >
                    Close
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
