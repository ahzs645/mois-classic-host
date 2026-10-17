export const CTA_FINAL_FIXTURES={'cih-cta-epi-two-notes-source':'epi','cih-cta-neutral-pdf-source':'cta-pdf','cih-quick-neutral-pdf-source':'quick-pdf'} as const
export type CtaFinalKind=typeof CTA_FINAL_FIXTURES[keyof typeof CTA_FINAL_FIXTURES]
export const CTA_FINAL_CONTACT_TITLE='COVID19 CONTACT FOLLOW UP ASSESS'
export const CTA_FINAL_CONTACT_TEXT=CTA_FINAL_CONTACT_TITLE+'\nINCOMPLETE — exact source title only. Full clinical body, interview answers and assessment findings are unprovided.'
export const CTA_FINAL_CASE_SUFFIX='\n\nINCOMPLETE — supplied neutral draft. Clipped lower clinical body and all interview answers remain unprovided.'
export const CTA_FINAL_PDF_FILES={'900181':'ZZ - 900181.pdf','900182':'ZZ - 900182.pdf'} as const
export const CTA_FINAL_PATHS=['ctaFinalTwoNotesAndInitialSaved','ctaFinalOriginalTaskRetained','ctaFinalPdfMovedAndBound','ctaFinalPdfSourceEncounterRetained'] as const
