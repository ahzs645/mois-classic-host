import {cihCcmSource,isCihCcmSource} from './cih-ccm-source'
import {workspaceStore} from './workspaceStore'
import {censusInitialEncounterSession} from './cih-census-encounters'

export const CIH_CCM_CONTACTS=[
 {first:'TRAINING',last:'CONTACT ONE',lastContact:'2026.09.17',caseOnset:'2026.09.15',phone:'202-555-0101'},
 {first:'TRAINING',last:'CONTACT TWO',lastContact:'2026.09.17',caseOnset:'2026.09.15',phone:'202-555-0102'},
 {first:'TRAINING',last:'CONTACT THREE',lastContact:'2026.09.17',caseOnset:'2026.09.15',phone:'202-555-0103'},
 {first:'TRAINING',last:'CONTACT FOUR',lastContact:'2026.09.17',caseOnset:'2026.09.15',phone:'202-555-0104'},
] as const
export const cihCcmContactDetails=(indices:number[])=>indices.map(i=>{const c=CIH_CCM_CONTACTS[i];return `First Name: ${c.first}; Last Name: ${c.last}; Date of Last Contact: ${c.lastContact}; Case Symptoms onset date: ${c.caseOnset}; Phone Number: ${c.phone}`}).join('\n')
export const CIH_CCM_CN_SUBJECT='Contact Notification & Assessment Required'
export const CIH_CCM_FN_CN_SUBJECT='FN HH - CONTACT NOTIFICATION ANS ASSESSMENT REQUIRED'
export const CIH_CCM_NHVC_TEMPLATE='VC PPH/MHO REFERRAL TEMPLATE'
export const CIH_CCM_NHVC_TEXT='SUPPLIED FICTIONAL REFERRAL: Responsible clinician requests the specific training service already stated in this case. No assessment, test eligibility or clinical urgency is inferred.'
export function cihCcmOutboundOutcomes(chart=cihCcmSource.get().chart):Record<string,boolean>{
 if(!isCihCcmSource(chart))return{}
 const session=censusInitialEncounterSession(chart),tasks=workspaceStore.get().tasks.filter(t=>t.chart===chart&&t.cihKey!=='ccm-source-incoming-1')
 const saved=tasks.filter(t=>session?.saved.some(enc=>t.linkedTo===`Encounter - record id: ${enc.id}`))
 const linked=(subject:string,recipient:string,detail:string)=>saved.some(t=>t.task===subject&&t.user===recipient&&t.detail===detail&&t.p==='M')
 const cn=saved.filter(t=>t.user==='UCDR CN')
 const referral=saved.filter(t=>t.user==='NHVC 1 COORD 1 NHA'&&t.p==='V'&&session?.saved.some(enc=>t.linkedTo===`Encounter - record id: ${enc.id}`&&enc.code==='N'&&enc.reason==='COVID-19: REF TO VIRTUAL CLINIC')&&session?.notes[(typeof t.linkedTo==='string'?t.linkedTo.split(': ')[1]:'')??'']?.some(n=>n.text===CIH_CCM_NHVC_TEXT))
 return{
 cihCcmContactsThreeSaved:cn.length===1&&linked(CIH_CCM_CN_SUBJECT,'UCDR CN',cihCcmContactDetails([0,1,2])),
 cihCcmContactsSplitSaved:cn.length===2&&linked(CIH_CCM_CN_SUBJECT,'UCDR CN',cihCcmContactDetails([0,1,2]))&&linked(CIH_CCM_CN_SUBJECT,'UCDR CN',cihCcmContactDetails([3])),
 cihCcmHouseholdContactsSaved:cn.length===1&&linked(CIH_CCM_FN_CN_SUBJECT,'UCDR CN',cihCcmContactDetails([0,1,2,3])),
 cihCcmClericalGroupSaved:saved.some(t=>!t.user&&t.team==='CD UNIT CLERICAL'&&t.task==='TRAINING SOURCE FORM'&&t.detail==='Provided administrative destination: TRAINING RECEIVING AUTHORITY. Distribute the supplied form per the provided routing instruction; no real delivery is performed.'),
 cihCcmNhvcSwabSaved:referral.some(t=>t.task==='PPH REQUEST - REQ FOR COVID SWAB + Prince George + OBK'&&!t.detail),
 cihCcmNhvcSalineSaved:referral.some(t=>t.task==='PPH REQUEST - REQ FOR COVID SALINE + Prince George + OBK'&&!t.detail),
 cihCcmNhvcAssessmentSaved:referral.some(t=>t.task==='PPH REQUEST - COVID ASSESSMENT'&&!t.detail),
 cihCcmNhvcDetailsSaved:referral.some(t=>t.task==='PPH REQUEST - COVID ASSESSMENT See Below'&&t.detail==='Provided necessary administrative detail: use supplied callback202-555-0100.'),
 }
}
