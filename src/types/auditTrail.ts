/**
 * SEC Rule 17a-4 & Federal / State Court Compliance Audit Trail Types
 * Strict compliance with Exchange Act § 17(a), SEC Rule 17a-4 (WORM storage),
 * Fed. R. Evid. 902(13)/(14) (Self-Authenticating Electronic Records),
 * and 28 U.S.C. § 1746 (Unsworn Declarations Under Penalty of Perjury).
 */

export type AuditTrailCategory = 
  | 'signatory_action' 
  | 'cusip_generation' 
  | 'trust_modification' 
  | 'sec_compliance' 
  | 'court_presentment';

export type AuditActionType =
  // Signatory actions
  | 'SIGNATURE_AFFIXED'
  | 'JURAT_SEALED'
  | 'PQC_KEY_VERIFIED'
  | 'SPOUSAL_AUTHORITY_ATTESTED'
  | 'AFFIDAVIT_EXECUTED'
  // CUSIP & Securities actions
  | 'CUSIP_REGISTERED'
  | 'EXCHANGE_RATIO_CONFIRMED'
  | 'PORTFOLIO_GENERATED'
  | 'DTC_SETTLEMENT_ROUTED'
  | 'BOND_TRANCHE_VALIDATED'
  // Trust document modifications
  | 'TRUST_SCHEDULE_REVISED'
  | 'BENEFICIARY_ALLOCATION'
  | 'HOUSING_POOL_RESERVED'
  | 'INDENTURE_PROVISION_AMENDED'
  | 'QUAD_CAMERAL_GOVERNANCE_CHARTERED'
  // SEC & Court actions
  | 'SEC_17A4_LOG_SEALED'
  | 'MANDAMUS_PLEADING_FILED'
  | 'SHOW_CAUSE_NOTICE_ISSUED'
  | 'CHAIN_OF_CUSTODY_ATTESTED';

export interface AuditActor {
  name: string;
  role: string;
  email?: string;
  uid?: string;
  organization?: string;
  ipFingerprint?: string;
}

export interface AuditTargetEntity {
  type: string; // e.g. "Tab Execution Record", "CUSIP Debt Instrument", "Wyoming Statutory Trust", "Circuit Court Pleading"
  identifier: string; // e.g. "TAB-A", "917300AA1", "WY-TRUST-2026", "CASE-C-03-CV-26-004128"
  title: string;
}

export interface AuditFinancialImpact {
  faceDebtDollars?: number;
  sharesAllocated?: number;
  conversionRatio?: number;
  housingUnitsReserved?: number;
  retainedResDollars?: number;
}

export interface AuditCryptographicProof {
  algorithm: string; // e.g. "SHA3-512 / Dilithium-5 (NIST Post-Quantum)"
  contentHash: string; // 64+ hex characters
  previousEntryHash: string; // Merkle chain linkage
  tamperEvidentStatus: 'VERIFIED' | 'TAMPERED';
  signedPayloadSnippet?: string;
}

export interface AuditTrailEntry {
  id: string;
  timestamp: string; // ISO 8601
  category: AuditTrailCategory;
  actionType: AuditActionType;
  actor: AuditActor;
  targetEntity: AuditTargetEntity;
  summary: string;
  details?: Record<string, any>;
  financialImpact?: AuditFinancialImpact;
  cryptographicProof: AuditCryptographicProof;
  statutoryFramework: string[];
  secComplianceTag: string; // e.g. "SEC-17A4-WORM-COMPLIANT"
  uid: string;
}

export interface MerkleVerificationResult {
  isValid: boolean;
  totalRecordsChecked: number;
  verifiedAt: string;
  rootHash: string;
  brokenEntryId?: string;
  integrityPercentage: number;
}
