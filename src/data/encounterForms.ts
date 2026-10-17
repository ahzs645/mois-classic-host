/* ============================================================================
   The forms an encounter can carry, and the picker that starts one.

   Transcribed from captures of the Encounter Detail Window on MOIS: TRAINING
   (chart 3924, encounter 10067296): the `Encounter Forms` tab, the
   `Encounter Summary` tab, and the `Select Form` dialog that `New Form` opens.

   MOIS groups the picker by `Form Type`. ATTACHMENT forms carry a version and
   are the web forms this project authors; ENCOUNTER FORMS are the built-in
   clinical tools and the capture shows their Version column empty.
   ========================================================================= */

export type FormListRow = {
  presetKey?: string
  type: string
  name: string
  /** ATTACHMENT forms are versioned; the built-in encounter forms are not */
  version: string
}

export const selectFormRows: FormListRow[] = [
  { type: 'ATTACHMENT', name: 'ABC STAMP FORM', version: '1.0.0' },
  { type: 'ATTACHMENT', name: 'ADULT ASSESSMENT (19 AND OLDER NOT PRENATAL OR PC', version: '1.0.0' },
  { type: 'ATTACHMENT', name: "AHMAD'S BEST FORM", version: '1.0.0' },
  { presetKey:'dental-screen',type: 'ATTACHMENT', name: 'DENTAL - SILVER DIAMINE FLUORIDE', version: '1.0.0' },
  { type: 'ATTACHMENT', name: 'FULL CHART VALIDATION LAB', version: '1.0.0' },
  { type: 'ATTACHMENT', name: 'INITIAL CLIENT ASSESSMENT FOR HOME BASED SERVICES', version: '1.2.0' },
  { type: 'ATTACHMENT', name: "LISA'S FAVOURITE ABC STAMP FORM", version: '1.0.0' },
  { type: 'ATTACHMENT', name: 'MENTAL HEALTH AND SUBSTANCE USE NEW CLIENT FORM', version: '2.1.5' },
  { type: 'ATTACHMENT', name: 'MEOW THE GREAT', version: '1.0.0' },
  { type: 'ATTACHMENT', name: 'MSE - ABC STAMP LICK ER', version: '2.0.2' },
  { type: 'ATTACHMENT', name: 'MULTIFACTORIAL FALLS PREVENTION ASSESSMENT', version: '1.1.4' },
  { type: 'ATTACHMENT', name: 'NORTH HFC PATIENT ASSESSMENT', version: '1.3.5' },
  { type: 'ATTACHMENT', name: 'PATIENT CONTEXT DIAGNOSTICS', version: '1.0.0' },
  { type: 'ATTACHMENT', name: 'PATIENT CONTEXT DIAGNOSTICS PART 3', version: '1.0.0' },
  { type: 'ATTACHMENT', name: 'PATIENT CONTEXT DIAGNOSTICS REFRESHED', version: '1.0.0' },
  { type: 'ATTACHMENT', name: 'PATIENT CONTEXT DIAGNOSTICS UPDATED', version: '1.0.0' },
  { type: 'ATTACHMENT', name: 'REALLY IMPORTANT WEBFORM', version: '1.0.0' },
  { type: 'ATTACHMENT', name: 'WOWZA', version: '1.0.0' },
  { type: 'ATTACHMENT', name: 'YE OLDE WESTERN SALOON REGISTRATION', version: '1.0.0' },
  { type: 'ENCOUNTER FORMS', name: '6 - ITEM KADS', version: '' },
  { type: 'ENCOUNTER FORMS', name: '60 SECOND TOOL', version: '' },
  { type: 'ENCOUNTER FORMS', name: 'ASTHMA', version: '' },
  { type: 'ENCOUNTER FORMS', name: 'CCM COVID CASE INITIAL INTERVIEW', version: '' },
  { type: 'ENCOUNTER FORMS', name: 'CGI  SCALE', version: '' },
  { type: 'ENCOUNTER FORMS', name: 'CHF', version: '' },
  /* past the capture's last visible row, in the same alphabetical run: the
     two dynamic forms the manual starts from New Form (303105 First
     Assessment, 303107 Pain Assessment), and the encounter forms the live
     2026-08 session's Select Form listed (Mois references/patient-chart.md
     "Encounter Forms": COPD … MRC BREATHLESSNESS SCALE; DIABETES is the
     one its "Diabetes Encounter Template" route creates) */
  { type: 'ENCOUNTER FORMS', name: 'COPD', version: '' },
  { type: 'ENCOUNTER FORMS', name: 'COVID TRANSMISSION RISK (2)', version: '' },
  { type: 'ENCOUNTER FORMS', name: 'COVID-19 SCREENING', version: '' },
  { type: 'ENCOUNTER FORMS', name: 'CRAFFT', version: '' },
  { type: 'ENCOUNTER FORMS', name: 'CYMH SCREENING QUESTIONS', version: '' },
  { type: 'ENCOUNTER FORMS', name: 'DIABETES', version: '' },
  { type: 'ENCOUNTER FORMS', name: 'FIRST ASSESSMENT', version: '' },
  { type: 'ENCOUNTER FORMS', name: 'HEPC', version: '' },
  { type: 'ENCOUNTER FORMS', name: 'HIB QUESTIONNAIRE - CASE', version: '' },
  { type: 'ENCOUNTER FORMS', name: 'HTN', version: '' },
  { type: 'ENCOUNTER FORMS', name: 'MHA', version: '' },
  { type: 'ENCOUNTER FORMS', name: 'MRC BREATHLESSNESS SCALE', version: '' },
  { type: 'ENCOUNTER FORMS', name: 'PAIN ASSESSMENT', version: '' },
]

