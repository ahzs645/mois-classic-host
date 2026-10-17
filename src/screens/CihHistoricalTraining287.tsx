import{useEffect}from'react'
import appendix from'../data/cih-appendix-form-configs.json'
import perinatal from'../data/cih-2014-perinatal-form-configs.json'
import{CihSourceDynamicForm,type CihDynamicFormConfig}from'./cih-dynamic-form'
import{registerAreaWindow}from'./areaWindowRegistry'
import{registerCihDynamicFormChoice,registerCihDynamicSourceChoice,useCihAllSourceDynamicForms}from'../data/cih-dynamic-form-session'
import{TRAINING287_FORM,PNR288_FORM,BIRTH287_EDITION,PNR288_EDITION}from'../data/cih-historical-training287-contract'
import{BIRTH287_VALUES}from'../data/cih-historical-training287-contract'
import{historicalTrainingOutcomes,publishHistoricalTrainingSnapshot}from'../data/cih-historical-training287'
import{usePatient}from'../data/patient-context'
import{usePatientEdits,usePatientSaved,patientSavedEdits}from'../data/patient-edits'
import{useScreenReport}from'../host/screen-state'
const birth=appendix.find(c=>c.formType==='2014-baby-birth')!,pnr=perinatal.find(c=>c.formType==='2014-prenatal')!
const suppliedChoices=['a026','a030','a032','a034','a036','a038','a042','a043'];
const configs:CihDynamicFormConfig[]=[{...(birth as unknown as CihDynamicFormConfig),fields:birth.fields.map(([key,label,options])=>[key,label,suppliedChoices.includes(key)?key==='a043'?'No|Yes':BIRTH287_VALUES[key]!:options]as const),unknownDropListFields:(birth.unknownDropListFields??[]).filter(key=>!suppliedChoices.includes(key)),formType:TRAINING287_FORM,title:'Baby Birth Event — supplied2016 teaching packet',windowTitle:'Baby Birth Event',provenance:BIRTH287_EDITION+'; exact source teaching answers; expanded geometry approximate; UHNBC is a supplied label, no organization code/hierarchy inferred.',sourceEdition:BIRTH287_EDITION,creatorOnly:true},{...(pnr as unknown as CihDynamicFormConfig),formType:PNR288_FORM,title:'Prenatal Registry and Follow-up — January2014',windowTitle:'Prenatal Registry and Follow-up',provenance:PNR288_EDITION+'; original source status/approval blanks retained; expanded geometry approximate.',sourceEdition:PNR288_EDITION,creatorOnly:true,commitSignature:true,signReasons:['Completed'],reasonContinueLabel:'Continue'}]
for(const config of configs){const id='cih-'+config.formType;registerCihDynamicFormChoice(id,id+'-form',config.formType,config.title);registerCihDynamicSourceChoice(id,config.title,'Archived source-specific training',config.provenance);registerAreaWindow(id+'-form',props=><CihSourceDynamicForm {...props} config={config}/>)}
export function CihHistoricalTraining287Bridge(){const p=usePatient(),[forms]=useCihAllSourceDynamicForms(p.chart);usePatientEdits(p.chart);usePatientSaved(p.chart);useEffect(()=>publishHistoricalTrainingSnapshot(p.chart,forms),[p.chart,forms]);useScreenReport(historicalTrainingOutcomes(p.chart,forms,patientSavedEdits(p.chart)));return null}
