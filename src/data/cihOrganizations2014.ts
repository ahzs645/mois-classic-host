import {useSyncExternalStore} from 'react'
export type SourceOrg2014Kind='role'|'organization'
export type SourceOrg2014Member={id:string;kind:'user'|'provider'|'role';target:string;name:string;start:string;end:string;note:string;basket:boolean;tasks:boolean;messages:boolean}
export type SourceOrg2014Record={id:string;kind:SourceOrg2014Kind;name:string;signature:string;shortName:string;daybook:boolean;documents:boolean;tasks:boolean;messages:boolean;letterhead:string;visitCode:string;slots:string;visitMode:string;members:SourceOrg2014Member[];services:{name:string;source:'NH.Service';default:boolean}[];locations:{name:string;start:string;end:string;address:string;city:string;province:string;country:string;postal:string}[]}
export type SourceOrg2014State={records:SourceOrg2014Record[]}
let state:SourceOrg2014State={records:[]}
const listeners=new Set<()=>void>()
const notify=()=>listeners.forEach(f=>f())
export const useCihOrganizations2014=()=>useSyncExternalStore(f=>{listeners.add(f);return()=>listeners.delete(f)},()=>state,()=>state)
export const cihOrganizations2014Snapshot=()=>state
export function resetCihOrganizations2014(){state={records:[]};notify()}
export function saveCihOrganization2014(record:SourceOrg2014Record):boolean{
 if(!record.name.trim()||!record.shortName.trim()||record.kind==='organization'&&(record.documents||record.tasks||record.messages)&&!record.members.some(m=>m.kind==='user'&&m.start&&(!m.end||m.end>='2026.09.18')))return false
 if(record.members.some(m=>!m.start||m.end&&m.end<m.start))return false
 state={records:[...state.records.filter(r=>r.id!==record.id),structuredClone(record)]};notify();return true
}
export const sourceOrg2014Blank=(kind:SourceOrg2014Kind):SourceOrg2014Record=>({id:`cih-org2014-${kind}-${state.records.filter(r=>r.kind===kind).length+1}`,kind,name:'',signature:'',shortName:'',daybook:false,documents:false,tasks:false,messages:false,letterhead:'',visitCode:'',slots:'',visitMode:'',members:[],services:[],locations:[]})
export const SOURCE_ORG2014_USERS=[{id:'training-user-one',name:'TRAINING USER ONE'},{id:'training-user-two',name:'TRAINING USER TWO'},{id:'training-scheduling-only',name:'TRAINING SCHEDULING ONLY'}]
export const SOURCE_ORG2014_PROVIDERS=[{id:'training-provider-active',name:'TRAINING PROVIDER ACTIVE',user:'TRAINING USER ONE',active:true},{id:'training-provider-inactive',name:'TRAINING PROVIDER INACTIVE',user:'TRAINING USER TWO',active:false}]
/** Captured2.22 service descriptions; no unsupplied production concept/code is fabricated. */
export const SOURCE_ORG2014_SERVICES=['CASE MANAGEMENT','ASSERTIVE COMMUNITY TREATMENT','INTENSIVE CASE MANAGEMENT COMMUNITY OUTREACH','COMMUNITY CRISIS RESPONSE']
export const SOURCE_ORG2014_LOCATION={name:'TRAINING HEALTH CENTRE',address:'400 Example Avenue',city:'TRAINING CITY',province:'BC',country:'CANADA',postal:''}
export function sourceOrg2014InheritedUsers(record:SourceOrg2014Record,records:SourceOrg2014Record[]):SourceOrg2014Member[]{return record.members.filter(m=>m.kind==='role').flatMap(m=>records.find(r=>r.id===m.target)?.members.filter(child=>child.kind==='user').map(child=>({...child,id:m.id+'-'+child.id,name:child.name+' — Inherits from '+m.name,basket:m.basket&&child.basket,tasks:m.tasks&&child.tasks,messages:m.messages&&child.messages}))??[])}
