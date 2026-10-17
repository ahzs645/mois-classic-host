import {cihOrders} from './cih-order-records'
import {createStore} from './sessionStore'
import {seedCensusEncounter,censusInitialEncounterSession} from './cih-census-encounters'
import {cihEncounterMetadata,elapsedEncounterMinutes} from './cihEncounterMetadata'
import {blankClaim,type UnsentClaim} from './claims'
import type {Patient} from './patients'
import type {MoisRecord} from './charts'
import {BILLING252_CHART as CHART,BILLING252_ENCOUNTER as ENC,BILLING252_DATE as DATE,BILLING252_FIXTURES,BILLING252_CASES,BILLING252_PROVIDED_NARRATIVE,type Billing252Kind} from './cih-billing252-contract'

export const billing252=createStore<{kind:Billing252Kind|null;error:string;referralEncounter:string}>({kind:null,error:'',referralEncounter:''})
export const isBilling252=(chart:string)=>chart===CHART&&billing252.get().kind!==null
export function enableBilling252(fixture:string){
 const kind=BILLING252_FIXTURES[fixture as keyof typeof BILLING252_FIXTURES]
 if(!kind)return
 billing252.set({kind,error:'',referralEncounter:''})
 seedCensusEncounter(CHART,'source',BILLING252_CASES[kind].reason)
}
export function billing252SavedFields(issues:string[],services:string[],record:MoisRecord):MoisRecord {
 return Object.fromEntries([
  ...issues.map((value,i)=>[`str_diag_code_${i+1}`,value]),
  ...services.map((value,i)=>[`str_fee_code_${i+1}`,value]),
  ...services.map((_,i)=>[`num_no_service_${i+1}`,record[`num_no_service_${i+1}`]??'']),
 ])
}
export type Billing252Claim=UnsentClaim&{sourceEncounter:string;sourceChart:string}
/** Creates only the actual saved Encounter's local training claim, with no transmission. */
export function billing252Claim(patient:Patient,encounter:string,rows:readonly UnsentClaim[]):Billing252Claim|null {
 if(!isBilling252(patient.chart)||encounter!==ENC)return null
 const record=cihEncounterMetadata(patient.chart,encounter)
 if(!record?.str_diag_code_1||!record.str_fee_code_1){billing252.set(s=>({...s,error:'Enter and save the supplied Health Issue and service before creating the local claim.'}));return null}
 if(rows.some(row=>'sourceEncounter'in row&&row.sourceEncounter===encounter&&row.chart===patient.chart)){billing252.set(s=>({...s,error:'This saved Encounter already has its local training claim.'}));return null}
 const units=record.num_no_service_1??'',privatePay=record.str_payor==='Patient'
 const form={...blankClaim(DATE,record.lkp_provider??'TECHNICAL SUPPORT'),chart:patient.chart,first:patient.first,last:patient.last,middle:patient.middle??'',dob:patient.dob,insurance:patient.insurance??'',insuredBy:patient.insuranceBy??'',fee:record.str_fee_code_1,diag1:record.str_diag_code_1,noService:units,unit:'0.00',start:[record.num_seen_hr,record.num_seen_min].join(':'),finish:[record.num_discharge_hr,record.num_discharge_min].join(':'),payPatient:privatePay,state:'saved' as const,status:'Incomplete' as const}
 billing252.set(s=>({...s,error:''}))
 return {chart:patient.chart,first:patient.first,last:patient.last,service:DATE,doctor:form.doctor,fee:form.fee,dob:patient.dob,insrBy:form.insuredBy,insrNbr:patient.insurance??'',billed:'0.00',compl:false,hold:false,sub:'O',diag:form.diag1,origin:'daybook',form,sourceEncounter:encounter,sourceChart:patient.chart}
}
/** Actual retained fields/claims, never a count of performed tutorial commands. */
export function billing252Outcomes(patient:Patient,rows:readonly UnsentClaim[]):Record<string,boolean|number|string> {
 if(!isBilling252(patient.chart))return{}
 const kind=billing252.get().kind!,given=BILLING252_CASES[kind],saved=cihEncounterMetadata(patient.chart,ENC)
 const actual=rows.filter(row=>'sourceEncounter'in row&&row.sourceEncounter===ENC&&row.chart===patient.chart)
 const metadata=!!saved&&saved.str_diag_code_1===given.issue&&saved.str_fee_code_1===given.fee&&saved.num_no_service_1===given.units&&saved.str_appt_note===given.reason&&(saved.str_room_number??'')===given.room&&saved.str_payor===given.payor&&saved.dtm_seen===DATE&&saved.dtm_discharge===DATE&&[saved.num_seen_hr,saved.num_seen_min].join(':')===given.seen&&[saved.num_discharge_hr,saved.num_discharge_min].join(':')===given.discharge&&elapsedEncounterMinutes(saved)===given.duration&&saved.num_duration_of_care===given.duration
 const retained=metadata&&actual.length===1&&actual.every(row=>row.fee===given.fee&&row.diag===given.issue&&row.form?.noService===given.units&&row.form.start===given.seen&&row.form.finish===given.discharge&&row.insrNbr===patient.insurance)
 return{billing252NpTitleOnlyDraftSaved:censusInitialEncounterSession(CHART)?.notes[ENC]?.some(note=>note.text===billing252F4Template(CHART)?.text&&note.complete===false)??false,billing252NarrativeSaved:censusInitialEncounterSession(CHART)?.notes[ENC]?.some(note=>note.text===BILLING252_PROVIDED_NARRATIVE&&note.complete===true)??false,billing252MetadataSaved:metadata,billing252LocalClaimRetained:retained,billing252SourceClaimCount:actual.length,billing252NoMspDocumentedWithoutClaim:kind==='rn-no-msp'&&metadata&&patient.insurance===''&&actual.length===0,billing252AttachmentOnce:kind==='np-attachment'&&retained&&rows.filter(row=>row.chart===patient.chart&&row.fee==='98990').length===1,billing252RateUnprovided:true,billing252ExternalTransmission:false,billing252Error:billing252.get().error}
}

/** Source239404745 names this F4 choice but supplies no verified clinical template body. */
export function billing252F4Template(chart:string){return isBilling252(chart)&&billing252.get().kind?.startsWith('np')?{name:'NHVC - PROVIDER ASSESSMENT',text:'NHVC - PROVIDER ASSESSMENT\nINCOMPLETE DRAFT — approved clinical template body and answers are unprovided.'}:null}

export function beginBilling252Referral(chart:string,encounter:string){if(!isBilling252(chart)||!billing252.get().kind?.startsWith('np')||encounter!==ENC)return false;billing252.set(state=>({...state,referralEncounter:encounter}));return true}
export function billing252ReferralOutcomes(chart:string):Record<string,boolean>{if(!isBilling252(chart))return{};const rows=cihOrders(null,chart),row=rows[0];return{billing252NpSelfReferralSaved:rows.length===1&&row?.id_chart===CHART&&row.id_encounter===ENC&&row.cih_source_page==='239404745'&&row.str_order_type==='CONSULTATION'&&row.str_order_by==='TECHNICAL SUPPORT'&&row.str_description==='SUPPLIED NP SELF-REFERRAL ADMINISTRATIVE REQUEST'&&!row.str_code}}
