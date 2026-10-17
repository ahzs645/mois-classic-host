export const NHVC_BPMH_CHART='900197',NHVC_BPMH_ENCOUNTER='500001',NHVC_BPMH_ORDER='source-nhvc-bpmh-order'
export const NHVC_BPMH_NOTE='Supplied completed fictional BPMH documentation. Administrative discrepancy: PROVIDED MEDICATION record differs from the supplied history; sent to the supplied MRP for review. No discrepancy is clinically resolved. This is neutral training text, not the unverified BPMH SBAR F4 template.'
export const NHVC_BPMH_DISCREPANCY='Supplied administrative discrepancy: PROVIDED MEDICATION record differs from the supplied history. Communicate to the supplied MRP; no medication or dose change is authorized.'
export const NHVC_BPMH_SERVICE_NOTE='Supplied fictional clinician-completed HCC53 Consultation / ACT14 Medication Reconciliation documentation. Archived111707522 administrative transcription only.'
export const NHVC_BPMH_TASK='BPMH — SUPPLIED REFERRAL / CONSULT DISTRIBUTION'
export const NHVC_BPMH_TASK_DETAIL='Supplied outgoing referral/consult documentation to Coordinator. Physician FAX or CDX; NH teams FAX then CDX/Internal; NHVC Internal only. Local draft only; no external sending.'
export const NHVC_BPMH_REFERRAL_TEMPLATE='NH VIRTUAL CLINIC REFERRAL LETTER – NHVC'
export function nhvcBpmhDescription(kind:'referral'|'consult'){return 'SUPPLIED BPMH '+kind.toUpperCase()+' — AUTHORIZED FICTIONAL DOCUMENTATION'}
