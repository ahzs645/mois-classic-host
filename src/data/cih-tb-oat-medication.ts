import type {Med,MedSession} from '../screens/medication-model'
export const sourceLtmChart=(chart:string)=>['900173','900174','900197'].includes(chart)
export const TB_LTM_ID='source-tb-prescription-1'
export const OAT_LTM_ID='source-oat-prescription-1'
export const SOURCE_LTM_NOTE='Fictional supplied medication transcription; the treatment decision and prescription are already provided.'
/** Explicit administrative transcription tokens. No production drug code,
 * dose, clinical regimen or drug-identity equivalence is supplied. */
export function sourceLtmSeed(chart:string):Med|null {
 if(!sourceLtmChart(chart))return null
 if(chart==='900197')return {id:'source-bpmh-provided-medication',order:'2026.09.01',end:'',cdic:'',med:'BPMH TRAINING — PROVIDED MEDICATION',generic:'',atc:'',dose:'PROVIDED ORIGINAL DOSE',amount:'',type:'Hx',indic:'',comment:'Supplied fictional medication record for administrative discrepancy transcription. No clinical drug identity or dose decision is inferred.',office:'',orderBy:'TRAINING PRESCRIBER',lastPrinted:'',doseKind:'F',dispense:'',doses:[],created:'2026.09.01 09:00 TRAINING CLINICIAN',modified:''}
 return {id:chart==='900173'?TB_LTM_ID:OAT_LTM_ID,order:'2026.09.01',end:'',cdic:'',med:chart==='900173'?'TB TRAINING — PROVIDED MEDICATION':'OAT TRAINING — PROVIDED MEDICATION',generic:'',atc:'',dose:'PROVIDED ORIGINAL DOSE',amount:'',type:'Hx',indic:'',comment:SOURCE_LTM_NOTE,office:'',orderBy:'TRAINING PRESCRIBER',lastPrinted:'',doseKind:'F',dispense:'',doses:[],created:'2026.09.01 09:00 TRAINING CLINICIAN',modified:''}
}
export function sourceLtmOutcomes(chart:string,session:MedSession){
 const seed=sourceLtmSeed(chart),original=seed&&session.ltmAdded.find(m=>m.id===seed.id)
 const end=original&&(session.ltmEnded[original.id]??original.end)
 const replacement=seed&&session.ltmAdded.find(m=>m.id!==seed.id&&m.med===seed.med&&m.dose==='PROVIDED REPLACEMENT DOSE'&&!m.end)
 return {cihSourceLtmCount:sourceLtmChart(chart)?session.ltmAdded.length:0,cihSourceLtmEnded:!!original&&end==='2026.09.18',cihSourceLtmRestarted:!!original&&!end&&original.comment===SOURCE_LTM_NOTE+' Restarted2026.09.18 per supplied plan.',cihSourceLtmTemporaryInstructions:!!original&&original.dose==='PROVIDED ORIGINAL DOSE'&&original.comment===SOURCE_LTM_NOTE+' Temporary instructions:2026.09.18–2026.09.24; PROVIDED TEMPORARY DOSE.',cihSourceLtmReplacement:!!replacement&&end==='2026.09.18'&&original?.dose==='PROVIDED ORIGINAL DOSE',cihSourceLtmOriginalIdentity:!!original&&original.created===seed?.created}
}
