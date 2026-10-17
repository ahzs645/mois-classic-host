/** Harbour273057318 is IN PROCESS. Its linked18287298 standard explicitly
 * warns OUT OF DATE/UNDER CONSTRUCTION; dates/authority below are case givens,
 * not inferred current policy or real disclosure permission. */
export type HarbourRoiKind='own'|'third-party'
export const HARBOUR_ROI_FIXTURES:Record<string,HarbourRoiKind>={'cih-harbour-roi-own-source':'own','cih-harbour-roi-third-party-source':'third-party'}
export const HARBOUR_ROI_DATE='2026.09.18'
export const HARBOUR_ROI_CONSENT_START='2026.09.17'
export const HARBOUR_ROI_CONSENT_END='2027.03.17'
export const HARBOUR_ROI_RECORD='provided-harbour-sensitive-release-260'
export const HARBOUR_ROI_FILE='HARBOUR-SENSITIVE-NEUTRAL-RECORD-TRAINING.pdf'
export const HARBOUR_ROI_CONSENT_FILE='HARBOUR-PROVIDED-SIGNED-CONSENT-TRAINING.pdf'
export const HARBOUR_ROI_REVIEW_REASON='Supplied fictional physician review and approval for this exact neutral Harbour record and stated recipient/scope. No clinical assessment, real disclosure or production authorization is performed.'
export const HARBOUR_ROI_REQUESTER='TRAINING RECORDS REQUESTER'
export const HARBOUR_ROI_CONTACT='CASEY REQUESTER (fictional)'
export const HARBOUR_ROI_FAX='250-555-0102'
export const HARBOUR_ROI_PHONE='250-555-0101'
export const HARBOUR_ROI_PAYOR='TRAINING-ROI-REQUESTER'
export const HARBOUR_ROI_AMOUNT='25.00'
export const HARBOUR_ROI_AUTHORIZER='PROVIDED FICTIONAL MANAGER'
export const HARBOUR_ROI_SCOPE='Requestor: TRAINING RECORDS REQUESTER; contact CASEY REQUESTER (fictional), phone250-555-0101, fax250-555-0102. Recipient: TRAINING RECORDS REQUESTER. Scope: only the supplied neutral sensitive training record dated2026.09.18, documentprovided-harbour-sensitive-release-260; no other chart material. Provided intended method: fax, not sent. Supplied Manager authorization: PROVIDED FICTIONAL MANAGER. Patient consent signed2026.09.17 through2027.03.17 is a fictional prerequisite, not a rule inferred from the out-of-date referenced standard. This local exercise records review/consent/ready-to-release print evidence only; no actual disclosure, fax or Logbook delivery is asserted.'
export const HARBOUR_ROI_PAPER_TEXT=['FICTIONAL SENSITIVE TRAINING RECORD','Chart900260 — HARBOUR SOURCE TRAINING','Document: provided-harbour-sensitive-release-260','Date:2026.09.18','This supplied neutral record is classified sensitive for the training case.','No psychiatric findings, diagnosis, investigation, treatment or medical content is supplied.','Physician review/approval is required before its local release-ready print step.','The case explicitly authorizes the displayed fictional training operator as the reviewing physician for this local stage.','That operator subsequently performs the authorized clerical print stage; no production role or access is granted.','This page is not a medical consultation report or a legal disclosure instrument.'].join('\n')
export const HARBOUR_ROI_CONSENT_TEXT=['PROVIDED FICTIONAL SIGNED-CONSENT EVIDENCE','Chart900260 — HARBOUR SOURCE TRAINING','The fictional case supplies this as an already signed patient consent.','Signature metadata supplied by the case: HARBOUR SOURCE TRAINING (fictional patient).','Signed:2026.09.17; explicit case expiry:2027.03.17.','Recipient/requestor: TRAINING RECORDS REQUESTER.','Contact: CASEY REQUESTER (fictional); phone250-555-0101; fax250-555-0102.','Scope: only provided-harbour-sensitive-release-260, the neutral sensitive record dated2026.09.18.','No other records, proxy authority or legal entitlement is supplied.','This neutral local PDF represents provided fictional consent facts.','It is not an official NH consent form, actual patient signature, legal instrument or evidence of real permission.'].join('\n')
export const HARBOUR_ROI_PATHS=['harbourRoiActualRecordReviewed','harbourRoiNativePhysicianSignoff','harbourRoiScopeSaved','harbourRoiSignedConsentPdfBound','harbourRoiRequestContactFaxSaved','harbourRoiInvoiceSaved','harbourRoiActualLocalPrint','harbourRoiOriginalRecordsRetained','harbourRoiComplete']

export const HARBOUR_ROI_INVOICE_COMMENT='Provided fictional third-party ROI administrative invoice; amount25.00 and non-taxable status are expressly supplied, not source policy. Only the named neutral training document is in scope; no delivery.'
export const HARBOUR_ROI_PAYOR_DETAIL='Explicit local training requester/payor; no production account or real disclosure.'
