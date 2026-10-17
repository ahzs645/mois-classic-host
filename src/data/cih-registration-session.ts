import type { Patient } from './patients'
import { createStore } from './sessionStore'
import { savePatient, updatePatient, isPatientSaved, patientEdits } from './patient-edits'
/** Synthetic charts only; cleared with the native host session and never persisted to browser storage. */
export const cihRegistrationStore = createStore<Patient[]>([])
export const useCihRegisteredPatients = cihRegistrationStore.use
const norm = (value?: string) => (value ?? '').trim().toUpperCase()
const digits = (value?: string) => (value ?? '').replace(/\D/g, '')
export function registrationMinimumData(draft: Partial<Patient>): boolean {
 const dob = digits(draft.dob)
 if (!norm(draft.first) || !norm(draft.last) || dob.length !== 8 || !draft.gender) return false
 const iso = `${dob.slice(0,4)}-${dob.slice(4,6)}-${dob.slice(6,8)}`
 const parsed = new Date(`${iso}T00:00:00Z`)
 if (Number.isNaN(parsed.getTime()) || parsed.toISOString().slice(0,10) !== iso || iso > '2026-08-11') return false
 return !!(digits(draft.insurance) || digits(draft.home) || digits(draft.cell) || norm(draft.address))
}
export function registerCihPatient(draft: Partial<Patient>, roster: Patient[] = [], trainingAllocation?: {chart:string;date:string}): { patient?: Patient; error?: 'minimum-data' | 'duplicate' } {
 if (!registrationMinimumData(draft)) return { error: 'minimum-data' }
 const all = [...roster, ...cihRegistrationStore.get()]
 const duplicate = all.find(p => (digits(draft.insurance) && digits(p.insurance) === digits(draft.insurance)) || (digits(draft.bchn) && digits(p.bchn) === digits(draft.bchn)) || (norm(p.first) === norm(draft.first) && norm(p.last) === norm(draft.last) && digits(p.dob) === digits(draft.dob)))
 if (duplicate) return { error: 'duplicate' }
 if(trainingAllocation && (!/^900[0-9]{3}$/.test(trainingAllocation.chart)||all.some(p=>p.chart===trainingAllocation.chart)))return {error:'duplicate'}
 let next = trainingAllocation ? Number(trainingAllocation.chart) : 900001
 while (all.some(p => p.chart === String(next))) next++
 const dob = digits(draft.dob)
 const patient: Patient = { ...draft, chart: String(next), first: draft.first!.trim(), middle: draft.middle ?? '', last: draft.last!.trim(), dob: `${dob.slice(0,4)}.${dob.slice(4,6)}.${dob.slice(6,8)}`, gender: draft.gender!, status: 'A', registered: trainingAllocation?.date ?? '2026.08.11' }
 updatePatient(patient.chart, patient); savePatient(patient.chart)
 cihRegistrationStore.set([...cihRegistrationStore.get(), patient])
 return { patient }
}

/** Source122455568 training outcomes: only structural flags cross the host boundary. */
export function registrationStandardOutcomes(current: Partial<Patient>): Record<string, boolean> {
 const saved = !!current.chart && isPatientSaved(current.chart)
 const all = cihRegistrationStore.get().map(p => ({ ...p, ...patientEdits(p.chart) }))
 const named = (first: string, last: string) => all.some(p => isPatientSaved(p.chart) && p.first === first && p.last === last && p.status === 'A')
 const birth = digits(current.dob)
 const under18 = birth.length === 8 && Number(birth) > 20080811 && Number(birth) <= 20260811
 return {
  cihRegStandardIdentifiers: saved && !!norm(current.first) && !!norm(current.last) && registrationMinimumData(current) && current.status === 'A' && !!digits(current.bchn) && !!current.insuranceBy && !!digits(current.insurance),
  cihRegNameHistoryArchived: saved && current.last === 'ZZTRAININGORIGINAL' && !!current.nameHistory?.some(n=>n.first==='TRAINING'&&n.last==='ZZTRAININGORIGINAL'&&n.expiry==='2026.08.11'&&!!n.note),
  cihRegLegalNameChanged: saved && current.first==='TRAINING' && current.last==='ZZTRAININGUPDATED' && !current.alias && !!current.nameHistory?.some(n=>n.first==='TRAINING'&&n.last==='ZZTRAININGORIGINAL'&&n.expiry==='2026.08.11'&&!!n.note),
  cihRegAliasSaved: saved && current.first==='TRAINING' && current.last==='ZZTRAININGALIASLEGAL' && current.alias==='TAY' && current.aliasLast==='ZZTRAININGPREFERRED' && !(current.nameHistory?.length),
  cihRegLanguageSaved: saved && current.firstLanguage==='FRENCH' && !!current.generalNotes?.includes('Translator required - French'),
  cihRegGenderPronounSaved: saved && current.gender==='F' && current.genderDesignations?.preferred==='N' && current.genderDesignations?.genotypic==='XO' && !!current.genderDesignations?.onDemographics?.includes('preferred') && !!current.genderDesignations?.onDemographics?.includes('genotypic') && !!current.genderDesignations?.comment && !!current.generalNotes?.includes('Preferred Pronoun: they/them'),
  cihRegSingleLegalName: saved && current.first === 'TRAININGNAME' && current.last === 'TRAININGNAME',
  cihRegNewbornBoy: saved && current.first === 'Baby Boy' && current.last === 'ZZTRAININGBIRTH' && current.gender === 'M',
  cihRegNewbornGirl: saved && current.first === 'Baby Girl' && current.last === 'ZZTRAININGBIRTH' && current.gender === 'F',
  cihRegNewbornUndifferentiated: saved && current.first === 'Baby' && current.last === 'ZZTRAININGBIRTH' && current.gender === 'U',
  cihRegNewbornMultiple: named('Baby Girl A','ZZTRAININGBIRTH') && named('Baby Girl B','ZZTRAININGBIRTH') && all.filter(p=>p.last==='ZZTRAININGBIRTH').length === 2,
  cihRegStillbornSingle: saved && current.first === 'Stillborn Baby Girl' && current.last === 'ZZTRAININGSTILL' && current.gender === 'F',
  cihRegStillbornMultiple: named('Stillborn Baby Girl A','ZZTRAININGSTILL') && named('Baby Boy B','ZZTRAININGSTILL') && all.filter(p=>p.last==='ZZTRAININGSTILL').length === 2,
  cihRegStillbornUnknown: saved && current.first === 'Stillborn' && current.last === 'ZZTRAININGSTILL' && current.gender === 'U',
  cihRegUnder18Contact: saved && under18 && !!current.associatedParties?.some(p=>!!p.name && !!p.type && !!p.relationship && !!p.home && !!p.demo),
  cihRegQuebecInsurance: saved && current.insuranceBy === 'PP' && /^QC HCN \d+$/.test(current.insurance ?? '') && !!current.generalNotes?.includes('Quebec PHN'),
  cihRegNoPhnReason: saved && !norm(current.insurance) && current.insuranceBy === 'PP' && !!digits(current.bchn) && !!current.generalNotes?.includes('No PHN - out of country'),
 }
}
