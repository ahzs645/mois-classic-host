import {commitPhaseI175Reactions} from '../data/cih-phasei175-reactions'
import { useState } from 'react'
import { allergySession, updateReactionRisk, type ReactionRiskInput } from '../data/allergySession'
import { usePatient } from '../data/patient-context'
import { useScreenReport } from '../host/screen-state'
import type { MoisRecord } from '../data/charts'
import type { PBCommand } from '../pb'
/** Source160269198: selected saved row → Stop Date → toolbar Save; never delete an ended risk. */
export function useCihReactionRiskEdits(node: string, record?: MoisRecord) {
 const { chart } = usePatient()
 const [stops,setStops]=useState<Record<string,string>>({})
 const [metadata,setMetadata]=useState<Record<string,Partial<ReactionRiskInput>>>({})
 const fields={'Risk Status:':['riskStatus','str_risk_status'],'Certainty:':['certainty','str_certainity'],'Criticality:':['criticality','str_criticality'],'Phase at Onset:':['phaseAtOnset','str_phase_at_onset'],'Informant:':['informant','str_informant'],'Observer:':['observer','str_observer'],'Documenter:':['documenter','str_documenter']} as const
 const id=record?.id_allergy??'', active=node==='reaction'||node==='allergy'
 const saved=allergySession(chart).risks
 const editable=active&&saved.some(r=>r.id===id)
 const projected=metadata[id]?Object.fromEntries(Object.entries(fields).map(([,keys])=>[keys[1],metadata[id]![keys[0]]??record?.[keys[1]]??''])):{}
 useScreenReport(active?{cihReactionStopSaved:saved.some(r=>!!r.input.stopped),cihReactionNoKnown:!!allergySession(chart).noKnown.reaction,cihReactionLocalCount:saved.length,cihReaction2020MetadataSaved:saved.some(r=>r.input.riskStatus==='RESOLVED'&&r.input.certainty==='CONFIRMED'&&r.input.criticality==='HIGH'&&r.input.phaseAtOnset==='CHILDHOOD'&&r.input.informant==='FAMILY'&&r.input.observer==='PROVIDER'&&r.input.documenter==='PROVIDER')}: {})
 const adjustedRecord: MoisRecord | undefined = record?{...record,...projected,...(active&&id in stops?{dtm_end:stops[id]}:{})}:record
 return {
  record:adjustedRecord,
  choiceFields:editable?Object.keys(fields):[],
  choiceChange:editable?(label:string,value:string)=>{const entry=fields[label as keyof typeof fields];if(entry)setMetadata(previous=>({...previous,[id]:{...previous[id],[entry[0]]:value}}))}:undefined,
  change:(label:string,value:string)=>{if(active&&id&&label==='Stop Date:'){setStops(old=>({...old,[id]:value}));return true}return false},
  commands:(commands:PBCommand[])=>commands.map(command=>active&&command?.label==='Save'?{...command,onClick:()=>{commitPhaseI175Reactions(chart,id);if(editable&&metadata[id]){updateReactionRisk(chart,id,metadata[id]!);setMetadata(previous=>{const next={...previous};delete next[id];return next})}if(id in stops){updateReactionRisk(chart,id,{stopped:stops[id]});setStops(old=>{const next={...old};delete next[id];return next})}command.onClick?.()}}:active&&command?.label==='Undo'?{...command,onClick:()=>{setStops({});setMetadata({});command.onClick?.()}}:command)
 }
}
