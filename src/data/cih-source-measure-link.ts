import type {MoisRecord} from './charts'
import {localMeasureRecord,saveLocalMeasureRecord} from './cih-moved-measures'
import {readRecordSignatureHistory,recordSignatureSigned} from './chart-basics-state'
import {createStore} from './sessionStore'
export interface SourceMeasureLinkProfile {chart:string;measure:string;encounter:string;sourceTitle:string}
export const cihSourceMeasureLinks=createStore<Record<string,SourceMeasureLinkProfile>>({})
export function configureSourceMeasureLink(profile:SourceMeasureLinkProfile){cihSourceMeasureLinks.set(all=>({...all,[profile.chart+':'+profile.measure]:{...profile}}))}
/** Changes the same saved record, preserving its code/result/interface and record history. */
export function changeSourceMeasureEncounter(chart:string,record:MoisRecord,encounter:string,actualEncounterIds:readonly string[]):boolean {
 const id=record.id_measure;if(!id||id==='new'||record.id_chart&&record.id_chart!==chart||!actualEncounterIds.includes(encounter))return false
 const saved=localMeasureRecord(chart,id)??record,profile=cihSourceMeasureLinks.get()[chart+':'+id],history=readRecordSignatureHistory(`${chart}:measures:${id}`),last=history[history.length-1];if(profile&&(profile.encounter!==encounter||last?.action!=='UNSIGNED'||last.reason!=='Documentation Standard'))return false;if(saved.id_chart&&saved.id_chart!==chart||recordSignatureSigned(`${chart}:measures:${id}`,saved.str_interface))return false
 saveLocalMeasureRecord(chart,{...saved,id_encounter:encounter});return true
}
export function sourceMeasureLinkSnapshot(chart:string,id:string,expectedEncounter?:string){const record=localMeasureRecord(chart,id),profile=cihSourceMeasureLinks.get()[chart+':'+id],target=expectedEncounter??profile?.encounter,history=readRecordSignatureHistory(`${chart}:measures:${id}`),last=history[history.length-1];return {cihMeasureEncounterSaved:Boolean(record&&target&&record.id_encounter===target),cihMeasureDocumentationUnsign:Boolean(last?.action==='UNSIGNED'&&last.reason==='Documentation Standard'),cihMeasureSourceIdentityRetained:Boolean(record?.id_measure===id&&record.id_chart===chart),cihMeasureSourceHistoryRetained:history.length>0,cihMeasureCurrentUnsigned:Boolean(record&&!recordSignatureSigned(`${chart}:measures:${id}`,record.str_interface))}}
