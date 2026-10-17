import {createStore} from './sessionStore'
import type {UnsentClaim} from './claims'
import {HARBOUR_CHART as CHART} from './cih-harbour-contract'
import {HARBOUR_ICBC_FIXTURE as FIXTURE,HARBOUR_ICBC_DATE as DATE,HARBOUR_ICBC_PROVIDER as PROVIDER,HARBOUR_ICBC_CLAIM as CLAIM,HARBOUR_ICBC_PAYEE as PAYEE} from './cih-harbour-icbc-contract'
export const harbourIcbc=createStore(()=>({enabled:false,baseline:null as UnsentClaim[]|null}))
export const isHarbourIcbc=(chart:string)=>chart===CHART&&harbourIcbc.get().enabled
export function enableHarbourIcbc(fixture:string){if(fixture===FIXTURE)harbourIcbc.set({enabled:true,baseline:null})}
export function captureHarbourIcbcBaseline(rows:UnsentClaim[]){if(harbourIcbc.get().enabled&&harbourIcbc.get().baseline===null)harbourIcbc.set(s=>({...s,baseline:structuredClone(rows.filter(row=>row.chart!==CHART))}))}
const same=(a:unknown,b:unknown)=>JSON.stringify(a)===JSON.stringify(b)
export function harbourIcbcSnapshot(rows:UnsentClaim[]):Record<string,boolean|number>{const s=harbourIcbc.get();if(!s.enabled)return{};const own=rows.filter(row=>row.chart===CHART),r=own[0],f=r?.form,saved=own.length===1&&!!r?.id&&r.origin==='saved'&&r.chart===CHART&&r.first==='HARBOUR SOURCE'&&r.last==='TRAINING'&&r.dob==='1980.01.01'&&r.doctor===PROVIDER&&r.service===DATE&&f?.chart===CHART&&f.serviceDate===DATE&&f.doctor===PROVIDER&&f.state==='saved',mva=!!f&&f.mva==='Yes'&&f.icbc===CLAIM,payee=!!f&&f.changePayee===true&&f.payeeOverride===PAYEE&&r?.payee===PAYEE,blank=!!r&&!!f&&!r.compl&&f.status==='Incomplete'&&!f.insurance&&!f.fee&&!f.diag1&&!f.diag2&&!f.diag3&&!f.unit&&!r.fee&&!r.diag&&!r.billed,peer=!!s.baseline&&same(rows.filter(row=>row.chart!==CHART),s.baseline);return{harbourIcbcSameClientSaved:saved,harbourIcbcMvaClaimSaved:mva,harbourIcbcChangedPayeeSaved:payee,harbourIcbcUnknownClinicalFieldsBlank:blank,harbourIcbcOriginalClaimsRetained:peer,harbourIcbcComplete:saved&&mva&&payee&&blank&&peer}}
