/** Older workflow20972997 v11, with separately disclosed later2024 F4 capture
 *179799026/182091795+182091798. No historical template-body equivalence. */
export const TB2017_SIDE_EFFECT_FIXTURES=['cih-tb2017-side-effect-start','cih-tb2017-side-effect-within-seven','cih-tb2017-side-effect-after-seven'] as const
export const TB_SIDE_EFFECT_TEMPLATE_NAME='TB MEDICATION SIDE EFFECTS'
export const TB_SIDE_EFFECT_TEMPLATE_DESCRIPTION='LIST TO DOCUMENT TB MEDICATION SIDE EFFECTS'
export const TB_SIDE_EFFECT_HEADINGS=['Dark Urine:','Diarrhea:','Dizziness or light-headedness:','Fever:','Headache:','Jaundice:','Joint Pain:','Loss of Appetite:','Malaise-fatigue:','Nausea:','Neuropathy:','Numbness, tingling of extremities:','Rash:','Vision changes:','Vomiting:','Other'] as const
export const TB_SIDE_EFFECT_TEMPLATE_TEXT=TB_SIDE_EFFECT_HEADINGS.join('\n')
export const TB_SIDE_EFFECT_ORIGINAL_KEY='tb2017-side-effect-original'
export const TB_SIDE_EFFECT_START_TEXT='Nausea: Start2026.09.18. Supplied fictional clinician documentation; end date not provided.'
export const TB_SIDE_EFFECT_PRIOR_TEXT=['','Nausea: Start2026.09.12. Supplied fictional clinician documentation; end date not provided.','Nausea: Start2026.09.10. Supplied fictional clinician documentation; end date not provided.'] as const
export const TB_SIDE_EFFECT_RESOLVED_TEXT=['', 'Nausea: Start2026.09.12; End2026.09.18. Both dates and resolution are supplied fictional clinician facts.', 'Nausea: Start2026.09.10; End2026.09.18. Both dates and resolution are supplied fictional clinician facts. This new note preserves the original eight-day-old note.'] as const
export const TB_SIDE_EFFECT_TASK_SUBJECTS=['Enter side effects into Panorama','Update side effects','Update side effects'] as const
export const TB_SIDE_EFFECT_TASK_DETAILS=[
 'Supplied clinician documentation: Nausea start2026.09.18; end date unprovided. Enter side effects into Panorama attached to actual Encounter500002, date2026.09.18. No rating, cause, severity, treatment change or clinical judgment is inferred.',
 'Update side effects: Nausea start2026.09.12, supplied end2026.09.18. The documenting original author retained the same original note ID and added the given end date within six days. Actual Encounter500001 retained. No new clinical judgment is inferred.',
 'Update side effects: Nausea start2026.09.10, supplied end2026.09.18. Original note is eight days old and remains unchanged; the new saved note carries the given end date. Actual Encounter500001 retained. No new clinical judgment is inferred.'
] as const
export const TB_SIDE_EFFECT_PATHS=['cihTb2017SideEffectsTemplateAvailable','cihTb2017SideEffectsNoteSaved','cihTb2017SideEffectsOriginalRetained','cihTb2017SideEffectsOriginalEditable','cihTb2017SideEffectsSameNoteUpdated','cihTb2017SideEffectsNewNoteSaved','cihTb2017SideEffectsTaskSaved','cihTb2017SideEffectsNoInferredClinicalFacts'] as const
