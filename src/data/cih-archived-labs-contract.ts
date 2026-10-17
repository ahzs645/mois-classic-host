import type { Patient } from './patients'

/** Archived source17531795 v12, source02.26.25. Fixture facts are fictional;
 * no subscription, credential, external download or identity-match algorithm. */
export type ArchivedLabCase = 'existing' | 'registration' | 'outside-clinic'
export const CIH_ARCHIVED_LAB_FIXTURES: Record<string, ArchivedLabCase> = {
 'cih-archived-labs-existing': 'existing',
 'cih-archived-labs-registration': 'registration',
 'cih-archived-labs-outside': 'outside-clinic',
}
export const ARCHIVED_LAB_BATCH = 'TRAINING-LAB-BATCH-20260918'
export const ARCHIVED_LAB_RECORD = 'cih-quality-measure-1'
export const ARCHIVED_LAB_DATE = '2026.09.18'
export const ARCHIVED_LAB_TEST = 'TRAINING LAB TEST'
export const ARCHIVED_LAB_AUTHOR = 'TRAINING CLINICIAN'
export const ARCHIVED_LAB_PATIENT: Patient = {
 chart: '900220', first: 'TRAINING', middle: '', last: 'ZZLABEXISTING',
 dob: '1990.03.14', gender: 'F', status: 'A', insuranceBy: 'PP',
 insurance: 'TRAINING-900220', home: '2505550220', registered: '2026.09.18',
}
export const ARCHIVED_LAB_NEW_PATIENT: Patient = {
 chart: '900221', first: 'TRAINING', middle: '', last: 'ZZLABNEW',
 dob: '1992.04.15', gender: 'M', status: 'A', insuranceBy: 'PP',
 insurance: 'TRAINING-900221', home: '2505550221', registered: '2026.09.18',
}
/** Received identity only: no chart or registration is created for this
 * explicitly supplied outside-clinic case. */
export const ARCHIVED_LAB_OUTSIDE_PATIENT:Patient={chart:'',first:'TRAINING',middle:'',last:'ZZLABOUTSIDE',dob:'1985.04.15',gender:'F',status:'A',insuranceBy:'PP',insurance:'TRAINING-OUTSIDE-CASE'}
export const archivedLabGivenPatient = (kind: ArchivedLabCase): Patient =>
 kind === 'existing' ? ARCHIVED_LAB_PATIENT : kind==='registration'?ARCHIVED_LAB_NEW_PATIENT:ARCHIVED_LAB_OUTSIDE_PATIENT
export const ARCHIVED_LAB_REPORT = [
 'FICTIONAL RECEIVED LAB REPORT — LOCAL TRAINING PACKET',
 'Collected: 2026.09.18', 'Test Name: TRAINING LAB TEST',
 'Ordered By: TRAINING CLINICIAN', 'Value: TRAINING RESULT',
 'Code TRAIN-QUALITY-1 is fictional. No clinical result interpretation.',
 'This neutral packet is supplied for local filing and quality review only.',
].join('\n')
