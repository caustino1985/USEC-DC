/**
 * Tyler Technologies Maryland Case Tracking (MDEC / OFS) Types
 * Portal: https://maryland.tylertech.cloud/OfsWeb/Home
 * Supports real-time docket updates, court appearance extraction,
 * and multi-jurisdiction case mapping.
 */

export type TylerCaseStatus = 
  | 'Active' 
  | 'Show Cause Ordered' 
  | 'Hearing Scheduled' 
  | 'Pending Turnover' 
  | 'Stay Granted' 
  | 'Under Ministerial Review';

export interface TylerDocketEvent {
  id: string;
  docketSequence: number;
  filingDate: string; // ISO string
  eventCode: string; // e.g., 'SHOW_CAUSE', 'MANDAMUS_PET', 'ORDR', 'SCHED_CONF', 'NOTIC_APPEAR'
  eventDescription: string;
  filedBy: string;
  documentTitle?: string;
  pageCount?: number;
  batesRange?: string;
  hasScheduledDate: boolean;
  scheduledDate?: string;
  location?: string;
  courtroom?: string;
  urgency: 'critical' | 'high' | 'routine';
  actionRequired?: string;
}

export interface TylerExtractedHearing {
  id: string;
  title: string;
  docketNumber: string;
  courtLocationId: string;
  courtName: string;
  location: string;
  scheduledDate: string; // ISO string
  durationMinutes: number;
  judge: string;
  eventType: 'Show Cause Hearing' | 'Scheduling Conference' | 'Mandamus Argument' | 'Emergency Injunction' | 'Status Review' | 'Pre-Trial Settlement';
  description: string;
  autoPopulatedFromDocketSeq: number;
  attendees: {
    name: string;
    email: string;
    role: string;
  }[];
  statutoryBasis: string;
  urgency: 'critical' | 'high' | 'medium';
  isSyncedToCalendar?: boolean;
}

export interface TylerCaseRecord {
  id: string;
  docketNumber: string;
  courtLocationId: string;
  courtName: string;
  county: string;
  caseTitle: string;
  caseCategory: string;
  caseType: string;
  filingDate: string;
  caseStatus: TylerCaseStatus;
  statusBadgeColor: string;
  presidingJudge: string;
  courtroom: string;
  lastDocketUpdate: string;
  parties: {
    name: string;
    role: 'Petitioner' | 'Debtor-in-Possession' | 'Respondent' | 'Trustee' | 'Interested Party';
    counsel?: string;
    contactEmail?: string;
  }[];
  docketEvents: TylerDocketEvent[];
  extractedHearings: TylerExtractedHearing[];
  financialValuationDollars?: number;
  sharesReorganized?: number;
  cusipReferences?: string[];
  crossCaseDependencies?: {
    docketNumber: string;
    court: string;
    relation: string;
  }[];
}

export interface CaseMappingNode {
  id: string;
  docketNumber: string;
  shortLabel: string;
  courtName: string;
  courtLevel: 'State Circuit Court' | 'State Appellate' | 'Federal Appellate' | 'Federal Bankruptcy' | 'Corporate Trust Venue';
  geographicLocation: string;
  status: TylerCaseStatus;
  primaryRelief: string;
  financialStakeDollars: number;
  coordinates: { x: number; y: number }; // Relative position on map (0-100%)
  connectedDockets: string[];
}
