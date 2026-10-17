import { createStore } from './sessionStore'
import type { BasketRow } from './basket'
export const CIH_CONSULT_DISTRIBUTION_TEMPLATE='Consult Letter for Distribution'
type Case={id:string;patient:string;age:string;report:string;copies:string[]}
type State={enabled:boolean;records:Case[];selected:Record<string,boolean>;templates:Record<string,boolean>;primary:Record<string,string>;copies:Record<string,string[]>;printed:Record<string,boolean>}
const empty=():State=>({enabled:false,records:[],selected:{},templates:{},primary:{},copies:{},printed:{}})
export const cihManualConsultDistribution=createStore<State>(empty)
export function seedCihManualConsultDistribution(){cihManualConsultDistribution.set({...empty(),enabled:true,records:[{id:'cih-consult-alpha',patient:'ALPHA, TRAINING',age:'7',report:'Fictional transcribed community consult ALPHA. No real patient, clinical recommendation or submission. Primary recipient: AKEHURST, WILLIAM. Copies to: CHEN, MEILIN; DOOLITTLE, EDDIE.',copies:['CHEN, MEILIN','DOOLITTLE, EDDIE']},{id:'cih-consult-beta',patient:'BETA, TRAINING',age:'2',report:'Fictional transcribed community consult BETA. No real patient, clinical recommendation or submission. Primary recipient: AKEHURST, WILLIAM. Copies to: CHEN, MEILIN.',copies:['CHEN, MEILIN']}]})}
export function cihManualConsultRows(state=cihManualConsultDistribution.get()):BasketRow[]{return state.records.map(r=>({recordId:r.id,patient:r.patient,ra:r.age,t:'A',age:'39Y',report:r.report,reason:'FICTIONAL COMMUNITY CONSULT',referredBy:'AKEHURST, WILLIAM',seenBy:'TRAINING CONSULTANT',copiesTo:r.copies.join('; '),seenDate:'2026.09.11',orderDate:'2026.09.10',status:'FINAL',owners:'*',assignee:''}))}
export function markCihConsultSelected(id:string,selected:boolean){cihManualConsultDistribution.set(s=>({...s,selected:{...s.selected,[id]:selected}}))}
export function markCihConsultTemplate(id:string){cihManualConsultDistribution.set(s=>({...s,templates:{...s.templates,[id]:true}}))}
export function pasteCihConsultProvider(id:string,target:string,name:string){cihManualConsultDistribution.set(s=>target==='cih-consult-to'?({...s,primary:{...s.primary,[id]:name}}):({...s,copies:{...s.copies,[id]:[...(s.copies[id]??[]),name]}}))}
export function cihConsultRecipientsComplete(id:string,s=cihManualConsultDistribution.get()){const record=s.records.find(r=>r.id===id);return !!record&&s.primary[id]==='AKEHURST, WILLIAM'&&record.copies.every(name=>s.copies[id]?.includes(name))}
export function printCihConsult(id:string){if(cihConsultRecipientsComplete(id))cihManualConsultDistribution.set(s=>({...s,printed:{...s.printed,[id]:true}}))}
