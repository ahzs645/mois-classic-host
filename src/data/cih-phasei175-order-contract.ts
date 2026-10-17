/** Archived17531563v147 Orders / supplied fictional administrative facts.
 * Pure source dictionary: no clinical form body or vendor code inferred. */
export const PHASEI175_ORDER_CHART='900299'
export const PHASEI175_ORDER_FIXTURES={'cih-phasei175-pcn-provided-completion':'pcn','cih-phasei175-lab-pt-inr-fragment':'lab'} as const
export type PhaseI175OrderKind=typeof PHASEI175_ORDER_FIXTURES[keyof typeof PHASEI175_ORDER_FIXTURES]
export const PHASEI175_PROVIDED_CONSULT='phasei175-provided-original-consultation'
export const PHASEI175_PCN_ORDER='phasei175-saved-pcn-order',PHASEI175_LAB_ORDER='phasei175-saved-lab-order'
export const PHASEI175_ORDER_GIVEN={date:'2026.09.18',to:'PCN',description:'HOME SUPPORT LONG TERM',priority:'URGENT',status:'Assessment Complete',finish:'2026.09.18',notes:['Initial Assessment. Contact attempted.\n#1 2026.09.16','Initial Assessment. Contact attempted.\n#2 2026.09.17'],team:'PCA',task:'Book next week for initial assessment',detail:'Book appointment for half hour',hccTitle:'HCC Admission/Discharge form',labCode:'31971',labTerm:'INR-PPP',labChoice:'PT-INR'} as const
export const PHASEI175_ORDER_PATHS=['phaseI175OriginalConsultRetained','phaseI175PcnUncodedSaved','phaseI175PcnCompletionSaved','phaseI175PcnTwoOfficeNotesSaved','phaseI175PcaSameOrderTaskSaved','phaseI175HccTitleOnlyDraftSaved','phaseI175HccClinicalFormComplete','phaseI175Lab31971Saved','phaseI175PtInrOnlyFragmentSaved','phaseI175LabFragmentPdfReady','phaseI175LabLocalPrintPreview','phaseI175OrderExternalDelivered','phaseI175OrderClinicalAssessmentPerformed'] as const
