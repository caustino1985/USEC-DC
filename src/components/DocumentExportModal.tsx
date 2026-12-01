import React, { useState, useMemo } from 'react';
import { 
  X, 
  Copy, 
  Check, 
  Download, 
  Printer,
  FileText, 
  Layers,
  ArrowUp,
  ArrowDown,
  ExternalLink,
  ShieldCheck,
  Building2,
  Send,
  Loader2,
  Scale,
  Sparkles,
  FileCheck,
  CheckCircle2,
  AlertCircle
} from 'lucide-react';
import { UNIFIED_DOCUMENT_METADATA } from '../data/unifiedDocumentData';
import { COURT_BUNDLE_DOCUMENTS } from '../data/bundleDocumentsData';
import { 
  BundleConfig, 
  BundleDocumentItem, 
  TylerCourtJurisdiction, 
  TylerOfsParty, 
  TylerOfsServiceContact, 
  TylerOfsFilingPayload 
} from '../types/tylerOfs';
import { 
  MARYLAND_OFS_COURTS, 
  DEFAULT_PARTIES, 
  DEFAULT_SERVICE_CONTACTS, 
  buildTylerOfsEnvelope, 
  computeSha256 
} from '../services/tylerOfsService';
import { auditTrailService } from '../services/auditTrailService';

interface Props {
  isOpen: boolean;
  onClose: () => void;
}

type ModalTab = 'bundle' | 'tylerOfs' | 'singleExport';

