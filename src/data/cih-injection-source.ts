import type {Med,MedSession} from '../screens/medication-model'
/** CIH37144790 contains no medication or dose example. These explicit
 * fictional administrative tokens have no drug/vendor code or dosing meaning. */
export const CIH_INJECTION_MEDICATION='TRAINING INJECTION — PROVIDED RX'
export const CIH_INJECTION_ORIGINAL_ID='cih-injection-original'
export function cihInjectionInitialMedication(chart:string):Med|null {
 if(chart!=='900139')return null
 return {id:CIH_INJECTION_ORIGINAL_ID,order:'2026.09.17',end:'',cdic:'',med:CIH_INJECTION_MEDICATION,generic:CIH_INJECTION_MEDICATION,atc:'',dose:'OLD PROVIDED DOSE',amount:'',type:'',indic:'',comment:'Fictional administrative medication tokens only; no real drug, route, quantity or frequency supplied.',office:'',orderBy:'TRAINING CLINICIAN',lastPrinted:'',doseKind:'F',dispense:'',doses:[],created:'2026.09.17 TRAINING',modified:''}
}
export function cihInjectionSnapshot(chart:string,session:MedSession,attachmentFiles:string[],currentId:string|undefined){
 const old=session.ltmAdded.find(row=>row.id===CIH_INJECTION_ORIGINAL_ID)
 const replacement=session.ltmAdded.find(row=>row.id!==CIH_INJECTION_ORIGINAL_ID&&row.med===CIH_INJECTION_MEDICATION&&row.dose==='NEW PROVIDED DOSE'&&!row.end)
 return {cihInjectionMatchingPaperAttached:chart==='900139'&&old?.dose==='OLD PROVIDED DOSE'&&!session.ltmEnded[CIH_INJECTION_ORIGINAL_ID]&&currentId===CIH_INJECTION_ORIGINAL_ID&&attachmentFiles.includes('INJECTION-MATCHED-RX-TRAINING.pdf'),cihInjectionOriginalEnded:chart==='900139'&&old?.dose==='OLD PROVIDED DOSE'&&session.ltmEnded[CIH_INJECTION_ORIGINAL_ID]==='2026.09.18',cihInjectionReplacementSaved:chart==='900139'&&!!replacement&&replacement.order==='2026.09.18'&&!replacement.cdic&&!replacement.atc,cihInjectionPrescriptionAttached:chart==='900139'&&!!replacement&&replacement.id===currentId&&attachmentFiles.includes('INJECTION-RX-TRAINING.pdf')}
}

export const CIH_INJECTION_NOTE='Fictional source workflow rehearsal: original training medication ended and provided replacement paper attached. Administrative documentation only; no actual injection, clinical assessment, prescribing decision or care service performed.'
export const CIH_INJECTION_VISIT_REASON='ADMINISTRATIVE MEDICATION RECORD UPDATE'
export function cihInjectionNoteSnapshot(chart:string,notes:{text:string;complete:boolean;created:string}[],savedVisitReason:string|undefined){return {cihInjectionAdministrativeNoteSaved:chart==='900139'&&savedVisitReason===CIH_INJECTION_VISIT_REASON&&notes.some(note=>note.text===CIH_INJECTION_NOTE&&note.complete&&!!note.created)}}
