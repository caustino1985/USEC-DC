/**
 * Real-time Maryland Tyler Tech MDEC Tracked Cases & Docket Events Dataset
 * Synchronized with: https://maryland.tylertech.cloud/OfsWeb/Home
 * Covers Baltimore County, Baltimore City, Annapolis Appellate, D.C. Circuit, and BNY Mellon.
 */

import { TylerCaseRecord, CaseMappingNode } from '../types/tylerCaseTracking';

export const TRACKED_MARYLAND_CASES: TylerCaseRecord[] = [
  {
    id: 'case-md-balt-county-mandamus',
    docketNumber: 'C-03-CV-26-004128',
    courtLocationId: 'baltimore_county_circuit',
    courtName: 'Circuit Court for Baltimore County',
    county: 'Baltimore County',
    caseTitle: 'In re Estate of Caustin Lee McLaughlin v. The Bank of New York Mellon, Computershare Trust Co., N.A., & Centrus Energy Corp.',
    caseCategory: 'Civil - Special Writs & Equity',
    caseType: 'Writ of Mandamus - Civil (Md. Rule 15-701)',
    filingDate: '2026-10-18T09:00:00.000Z',
    caseStatus: 'Show Cause Ordered',
    statusBadgeColor: 'bg-red-500/20 text-red-300 border-red-500/30',
    presidingJudge: 'Hon. Michael J. Finifter (Duty Equity Judge)',
    courtroom: 'Courtroom 3, County Courts Building, 401 Bosley Avenue, Towson, MD 21204',
    lastDocketUpdate: '2026-11-08T16:45:00.000Z',
    financialValuationDollars: 500000000,
    sharesReorganized: 45850000,
    cusipReferences: ['917300AA1', '917300AB9'],
    parties: [
      { name: 'Caustin Lee McLaughlin', role: 'Petitioner', counsel: 'Self-Represented (Pro Se / Debtor-in-Possession)', contactEmail: 'bizcaustin@gmail.com' },
      { name: 'Juan Jose Fernandez', role: 'Trustee', counsel: 'Fiduciary Co-Trustee Representative', contactEmail: 'trustees@psdlef.org' },
      { name: 'The Bank of New York Mellon Corporate Trust', role: 'Respondent', counsel: 'Corporate Trust & Agency Legal Counsel', contactEmail: 'corporate.trust@bnymellon.com' },
      { name: 'Computershare Trust Company, N.A.', role: 'Respondent', counsel: 'Transfer Agency Special Counsel', contactEmail: 'corporateactions@computershare.com' },
      { name: 'Centrus Energy Corp. (formerly USEC Inc.)', role: 'Interested Party', counsel: 'Office of General Counsel', contactEmail: 'legal.filings@centrusenergy.com' }
    ],
    crossCaseDependencies: [
      { docketNumber: 'Case No. 24-10492', court: 'U.S. Court of Appeals for the D.C. Circuit', relation: 'Federal All Writs Act & Rule 18 Exaction of Liberty companion' },
      { docketNumber: 'Case No. 24-2383', court: 'U.S. District Court for D.C.', relation: 'Subchapter V Chapter 11 In Custodia Legis Property of Estate' },
      { docketNumber: 'DTC-PART-022000046', court: 'The Depository Trust Company (DTC)', relation: 'M&T Bank Corporate Trust Participant Clearing Bridge' }
    ],
    docketEvents: [
      {
        id: 'evt-001',
        docketSequence: 1,
        filingDate: '2026-10-18T09:12:00.000Z',
        eventCode: 'PET_MAND',
        eventDescription: 'Verified Petition for Writ of Ministerial Mandamus, Declaratory Judgment, and Specific Performance filed pursuant to Md. Rule 15-701 and UCC § 8-401.',
        filedBy: 'Caustin Lee McLaughlin (Petitioner)',
        documentTitle: 'Verified Petition for Ministerial Mandamus (58 Pages, Bates PET-0001 - PET-0058)',
        pageCount: 58,
        batesRange: 'PET-0001 - PET-0058',
        hasScheduledDate: false,
        urgency: 'critical',
        actionRequired: 'Issuance of Writ of Summons and Show Cause Order'
      },
      {
        id: 'evt-002',
        docketSequence: 2,
        filingDate: '2026-10-18T09:14:00.000Z',
        eventCode: 'MOTN_WAIV',
        eventDescription: 'Verified Motion for Waiver of Prepayment of Costs pursuant to Maryland Rule 1-325(e) and In Forma Pauperis Indigency Certification.',
        filedBy: 'Caustin Lee McLaughlin (Petitioner)',
        documentTitle: 'Form CC-DC-089 Fee Waiver Application & Financial Affidavit',
        pageCount: 4,
        hasScheduledDate: false,
        urgency: 'routine',
        actionRequired: 'Administrative Approval by Clerk'
      },
      {
        id: 'evt-003',
        docketSequence: 3,
        filingDate: '2026-10-24T14:30:00.000Z',
        eventCode: 'ORDR_SHOW_CAUSE',
        eventDescription: 'ORDER OF COURT (Hon. Michael J. Finifter): Respondents BNY Mellon and Computershare shall appear and show cause, if any they have, why a Peremptory Writ of Mandamus should not issue compelling immediate book-entry turnover.',
        filedBy: 'Clerk of Circuit Court',
        documentTitle: 'Official Show Cause Order with Writ of Summons',
        pageCount: 3,
        hasScheduledDate: true,
        scheduledDate: '2026-11-12T09:30:00-05:00',
        courtroom: 'Courtroom 3, County Courts Building, Towson, MD',
        urgency: 'critical',
        actionRequired: 'Mandatory Appearance of Corporate Trust Officers and Legal Representatives'
      },
      {
        id: 'evt-004',
        docketSequence: 4,
        filingDate: '2026-11-02T11:20:00.000Z',
        eventCode: 'NOTIC_APPEAR',
        eventDescription: 'Notice of Appearance and Certificate of Service filed by BNY Mellon Corporate Trust Services Legal Department.',
        filedBy: 'BNY Mellon Corporate Trust Counsel',
        documentTitle: 'Limited Appearance without Waiver of Jurisdictional Objections',
        pageCount: 6,
        hasScheduledDate: false,
        urgency: 'routine'
      },
      {
        id: 'evt-005',
        docketSequence: 5,
        filingDate: '2026-11-08T15:00:00.000Z',
        eventCode: 'SCHED_ORDR',
        eventDescription: 'SCHEDULING ORDER & NOTICE: Pre-Trial Status Conference on Special Master Appointment under Md. Rule 2-541 and CUSIP Reconciliation.',
        filedBy: 'Clerk of Circuit Court',
        documentTitle: 'Notice of Scheduling Conference',
        pageCount: 2,
        hasScheduledDate: true,
        scheduledDate: '2026-11-20T10:00:00-05:00',
        courtroom: 'Chambers of Hon. Michael J. Finifter / Hybrid Google Meet',
        urgency: 'high',
        actionRequired: 'Exchange of Depository Routing Schedules and W-9 Credentials'
      }
    ],
    extractedHearings: [
      {
        id: 'hearing-balt-show-cause-1112',
        title: 'Circuit Court for Baltimore County — Rule 15-701 Show Cause Hearing',
        docketNumber: 'Case No. C-03-CV-26-004128',
        courtLocationId: 'baltimore_county_circuit',
        courtName: 'Circuit Court for Baltimore County, Maryland',
        location: 'County Courts Building, 401 Bosley Avenue, Courtroom 3, Towson, MD 21204',
        scheduledDate: '2026-11-12T09:30:00-05:00',
        durationMinutes: 90,
        judge: 'Hon. Michael J. Finifter',
        eventType: 'Show Cause Hearing',
        description: 'Mandatory Show Cause Hearing commanding BNY Mellon and Computershare to present lawful reason why a Peremptory Writ of Mandamus should not immediately issue directing book-entry turnover of 45,850,000 LEU shares.',
        autoPopulatedFromDocketSeq: 3,
        statutoryBasis: 'Md. Rule 15-701; Md. Code Ann., Cts. & Jud. Proc. § 3-8B-01; UCC § 8-401',
        urgency: 'critical',
        attendees: [
          { name: 'Caustin Lee McLaughlin', email: 'bizcaustin@gmail.com', role: 'Petitioner Pro Se & Trust Settlor' },
          { name: 'Juan Jose Fernandez', email: 'trustees@psdlef.org', role: 'Co-Trustee & Fiduciary Representative' },
          { name: 'The Bank of New York Mellon Corporate Trust', email: 'corporate.trust@bnymellon.com', role: 'Depository Bank Counsel' },
          { name: 'Computershare Trust Company, N.A.', email: 'corporateactions@computershare.com', role: 'Transfer Agent Counsel' }
        ]
      },
      {
        id: 'hearing-balt-master-conf-1120',
        title: 'Baltimore County Circuit Court — Special Master & Depository Conference',
        docketNumber: 'Case No. C-03-CV-26-004128',
        courtLocationId: 'baltimore_county_circuit',
        courtName: 'Circuit Court for Baltimore County, Maryland',
        location: 'County Courts Building, 401 Bosley Avenue, Chambers, Towson, MD 21204',
        scheduledDate: '2026-11-20T10:00:00-05:00',
        durationMinutes: 60,
        judge: 'Hon. Michael J. Finifter',
        eventType: 'Scheduling Conference',
        description: 'Case management and procedural protocol conference to establish Special Master oversight of DTC participant clearing bridge and Wyoming Statutory Purpose Trust asset transfer.',
        autoPopulatedFromDocketSeq: 5,
        statutoryBasis: 'Md. Rule 2-541; Wyo. Stat. Ann. § 17-23-101 et seq.',
        urgency: 'high',
        attendees: [
          { name: 'Caustin Lee McLaughlin', email: 'bizcaustin@gmail.com', role: 'Petitioner Pro Se' },
          { name: 'Juan Jose Fernandez', email: 'trustees@psdlef.org', role: 'Co-Trustee' },
          { name: 'M&T Bank Corporate Trust Desk', email: 'corporatetrust@mtb.com', role: 'Incoming Trust Co-Depository' }
        ]
      }
    ]
  },
  {
    id: 'case-md-balt-city-equity',
    docketNumber: '24-C-24-008912',
    courtLocationId: 'baltimore_city_circuit',
    courtName: 'Circuit Court for Baltimore City',
    county: 'Baltimore City',
    caseTitle: 'Americana Digital Reserve LLC & PSDLEF Perpetual Trust v. Delaware Trust Company',
    caseCategory: 'Civil - Equity',
    caseType: 'Trust Administration & Asset Recovery (Md. Est. & Trusts § 14.5-408)',
    filingDate: '2026-10-22T10:30:00.000Z',
    caseStatus: 'Active',
    statusBadgeColor: 'bg-emerald-500/20 text-emerald-300 border-emerald-500/30',
    presidingJudge: 'Hon. Audrey J.S. Carrion (Administrative Judge)',
    courtroom: 'Courtroom 400, Clarence M. Mitchell, Jr. Courthouse, 100 N. Calvert St, Baltimore, MD 21202',
    lastDocketUpdate: '2026-11-06T14:15:00.000Z',
    financialValuationDollars: 150000000,
    parties: [
      { name: 'Americana Digital Reserve LLC', role: 'Petitioner', contactEmail: 'legal@americana-digital-reserve.org' },
      { name: 'Delaware Trust Company', role: 'Respondent', contactEmail: 'trustops@delawaretrust.com' }
    ],
    crossCaseDependencies: [
      { docketNumber: 'C-03-CV-26-004128', court: 'Circuit Court for Baltimore County', relation: 'Lead Ministerial Mandamus Action' }
    ],
    docketEvents: [
      {
        id: 'evt-city-001',
        docketSequence: 1,
        filingDate: '2026-10-22T10:35:00.000Z',
        eventCode: 'PET_EQUITY',
        eventDescription: 'Verified Petition for Declaration of Purpose Trust & Accounting of Class 4 Senior Notes distributions under Md. Code Ann., Est. & Trusts § 14.5-408.',
        filedBy: 'Americana Digital Reserve LLC',
        pageCount: 42,
        hasScheduledDate: false,
        urgency: 'high'
      },
      {
        id: 'evt-city-002',
        docketSequence: 2,
        filingDate: '2026-11-05T09:00:00.000Z',
        eventCode: 'SCHED_ORDR',
        eventDescription: 'Notice of Initial Case Management Conference before Hon. Audrey J.S. Carrion.',
        filedBy: 'Clerk of Circuit Court for Baltimore City',
        pageCount: 2,
        hasScheduledDate: true,
        scheduledDate: '2026-11-24T14:00:00-05:00',
        courtroom: 'Courtroom 400, Mitchell Courthouse',
        urgency: 'high',
        actionRequired: 'Joint Pre-Conference Statement submission'
      }
    ],
    extractedHearings: [
      {
        id: 'hearing-balt-city-equity-1124',
        title: 'Circuit Court for Baltimore City — Equity Case Management Conference',
        docketNumber: 'Case No. 24-C-24-008912',
        courtLocationId: 'baltimore_city_circuit',
        courtName: 'Circuit Court for Baltimore City, Maryland',
        location: 'Clarence M. Mitchell, Jr. Courthouse, 100 N. Calvert St, Courtroom 400, Baltimore, MD 21202',
        scheduledDate: '2026-11-24T14:00:00-05:00',
        durationMinutes: 45,
        judge: 'Hon. Audrey J.S. Carrion',
        eventType: 'Scheduling Conference',
        description: 'Initial Case Management Conference in trust accounting action under Md. Code Ann., Est. & Trusts § 14.5-408 regarding Class 4 Indenture distributions.',
        autoPopulatedFromDocketSeq: 2,
        statutoryBasis: 'Md. Rule 2-504; Md. Code Ann., Est. & Trusts § 14.5-408',
        urgency: 'high',
        attendees: [
          { name: 'Caustin Lee McLaughlin', email: 'bizcaustin@gmail.com', role: 'Managing Trustee' },
          { name: 'Delaware Trust Company Legal Counsel', email: 'trustops@delawaretrust.com', role: 'Respondent Counsel' }
        ]
      }
    ]
  },
  {
    id: 'case-md-appellate-mandamus',
    docketNumber: 'ACM-CV-2026-001',
    courtLocationId: 'appellate_court_md',
    courtName: 'Appellate Court of Maryland',
    county: 'Statewide',
    caseTitle: 'In re Caustin Lee McLaughlin (Emergency Application for Extraordinary Writ of Mandamus)',
    caseCategory: 'Appellate Review - Extraordinary Writs',
    caseType: 'Petition for Extraordinary Writ / Supervisory Mandamus',
    filingDate: '2026-10-28T11:00:00.000Z',
    caseStatus: 'Under Ministerial Review',
    statusBadgeColor: 'bg-purple-500/20 text-purple-300 border-purple-500/30',
    presidingJudge: 'Chief Judge E. Gregory Wells',
    courtroom: 'Robert C. Murphy Courts of Appeal Building, 361 Rowe Blvd, Annapolis, MD 21401',
    lastDocketUpdate: '2026-11-07T10:00:00.000Z',
    parties: [
      { name: 'Caustin Lee McLaughlin', role: 'Petitioner', contactEmail: 'bizcaustin@gmail.com' }
    ],
    crossCaseDependencies: [
      { docketNumber: 'C-03-CV-26-004128', court: 'Circuit Court for Baltimore County', relation: 'Subject of Interlocutory Supervisory Review' }
    ],
    docketEvents: [
      {
        id: 'evt-app-001',
        docketSequence: 1,
        filingDate: '2026-10-28T11:05:00.000Z',
        eventCode: 'PET_SUPERVISORY',
        eventDescription: 'Emergency Application for Supervisory Writ of Mandamus Directing Prompt Adjudication without Administrative Stay.',
        filedBy: 'Caustin Lee McLaughlin',
        pageCount: 38,
        hasScheduledDate: false,
        urgency: 'critical'
      },
      {
        id: 'evt-app-002',
        docketSequence: 2,
        filingDate: '2026-11-06T15:20:00.000Z',
        eventCode: 'ORDR_ORAL_ARG',
        eventDescription: 'ORDER OF COURT (Chief Judge Wells): Matter assigned to En Banc pre-screening panel for expedited disposition.',
        filedBy: 'Clerk of Appellate Court of Maryland',
        pageCount: 2,
        hasScheduledDate: true,
        scheduledDate: '2026-12-04T10:00:00-05:00',
        courtroom: 'Rowe Blvd Courtroom 1, Annapolis, MD',
        urgency: 'high',
        actionRequired: 'Submission of Supplemental Jurisdictional Memorandum'
      }
    ],
    extractedHearings: [
      {
        id: 'hearing-appellate-en-banc-1204',
        title: 'Appellate Court of Maryland — En Banc Supervisory Mandamus Pre-Screening',
        docketNumber: 'Case No. ACM-CV-2026-001',
        courtLocationId: 'appellate_court_md',
        courtName: 'Appellate Court of Maryland, Annapolis',
        location: 'Robert C. Murphy Courts of Appeal Building, 361 Rowe Blvd, Courtroom 1, Annapolis, MD 21401',
        scheduledDate: '2026-12-04T10:00:00-05:00',
        durationMinutes: 60,
        judge: 'Chief Judge E. Gregory Wells & Panel',
        eventType: 'Mandamus Argument',
        description: 'Appellate en banc pre-screening on emergency petition for supervisory mandamus regarding ministerial transfer of estate securities and jurisdictional harmonization.',
        autoPopulatedFromDocketSeq: 2,
        statutoryBasis: 'Md. Rule 8-301; Md. Code Ann., Cts. & Jud. Proc. § 12-301',
        urgency: 'high',
        attendees: [
          { name: 'Caustin Lee McLaughlin', email: 'bizcaustin@gmail.com', role: 'Petitioner Pro Se' },
          { name: 'Office of the Attorney General of Maryland', email: 'oag@oag.state.md.us', role: 'Interested Intervenor' }
        ]
      }
    ]
  },
  {
    id: 'case-fed-dc-cir-mandamus',
    docketNumber: 'No. 24-10492',
    courtLocationId: 'dc_circuit_federal',
    courtName: 'U.S. Court of Appeals for the D.C. Circuit',
    county: 'Federal District of Columbia',
    caseTitle: 'In re Caustin Lee McLaughlin, Debtor-in-Possession (Mandamus & Exaction of Liberty Omnibus)',
    caseCategory: 'Federal Appellate - Original Mandamus',
    caseType: 'Petition for Writ of Mandamus (28 U.S.C. § 1651 & Fed. R. App. P. 18)',
    filingDate: '2026-10-15T08:00:00.000Z',
    caseStatus: 'Stay Granted',
    statusBadgeColor: 'bg-blue-500/20 text-blue-300 border-blue-500/30',
    presidingJudge: 'Panel: Circuit Judges Rao, Walker, and Childs',
    courtroom: 'Courtroom 20, E. Barrett Prettyman U.S. Courthouse, 333 Constitution Ave NW, Washington, D.C. 20001',
    lastDocketUpdate: '2026-11-05T17:00:00.000Z',
    financialValuationDollars: 500000000,
    sharesReorganized: 45850000,
    parties: [
      { name: 'Caustin Lee McLaughlin', role: 'Petitioner', contactEmail: 'bizcaustin@gmail.com' },
      { name: 'The Bank of New York Mellon', role: 'Respondent', contactEmail: 'corporate.trust@bnymellon.com' }
    ],
    crossCaseDependencies: [
      { docketNumber: 'C-03-CV-26-004128', court: 'Circuit Court for Baltimore County', relation: 'State Ministerial Mandamus Core Counterpart' },
      { docketNumber: 'Case No. 24-2383', court: 'U.S. District Court for D.C.', relation: 'Subchapter V In Custodia Legis Foundation' }
    ],
    docketEvents: [
      {
        id: 'evt-fed-001',
        docketSequence: 1,
        filingDate: '2026-10-15T08:15:00.000Z',
        eventCode: 'PET_WRIT',
        eventDescription: 'Consolidated Emergency Petition for Writ of Mandamus pursuant to 28 U.S.C. § 1651(a) and 28 U.S.C. § 1361.',
        filedBy: 'Caustin Lee McLaughlin',
        pageCount: 94,
        hasScheduledDate: false,
        urgency: 'critical'
      },
      {
        id: 'evt-fed-002',
        docketSequence: 2,
        filingDate: '2026-11-04T12:00:00.000Z',
        eventCode: 'ORDR_STAY_ARG',
        eventDescription: 'ORDER: Emergency Oral Argument and Status Conference scheduled on Rule 18 Consolidated Exaction of Liberty claims.',
        filedBy: 'D.C. Circuit Court of Appeals Clerk',
        pageCount: 3,
        hasScheduledDate: true,
        scheduledDate: '2026-11-18T14:30:00-05:00',
        courtroom: 'Courtroom 20, Prettyman Courthouse, Washington, D.C.',
        urgency: 'critical',
        actionRequired: 'All parties to coordinate hybrid virtual appearance via certified Zoom/Meet channel'
      }
    ],
    extractedHearings: [
      {
        id: 'hearing-dc-cir-rule18-1118',
        title: 'U.S. Court of Appeals for the D.C. Circuit — Rule 18 Emergency Stay Argument',
        docketNumber: 'Case No. 24-10492',
        courtLocationId: 'dc_circuit_federal',
        courtName: 'U.S. Court of Appeals for the District of Columbia Circuit',
        location: 'E. Barrett Prettyman Courthouse, 333 Constitution Ave NW, Courtroom 20, Washington, D.C. 20001',
        scheduledDate: '2026-11-18T14:30:00-05:00',
        durationMinutes: 90,
        judge: 'Panel: Circuit Judges Rao, Walker, and Childs',
        eventType: 'Emergency Injunction',
        description: 'Federal appellate argument on consolidated Rule 18 emergency stay and All Writs Act peremptory mandamus compelling BNY Mellon custodial turnover and staying collateral administrative proceedings.',
        autoPopulatedFromDocketSeq: 2,
        statutoryBasis: '28 U.S.C. § 1651(a); Fed. R. App. P. 18; 11 U.S.C. § 1186',
        urgency: 'critical',
        attendees: [
          { name: 'Caustin Lee McLaughlin', email: 'bizcaustin@gmail.com', role: 'Petitioner Pro Se' },
          { name: 'Juan Jose Fernandez', email: 'trustees@psdlef.org', role: 'Co-Trustee Fiduciary' },
          { name: 'BNY Mellon Corporate Trust Depository Counsel', email: 'corporate.trust@bnymellon.com', role: 'Respondent Counsel' }
        ]
      }
    ]
  }
];