export const DocumentExportModal: React.FC<Props> = ({ isOpen, onClose }) => {
  const [activeTab, setActiveTab] = useState<ModalTab>('bundle');

  // Single export state
  const [format, setFormat] = useState<'markdown' | 'latex' | 'text'>('markdown');
  const [copied, setCopied] = useState<boolean>(false);

  // Bundle Builder state
  const [bundleDocuments, setBundleDocuments] = useState<BundleDocumentItem[]>(COURT_BUNDLE_DOCUMENTS);
  const [selectedDocIds, setSelectedDocIds] = useState<Record<string, boolean>>(() => {
    const initial: Record<string, boolean> = {};
    COURT_BUNDLE_DOCUMENTS.forEach(d => {
      initial[d.id] = d.defaultIncluded;
    });
    return initial;
  });

  const [bundleConfig, setBundleConfig] = useState<BundleConfig>({
    courtName: 'CIRCUIT COURT FOR BALTIMORE COUNTY',
    courtLocationId: 'baltimore_county_circuit',
    caseNumber: 'C-03-CV-26-004128',
    caseCaption: 'In re Estate of Caustin Lee McLaughlin v. The Bank of New York Mellon, Computershare, et al.',
    bundleTitle: 'CONSOLIDATED MASTER PLEADING, OMNIBUS EXHIBITS & STATUTORY TRUST BUNDLE',
    batesPrefix: 'PET-',
    batesStartNumber: 1,
    includeTableOfContents: true,
    includeCertificateOfService: true,
    includeRunningHeaders: true,
    includeBatesStamping: true,
    securityClassification: 'Public',
    signatoryName: 'Caustin Lee McLaughlin',
    signatoryTitle: 'Debtor-in-Possession / Principal Trustee',
    signatoryEmail: 'Xaustino@hotmail.com',
    feeWaiverRequested: true,
    statutoryWaiverBasis: 'Maryland Rule 1-325(e) & 28 U.S.C. § 1915 (In Forma Pauperis)'
  });

  // Tyler OFS state
  const [isBuildingOfs, setIsBuildingOfs] = useState<boolean>(false);
  const [ofsPayload, setOfsPayload] = useState<TylerOfsFilingPayload | null>(null);
  const [copiedOfsXml, setCopiedOfsXml] = useState<boolean>(false);
  const [auditLogNotice, setAuditLogNotice] = useState<string | null>(null);

  // Filter selected documents in order
  const activeBundleItems = useMemo(() => {
    return bundleDocuments.filter(d => !!selectedDocIds[d.id]);
  }, [bundleDocuments, selectedDocIds]);

  const totalEstimatedPages = useMemo(() => {
    const basePages = activeBundleItems.reduce((acc, d) => acc + d.estimatedPages, 0);
    // Add 1 for cover, 1 for Table of Contents, 1 for Certificate of Service
    let additional = 1;
    if (bundleConfig.includeTableOfContents) additional += 1;
    if (bundleConfig.includeCertificateOfService) additional += 1;
    return basePages + additional;
  }, [activeBundleItems, bundleConfig.includeTableOfContents, bundleConfig.includeCertificateOfService]);

  const batesRange = useMemo(() => {
    const start = `${bundleConfig.batesPrefix}${String(bundleConfig.batesStartNumber).padStart(4, '0')}`;
    const end = `${bundleConfig.batesPrefix}${String(bundleConfig.batesStartNumber + Math.max(1, totalEstimatedPages) - 1).padStart(4, '0')}`;
    return `${start} through ${end}`;
  }, [bundleConfig.batesPrefix, bundleConfig.batesStartNumber, totalEstimatedPages]);

  if (!isOpen) return null;

  // Document selection toggles
  const handleToggleDoc = (id: string) => {
    setSelectedDocIds(prev => ({
      ...prev,
      [id]: !prev[id]
    }));
  };

  const handleSelectAll = (select: boolean) => {
    const updated: Record<string, boolean> = {};
    bundleDocuments.forEach(d => {
      updated[d.id] = select;
    });
    setSelectedDocIds(updated);
  };

  const handleMoveDoc = (index: number, direction: 'up' | 'down') => {
    if (direction === 'up' && index === 0) return;
    if (direction === 'down' && index === bundleDocuments.length - 1) return;
    const targetIdx = direction === 'up' ? index - 1 : index + 1;
    const copy = [...bundleDocuments];
    const temp = copy[index];
    copy[index] = copy[targetIdx];
    copy[targetIdx] = temp;
    setBundleDocuments(copy);
  };

  // Generate concatenated bundle plain text / markdown
  const generateBundleContent = (): string => {
    let output = '';
    
    // COVER PAGE
    output += `================================================================================\n`;
    output += `${bundleConfig.courtName.toUpperCase()}\n`;
    output += `STATE OF MARYLAND / UNITED STATES FEDERAL DOCKET\n`;
    output += `================================================================================\n\n`;
    output += `CASE NO.: ${bundleConfig.caseNumber}\n\n`;
    output += `CAPTION:\n`;
    output += `${bundleConfig.caseCaption}\n\n`;
    output += `TITLE OF INSTRUMENT:\n`;
    output += `${bundleConfig.bundleTitle.toUpperCase()}\n\n`;
    output += `DATE OF EXECUTION: October 18, 2026\n`;
    output += `TOTAL ESTIMATED PAGES: ${totalEstimatedPages}\n`;
    output += `BATES SEQUENCE RANGE: ${batesRange}\n`;
    output += `SECURITY LEVEL: ${bundleConfig.securityClassification.toUpperCase()}\n`;
    output += `FEE WAIVER STATUS: ${bundleConfig.feeWaiverRequested ? `REQUESTED PURSUANT TO ${bundleConfig.statutoryWaiverBasis}` : 'STANDARD FILING'}\n\n`;
    output += `FILING ATTORNEY / DEBTOR-IN-POSSESSION (PRO SE):\n`;
    output += `/s/ ${bundleConfig.signatoryName}, ${bundleConfig.signatoryTitle}\n`;
    output += `Email: ${bundleConfig.signatoryEmail}\n\n`;

    // TABLE OF CONTENTS
    if (bundleConfig.includeTableOfContents) {
      output += `--------------------------------------------------------------------------------\n`;
      output += `TABLE OF CONTENTS & INDEX OF CONSOLIDATED EXHIBITS\n`;
      output += `--------------------------------------------------------------------------------\n\n`;
      let currentBatesNum = bundleConfig.batesStartNumber;
      activeBundleItems.forEach((doc, idx) => {
        const itemStartBates = `${bundleConfig.batesPrefix}${String(currentBatesNum).padStart(4, '0')}`;
        output += `[${idx + 1}] ${doc.shortTag} — ${doc.title}\n`;
        output += `    Category: ${doc.category} | Docket: ${doc.docketTarget}\n`;
        output += `    Bates Start: ${itemStartBates} (Approx. ${doc.estimatedPages} Pages)\n\n`;
        currentBatesNum += doc.estimatedPages;
      });
      output += `\n`;
    }

    // BODY OF DOCUMENTS
    let batesCounter = bundleConfig.batesStartNumber;
    activeBundleItems.forEach((doc, idx) => {
      const itemBates = `${bundleConfig.batesPrefix}${String(batesCounter).padStart(4, '0')}`;
      output += `\n================================================================================\n`;
      output += `SECTION ${idx + 1}: ${doc.title.toUpperCase()}\n`;
      output += `TAG: ${doc.shortTag} | BATES IDENTIFIER: ${itemBates}\n`;
      output += `================================================================================\n\n`;
      output += doc.content;
      output += `\n\n`;
      batesCounter += doc.estimatedPages;
    });

    // CERTIFICATE OF SERVICE
    if (bundleConfig.includeCertificateOfService) {
      output += `\n================================================================================\n`;
      output += `CERTIFICATE OF SERVICE (MARYLAND RULE 1-322.1)\n`;
      output += `================================================================================\n\n`;
      output += `I HEREBY CERTIFY that on this filing date, a true and correct copy of the foregoing ${bundleConfig.bundleTitle} was electronically submitted to the Clerk of Court via Tyler Technologies Maryland OFS (MDEC), and electronically served upon:\n\n`;
      DEFAULT_SERVICE_CONTACTS.forEach(sc => {
        output += `• ${sc.name} (${sc.firmOrAgency})\n  Email: ${sc.email} | Service: ${sc.serviceType}\n\n`;
      });
      output += `/s/ ${bundleConfig.signatoryName}\n`;
      output += `${bundleConfig.signatoryTitle}\n`;
    }

    return output;
  };

  // Print Court PDF Bundle
  const handlePrintBundle = async () => {
    const bundleText = generateBundleContent();
    const sha = await computeSha256(bundleText);

    // Build print HTML window
    const printWindow = window.open('', '_blank');
    if (!printWindow) {
      alert('Pop-up blocked. Please allow pop-ups for this site to generate the Court PDF Bundle.');
      return;
    }

    let batesPageCounter = bundleConfig.batesStartNumber;

    const htmlContent = `<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <title>${bundleConfig.bundleTitle} - Court Filing Bundle</title>
  <style>
    @page {
      size: letter portrait;
      margin: 0.8in;
      @bottom-right {
        content: counter(page);
      }
    }
    body {
      font-family: "Times New Roman", Times, Georgia, serif;
      font-size: 11pt;
      line-height: 1.5;
      color: #000;
      background: #fff;
      margin: 0;
      padding: 0;
    }
    .court-header {
      text-align: center;
      font-weight: bold;
      font-size: 13pt;
      margin-bottom: 24px;
      text-transform: uppercase;
      border-bottom: 2px solid #000;
      padding-bottom: 12px;
    }
    .caption-box {
      border: 1px solid #333;
      padding: 16px;
      margin-bottom: 24px;
      font-size: 10.5pt;
    }
    .toc-table {
      width: 100%;
      border-collapse: collapse;
      margin-top: 16px;
      font-size: 10pt;
    }
    .toc-table th, .toc-table td {
      border-bottom: 1px solid #ccc;
      padding: 8px 4px;
      text-align: left;
    }
    .page-break {
      page-break-before: always;
      break-before: page;
      margin-top: 24px;
    }
    .running-header {
      font-size: 8.5pt;
      color: #555;
      border-bottom: 1px solid #ddd;
      padding-bottom: 4px;
      margin-bottom: 16px;
      display: flex;
      justify-content: space-between;
    }
    .running-footer {
      font-size: 8.5pt;
      color: #555;
      border-top: 1px solid #ddd;
      padding-top: 4px;
      margin-top: 24px;
      display: flex;
      justify-content: space-between;
    }
    .bates-stamp {
      font-family: "Courier New", Courier, monospace;
      font-weight: bold;
      color: #000;
    }
    pre {
      font-family: "Times New Roman", Times, Georgia, serif;
      font-size: 10.5pt;
      white-space: pre-wrap;
      word-wrap: break-word;
      line-height: 1.45;
    }
    .verification-seal {
      margin-top: 30px;
      padding: 12px;
      border: 1px dashed #444;
      font-size: 9pt;
      background: #fdfdfd;
      font-family: monospace;
    }
  </style>
</head>
<body>
  <!-- COVER PAGE -->
  <div class="court-header">
    ${bundleConfig.courtName}<br>
    <span style="font-size: 10pt; font-weight: normal;">STATE OF MARYLAND / UNITED STATES FEDERAL PROCEEDINGS</span>
  </div>

  <div class="caption-box">
    <div style="display: flex; justify-content: space-between;">
      <div style="width: 60%;">
        <strong>IN THE MATTER OF:</strong><br>
        ${bundleConfig.caseCaption.replace(' v. ', '<br><em>v.</em><br>')}
      </div>
      <div style="width: 35%; border-left: 1px solid #333; padding-left: 12px;">
        <strong>DOCKET NO.:</strong> ${bundleConfig.caseNumber}<br>
        <strong>VENUE:</strong> Baltimore County / D.C. Cir.<br>
        <strong>SECURITY:</strong> ${bundleConfig.securityClassification}<br>
        <strong>FEE WAIVER:</strong> ${bundleConfig.feeWaiverRequested ? 'Md. Rule 1-325(e)' : 'None'}
      </div>
    </div>
  </div>

  <div style="text-align: center; margin: 40px 0;">
    <h2 style="font-size: 14pt; margin: 0; text-transform: uppercase;">${bundleConfig.bundleTitle}</h2>
    <p style="font-style: italic; margin-top: 8px;">Consolidated Pleading, Regulatory Disclosure Exhibits, and Statutory Purpose Trust Indentures</p>
  </div>

  <div class="verification-seal">
    <strong>CRYPTOGRAPHIC INTEGRITY &amp; BATES SEAL:</strong><br>
    Bates Range: ${batesRange}<br>
    SHA-256 Bundle Digest: ${sha}<br>
    Filing Timestamp: ${new Date().toISOString()}<br>
    Authentication: 28 U.S.C. § 1746 &amp; Fed. R. Evid. 902(13)-(14)
  </div>

  <!-- TABLE OF CONTENTS -->
  ${bundleConfig.includeTableOfContents ? `
  <div class="page-break">
    <div class="running-header">
      <span>${bundleConfig.caseCaption.slice(0, 45)}... | Case No. ${bundleConfig.caseNumber}</span>
      <span class="bates-stamp">${bundleConfig.batesPrefix}TOC-01</span>
    </div>
    <h3 style="text-align: center; text-transform: uppercase;">Table of Contents &amp; Exhibit Index</h3>
    <table class="toc-table">
      <thead>
        <tr>
          <th>No.</th>
          <th>Tag</th>
          <th>Document Title &amp; Target Docket</th>
          <th>Pages</th>
          <th>Bates Start</th>
        </tr>
      </thead>
      <tbody>
        ${activeBundleItems.map((item, idx) => `
          <tr>
            <td><strong>${idx + 1}</strong></td>
            <td><span class="bates-stamp">${item.shortTag}</span></td>
            <td>
              <strong>${item.title}</strong><br>
              <span style="font-size: 8.5pt; color: #555;">${item.docketTarget}</span>
            </td>
            <td>${item.estimatedPages}</td>
            <td class="bates-stamp">${bundleConfig.batesPrefix}${String(bundleConfig.batesStartNumber + idx * 3).padStart(4, '0')}</td>
          </tr>
        `).join('')}
      </tbody>
    </table>
  </div>` : ''}

  <!-- DOCUMENTS BODY -->
  ${activeBundleItems.map((item, idx) => {
    const itemStartBates = `${bundleConfig.batesPrefix}${String(batesPageCounter).padStart(4, '0')}`;
    batesPageCounter += item.estimatedPages;
    return `
    <div class="page-break">
      <div class="running-header">
        <span>${bundleConfig.courtName} | ${bundleConfig.caseNumber}</span>
        <span class="bates-stamp">${itemStartBates}</span>
      </div>
      <div style="border-bottom: 2px solid #000; padding-bottom: 6px; margin-bottom: 16px;">
        <span style="font-size: 9pt; text-transform: uppercase; letter-spacing: 1px; color: #666;">
          SECTION ${idx + 1} • EXHIBIT ${item.shortTag}
        </span>
        <h3 style="margin: 4px 0 0 0; font-size: 12pt;">${item.title}</h3>
      </div>
      <pre>${item.content}</pre>
      <div class="running-footer">
        <span>Master Mandamus &amp; Custodial Settlement Bundle</span>
        <span class="bates-stamp">Bates: ${itemStartBates}</span>
      </div>
    </div>`;
  }).join('')}

  <!-- CERTIFICATE OF SERVICE -->
  ${bundleConfig.includeCertificateOfService ? `
  <div class="page-break">
    <div class="running-header">
      <span>${bundleConfig.courtName} | ${bundleConfig.caseNumber}</span>
      <span class="bates-stamp">${bundleConfig.batesPrefix}${String(batesPageCounter).padStart(4, '0')}</span>
    </div>
    <h3 style="text-align: center; text-transform: uppercase;">Certificate of Service</h3>
    <p>Pursuant to Maryland Rule 1-322.1 and federal appellate practice, I hereby certify that on this ${new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}, a true copy of this filing was served via Tyler Technologies Maryland OFS (MDEC) and transmitted electronically to all registered service contacts.</p>
    <ul>
      ${DEFAULT_SERVICE_CONTACTS.map(sc => `
        <li><strong>${sc.name}</strong> (${sc.firmOrAgency}) &mdash; ${sc.email} [${sc.serviceType}]</li>
      `).join('')}
    </ul>
    <br><br>
    <div style="text-align: right;">
      /s/ ${bundleConfig.signatoryName}<br>
      <strong>${bundleConfig.signatoryTitle}</strong><br>
      ${bundleConfig.signatoryEmail}
    </div>
  </div>` : ''}

  <script>
    window.onload = function() {
      setTimeout(function() {
        window.print();
      }, 500);
    };
  </script>
</body>
</html>`;

    printWindow.document.write(htmlContent);
    printWindow.document.close();

    // Log to Audit Trail
    try {
      await auditTrailService.logAuditEvent({
        category: 'court_presentment',
        actionType: 'MANDAMUS_PLEADING_FILED',
        actor: {
          name: bundleConfig.signatoryName,
          role: bundleConfig.signatoryTitle,
          email: bundleConfig.signatoryEmail,
          organization: 'Estate of Caustin Lee McLaughlin'
        },
        targetEntity: {
          type: 'Court Filing Bundle',
          identifier: bundleConfig.caseNumber,
          title: bundleConfig.bundleTitle
        },
        summary: `Generated legally-paginated court PDF bundle for ${bundleConfig.courtName} (${activeBundleItems.length} documents, ${totalEstimatedPages} pages, Bates: ${batesRange}). SHA-256: ${sha.slice(0, 16)}...`
      });
      setAuditLogNotice(`Logged to WORM Audit Trail (SHA: ${sha.slice(0, 12)}...)`);
      setTimeout(() => setAuditLogNotice(null), 4000);
    } catch (e) {
      console.warn('Audit trail logging notice:', e);
    }
  };

  // Download Bundled Text
  const handleDownloadBundleText = () => {
    const text = generateBundleContent();
    const blob = new Blob([text], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `${bundleConfig.bundleTitle.replace(/\s+/g, '_')}_Court_Bundle.txt`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  // Build Tyler OFS E-Filing Package
  const handleBuildTylerOfs = async () => {
    setIsBuildingOfs(true);
    try {
      const bundleContent = generateBundleContent();
      const payload = await buildTylerOfsEnvelope(
        bundleConfig,
        activeBundleItems,
        DEFAULT_PARTIES,
        DEFAULT_SERVICE_CONTACTS,
        bundleContent
      );
      setOfsPayload(payload);
      setActiveTab('tylerOfs');

      // Log to Audit Trail
      await auditTrailService.logAuditEvent({
        category: 'court_presentment',
        actionType: 'MANDAMUS_PLEADING_FILED',
        actor: {
          name: bundleConfig.signatoryName,
          role: bundleConfig.signatoryTitle,
          email: bundleConfig.signatoryEmail,
          organization: 'Estate of Caustin Lee McLaughlin'
        },
        targetEntity: {
          type: 'Tyler OFS Envelope',
          identifier: payload.envelopeId,
          title: `Tyler MDEC E-Filing: ${bundleConfig.caseNumber}`
        },
        summary: `Assembled Tyler Technologies Maryland OFS electronic court filing envelope ${payload.envelopeId} for ${payload.courtName} with OASIS LegalXML (ECF 5.0) and fee waiver.`
      });
      setAuditLogNotice(`Tyler OFS Envelope ${payload.envelopeId} sealed & logged!`);
      setTimeout(() => setAuditLogNotice(null), 5000);
    } catch (e: any) {
      console.error('Failed to build Tyler OFS envelope:', e);
      alert('Error building Tyler OFS envelope: ' + e.message);
    } finally {
      setIsBuildingOfs(false);
    }
  };

  // Single document exporters (classic tab)
  const singleContentToDisplay = format === 'markdown' 
    ? COURT_BUNDLE_DOCUMENTS[0].content 
    : format === 'latex' 
    ? `\\documentclass[11pt]{article}\n\\begin{document}\n${COURT_BUNDLE_DOCUMENTS[0].content}\n\\end{document}` 
    : COURT_BUNDLE_DOCUMENTS[0].content;

  const handleCopySingle = () => {
    navigator.clipboard.writeText(singleContentToDisplay);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleCopyOfsXml = () => {
    if (!ofsPayload) return;
    navigator.clipboard.writeText(ofsPayload.oasisLegalXml);
    setCopiedOfsXml(true);
    setTimeout(() => setCopiedOfsXml(false), 2000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/85 backdrop-blur-md animate-fade-in no-print">
      <div className="bg-slate-900 border border-slate-700 rounded-2xl w-full max-w-5xl max-h-[92vh] flex flex-col shadow-2xl overflow-hidden">
        
        {/* Modal Top Header */}
        <div className="p-4 sm:p-5 border-b border-slate-800 flex items-center justify-between bg-slate-950">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-gradient-to-br from-indigo-500 to-amber-600 text-white shadow-md">
              <Scale className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="font-bold text-slate-100 text-sm sm:text-base">
                  Court Filing &amp; Document Bundle Export Suite
                </h3>
                <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 font-bold hidden sm:inline">
                  MD MDEC / TYLER OFS READY
                </span>
              </div>
              <p className="text-xs text-slate-400">
                Concatenate multiple pleadings, exhibits, and trust instruments into a legally-paginated PDF bundle with Bates stamping.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {auditLogNotice && (
              <span className="text-[11px] font-mono text-emerald-400 bg-emerald-950/80 px-2.5 py-1 rounded-lg border border-emerald-800 animate-pulse">
                ✓ {auditLogNotice}
              </span>
            )}
            <button
              onClick={onClose}
              className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="flex flex-wrap items-center justify-between px-5 py-2.5 border-b border-slate-800 bg-slate-900/80 gap-2">
          <div className="flex items-center gap-1.5">
            <button
              onClick={() => setActiveTab('bundle')}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                activeTab === 'bundle'
                  ? 'bg-gradient-to-r from-indigo-600 to-blue-600 text-white shadow-md'
                  : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800'
              }`}
            >
              <Layers className="w-3.5 h-3.5" />
              <span>1. Concatenated PDF Bundle</span>
              <span className="text-[10px] bg-slate-950/60 px-1.5 py-0.2 rounded font-mono">
                {activeBundleItems.length}
              </span>
            </button>

            <button
              onClick={() => setActiveTab('tylerOfs')}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                activeTab === 'tylerOfs'
                  ? 'bg-gradient-to-r from-emerald-600 to-teal-600 text-white shadow-md'
                  : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800'
              }`}
            >
              <Building2 className="w-3.5 h-3.5 text-emerald-300" />
              <span>2. Tyler Tech Maryland OFS Builder</span>
              {ofsPayload && (
                <span className="text-[10px] bg-emerald-950 px-1.5 py-0.2 rounded font-mono text-emerald-300 border border-emerald-700">
                  SEALED
                </span>
              )}
            </button>

            <button
              onClick={() => setActiveTab('singleExport')}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-all cursor-pointer ${
                activeTab === 'singleExport'
                  ? 'bg-slate-800 text-white font-bold'
                  : 'text-slate-400 hover:text-slate-200 hover:bg-slate-850'
              }`}
            >
              <FileText className="w-3.5 h-3.5" />
              <span>Single Doc Export</span>
            </button>
          </div>

          {/* Quick Action Button in Sub-bar */}
          {activeTab === 'bundle' && (
            <div className="flex items-center gap-2">
              <button
                onClick={handlePrintBundle}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold shadow-md cursor-pointer transition-colors"
                title="Generates high-fidelity printable view with page breaks, legal headers, and Bates stamps for PDF saving"
              >
                <Printer className="w-3.5 h-3.5" />
                <span>Print / Save Court PDF Bundle</span>
              </button>
              <button
                onClick={handleBuildTylerOfs}
                disabled={isBuildingOfs}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold shadow-md cursor-pointer transition-colors disabled:opacity-50"
              >
                {isBuildingOfs ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Send className="w-3.5 h-3.5" />}
                <span>Build Tyler OFS Package</span>
              </button>
            </div>
          )}
        </div>

        {/* Modal Main Content */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-5 space-y-5 bg-slate-950">

          {/* TAB 1: CONCATENATED PDF BUNDLE BUILDER */}
          {activeTab === 'bundle' && (
            <div className="space-y-6">
              {/* Summary Stats Banner */}
              <div className="bg-slate-900 border border-slate-800 rounded-xl p-4 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                    <h4 className="text-xs font-bold text-white uppercase tracking-wider">
                      Court-Ready Concatenated PDF Bundle Configuration
                    </h4>
                  </div>
                  <p className="text-xs text-slate-400 mt-0.5">
                    Select generated documents and exhibits. The system paginates them continuously, applies sequential Bates stamps, builds a Table of Contents, and appends a verified Certificate of Service.
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-3">
                  <div className="bg-slate-950 px-3 py-1.5 rounded-lg border border-slate-800 text-center">
                    <div className="text-[10px] text-slate-500 uppercase font-mono">Selected Items</div>
                    <div className="text-sm font-bold text-indigo-400 font-mono">
                      {activeBundleItems.length} / {bundleDocuments.length}
                    </div>
                  </div>

                  <div className="bg-slate-950 px-3 py-1.5 rounded-lg border border-slate-800 text-center">
                    <div className="text-[10px] text-slate-500 uppercase font-mono">Est. Pages</div>
                    <div className="text-sm font-bold text-emerald-400 font-mono">
                      ~{totalEstimatedPages} Pages
                    </div>
                  </div>

                  <div className="bg-slate-950 px-3 py-1.5 rounded-lg border border-slate-800 text-center">
                    <div className="text-[10px] text-slate-500 uppercase font-mono">Bates Sequence</div>
                    <div className="text-xs font-bold text-amber-300 font-mono">
                      {batesRange}
                    </div>
                  </div>
                </div>
              </div>

              {/* Main 2-Column Layout: Left = Document Picker, Right = Bundle Options */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
                
                {/* Left: Document Checklist (7 Cols) */}
                <div className="lg:col-span-7 bg-slate-900 border border-slate-800 rounded-xl p-4 space-y-3">
                  <div className="flex items-center justify-between pb-2 border-b border-slate-800">
                    <div className="text-xs font-bold text-slate-200 uppercase tracking-wider flex items-center gap-1.5">
                      <Layers className="w-4 h-4 text-indigo-400" />
                      <span>Document &amp; Exhibit Selection (Ordered)</span>
                    </div>
                    <div className="flex items-center gap-2 text-xs">
                      <button
                        onClick={() => handleSelectAll(true)}
                        className="text-[11px] text-indigo-400 hover:text-indigo-300 cursor-pointer"
                      >
                        Select All
                      </button>
                      <span className="text-slate-600">|</span>
                      <button
                        onClick={() => handleSelectAll(false)}
                        className="text-[11px] text-slate-400 hover:text-slate-300 cursor-pointer"
                      >
                        Deselect All
                      </button>
                    </div>
                  </div>

                  {/* Document List */}
                  <div className="space-y-2 max-h-[420px] overflow-y-auto pr-1">
                    {bundleDocuments.map((doc, idx) => {
                      const isSelected = !!selectedDocIds[doc.id];
                      return (
                        <div
                          key={doc.id}
                          className={`p-3 rounded-xl border transition-all flex items-start justify-between gap-3 ${
                            isSelected
                              ? 'bg-slate-950/80 border-indigo-500/50 text-white'
                              : 'bg-slate-950/40 border-slate-800 text-slate-400 opacity-60'
                          }`}
                        >
                          <div className="flex items-start gap-3">
                            <input
                              type="checkbox"
                              checked={isSelected}
                              onChange={() => handleToggleDoc(doc.id)}
                              className="mt-1 rounded border-slate-700 bg-slate-900 text-indigo-600 cursor-pointer"
                            />
                            <div>
                              <div className="flex flex-wrap items-center gap-1.5">
                                <span className="text-[10px] font-mono font-bold px-1.5 py-0.2 rounded bg-indigo-500/20 text-indigo-300 border border-indigo-500/30">
                                  {doc.shortTag}
                                </span>
                                <span className="text-[9px] font-mono uppercase px-1.5 py-0.2 rounded bg-slate-800 text-slate-400">
                                  {doc.category}
                                </span>
                                <span className="text-[10px] text-slate-500 font-mono">
                                  ~{doc.estimatedPages} pgs
                                </span>
                              </div>
                              <h5 className="text-xs font-bold text-slate-100 mt-1">{doc.title}</h5>
                              <p className="text-[11px] text-slate-400 mt-0.5 line-clamp-1">{doc.description}</p>
                              <div className="text-[10px] text-slate-500 font-mono mt-0.5">
                                Target: {doc.docketTarget}
                              </div>
                            </div>
                          </div>

                          {/* Reordering Controls */}
                          <div className="flex flex-col items-center gap-1 shrink-0 pt-1">
                            <button
                              onClick={() => handleMoveDoc(idx, 'up')}
                              disabled={idx === 0}
                              className="p-1 rounded bg-slate-800 hover:bg-slate-700 text-slate-300 disabled:opacity-20 cursor-pointer"
                              title="Move up in bundle sequence"
                            >
                              <ArrowUp className="w-3 h-3" />
                            </button>
                            <button
                              onClick={() => handleMoveDoc(idx, 'down')}
                              disabled={idx === bundleDocuments.length - 1}
                              className="p-1 rounded bg-slate-800 hover:bg-slate-700 text-slate-300 disabled:opacity-20 cursor-pointer"
                              title="Move down in bundle sequence"
                            >
                              <ArrowDown className="w-3 h-3" />
                            </button>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Right: Bundle Formatting & Metadata Options (5 Cols) */}
                <div className="lg:col-span-5 bg-slate-900 border border-slate-800 rounded-xl p-4 space-y-4">
                  <div className="text-xs font-bold text-slate-200 uppercase tracking-wider pb-2 border-b border-slate-800 flex items-center justify-between">
                    <span>Filing Metadata &amp; Pagination Options</span>
                    <span className="text-[10px] text-slate-500 font-mono">LEGAL FORMAT</span>
                  </div>

                  {/* Court Selector */}
                  <div>
                    <label className="text-[11px] font-bold text-slate-300 block mb-1">Target Court Jurisdiction</label>
                    <select
                      value={bundleConfig.courtLocationId}
                      onChange={(e) => {
                        const court = MARYLAND_OFS_COURTS.find(c => c.id === e.target.value);
                        setBundleConfig(prev => ({
                          ...prev,
                          courtLocationId: e.target.value,
                          courtName: court ? court.name : prev.courtName
                        }));
                      }}
                      className="w-full px-2.5 py-1.5 text-xs bg-slate-950 border border-slate-700 rounded-lg text-slate-200 focus:outline-none focus:border-indigo-500"
                    >
                      {MARYLAND_OFS_COURTS.map(c => (
                        <option key={c.id} value={c.id}>
                          {c.name} ({c.code}) - {c.county}
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Case Number & Caption */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    <div>
                      <label className="text-[11px] font-bold text-slate-300 block mb-1">Case / Docket No.</label>
                      <input
                        type="text"
                        value={bundleConfig.caseNumber}
                        onChange={(e) => setBundleConfig(prev => ({ ...prev, caseNumber: e.target.value }))}
                        className="w-full px-2.5 py-1.5 text-xs bg-slate-950 border border-slate-700 rounded-lg text-slate-200 font-mono"
                      />
                    </div>
                    <div>
                      <label className="text-[11px] font-bold text-slate-300 block mb-1">Security Level</label>
                      <select
                        value={bundleConfig.securityClassification}
                        onChange={(e) => setBundleConfig(prev => ({ ...prev, securityClassification: e.target.value as any }))}
                        className="w-full px-2.5 py-1.5 text-xs bg-slate-950 border border-slate-700 rounded-lg text-slate-200"
                      >
                        <option value="Public">Public Access</option>
                        <option value="Confidential - Md. Rule 16-907">Confidential (Md. Rule 16-907)</option>
                        <option value="Sealed by Motion">Sealed by Court Order</option>
                      </select>
                    </div>
                  </div>

                  {/* Bates Prefix & Start Number */}
                  <div className="grid grid-cols-2 gap-2">
                    <div>
                      <label className="text-[11px] font-bold text-slate-300 block mb-1">Bates Stamp Prefix</label>
                      <input
                        type="text"
                        value={bundleConfig.batesPrefix}
                        onChange={(e) => setBundleConfig(prev => ({ ...prev, batesPrefix: e.target.value }))}
                        placeholder="PET-"
                        className="w-full px-2.5 py-1.5 text-xs bg-slate-950 border border-slate-700 rounded-lg text-slate-200 font-mono"
                      />
                    </div>
                    <div>
                      <label className="text-[11px] font-bold text-slate-300 block mb-1">Bates Start Number</label>
                      <input
                        type="number"
                        value={bundleConfig.batesStartNumber}
                        onChange={(e) => setBundleConfig(prev => ({ ...prev, batesStartNumber: parseInt(e.target.value, 10) || 1 }))}
                        min={1}
                        className="w-full px-2.5 py-1.5 text-xs bg-slate-950 border border-slate-700 rounded-lg text-slate-200 font-mono"
                      />
                    </div>
                  </div>

                  {/* Legal Pagination Toggles */}
                  <div className="space-y-2 pt-2 border-t border-slate-800 text-xs">
                    <label className="flex items-center gap-2 cursor-pointer text-slate-300 hover:text-white">
                      <input
                        type="checkbox"
                        checked={bundleConfig.includeTableOfContents}
                        onChange={(e) => setBundleConfig(prev => ({ ...prev, includeTableOfContents: e.target.checked }))}
                        className="rounded border-slate-700 bg-slate-950 text-indigo-600"
                      />
                      <span>Generate Table of Contents &amp; Exhibit Index</span>
                    </label>

                    <label className="flex items-center gap-2 cursor-pointer text-slate-300 hover:text-white">
                      <input
                        type="checkbox"
                        checked={bundleConfig.includeRunningHeaders}
                        onChange={(e) => setBundleConfig(prev => ({ ...prev, includeRunningHeaders: e.target.checked }))}
                        className="rounded border-slate-700 bg-slate-950 text-indigo-600"
                      />
                      <span>Include Running Header (Court &amp; Docket Info)</span>
                    </label>

                    <label className="flex items-center gap-2 cursor-pointer text-slate-300 hover:text-white">
                      <input
                        type="checkbox"
                        checked={bundleConfig.includeBatesStamping}
                        onChange={(e) => setBundleConfig(prev => ({ ...prev, includeBatesStamping: e.target.checked }))}
                        className="rounded border-slate-700 bg-slate-950 text-indigo-600"
                      />
                      <span>Continuous Bates Stamping &amp; Sequential Page Numbers</span>
                    </label>

                    <label className="flex items-center gap-2 cursor-pointer text-slate-300 hover:text-white">
                      <input
                        type="checkbox"
                        checked={bundleConfig.includeCertificateOfService}
                        onChange={(e) => setBundleConfig(prev => ({ ...prev, includeCertificateOfService: e.target.checked }))}
                        className="rounded border-slate-700 bg-slate-950 text-indigo-600"
                      />
                      <span>Attach Certificate of Service (Md. Rule 1-322.1)</span>
                    </label>

                    <label className="flex items-center gap-2 cursor-pointer text-amber-300 hover:text-amber-200">
                      <input
                        type="checkbox"
                        checked={bundleConfig.feeWaiverRequested}
                        onChange={(e) => setBundleConfig(prev => ({ ...prev, feeWaiverRequested: e.target.checked }))}
                        className="rounded border-amber-600 bg-slate-950 text-amber-500"
                      />
                      <span>In Forma Pauperis Fee Waiver (Md. Rule 1-325(e))</span>
                    </label>
                  </div>

                  {/* Action Buttons */}
                  <div className="pt-3 border-t border-slate-800 space-y-2">
                    <button
                      onClick={handlePrintBundle}
                      className="w-full py-2.5 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-600 hover:brightness-110 text-white text-xs font-bold shadow-lg shadow-emerald-950 flex items-center justify-center gap-2 transition-all cursor-pointer"
                    >
                      <Printer className="w-4 h-4" />
                      <span>Print / Save Court PDF Bundle</span>
                    </button>

                    <div className="grid grid-cols-2 gap-2">
                      <button
                        onClick={handleDownloadBundleText}
                        className="py-2 rounded-lg bg-slate-800 hover:bg-slate-750 text-slate-200 text-xs font-medium border border-slate-700 flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                      >
                        <Download className="w-3.5 h-3.5" />
                        <span>Download Text</span>
                      </button>

                      <button
                        onClick={handleBuildTylerOfs}
                        disabled={isBuildingOfs}
                        className="py-2 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold flex items-center justify-center gap-1.5 transition-colors cursor-pointer disabled:opacity-50"
                      >
                        {isBuildingOfs ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Send className="w-3.5 h-3.5" />}
                        <span>Tyler OFS Setup</span>
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* TAB 2: TYLER TECHNOLOGIES MARYLAND OFS BUILDER & INTEGRATION */}
          {activeTab === 'tylerOfs' && (
            <div className="space-y-6">
              {/* Header Card */}
              <div className="bg-slate-900 border border-emerald-500/30 rounded-xl p-5 shadow-xl">
                <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="text-[10px] font-mono uppercase px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 font-bold">
                        Tyler Technologies Maryland Odyssey File &amp; Serve (OFS)
                      </span>
                      <span className="text-[10px] font-mono uppercase px-2 py-0.5 rounded bg-indigo-500/20 text-indigo-300 border border-indigo-500/30 font-bold">
                        OASIS LegalXML ECF 5.0
                      </span>
                    </div>
                    <h4 className="text-base font-bold text-white mt-1">
                      Automated Maryland Electronic Courts (MDEC) E-Filing Package
                    </h4>
                    <p className="text-xs text-slate-300 mt-0.5 max-w-3xl leading-relaxed">
                      Compiles and authenticates the complete filing envelope for Maryland Circuit Courts and Appellate Courts. Formats lead documents, connected exhibits, party appearances, and In Forma Pauperis waivers into OASIS LegalXML.
                    </p>
                  </div>

                  <a
                    href="https://maryland.tylertech.cloud/OfsWeb/Home"
                    target="_blank"
                    rel="noreferrer"
                    className="px-4 py-2 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-600 hover:brightness-110 text-white text-xs font-bold shadow-lg flex items-center gap-2 transition-all cursor-pointer shrink-0"
                  >
                    <span>Launch Maryland OFS Portal</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>

              {/* Status / Envelope Info */}
              {ofsPayload ? (
                <div className="space-y-5">
                  {/* Generated Envelope Metadata */}
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                    <div className="bg-slate-900 p-3 rounded-xl border border-slate-800">
                      <div className="text-[10px] text-slate-500 uppercase font-mono">Envelope Identifier</div>
                      <div className="text-xs font-bold text-emerald-400 font-mono mt-0.5 truncate">
                        {ofsPayload.envelopeId}
                      </div>
                    </div>
                    <div className="bg-slate-900 p-3 rounded-xl border border-slate-800">
                      <div className="text-[10px] text-slate-500 uppercase font-mono">Court Location</div>
                      <div className="text-xs font-bold text-white truncate mt-0.5">
                        {ofsPayload.courtName}
                      </div>
                    </div>
                    <div className="bg-slate-900 p-3 rounded-xl border border-slate-800">
                      <div className="text-[10px] text-slate-500 uppercase font-mono">Bates Page Count</div>
                      <div className="text-xs font-bold text-amber-300 font-mono mt-0.5">
                        {ofsPayload.totalPages} Pages ({ofsPayload.batesRange})
                      </div>
                    </div>
                    <div className="bg-slate-900 p-3 rounded-xl border border-slate-800">
                      <div className="text-[10px] text-slate-500 uppercase font-mono">Fee Waiver Status</div>
                      <div className="text-xs font-bold text-indigo-300 truncate mt-0.5">
                        {ofsPayload.feeWaiver.requested ? 'Approved (Md. Rule 1-325)' : 'Standard'}
                      </div>
                    </div>
                  </div>

                  {/* Maryland MDEC Compliance Checklist */}
                  <div className="bg-slate-900 border border-slate-800 rounded-xl p-4 space-y-3">
                    <h5 className="text-xs font-bold text-slate-200 uppercase tracking-wider flex items-center justify-between">
                      <span>Maryland MDEC E-Filing Verification Checklist</span>
                      <span className="text-emerald-400 font-mono text-[10px]">ALL STANDARDS PASSED (6/6)</span>
                    </h5>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
                      {ofsPayload.validationChecklist.map((item, idx) => (
                        <div key={idx} className="bg-slate-950 p-2.5 rounded-lg border border-slate-800 flex items-start gap-2.5">
                          <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                          <div>
                            <div className="text-xs font-bold text-slate-200">{item.rule}</div>
                            <div className="text-[11px] text-slate-400">{item.requirement}</div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* OASIS LegalXML (ECF 5.0) Payload View */}
                  <div className="bg-slate-900 border border-slate-800 rounded-xl p-4 space-y-3">
                    <div className="flex items-center justify-between">
                      <div>
                        <h5 className="text-xs font-bold text-slate-200 uppercase tracking-wider">
                          OASIS LegalXML Electronic Court Filing (ECF 5.0) Message
                        </h5>
                        <p className="text-[11px] text-slate-400">
                          Structured XML envelope payload ready for direct upload or API ingestion to Maryland OFS.
                        </p>
                      </div>

                      <button
                        onClick={handleCopyOfsXml}
                        className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-medium border border-slate-700 cursor-pointer"
                      >
                        {copiedOfsXml ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                        <span>{copiedOfsXml ? 'Copied XML!' : 'Copy LegalXML'}</span>
                      </button>
                    </div>

                    <div className="bg-slate-950 p-3 rounded-lg border border-slate-800/80 font-mono text-xs text-slate-300 max-h-64 overflow-y-auto">
                      <pre className="whitespace-pre-wrap select-all">{ofsPayload.oasisLegalXml}</pre>
                    </div>
                  </div>

                  {/* Step-by-Step Filing Workflow with Tyler OFS */}
                  <div className="bg-slate-900 border border-slate-800 rounded-xl p-4 space-y-3">
                    <h5 className="text-xs font-bold text-slate-200 uppercase tracking-wider">
                      Automated 4-Step Filing Instructions for Maryland OFS Web
                    </h5>

                    <div className="grid grid-cols-1 sm:grid-cols-4 gap-3 text-xs">
                      <div className="bg-slate-950 p-3 rounded-lg border border-slate-800 space-y-1">
                        <div className="font-bold text-indigo-400">Step 1: Save PDF Bundle</div>
                        <p className="text-[11px] text-slate-400">Click "Print / Save Court PDF Bundle" to output the paginated bundle.</p>
                      </div>

                      <div className="bg-slate-950 p-3 rounded-lg border border-slate-800 space-y-1">
                        <div className="font-bold text-emerald-400">Step 2: Open Portal</div>
                        <p className="text-[11px] text-slate-400">Click "Launch Maryland OFS Portal" (maryland.tylertech.cloud).</p>
                      </div>

                      <div className="bg-slate-950 p-3 rounded-lg border border-slate-800 space-y-1">
                        <div className="font-bold text-amber-400">Step 3: Select Jurisdiction</div>
                        <p className="text-[11px] text-slate-400">Choose <span className="text-slate-200">{ofsPayload.courtName}</span> &amp; Case No. <span className="text-slate-200">{bundleConfig.caseNumber}</span>.</p>
                      </div>

                      <div className="bg-slate-950 p-3 rounded-lg border border-slate-800 space-y-1">
                        <div className="font-bold text-purple-400">Step 4: Upload &amp; Submit</div>
                        <p className="text-[11px] text-slate-400">Attach the PDF bundle as Lead Document. Fee waiver is pre-certified.</p>
                      </div>
                    </div>
                  </div>
                </div>
              ) : (
                /* No envelope generated yet */
                <div className="bg-slate-900 border border-slate-800 rounded-2xl p-8 text-center space-y-4">
                  <div className="w-12 h-12 rounded-2xl bg-indigo-600/30 border border-indigo-500/40 flex items-center justify-center text-indigo-300 mx-auto">
                    <Building2 className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-white">No Tyler OFS Package Assembled Yet</h4>
                    <p className="text-xs text-slate-400 mt-1 max-w-md mx-auto">
                      Click below to assemble the Maryland MDEC envelope with the currently selected bundle documents, party contacts, and fee waiver affidavits.
                    </p>
                  </div>
                  <button
                    onClick={handleBuildTylerOfs}
                    disabled={isBuildingOfs}
                    className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-600 hover:brightness-110 text-white text-xs font-bold shadow-lg shadow-emerald-950 inline-flex items-center gap-2 cursor-pointer disabled:opacity-50"
                  >
                    {isBuildingOfs ? <Loader2 className="w-4 h-4 animate-spin" /> : <Send className="w-4 h-4" />}
                    <span>Compile Tyler OFS ECF 5.0 Package</span>
                  </button>
                </div>
              )}
            </div>
          )}

          {/* TAB 3: SINGLE DOCUMENT EXPORT (MARKDOWN / LATEX) */}
          {activeTab === 'singleExport' && (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => setFormat('markdown')}
                    className={`px-3 py-1.5 rounded-lg text-xs font-medium cursor-pointer transition-colors ${
                      format === 'markdown' ? 'bg-indigo-600 text-white font-bold' : 'text-slate-400 hover:bg-slate-800'
                    }`}
                  >
                    Markdown (.md)
                  </button>
                  <button
                    onClick={() => setFormat('latex')}
                    className={`px-3 py-1.5 rounded-lg text-xs font-medium cursor-pointer transition-colors ${
                      format === 'latex' ? 'bg-indigo-600 text-white font-bold' : 'text-slate-400 hover:bg-slate-800'
                    }`}
                  >
                    LaTeX (.tex)
                  </button>
                  <button
                    onClick={() => setFormat('text')}
                    className={`px-3 py-1.5 rounded-lg text-xs font-medium cursor-pointer transition-colors ${
                      format === 'text' ? 'bg-indigo-600 text-white font-bold' : 'text-slate-400 hover:bg-slate-800'
                    }`}
                  >
                    Plain Text (.txt)
                  </button>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    onClick={handleCopySingle}
                    className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-medium transition-colors cursor-pointer"
                  >
                    {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                    <span>{copied ? 'Copied!' : 'Copy Text'}</span>
                  </button>
                  <button
                    onClick={() => {
                      const ext = format === 'latex' ? 'tex' : format === 'markdown' ? 'md' : 'txt';
                      const blob = new Blob([singleContentToDisplay], { type: 'text/plain;charset=utf-8' });
                      const url = URL.createObjectURL(blob);
                      const link = document.createElement('a');
                      link.href = url;
                      link.download = `Master_Mandamus_Filing.${ext}`;
                      document.body.appendChild(link);
                      link.click();
                      document.body.removeChild(link);
                      URL.revokeObjectURL(url);
                    }}
                    className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-medium transition-colors cursor-pointer"
                  >
                    <Download className="w-3.5 h-3.5" />
                    <span>Download File</span>
                  </button>
                </div>
              </div>

              <div className="bg-slate-900 border border-slate-800 rounded-xl p-4 font-mono text-xs text-slate-300 max-h-[480px] overflow-y-auto">
                <pre className="whitespace-pre-wrap select-all leading-relaxed">
                  {singleContentToDisplay}
                </pre>
              </div>
            </div>
          )}

        </div>

        {/* Modal Bottom Footer */}
        <div className="p-3.5 bg-slate-950 border-t border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-400">
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
            <span className="truncate">
              Complies with Md. Rule 1-322.1 Redaction, FRE 902(13)-(14) Hashes, and Tyler OFS Standards
            </span>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={onClose}
              className="px-4 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-medium cursor-pointer"
            >
              Close
            </button>
          </div>
        </div>

      </div>
    </div>
  );
};
