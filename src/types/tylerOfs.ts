/**
 * Tyler Technologies Maryland Odyssey File & Serve (OFS) / MDEC Integration Types
 * Portal: https://maryland.tylertech.cloud/OfsWeb/Home
 * OASIS LegalXML Electronic Court Filing (ECF 5.0) Standards
 */

export type DocumentCategory = 
  | 'Pleading' 
  | 'State Petition' 
  | 'SEC Form' 
  | 'Trust Indenture' 
  | 'Algorithm' 
  | 'Audit Trail' 
  | 'Genomic Evidence' 
  | 'Notarial Execution';

export interface BundleDocumentItem {
  id: string;
  title: string;
  shortTag: string;
  category: DocumentCategory;
  defaultIncluded: boolean;
  description: string;
  estimatedPages: number;
  docketTarget: string;
  content: string;
}

export interface BundleConfig {
  courtName: string;
  courtLocationId: string;
  caseNumber: string;
  caseCaption: string;
  bundleTitle: string;
  batesPrefix: string;
  batesStartNumber: number;
  includeTableOfContents: boolean;
  includeCertificateOfService: boolean;
  includeRunningHeaders: boolean;
  includeBatesStamping: boolean;
  securityClassification: 'Public' | 'Confidential - Md. Rule 16-907' | 'Sealed by Motion';
  signatoryName: string;
  signatoryTitle: string;
  signatoryEmail: string;
  feeWaiverRequested: boolean;
  statutoryWaiverBasis: string;
}

export interface TylerCourtJurisdiction {
  id: string;
  name: string;
  code: string;
  county: string;
  mdecStatus: 'Live' | 'Pilot';
  efilingUrl: string;
  clerkAddress: string;
  clerkPhone: string;
  acceptedCaseCategories: string[];
}

export interface TylerOfsParty {
  name: string;
  role: 'Petitioner' | 'Debtor-in-Possession' | 'Respondent' | 'Trustee' | 'Interested Party';
  partyType: 'Individual' | 'Corporate' | 'Financial Institution';
  email?: string;
  address?: string;
  representationStatus: 'Self-Represented (Pro Se)' | 'Represented by Counsel';
}

export interface TylerOfsServiceContact {
  name: string;
  email: string;
  firmOrAgency: string;
  serviceType: 'Electronic Service via MDEC' | 'Courtesy Email Copy';
}

export interface TylerOfsFilingPayload {
  envelopeId: string;
  timestamp: string;
  courtLocationId: string;
  courtName: string;
  caseCategory: string;
  caseType: string;
  filingType: 'EFileAndServe' | 'EFileOnly' | 'ServeOnly';
  security: 'Public' | 'Confidential - Md. Rule 16-907' | 'Sealed by Motion';
  bundleTitle: string;
  leadDocumentName: string;
  totalPages: number;
  batesRange: string;
  bundleSha256: string;
  parties: TylerOfsParty[];
  serviceContacts: TylerOfsServiceContact[];
  feeWaiver: {
    requested: boolean;
    statutoryBasis: string;
  };
  oasisLegalXml: string;
  portalUrl: string;
  validationChecklist: {
    rule: string;
    requirement: string;
    passed: boolean;
  }[];
}
