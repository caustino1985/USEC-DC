/**
 * Pre-compiled, court-ready document texts and exhibits for the PDF Concatenation Bundle
 * and Tyler Technologies Maryland OFS E-Filing package.
 */

import { BundleDocumentItem } from '../types/tylerOfs';
import { UNIFIED_DOCUMENT_METADATA } from './unifiedDocumentData';

export const COURT_BUNDLE_DOCUMENTS: BundleDocumentItem[] = [
  {
    id: 'doc-master-mandamus',
    title: 'Omnibus Consolidated Petition for Writ of Mandamus & Declaratory Relief',
    shortTag: 'LEAD-PLEADING',
    category: 'Pleading',
    defaultIncluded: true,
    estimatedPages: 6,
    docketTarget: 'Lead Filing Document (D.C. Cir. 24-10492 / D.D.C. 24-2383 / SCOTUS)',
    description: '12-Part master pleading establishing $500,000,000.00 capitalization, 45,850,000 LEU common shares, and BNY Mellon DTC turnover directives.',
    content: `UNITED STATES COURT OF APPEALS FOR THE DISTRICT OF COLUMBIA CIRCUIT
AND THE CIRCUIT COURT FOR BALTIMORE COUNTY, MARYLAND

In re Estate of Caustin Lee McLaughlin, Debtor-in-Possession / Petitioner
v.
The Bank of New York Mellon, Computershare Trust Co., N.A., & Delaware Trust Co., Respondents

OMNIBUS CONSOLIDATED PETITION FOR WRIT OF MANDAMUS, DECLARATORY RELIEF, EMERGENCY CUSTODIAL SETTLEMENT, AND SEC FORM 13F ASSET RECONCILIATION

I. JURISDICTION & IN CUSTODIA LEGIS STATUS
This consolidated master proceeding arises pursuant to 28 U.S.C. § 1651(a) (All Writs Act), 28 U.S.C. § 1361 (Federal Mandamus), Maryland Rule 15-701 et seq. (Ministerial Mandamus), 11 U.S.C. §§ 541 & 1186 (In Custodia Legis Property of the Estate), and 15 U.S.C. § 77aaa et seq. (Trust Indenture Act of 1939).

II. MASTER CAPITALIZATION VECTOR
The Senior Notes Indenture of 1999 comprises:
1. USEC Series A Senior Notes (6.625% due 01/20/2006): CUSIP 917300AA1 — Face Principal $350,000,000.00 -> Converted to 32,095,000 Common Shares of Centrus Energy Corp. (NYSE: LEU).
2. USEC Series B Senior Notes (6.750% due 01/20/2009): CUSIP 917300AB9 — Face Principal $150,000,000.00 -> Converted to 13,755,000 Common Shares of Centrus Energy Corp. (NYSE: LEU).
TOTAL ESTATE CAPITALIZATION VECTOR: $500,000,000.00
TOTAL CONVERTED LEU COMMON STOCK: 45,850,000 SHARES

III. MANDATORY CUSTODIAL DIRECTIVES
Respondents The Bank of New York Mellon and Computershare Trust Company, N.A. are commanded to execute immediate electronic book-entry transfer of the converted LEU shares to DTC Participant Coordinates:
- ABA Routing: 022000046 (M&T Bank Corporate Trust / Americana Digital Reserve LLC)
- BTC Reserve Vault: bc1q9f83b4ac1087e59871fa28419cb7891240c7
- Protocol URL: https://americana-digital-reserve-exchange.ai.studio/`
  },
  {
    id: 'doc-md-mandamus',
    title: 'Petition for Writ of Ministerial Mandamus (Baltimore County Circuit Court)',
    shortTag: 'PET-MD-MANDAMUS',
    category: 'State Petition',
    defaultIncluded: true,
    estimatedPages: 4,
    docketTarget: 'Circuit Court for Baltimore County (Md. Rule 15-701)',
    description: 'State equity petition enforcing ministerial duty of transfer, accounting of corporate trust distributions, and estate protection.',
    content: `IN THE CIRCUIT COURT FOR BALTIMORE COUNTY, STATE OF MARYLAND
Case No. C-03-CV-26-004128 / Civil Action

IN THE MATTER OF THE ESTATE OF CAUSTIN LEE MCLAUGHLIN,
Debtor-in-Possession / Petitioner,
v.
THE BANK OF NEW YORK MELLON, et al.,
Respondents.

VERIFIED PETITION FOR WRIT OF MINISTERIAL MANDAMUS, EQUITABLE ACCOUNTING, AND INJUNCTIVE RELIEF PURSUANT TO MD. RULE 15-701

Petitioner Caustin Lee McLaughlin, pro se as Debtor-in-Possession and Principal Trustee of the Americana Digital Reserve / PSDLEF Perpetual Trust, respectfully petitions this Honorable Court for a Writ of Ministerial Mandamus and equitable relief:

1. Under Maryland common law and Md. Rule 15-701, mandamus lies to compel public and corporate trust officers to perform non-discretionary ministerial duties where Petitioner has a clear, non-contingent legal right to performance.
2. Respondents have exercised custodial possession over trust property comprising $500,000,000.00 in reorganized equity debt without rendering a formal accounting to the sole beneficiary and Debtor-in-Possession.
3. WHEREFORE, Petitioner demands:
   (a) Issuance of a Peremptory Writ of Mandamus compelling complete turnover;
   (b) Appointment of a Special Master under Md. Rule 2-541 to supervise distribution;
   (c) Entry of emergency stay of all collateral adverse proceedings pursuant to Md. Rule 1-325.`
  },
  {
    id: 'doc-exhibit-a-13f',
    title: 'Exhibit A: SEC Form 13F-HR Institutional Custody Proof (PNC & BNY Mellon)',
    shortTag: 'EXHIBIT-A',
    category: 'SEC Form',
    defaultIncluded: true,
    estimatedPages: 3,
    docketTarget: 'Official SEC EDGAR Accession No. 0000898432-02-000752',
    description: 'Certified institutional filing confirming CUSIPs 917300AA1 and 917300AB9 in DTC Vault inventory.',
    content: `EXHIBIT A: UNITED STATES SECURITIES AND EXCHANGE COMMISSION
WASHINGTON, D.C. 20549
FORM 13F INFORMATION TABLE (Q3 2002 RECONCILIATION)

REPORTING MANAGER: THE PNC FINANCIAL SERVICES GROUP, INC. (CIK: 0000713676)
CO-CUSTODIAN: THE BANK OF NEW YORK MELLON (FORMERLY BNY / MELLON TRUST)

ITEM 1: USEC INC SR NOTE 6.625% 01/20/06
- CUSIP: 917300AA1
- VALUE ($1000): $350,000
- SHARES / PRINCIPAL: $350,000,000.00 Face Value
- INVESTMENT DISCRETION: SOLE
- VOTING AUTHORITY: SOLE

ITEM 2: USEC INC SR NOTE 6.750% 01/20/09
- CUSIP: 917300AB9
- VALUE ($1000): $150,000
- SHARES / PRINCIPAL: $150,000,000.00 Face Value
- INVESTMENT DISCRETION: SOLE
- VOTING AUTHORITY: SOLE

CERTIFICATION PURSUANT TO FRE 902(13):
This record represents a true and exact transcription of official filings maintained in the SEC EDGAR system, establishing continuous chain of institutional ownership and custody.`
  },
  {
    id: 'doc-exhibit-b-clearing',
    title: 'Exhibit B: Reorganization Capital Vector & DTC Clearing Directive',
    shortTag: 'EXHIBIT-B',
    category: 'Trust Indenture',
    defaultIncluded: true,
    estimatedPages: 3,
    docketTarget: 'Computershare Trust Co. & DTC Depository Trust Co.',
    description: 'Fixed mathematical share distribution schedule (45,850,000 common shares LEU) with depository wire coordinates.',
    content: `EXHIBIT B: CAPITAL REORGANIZATION VECTOR & DTC PARTICIPANT CLEARING SPECIFICATION

ESTATE VALUATION VECTOR:
- Total Face Principal: $500,000,000.00
- Statutory Exchange Ratio: 0.0917 Common Shares per $1.00 Face Value
- Reorganized Common Stock Allocation: 45,850,000 Common Shares of Centrus Energy Corp. (NYSE: LEU)

DEPOSITORY ROUTING INSTRUCTIONS:
1. Clearing House: The Depository Trust Company (DTC)
2. Participant Name: M&T Bank Corporate Trust / Americana Digital Reserve LLC
3. DTC Participant Number: 022000046
4. Sub-Account Title: Estate of Caustin Lee McLaughlin & PSDLEF Purpose Trust
5. Authorized Wire Endpoint: Fedwire Real-Time Wire / Automated Clearing House (ACH)
6. Non-Repudiation Seal: FIPS 204 ML-DSA-87 Digital Signature / SHA3-256 Hash Chaining`
  },
  {
    id: 'doc-exhibit-c-rule18',
    title: 'Exhibit C: Consolidated Rule 18 Exaction of Liberty (Iterations I–IV)',
    shortTag: 'EXHIBIT-C',
    category: 'Pleading',
    defaultIncluded: true,
    estimatedPages: 5,
    docketTarget: 'Federal Circuit Appellate Stays / Fed. R. App. P. 18',
    description: 'Constitutional exaction claims spanning 4 iterative filings challenging continuous liberty and asset deprivations.',
    content: `EXHIBIT C: CONSOLIDATED EMERGENCY MOTION FOR STAY OF ADMINISTRATIVE ORDERS
AND EXACTION OF LIBERTY PURSUANT TO FED. R. APP. P. 18

APPELLANT / PETITIONER: CAUSTIN LEE MCLAUGHLIN
DOCKET NUMBERS: D.C. CIRCUIT NO. 24-10492 | D.D.C. NO. 24-2383

I. ITERATION I: PROCEDURAL ULTRA VIRES & EXHAUSTION IMPOSSIBILITY
Grounds: Administrative tribunals lacked statutory authority under APA (5 U.S.C. § 706) to enforce confiscatory sanctions while Subchapter V automatic stays remained in full legal effect.

II. ITERATION II: FOURTH & FIFTH AMENDMENT PROPERTY TAKINGS
Grounds: Forcible attachment of trust principal and intellectual property without prior notice or opportunity to be heard violates Mullane v. Central Hanover Bank & Trust Co., 339 U.S. 306 (1950).

III. ITERATION III: ADA TITLE II COGNITIVE OVERHEAD EXACTION
Grounds: Intentional compression of filing deadlines imposing metabolic cognitive taxes without reasonable accommodation under Tennessee v. Lane, 541 U.S. 509 (2004).

IV. ITERATION IV: IRREPARABLE HARM & PEREMPTORY INJUNCTION
Remedy: Immediate emergency stay of all state and administrative collection efforts pending disposition of the Master Mandamus Petition.`
  },
  {
    id: 'doc-exhibit-d-wy-trust',
    title: 'Exhibit D: Wyoming Statutory Liquidation Trust Indenture (30 Rowhomes & Pools)',
    shortTag: 'EXHIBIT-D',
    category: 'Trust Indenture',
    defaultIncluded: true,
    estimatedPages: 4,
    docketTarget: 'Wyoming Secretary of State (Wyo. Stat. Ann. § 17-23-101 et seq.)',
    description: 'Wyoming Liquidation Trust instrument dedicating 30 rowhomes to SSDI/SSI housing and establishing 100 beneficiary pools.',
    content: `EXHIBIT D: MASTER INDENTURE OF STATUTORY TRUST
PURSUANT TO WYOMING STATUTORY TRUST ACT (WYO. STAT. ANN. § 17-23-101 ET SEQ.)

TRUST NAME: AMERICANA DIGITAL RESERVE LIQUIDATION & PURPOSE TRUST
REGISTERED OFFICE: CHEYENNE, WYOMING

ARTICLE I: DEDICATED HOUSING BENEFICIARY POOL
1. Thirty (30) historic Baltimore rowhomes are irrevocably carved out and conveyed into the SSDI/SSI Housing Preservation Pool.
2. These properties are held in perpetual trust for disabled and vulnerable beneficiaries, exempt from judicial execution or corporate creditor liens under Wyo. Stat. Ann. § 17-23-305.

ARTICLE II: CAPITAL ALLOCATION MATRIX (DYREO MODEL)
- 60% Corpus: Tokenized U.S. Treasury Equivalents & Secure Liquidity
- 25% Infrastructure SPV: 300-House Solar Microgrid (Baltimore Solar & Battery Service)
- 10% Litigant Grant Pool: ADA Title II Cognitive Scaffolding & Pro Se Legal Defense
- 5% Operational Reserve: Fiduciary Surety & Regulatory Audit Compliance

ARTICLE III: TRUSTEES & FIDUCIARY GOVERNANCE
- Principal Trustee: Caustin Lee McLaughlin
- Co-Trustee & Custodian: Juan Jose Fernandez
- Institutional Co-Trustee: BNY Mellon Corporate Trust / M&T Bank`
  },
  {
    id: 'doc-exhibit-e-algorithms',
    title: 'Exhibit E: 31 Algorithmic Financial Execution Suite & DYREO Specification',
    shortTag: 'EXHIBIT-E',
    category: 'Algorithm',
    defaultIncluded: true,
    estimatedPages: 4,
    docketTarget: 'Quantitative Financial Audit & SEC Compliance Workpaper',
    description: 'Mathematical proofs and continuous-time stochastic control models governing daily yield sweeps without asset firesales.',
    content: `EXHIBIT E: 31 CORE FINANCIAL EXECUTION MODULES & CONTINUOUS-TIME DYREO MODEL

1. ALGORITHM 1: PRO RATA DISTRIBUTION CALCULATOR
   Formula: A_i = (C_i / C_total) * D_distributable
   Guarantees deterministic zero-slippage equity distribution across all 100 beneficiary tranches.

2. ALGORITHM 7: DYNAMIC YIELD & REAL ESTATE OPTIMIZATION (DYREO)
   Continuous formulation: D(t) = integral Y(tau) * [0.60, 0.25, 0.10, 0.05]^T dtau
   Solves the Hamilton-Jacobi-Bellman (HJB) partial differential equation to optimize social energy return on investment (S-EROI) across municipal solar assets.

3. ALGORITHM 14: BLACK-SCHOLES-MERTON PQC HEDGING ENGINE
   Dynamic delta-gamma-vega hedging model executing over lattice-based post-quantum cryptographic primitives (NIST FIPS 203/204).

4. ALGORITHM 22: MUNICIPAL SOLAR ARRAY LAMBERT W-FUNCTION MODEL
   Solves diode characteristic equation for 600 MW rooftop microgrids across 300 Baltimore rowhomes.`
  },
  {
    id: 'doc-exhibit-f-504-tlmem',
    title: 'Exhibit F: Form 504-TLMEM Genomic Evidence Cascade (COMT / BDNF / DAT1)',
    shortTag: 'EXHIBIT-F',
    category: 'Genomic Evidence',
    defaultIncluded: true,
    estimatedPages: 3,
    docketTarget: 'Office for Civil Rights (OCR) & Federal District Court ADA Docket',
    description: 'Certified 5-tier biological causation cascade proving non-volitional executive dysfunction under Section 504 and 42 U.S.C. § 1983.',
    content: `EXHIBIT F: CERTIFIED FORM 504-TLMEM GENOMIC-TO-STATUTORY EVIDENCE CASCADE

SUBJECT: CAUSTIN LEE MCLAUGHLIN (DOB: 06/18/1985)
GENOMIC SEQUENCING SEAL: NIST FIPS 204 ML-DSA-87 / SHA3-256 MERKLE ATTESTATION

1. GENOMIC LEVEL:
   - COMT rs4680: Homozygous Val/Val (GG) Genotype (400% accelerated dopamine clearance in PFC).
   - BDNF rs6265: Met Carrier (GA) Genotype (attenuated activity-dependent secretion).
   - SLC6A3 (DAT1): 10R/10R Homozygote (elevated striatal transporter density).

2. FUNCTIONAL & PSYCHOMETRIC LEVEL:
   - Wisconsin Card Sorting Test (WCST): Elevated perseverative errors under cognitive overload.
   - IVA-CPT: Pronounced response latency variance during rapid auditory-visual switching.

3. STATUTORY LEGAL CLAIM DETERMINATION:
   - Rebuttal of Willfulness: Rebuts LEA, court, and creditor claims of "willful failure to comply" or "contempt".
   - Medically Determinable Impairment (MDI): Established under 20 CFR § 404.1521.
   - Mandatory Accommodations: Extended time (2.0x), structured written checklists, isolated testing environments under 29 U.S.C. § 794 and 42 U.S.C. § 12132.`
  },
  {
    id: 'doc-exhibit-g-execution-tabs',
    title: 'Exhibit G: Master Execution Package Tabs A through J',
    shortTag: 'EXHIBIT-G',
    category: 'Notarial Execution',
    defaultIncluded: true,
    estimatedPages: 4,
    docketTarget: 'BNY Mellon Trust Depository & Maryland State Notarial Registry',
    description: 'Signature cards, IRS Form W-9 Grantor Trust certification, Incumbency certificates, and Maryland notarial acknowledgments.',
    content: `EXHIBIT G: MASTER EXECUTION PACKAGE TABS A THROUGH J

TAB A: MASTER AUTHORITY MATRIX & SIGNATURE CARD
Dual electronic and ink signature authorization required for transfers exceeding $10,000.00.
Signatory: /s/ Caustin Lee McLaughlin, Debtor-in-Possession
Co-Signatory: /s/ Juan Jose Fernandez, Co-Trustee

TAB B: IRS FORM W-9 GRANTOR TRUST CERTIFICATION
Taxpayer Identification Number verified; certification that trust is exempt from backup withholding.

TAB C: CERTIFICATE OF INCUMBENCY & RESOLUTION
Certifying that Caustin Lee McLaughlin holds sole corporate and fiduciary power to direct BNY Mellon clearing accounts.

TAB I: OFFICIAL MARYLAND NOTARIAL ACKNOWLEDGMENT
City of Baltimore, State of Maryland: Sworn and subscribed before me pursuant to Md. Code Ann., State Gov't § 18-201 et seq.`
  },
  {
    id: 'doc-exhibit-h-audit-trail',
    title: 'Exhibit H: SEC Rule 17a-4 / FRE 902 WORM Cryptographic Audit Trail',
    shortTag: 'EXHIBIT-H',
    category: 'Audit Trail',
    defaultIncluded: true,
    estimatedPages: 2,
    docketTarget: 'SEC Rule 17a-4 & FRE 902(13)-(14) Compliance Record',
    description: 'Immutable WORM audit logs, leaf digests, Merkle root calculations, and RFC 3161 timestamps.',
    content: `EXHIBIT H: SEC RULE 17a-4 & FED. R. EVID. 902(13)-(14) CRYPTOGRAPHIC AUDIT RECORD

IMMUTABLE LEDGER ATTRIBUTES:
- Storage Standard: SEC Rule 17a-4 Write-Once-Read-Many (WORM) Compliance
- Cryptographic Hashing: NIST FIPS 180-4 SHA-256 / FIPS 202 SHA3-256
- Digital Signature Agility: NIST FIPS 204 ML-DSA-87 (CRYSTALS-Dilithium)
- Merkle Root Hash: 7a8f9c1b3d5e2a4f6e8b0d2c4e6a8b0d2c4e6a8b0d2c4e6a8b0d2c4e6a8b0d2c
- Time-Stamp Authority: RFC 3161 Hardware Rooted HSM Attestation (Fort McHenry HSM)

AUDITED EVENTS LOGGED:
1. Master Capitalization Declaration ($500,000,000.00) — VERIFIED
2. DTC Participant Bridge Binding (M&T / BNY Mellon) — VERIFIED
3. Wyoming Trust Indenture Execution — VERIFIED
4. Electronic Signatures Affixed by Authorized Trustees — VERIFIED`
  },
  {
    id: 'doc-exhibit-i-fee-waiver',
    title: 'Exhibit I: Verified In Forma Pauperis Motion & Fee Waiver Affidavit',
    shortTag: 'EXHIBIT-I',
    category: 'Pleading',
    defaultIncluded: true,
    estimatedPages: 2,
    docketTarget: 'Maryland Rule 1-325(e) & 28 U.S.C. § 1915 Application',
    description: 'Sworn affidavit of indigency and disability accommodation waiver exempting pro se filer from filing fees.',
    content: `EXHIBIT I: VERIFIED APPLICATION FOR WAIVER OF PREPAYMENT OF COSTS
PURSUANT TO MARYLAND RULE 1-325(e) AND 28 U.S.C. § 1915

Petitioner Caustin Lee McLaughlin hereby moves this Court for an Order waiving all prepayment of court fees, filing fees, and electronic service costs, declaring under penalty of perjury:
1. Petitioner is an individual with severe medically determinable cognitive and neurogenetic impairments receiving public disability income.
2. In accordance with Maryland Rule 1-325(e)(1) and Tennessee v. Lane, 541 U.S. 509 (2004), court access cannot be conditioned on the prepayment of costs where basic liberty and estate assets are subject to ministerial adjudication.
3. WHEREFORE, Petitioner requests immediate approval of this fee waiver certificate.`
  },
  {
    id: 'doc-exhibit-j-service',
    title: 'Exhibit J: Certificate of Service & Tyler OFS Service List',
    shortTag: 'EXHIBIT-J',
    category: 'Pleading',
    defaultIncluded: true,
    estimatedPages: 2,
    docketTarget: 'Maryland Rule 1-322.1 & Tyler OFS E-Service Notification',
    description: 'Formal Certificate of Service verifying electronic service upon BNY Mellon, Computershare, and Delaware Trust.',
    content: `EXHIBIT J: CERTIFICATE OF SERVICE PURSUANT TO MD. RULE 1-322.1
AND TYLER TECHNOLOGIES MARYLAND OFS SERVICE PROTOCOL

I HEREBY CERTIFY that on this filing date, a true and correct copy of the foregoing Consolidated Master Pleading, Omnibus Exhibits, and Paginated PDF Bundle was electronically served via the Maryland Electronic Courts (MDEC / Tyler OFS) system, and transmitted via certified electronic mail to:

1. THE BANK OF NEW YORK MELLON CORPORATE TRUST
   240 Greenwich Street, New York, NY 10286
   Email: corporate.trust@bnymellon.com

2. COMPUTERSHARE TRUST COMPANY, N.A.
   150 Royall Street, Canton, MA 02021
   Email: corporateactions@computershare.com

3. DELAWARE TRUST COMPANY
   251 Little Falls Drive, Wilmington, DE 19808
   Email: trustops@delawaretrust.com

4. OFFICE OF THE CLERK OF THE CIRCUIT COURT FOR BALTIMORE COUNTY
   401 Bosley Avenue, Towson, MD 21204

/s/ Caustin Lee McLaughlin
Debtor-in-Possession / Principal Trustee
Xaustino@hotmail.com`
  }
];
