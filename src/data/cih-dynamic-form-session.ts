import{historicalTrainingSeeds}from'./cih-historical-training287'
import {pnrSourceSeeds} from './cih-pnr-source'
import {prenatalSourceSeeds} from './cih-prenatal-source'
import {historicalClinicalSeedForms} from './cihHistoricalClinicalContrasts'
import { useSessionState } from '../host/screen-windows'
export type CihHearingForm={sourceHeader?:{modifiedAt:string;modifiedBy:string;provider:string;encounterDate:string;encounterTime:string;encounterCode:string;attendingLocation:string;appointmentNote:string};id:string;date?:string;createdBy?:string;sourceEdition?:string;sourceProvidedLocation?:{id:string;name:string;healthAuthority:string;hsda:string;branch:string;productionCode:string;provenance:string};formType:string;encounterId:string;values:Record<string,string>;signed:boolean;history:{action:'Save Form'|'Sign Form'|'Unsign Form';reasonPresent:boolean;reason?:string}[]}
export function useCihAllSourceDynamicForms(chart:string){return useSessionState<CihHearingForm[]>(`cih-source-dynamic-forms:${chart}`,[...historicalClinicalSeedForms(chart),...prenatalSourceSeeds(chart),...pnrSourceSeeds(chart),...historicalTrainingSeeds(chart)])}
export function useCihSourceDynamicForms(chart:string,formType:string):[CihHearingForm[],(next:CihHearingForm[]|((prev:CihHearingForm[])=>CihHearingForm[]))=>void]{
 const [all,setAll]=useCihAllSourceDynamicForms(chart)
 return [all.filter(f=>f.formType===formType),next=>setAll(prev=>{const forms=prev.filter(f=>f.formType===formType);const updated=typeof next==='function'?next(forms):next;return [...prev.filter(f=>f.formType!==formType),...updated]})]
}
export const useCihHearingForms=(chart:string)=>useCihSourceDynamicForms(chart,'hearing')
export const cihDynamicFormChoices=new Map<string,string>([['1800','cih-hearing-form']])
export const cihDynamicFormTypes=new Map<string,{title:string;window:string;group?:string}>([['hearing',{title:'Hearing',window:'cih-hearing-form'}]])
export function registerCihDynamicFormChoice(catalogWindowId:string,areaWindowId:string,formType:string,title:string,group?:string){cihDynamicFormChoices.set(catalogWindowId,areaWindowId);cihDynamicFormTypes.set(formType,{title,window:areaWindowId,...(group?{group}:{})})}

/** Source editions absent from the newer captured catalog keep their own rows/IDs. */
export const cihDynamicSourceChoices=new Map<string,{windowId:string;title:string;group:string;description:string}>()
export function registerCihDynamicSourceChoice(windowId:string,title:string,group:string,description:string){cihDynamicSourceChoices.set(windowId,{windowId,title,group,description})}
