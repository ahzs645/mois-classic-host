import type {Med,MedSession} from '../screens/medication-model'
import {createStore} from './sessionStore'
import {MOIS_TODAY} from './patients'
/** Literal captured MOIS prescription codes, not verified DIN/SNOMED mappings. */
export const CIH_STI_SOURCE_DRUGS=[
 {code:'02352729',term:'Amocixillin 500mg capsule'}, {code:'02415542',term:'Azithromycin 250mg Tablet'},
 {code:'00868981',term:'Cefixime 400mg tablet'}, {code:'02292866',term:'Ceftriaxone 250mg vial'},
 {code:'02351242',term:'Doxycycline 100mg tablet'}, {code:'00704385',term:'Erythromycin 250mg tablet'},
 {code:'00545066',term:'Metronidazole 250mg tablet'}, {code:'02291924',term:'Penicillin G Benzathine 1.2 million units vial'},
] as const
export type CihStiSourceDrug=typeof CIH_STI_SOURCE_DRUGS[number]
export interface CihStiRxProfile {chart:string;kind:'rnc-orderer'|'rnc-receiver'|'sti-index'|'sti-contact';encounter:string;actor:string;seed?:Med}
export const cihStiRxProfiles=createStore<Record<string,CihStiRxProfile>>({})
export function configureCihStiRx(profile:CihStiRxProfile){if(!['900167','900168','900169','900170'].includes(profile.chart))return false;cihStiRxProfiles.set(all=>({...all,[profile.chart]:structuredClone(profile)}));return true}
export function cihStiRxProfile(chart:string){return cihStiRxProfiles.get()[chart]}
export function cihStiRxSeed(chart:string){const p=cihStiRxProfile(chart);return p?.seed?structuredClone(p.seed):undefined}
const sessions=createStore<Record<string,MedSession>>({})
/** Projection of the real frame session, never a separate pretend prescription list. */
export function projectCihStiRxSession(chart:string,session:MedSession){if(cihStiRxProfile(chart)&&sessions.get()[chart]!==session)sessions.set(all=>({...all,[chart]:session}))}
export function cihStiSavedRx(chart:string):Med[]{const s=sessions.get()[chart];return s?s.rxAdded.filter(m=>!s.deleted.includes(m.id)).map(m=>({...m,voided:s.voided[m.id]??m.voided})):[]}
function day(value:string){const match=value.match(/^(\d{4})[./-](\d{2})[./-](\d{2})/);if(!match)return NaN;const stamp=Date.UTC(+match[1]!,+match[2]!-1,+match[3]!);const d=new Date(stamp);return d.getUTCFullYear()===+match[1]!&&d.getUTCMonth()===+match[2]!-1&&d.getUTCDate()===+match[3]!?stamp:NaN}
export function cihStiRxMayAmend(m:Med,today=MOIS_TODAY){const elapsed=(day(today)-day(m.created))/86400000;return !m.voided&&Number.isFinite(elapsed)&&elapsed>=0&&elapsed<=2}
export function cihStiRxMayChangeEncounter(chart:string,m:Med,target:string,actualIds:readonly string[]){const p=cihStiRxProfile(chart);return !!p&&p.encounter===target&&actualIds.includes(target)&&cihStiRxMayAmend(m)}
export function cihStiRxOutcomes(chart:string){const p=cihStiRxProfile(chart),rows=cihStiSavedRx(chart),active=rows.filter(m=>!m.voided);return {cihOrdinaryRxDoseSaved:active.some(m=>!!m.ordinaryDoseState&&m.doseKind==='S'&&!!m.amount&&!!m.dose),cihOrdinaryRxInstructionsSaved:active.some(m=>!!m.ordinaryInstructions?.note&&m.ordinaryInstructions.noSubstitute&&m.ordinaryInstructions.noAdapt&&m.ordinaryInstructions.prn&&m.ordinaryInstructions.repeat&&!!m.ordinaryInstructions.repeatCount),cihOrdinaryRxMultiStepSaved:active.some(m=>m.ordinaryDoseState?.multi&&m.ordinaryDoseState.groups.length>=2&&m.ordinaryDoseState.groups.every(g=>!!g.duration&&g.doses.every(d=>!!d.dose&&!!d.units&&!!d.route&&!!d.freq))),cihStiRxSaved:active.some(m=>!!m.sourceStiCode&&CIH_STI_SOURCE_DRUGS.some(d=>d.code===m.sourceStiCode&&d.term===m.med)),cihStiRxEncounterLinked:active.some(m=>m.encounter===p?.encounter),cihStiRxDispensingDocumented:active.some(m=>!!m.sourceDispensedDate&&Number.isFinite(day(m.sourceDispensedDate))&&!!m.sourceLot&&!!m.ordinaryInstructions?.note&&m.comment===m.ordinaryInstructions.note),cihStiRxVoidedRetained:rows.some(m=>!!m.voided),cihStiRxNoDuplicate:rows.length===new Set(rows.map(m=>m.id)).size,cihStiRxSavedCount:rows.length}}

export function saveCihStiRx(chart:string,session:MedSession,draft:Med):MedSession|null{const profile=cihStiRxProfile(chart);if(!profile||draft.cppDetails||draft.voided||!Number.isFinite(day(draft.order)))return null;const original=session.rxAdded.find(m=>m.id===draft.id);if(original&&!cihStiRxMayAmend(original))return null;if(!draft.sourceStiCode||!CIH_STI_SOURCE_DRUGS.some(d=>d.code===draft.sourceStiCode&&d.term===draft.med))return null;if(draft.encounter&&draft.encounter!==profile.encounter&&draft.encounter!==original?.encounter)return null;return {...session,rxAdded:[{...draft,created:original?.created??draft.created},...session.rxAdded.filter(m=>m.id!==draft.id)]}}
