import {createStore} from './sessionStore'
import type {UnsentClaim} from './claims'
import {rosterProvider} from './clinicRoster'
import {cihOrders} from './cih-order-records'
import {enableHarbourOrder} from './cih-harbour-order-source'
import {HARBOUR_CHART as CHART} from './cih-harbour-contract'
import {HARBOUR_NOCHARGE_FIXTURE as FIXTURE,HARBOUR_NOCHARGE_DATE as DATE,HARBOUR_NOCHARGE_DIAGNOSIS as DIAG,HARBOUR_NOCHARGE_REFERRED_PHYSICIAN as PHYSICIAN,HARBOUR_NOCHARGE_PROVIDER as PROVIDER,HARBOUR_NOCHARGE_NOTE as NOTE} from './cih-harbour-nocharge-contract'
import type {MoisRecord} from './charts'
export const harbourNoCharge=createStore(()=>({enabled:false,baseline:null as UnsentClaim[]|null,orders:[] as MoisRecord[]}))
export function enableHarbourNoCharge(fixture:string){if(fixture!==FIXTURE)return;enableHarbourOrder('cih-harbour-order-in-process');harbourNoCharge.set({enabled:true,baseline:null,orders:structuredClone(cihOrders(null,CHART))})}
export function captureHarbourNoChargeBaseline(rows:UnsentClaim[]){if(harbourNoCharge.get().enabled&&harbourNoCharge.get().baseline===null)harbourNoCharge.set(s=>({...s,baseline:structuredClone(rows.filter(row=>row.chart!==CHART))}))}
const same=(a:unknown,b:unknown)=>JSON.stringify(a)===JSON.stringify(b)
export function harbourNoChargeSnapshot(rows:UnsentClaim[]):Record<string,boolean|number>{const s=harbourNoCharge.get();if(!s.enabled)return{};const own=rows.filter(row=>row.chart===CHART),r=own[0],f=r?.form,sameClient=own.length===1&&!!r?.id&&r.origin==='saved'&&r.chart===CHART&&r.first==='HARBOUR SOURCE'&&r.last==='TRAINING'&&r.dob==='1980.01.01'&&r.service===DATE&&r.doctor===PROVIDER&&f?.chart===CHART&&f.doctor===PROVIDER&&f.location==='A'&&r.location==='A'&&f.serviceDate===DATE&&f.state==='saved',nocharge=!!r&&!!f&&r.fee==='3333'&&f.fee==='3333'&&r.billed==='0.00'&&f.unit==='0.00'&&f.noService==='1'&&!f.insurance&&!r.compl&&f.status==='Incomplete',referred=rosterProvider(PHYSICIAN),physician=!!referred&&!!r&&!!f&&r.diag===DIAG&&f.diag1===DIAG&&f.ref1==='To'&&f.ref1Pract===referred.pract&&f.claimNote===NOTE,original=s.orders.length===2&&same(cihOrders(null,CHART),s.orders),peers=!!s.baseline&&same(rows.filter(row=>row.chart!==CHART),s.baseline);return{harbourNoChargeSameClient:sameClient,harbourNoChargeActualCodeAmount:nocharge,harbourNoChargeSuppliedDiagnosisPhysician:physician,harbourNoChargeOriginalReferralRetained:original,harbourNoChargePeerClaimsRetained:peers,harbourNoChargeComplete:sameClient&&nocharge&&physician&&original&&peers}}
