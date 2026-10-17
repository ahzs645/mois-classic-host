/**Exact archived20972997 v11 "To change a TB Prescription" procedure.
 *Product/directions and returned states below are independently supplied fictional
 *documentary facts, not source-derived prescribing or verified DPD identities. */
export const TB2017_RX_CHANGE_FIXTURE='cih-tb2017-returned-rx-change'
export const TB2017_RX_CHANGE_CHART='900249'
export const TB2017_RX_CHANGE_OLD_RX='TB2017-GIVEN-RETURNED-OLD-RX'
export const TB2017_RX_CHANGE_NEW_RX='TB2017-GIVEN-RETURNED-UPDATED-RX'
export const TB2017_RX_CHANGE_OLD_LTM='TB2017-GIVEN-OLD-LTM'
export const TB2017_RX_CHANGE_MED='RIFAMPIN 150 MG CAPSULE'
export const TB2017_RX_CHANGE_DATE='2026.09.18'
export const TB2017_RX_CHANGE_PRIOR_DOSE='2 CAP ORAL DAILY'
export const TB2017_RX_CHANGE_GIVEN_DOSE='1 CAP ORAL DAILY'
export const TB2017_RX_CHANGE_NOTE='The qualified fictional clinician explicitly supplies an already completed change to the existing TB plan on2026.09.18. Reason: supplied completed prescriber review and revised directions on the independently supplied returned prescription copy. Retain the old long-term record with endSeptember18; enter the given revised1 CAP ORAL DAILY as a distinct new record and open a separate Medication Adherence Form. No prescribing, clinical dose decision, product equivalence or administration is performed here. This TB prescription change does not require a Data Entry task.'
export const TB2017_RX_CHANGE_OLD_FILE='TRAINING-TB249-RETURNED-EXPIRED-COPY.pdf'
export const TB2017_RX_CHANGE_NEW_FILE='TRAINING-TB249-RETURNED-UPDATED-COPY.pdf'
export const TB2017_RX_CHANGE_BOUNDARY='The archived source names RIFAMPIN150MG CAPSULE but supplies no complete independently verified CDIC/DIN/ATC/current drug-product tuple or actual returned legal prescription bytes. These two neutral provided documentary copies retain all numeric product identifiers blank; they are NOT PRESCRIPTIONS, are never printed as prescriptions and do not establish external CD Hub access or a regimen.'
export const TB2017_RX_CHANGE_PATHS=['cihTb2017ChangedRxReviewed','cihTb2017ChangedRxOriginalsRetained','cihTb2017ChangedOldLtmEnded','cihTb2017ChangedNewLtmSaved','cihTb2017ChangedSeparateAdherenceSaved','cihTb2017ChangedReasonNoteSaved','cihTb2017ChangedNoDataEntryTask','cihTb2017ChangedWorkflowSaved'] as const
