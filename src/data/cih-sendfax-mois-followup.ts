import {createStore} from './sessionStore'
import {seedCensusEncounter,censusInitialEncounterSession} from './cih-census-encounters'
import {sourceFax} from './cih-sendfax-source'
import paper from './cih-sendfax-training-paper.json'
import {workspaceStore} from './workspaceStore'
import type {EncounterSession} from '../host/encounterArea'
export const SOURCE_FAX_MOIS_CHART='900213'
export const SOURCE_FAX_SHIFT_ROLE='TRAINING NEXT SHIFT WORKSPACE'
export const SOURCE_FAX_DESTINATION_NOTE='Provided fictional completed external fax: TRAINING RECEIVER,202-555-0100,on2026.09.18. This note records an expressly supplied administrative fact; this local prototype did not send the fax or receive a delivery receipt.'
export const SOURCE_FAX_SHIFT_SUBJECT='PLEASE REVIEW FAILED FAX — NEXT SHIFT'
export const SOURCE_FAX_SHIFT_DETAIL='Provided fictional responsible sender cannot resend the retained fax provided-failed-fax-1 (Error800) to TRAINING RECEIVER,202-555-0100. Next shift: review the actual retained fax and approved destination before any external resend. No resend, email or receipt occurs in training.'
export const SOURCE_FAX_MOIS_FIXTURES={'cih-sendfax-document-note':'document-note','cih-sendfax-unable-resend':'unable-resend'} as const
export const sourceFaxMoisFollowup=createStore<{enabled:boolean;kind:'document-note'|'unable-resend'}>({enabled:false,kind:'document-note'})
export function enableSourceFaxMoisFollowup(fixture:string){const kind=SOURCE_FAX_MOIS_FIXTURES[fixture as keyof typeof SOURCE_FAX_MOIS_FIXTURES];sourceFaxMoisFollowup.set({enabled:!!kind,kind:kind??'document-note'});if(!kind)return;seedCensusEncounter(SOURCE_FAX_MOIS_CHART,'source','SUPPLIED EXISTING FAX ADMINISTRATIVE DOCUMENTATION')}
export const isSourceFaxMoisFollowup=(chart:string)=>chart===SOURCE_FAX_MOIS_CHART&&sourceFaxMoisFollowup.get().enabled
export function sourceFaxMoisOutcomes(chart:string,session?:EncounterSession):Record<string,boolean|number|string>{if(!isSourceFaxMoisFollowup(chart))return{};const area=session??censusInitialEncounterSession(chart),parent=area?.saved.some(row=>row.id==='500001'),original=sourceFax.get().jobs.find(job=>job.id==='provided-failed-fax-1'),retained=!!original&&original.status==='FAILED PROVIDED'&&original.error==='800'&&original.pdfBase64===paper.pdfBase64&&original.recipients[0]?.fax==='202-555-0100';return{sourceFaxMoisDestinationNoteSaved:!!parent&&Object.values(area?.notes??{}).flat().some(note=>note.complete&&note.text===SOURCE_FAX_DESTINATION_NOTE),sourceFaxMoisFailedOriginalRetained:retained,sourceFaxMoisNextShiftTaskSaved:!!parent&&retained&&workspaceStore.get().tasks.some(task=>task.chart===chart&&task.linkedTo==='Encounter - record id: 500001'&&task.user===SOURCE_FAX_SHIFT_ROLE&&task.task===SOURCE_FAX_SHIFT_SUBJECT&&task.detail===SOURCE_FAX_SHIFT_DETAIL),sourceFaxMoisNoResubmission:sourceFax.get().jobs.filter(job=>job.status==='QUEUED LOCAL').length===0}}
