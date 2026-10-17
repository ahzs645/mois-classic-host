import {createStore} from './sessionStore'

/** Explicit retained 2.30.35 administration-only source profile.
 * Page167313583 v5 (ARCHIVED), attachment167313588 v1, slides15/27.
 * Alias reuses the already supplied synthetic Measures Training chart900138.
 * No new clinical records, permission, patient, course or distribution action. */
export const OFFICE23035_FIXTURE='cih-office23035-source'
const sourceChart=createStore<string|null>(null)
export function configureOffice23035Source(chart:string|null){sourceChart.set(chart)}
export function isOffice23035Source(chart:string){return sourceChart.get()===chart}

/** Literal visible Document Type/Description rows only. Blank descriptions
 * are genuinely unprovided; do not infer a clinical document classification. */
export const OFFICE23035_DISTRIBUTION_ROWS=[
 {code:'AUDIO RATING',description:''},
 {code:'ANGIOGRAM',description:''},
 {code:'CLINICRPT',description:''},
 {code:'CONSENT',description:''},
 {code:'CONSULTATION',description:'Consult Note'},
 {code:'PHARMACIST CONSULT',description:'Pharmacist Consult Note'},
 {code:'EEG',description:''},
 {code:'EKG',description:''},
 {code:'EMG',description:''},
 {code:'ENCOUNTER',description:'Encounter Summary'},
 {code:'ER CARE FORM',description:''},
 {code:'FORM',description:''},
 {code:'INFORMATION REQUEST',description:'Information Request'},
 {code:'GERIATRIC PLAN OF CARE',description:'Geriatric Plan of Care Note'},
 {code:'MENTAL HEALTH PLAN OF CARE',description:'Mental Health Plan of Care Note'},
 {code:'ONCOLOGY PLAN OF CARE',description:'Oncology Plan of Care Note'},
] as const
