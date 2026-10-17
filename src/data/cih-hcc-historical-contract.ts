/** Screenshot-scoped historical training replica. No approved builder or NMO contract. */
export const HCC_HISTORICAL_FIXTURE = 'cih-hcc-historical-page1'
export const HCC_HISTORICAL_CHART = '900310'
export const HCC_HISTORICAL_PRESET = 'cih-hcc-historical-110-page1'
export const HCC_HISTORICAL_TITLE = 'INITIAL CLIENT ASSESSMENT FOR HOME BASED SERVICES'
export const HCC_HISTORICAL_FORM = {presetKey:HCC_HISTORICAL_PRESET,type:'ATTACHMENT',name:HCC_HISTORICAL_TITLE,version:'1.1.0'}
export const HCC_HISTORICAL_SELECTOR_ROWS: {presetKey?:string;type:string;name:string;version:string}[] = [HCC_HISTORICAL_FORM,{type:'ATTACHMENT',name:'MENTAL HEALTH AND SUBSTANCE USE NEW CLIENT FORM',version:'1.1.0'},{type:'ATTACHMENT',name:'MSE - ABC STAMP LICK ER',version:'1.1.0'},...['6 - ITEM KADS','60 SECOND TOOL','ASTHMA','CGI SCALE','CHF','CONFIDENTIAL NOTIFICATION OF STI','COPD','COVID TRANSMISSION RISK ASMMT','COVID-19 SCREENING','CRAFFT','CYMH SCREENING QUESTIONS','DIABETES','HEPC','HTN','MHA','MRC BREATHLESSNESS SCALE'].map(name=>({type:'ENCOUNTER FORMS',name,version:''}))]

export interface HistoricalHccDraft {chart:string;encounter:string;formId:string;sourcePage:'24814655';sourcePageVersion:'26';formVersion:'1.1.0';approval:'unapproved-training-only';createdBy:string;dateCreated:string}
export function historicalHccDraft(chart:string,encounter:string,formId:string,createdBy:string,dateCreated:string):HistoricalHccDraft|null {
 const date=dateCreated.replaceAll('.','-'),time=Date.parse(date+'T00:00:00Z')
 if(chart!==HCC_HISTORICAL_CHART||!encounter||!formId||!createdBy.trim()||!/^\d{4}-\d{2}-\d{2}$/.test(date)||!Number.isFinite(time)||new Date(time).toISOString().slice(0,10)!==date)return null
 return {chart,encounter,formId,sourcePage:'24814655',sourcePageVersion:'26',formVersion:'1.1.0',approval:'unapproved-training-only',createdBy:createdBy.trim(),dateCreated:date}
}
export function historicalHccOutcomes(chart:string,encounter:string,state:{rows:{presetKey?:string;formId?:string}[];values:Record<string,Record<string,unknown>>;states:Record<string,string>}) {
 if(chart!==HCC_HISTORICAL_CHART)return {cihHistoricalHccDraftSaved:false,cihHistoricalHccRetainedId:'',cihHistoricalHccFormVersion:'',cihHistoricalHccSourcePageVersion:'',cihHistoricalHccUnapproved:false,cihHistoricalHccClinicalAssessmentPerformed:false,cihHistoricalHccNmoSubmitted:false}
 const rows=state.rows.filter(row=>row.presetKey===HCC_HISTORICAL_PRESET&&!!row.formId&&state.states[row.formId]==='DRAFT')
 const row=rows[0],data=state.values[row?.formId??'']??{}
 const canonical=historicalHccDraft(chart,encounter,row?.formId??'',typeof data.createdBy==='string'?data.createdBy:'',typeof data.dateCreated==='string'?data.dateCreated:'')
 const saved=!!canonical&&JSON.stringify(Object.keys(data).sort())===JSON.stringify(Object.keys(canonical).sort())&&Object.entries(canonical).every(([key,value])=>data[key]===value)&&rows.length===1
 return {cihHistoricalHccDraftSaved:saved&&data.createdBy==='TRAINING CLINICIAN'&&data.dateCreated==='2026-09-18',cihHistoricalHccRetainedId:saved?row!.formId!:'',cihHistoricalHccFormVersion:saved?'1.1.0':'',cihHistoricalHccSourcePageVersion:saved?'26':'',cihHistoricalHccUnapproved:true,cihHistoricalHccClinicalAssessmentPerformed:false,cihHistoricalHccNmoSubmitted:false}
}