export type EncounterFormRow = {
  presetKey?: string
  formId?: string
  /** the capture files a completed web form under ASSESSMENT, not ATTACHMENT */
  type: string
  name: string
  attending: string
}

export const encounterFormRows: EncounterFormRow[] = [
  { type: 'ASSESSMENT', name: 'PATIENT CONTEXT DIAGNOSTICS PART 3', attending: '' },
  { type: 'ASSESSMENT', name: 'REALLY IMPORTANT WEBFORM', attending: '' },
]

export type SummaryRow = {
  /** the band this record sits under; `groups` paints the band either way */
  group: string
  date: string
  description: string
  detail: string
}

/* The Encounter Summary tab's bands, in the order MOIS paints them, and the
   ones it opens collapsed. Drive Mois 2026-09-20 11.43.56 (the Encounters
   folder's Report pane over encounter 10067296, the same summary DataWindow)
   paints ENCOUNTER NOTES [2] open, MEASURES [1] shut, WEB FORMS [2] shut and
   DOCUMENTS [2] open; 11.37.31 (the window's own tab, before the notes and
   the measure were filed) paints only WEB FORMS shut and DOCUMENTS open — a
   band with no rows is not painted at all. */
export const ENCOUNTER_SUMMARY_BANDS = ['ENCOUNTER NOTES', 'MEASURES', 'WEB FORMS', 'DOCUMENTS'] as const
export const ENCOUNTER_SUMMARY_SHUT: ReadonlySet<string> = new Set(['MEASURES', 'WEB FORMS'])

/** MOIS shows WEB FORMS [2] collapsed and DOCUMENTS [2] open on this encounter. */
export const encounterSummaryGroups = ['WEB FORMS', 'DOCUMENTS']

export const encounterSummaryRows: SummaryRow[] = [
  /* The same two forms are counted under both bands — once as the web form
     that was filled, once as the document it produced — and print the same
     line under each: Drive Mois 2026-09-20 11.44.08 opens WEB FORMS on
     `WEBFORM / REALLY IMPORTANT WEBFORM` then `WEBFORM [ JALIL, AHMAD ] /
     Patient Context Diagnostics part 3`, the two DOCUMENTS rows of 11.37.31. */
  {
    group: 'WEB FORMS',
    date: '2026.09.16',
    description: 'WEBFORM',
    detail: 'REALLY IMPORTANT WEBFORM',
  },
  {
    group: 'WEB FORMS',
    date: '2026.09.16',
    description: 'WEBFORM [ JALIL, AHMAD ]',
    detail: 'Patient Context Diagnostics part 3',
  },
  {
    group: 'DOCUMENTS',
    date: '2026.09.16',
    description: 'WEBFORM',
    detail: 'REALLY IMPORTANT WEBFORM',
  },
  {
    group: 'DOCUMENTS',
    date: '2026.09.16',
    description: 'WEBFORM [ JALIL, AHMAD ]',
    detail: 'Patient Context Diagnostics part 3',
  },
]
