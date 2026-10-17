import {createStore} from './sessionStore'
import type {AliasIdEntry} from './patients'
import {patientSavedEdits} from './patient-edits'
import {workspaceStore} from './workspaceStore'
import {isRoot40Tb,root40TbAliasesSaved} from './cih-root40-handoff-source'
import {ROOT40_TB_INV,ROOT40_PAN_ID,ROOT40_TB_RETURN_SUBJECT,ROOT40_TB_RETURN_DETAIL} from './cih-root40-handoff-contract'
type SelectedAlias={chart:string;record:AliasIdEntry;id:string}
/**Generated identities belong to actual saved local Alias row objects. They
 * are never presented as the source's unknown vendor database record IDs.*/
export const root40TbAliasContext=createStore<{ids:WeakMap<AliasIdEntry,string>;serial:number;selected:SelectedAlias|null}>(()=>({ids:new WeakMap(),serial:0,selected:null}))
export function publishRoot40TbSelectedAlias(chart:string,row:AliasIdEntry){if(!isRoot40Tb(chart))return;const saved=patientSavedEdits(chart).aliasIds??[],eligible=root40TbAliasesSaved(chart)&&saved.includes(row)&&['INVST ID','PAN ID'].includes(row.code??'');const previous=root40TbAliasContext.get();if(!eligible){if(previous.selected)root40TbAliasContext.set(s=>({...s,selected:null}));return}let id=previous.ids.get(row),serial=previous.serial;if(!id){id='training-alias-'+chart+'-'+(++serial);previous.ids.set(row,id)}if(previous.selected?.record===row&&previous.selected.id===id)return;root40TbAliasContext.set(s=>({...s,serial,selected:{chart,record:row,id:id!}}))}
export function root40TbAliasTaskArgs(chart:string){const selected=root40TbAliasContext.get().selected;if(!isRoot40Tb(chart)||!root40TbAliasesSaved(chart)||selected?.chart!==chart||!patientSavedEdits(chart).aliasIds?.includes(selected.record))return;return{chart,patient:'TRAINING, TB RETURN',linkedTo:"Alias ID's - record id: "+selected.id,task:ROOT40_TB_RETURN_SUBJECT,detail:ROOT40_TB_RETURN_DETAIL,team:'REGIONAL DATA ENTRY',priority:'M'}}
export function clearRoot40TbSelectedAlias(chart:string){if(root40TbAliasContext.get().selected?.chart===chart)root40TbAliasContext.set(s=>({...s,selected:null}))}
export function root40TbAliasTaskOutcomes(chart:string):Record<string,boolean>{
 if(!isRoot40Tb(chart))return{};
 const state=root40TbAliasContext.get(),saved=patientSavedEdits(chart).aliasIds??[];
 const selected=state.selected,actual=!!selected&&selected.chart===chart&&saved.includes(selected.record)&&root40TbAliasesSaved(chart);
 const parents=root40TbAliasesSaved(chart)?saved.flatMap(record=>{const id=state.ids.get(record);return id?[id]:[]}):[];
 return{cihRoot40TbAliasParentSelected:actual,cihRoot40TbAliasLinkedTaskSaved:parents.length>0&&workspaceStore.get().tasks.some(t=>t.chart===chart&&t.task===ROOT40_TB_RETURN_SUBJECT&&t.team==='REGIONAL DATA ENTRY'&&t.group==='CD FOLLOW UP'&&typeof t.linkedTo==='string'&&parents.some(id=>t.linkedTo==="Alias ID's - record id: "+id)&&t.detail===ROOT40_TB_RETURN_DETAIL&&t.detail.includes(ROOT40_TB_INV)&&t.detail.includes(ROOT40_PAN_ID)),cihRoot40TbVendorAliasRecordIdKnown:false}
}