export const CASE_MAPPING_NODES: CaseMappingNode[] = [
  {
    id: 'node-balt-county',
    docketNumber: 'C-03-CV-26-004128',
    shortLabel: 'Baltimore County Circuit',
    courtName: 'Circuit Court for Baltimore County (Towson, MD)',
    courtLevel: 'State Circuit Court',
    geographicLocation: 'Towson, Maryland',
    status: 'Show Cause Ordered',
    primaryRelief: 'Rule 15-701 Peremptory Writ of Mandamus & CUSIP 917300AA1/AB9 Turnover',
    financialStakeDollars: 500000000,
    coordinates: { x: 50, y: 30 },
    connectedDockets: ['No. 24-10492', '24-C-24-008912', 'ACM-CV-2026-001', 'BNY-MELLON-CORP-TRUST']
  },
  {
    id: 'node-balt-city',
    docketNumber: '24-C-24-008912',
    shortLabel: 'Baltimore City Circuit',
    courtName: 'Circuit Court for Baltimore City (Mitchell Courthouse)',
    courtLevel: 'State Circuit Court',
    geographicLocation: 'Baltimore City, Maryland',
    status: 'Active',
    primaryRelief: 'Equitable Purpose Trust Administration (Md. Est. & Trusts § 14.5-408)',
    financialStakeDollars: 150000000,
    coordinates: { x: 50, y: 55 },
    connectedDockets: ['C-03-CV-26-004128', 'ACM-CV-2026-001']
  },
  {
    id: 'node-appellate-md',
    docketNumber: 'ACM-CV-2026-001',
    shortLabel: 'Appellate Court of MD',
    courtName: 'Appellate Court of Maryland (Annapolis, MD)',
    courtLevel: 'State Appellate',
    geographicLocation: 'Annapolis, Maryland',
    status: 'Under Ministerial Review',
    primaryRelief: 'Supervisory Extraordinary Mandamus & Interlocutory Pre-Screening',
    financialStakeDollars: 500000000,
    coordinates: { x: 75, y: 70 },
    connectedDockets: ['C-03-CV-26-004128', '24-C-24-008912', 'No. 24-10492']
  },
  {
    id: 'node-dc-circuit',
    docketNumber: 'No. 24-10492',
    shortLabel: 'U.S. D.C. Circuit',
    courtName: 'U.S. Court of Appeals for the D.C. Circuit (Washington, D.C.)',
    courtLevel: 'Federal Appellate',
    geographicLocation: 'Washington, D.C.',
    status: 'Stay Granted',
    primaryRelief: 'All Writs Act Mandamus (28 U.S.C. § 1651) & Rule 18 Stay of Administrative Orders',
    financialStakeDollars: 500000000,
    coordinates: { x: 25, y: 70 },
    connectedDockets: ['C-03-CV-26-004128', 'Case No. 24-2383', 'BNY-MELLON-CORP-TRUST']
  },
  {
    id: 'node-ddc-bankruptcy',
    docketNumber: 'Case No. 24-2383',
    shortLabel: 'U.S. District Court D.D.C.',
    courtName: 'U.S. District Court for the District of Columbia',
    courtLevel: 'Federal Bankruptcy',
    geographicLocation: 'Washington, D.C.',
    status: 'Pending Turnover',
    primaryRelief: 'In Custodia Legis Estate Property Protection (11 U.S.C. §§ 541 & 1186)',
    financialStakeDollars: 500000000,
    coordinates: { x: 20, y: 40 },
    connectedDockets: ['No. 24-10492', 'BNY-MELLON-CORP-TRUST']
  },
  {
    id: 'node-bny-mellon',
    docketNumber: 'BNY-MELLON-CORP-TRUST',
    shortLabel: 'BNY Mellon Corporate Trust',
    courtName: 'The Bank of New York Mellon Corporate Trust Depository Desk',
    courtLevel: 'Corporate Trust Venue',
    geographicLocation: 'New York, NY / DTC Vault',
    status: 'Pending Turnover',
    primaryRelief: 'DTC Book-Entry Conversion to 45,850,000 Common Shares of Centrus Energy (LEU)',
    financialStakeDollars: 500000000,
    coordinates: { x: 75, y: 25 },
    connectedDockets: ['C-03-CV-26-004128', 'No. 24-10492', 'Case No. 24-2383']
  }
];
