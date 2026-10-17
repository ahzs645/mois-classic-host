import {CURRENT_BIRTH_DRAFT_CONTRACTS,currentBirthDraftContract} from './cih-current-birth-draft-contract'
import type {CihHearingForm} from './cih-dynamic-form-session'
import type {CihDynamicFormConfig} from '../screens/cih-dynamic-form'
import {SESSION_USER} from './session'
import type {ScreenReport} from '../host/screen-state'
export function currentBirthDraftConfig(chart:string,base:CihDynamicFormConfig):CihDynamicFormConfig{
 const contract=currentBirthDraftContract(chart)
 if(!contract||contract.formType!==base.formType)return base
 const fields:CihDynamicFormConfig['fields'][number][]=base.fields.flatMap(([key,label,options])=>key.includes('gestation-age-weeks-and-days')?[[contract.formType+'-source-v2-gestation-weeks','Gestation Age (Weeks)',''] as const,[contract.formType+'-source-v2-gestation-days','Gestation Age (Days)',''] as const]:[[key,contract.kind==='maternal'&&label==='Birthing Date'?'Delivery Date':contract.kind==='maternal'&&label==='Birthing Time'?'Delivery Time':label,options] as const])
 const fieldSections={...base.fieldSections}
 for(const suffix of ['weeks','days'])fieldSections[contract.formType+'-source-v2-gestation-'+suffix]=contract.kind==='baby'?'BIRTH EVENT':'CURRENT BIRTH EVENT'
 for(const key of Object.keys(fieldSections))fieldSections[key]=fieldSections[key].replace(/^Assessment Category:\s*/,'').toUpperCase()
 return {...base,fields,fieldSections,windowTitle:contract.title+' (v2)',sourceV2Layout:true,ownerChart:chart,showPrevious:true,compactDefinitions:true,creatorOnly:true,draftOnly:true,sourceEdition:`Current source${contract.sourcePageId}v${contract.sourceVersion}; MOIS2.27.21`,provenance:`${base.title} — current v2 source; incomplete documentary draft. Known scalar controls only; unbound dictionaries remain disabled.`,simpleFields:Object.keys(contract.scalarTypes),fieldControlTypes:{...contract.scalarTypes},unknownDropListFields:[...contract.disabledUnknownFields]}
}
export function currentBirthDraftOutcomes(chart:string,forms:readonly CihHearingForm[],encounterId:string|null):ScreenReport{
 const contract=currentBirthDraftContract(chart)
 if(!contract)return{}
 const records=forms.filter(form=>form.formType===contract.formType)
 const record=records.at(-1)
 const values=record?.values??{}
 const exact=!!record&&Object.entries(contract.values).every(([key,value])=>values[key]===value)&&Object.entries(values).every(([key,value])=>!value||Object.prototype.hasOwnProperty.call(contract.values,key))
 const prior=records[0],priorValues=Object.fromEntries(Object.entries(contract.values).slice(0,2))
 const priorUnchanged=records.length===2&&!!prior&&prior.id===`cih-${contract.formType}-1`&&prior.date==='2026.09.18'&&prior.sourceEdition===`Current source${contract.sourcePageId}v${contract.sourceVersion}; MOIS2.27.21`&&prior.encounterId==='500001'&&prior.createdBy===SESSION_USER&&!prior.signed&&Object.entries(priorValues).every(([key,value])=>prior.values[key]===value)&&Object.entries(prior.values).every(([key,value])=>!value||Object.prototype.hasOwnProperty.call(priorValues,key))&&prior.history.length===1&&prior.history[0]?.action==='Save Form'
 const valid=exact&&priorUnchanged&&record.id===`cih-${contract.formType}-2`&&record.date==='2026.09.18'&&record.encounterId==='500001'&&encounterId==='500001'&&record.createdBy===SESSION_USER&&record.signed===false&&record.sourceEdition===`Current source${contract.sourcePageId}v${contract.sourceVersion}; MOIS2.27.21`&&record.history.some(h=>h.action==='Save Form')
 return {cihCurrentBirthDraftPacketSaved:valid,cihCurrentBirthDraftUnsigned:!!record&&!record.signed,cihCurrentBirthDraftUnknownBlank:contract.disabledUnknownFields.every(key=>!values[key]),cihCurrentBirthDraftRecordCount:records.length,cihCurrentBirthDraftSourcePage:contract.sourcePageId,cihCurrentBirthDraftRecordId:record?.id??''}
}
export {CURRENT_BIRTH_DRAFT_CONTRACTS}

/** Live source-owned booleans only: committed supplied facts, never raw patient answers. */
export function currentBirthDraftLiveOutcomes(chart:string,formType:string,ownerChart:string|undefined,values:Record<string,string>):ScreenReport{
 const contract=currentBirthDraftContract(chart)
 if(!contract||contract.formType!==formType)return{}
 return Object.fromEntries(Object.entries(contract.values).map(([key,given])=>['cihCurrentBirthGiven-'+key,ownerChart===chart&&values[key]===given]))
}
