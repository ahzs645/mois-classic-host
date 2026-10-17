export const CTB_FINAL_FIXTURES={
 'cih-ctb-misdirected-error-source':'error',
 'cih-ctb-epi-linked-initial-source':'initial',
 'cih-ctb-epi-linked-onetime-source':'one-time',
} as const
export type CtbFinalKind=typeof CTB_FINAL_FIXTURES[keyof typeof CTB_FINAL_FIXTURES]
export const CTB_FINAL_CHART='900209'
export const CTB_FINAL_ORIGINAL_NOTE='SUPPLIED PRIOR CONTACT DOCUMENTATION — RETAIN THIS ORIGINAL NOTE. No interview, symptoms or clinical findings are inferred.'
export const CTB_FINAL_NEW_NOTE='SUPPLIED EPI-LINKED ADMINISTRATIVE DOCUMENTATION. A qualified fictional clinician supplies classification, referral plan and this completed record; no clinical decision is made by the prototype.'
export const CTB_FINAL_NOTICE='Supplied original CTB Task was misdirected. Removed with reason ERROR; please review the responsible destination. No classification or new call was performed.'
export const CTB_FINAL_PATHS=['ctbFinalTaskArchived','ctbFinalArchiveRefreshed','ctbFinalSenderMessageSaved','ctbFinalOriginalTaskRetained','ctbFinalEpiEncounterSaved','ctbFinalOriginalNoteRetained','ctbFinalSeparateNoteSaved','ctbFinalServiceSaved'] as const

export const CIH_CTB_F4_TITLES=['NON-COMPLEX COVID 19 CASE F/UP','NON-COMPLEX COVID 19 CASE FOLLOW UP'] as const
