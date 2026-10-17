import {isCovid2020SourceProfile} from '../data/cih-sti-covid-source'
import {COVID70476114_TEMPLATE_NAME} from '../data/cih-covid70476114-contract'
import {olderCovidF4} from '../data/cih-covid2020-older-source'
import {nhvsuc132F4} from '../data/cih-nhvsuc132-source'
import {postpartumDocTemplate} from '../data/cih-postpartum-documentation'
import {ctaFinalF4Templates} from '../data/cih-cta-final-source'
import {programme251YstarF4Templates} from '../data/cih-programme251-source-snippets'
import {programme251HfcF4Templates} from '../data/cih-programme251-source'
import {billing252F4Template} from '../data/cih-billing252-source'
import {tb2017SideEffectTemplate} from '../data/cih-tb2017-side-effects'
import {root40GivenF4} from '../data/cih-root40-handoff-source'
import {nhvcSopF4Template} from '../data/cih-nhvc-sop-source'
import {wellnessF4Template} from '../data/cih-wellness-f4'
import {mhsu2017UpperTemplate} from '../data/cih-mhsu-2017-captured-encounter'
import {prenatalDraftF4Template} from '../data/cih-prenatal-draft-f4'
import {cihCcmNoteTemplate,cihCtbF4Templates} from '../data/cih-ccm-source'
import {cihStiCovidNoteTemplate} from '../data/cih-sti-covid-source'
import {useState} from 'react';
import {usePatient} from '../data/patient-context';
import {CIH_MHSU_SOURCE_CHART,CIH_MHSU_TEMPLATE_TEXT} from '../data/cih-additional-source-followups';
import { PBBand,PBButton,PBDataWindow,PBInput } from '../pb'
import { ModalWindow } from './dialogKit'
/** Exact blank headings shown in source18284722 dynamic4/dynamic5 captures. */
export const CIH_FOCUS_AREAS=['Growth','Development','Nutrition','Physiological','Psychosocial','General Health','Breastfeeding','Behavior','Support','Lifestyle','Injury Prevention'] as const
export const cihFocusAreasText=CIH_FOCUS_AREAS.map(heading=>`${heading}:\n`).join('\n')
export const cihHasFocusAreas=(text:string)=>CIH_FOCUS_AREAS.every(heading=>text.includes(`${heading}:`))
export function CihFocusAreasPrompt({onSelect,onClose,sourceTemplate}:{onSelect:(text:string)=>void;onClose:()=>void;sourceTemplate?:{name:string;text:string}}){
 const [search,setSearch]=useState('');
 const [authorSearch,setAuthorSearch]=useState(''),[descriptionSearch,setDescriptionSearch]=useState('');
 const covid2020=isCovid2020SourceProfile(usePatient().chart);
 const [current,setCurrent]=useState(0);
 const sideEffects=tb2017SideEffectTemplate(usePatient().chart);
 const draft=postpartumDocTemplate(usePatient().chart)??prenatalDraftF4Template(usePatient().chart);
 const historical=mhsu2017UpperTemplate(usePatient().chart);
 const wellness=wellnessF4Template(usePatient().chart);
 const sop=nhvcSopF4Template(usePatient().chart);const older=olderCovidF4(usePatient().chart);
 const billingF4=billing252F4Template(usePatient().chart);
 const source=sourceTemplate??nhvsuc132F4(usePatient().chart)??billingF4??sideEffects??root40GivenF4(usePatient().chart)??sop??draft??cihStiCovidNoteTemplate(usePatient().chart)??cihCcmNoteTemplate(usePatient().chart)??historical??wellness
 const mhsu=usePatient().chart===CIH_MHSU_SOURCE_CHART;
 const ctb=!sourceTemplate?cihCtbF4Templates(usePatient().chart):null;
 const hfc=!sourceTemplate?programme251HfcF4Templates(usePatient().chart):null;
 const ystar=!sourceTemplate?programme251YstarF4Templates(usePatient().chart):null;
 const ctaFinalRows=ctaFinalF4Templates(usePatient().chart);
 const ctaFinal=!sourceTemplate?ctaFinalRows:null;
 const templates=older??ctaFinal??ystar??hfc??ctb??(source?[source]:null);
 const matches=templates?.filter(row=>(!search||row.name.toUpperCase().includes(search.toUpperCase()))&&(!covid2020||((!authorSearch||'SOURCE TEMPLATE'.includes(authorSearch.toUpperCase()))&&(!descriptionSearch||COVID70476114_TEMPLATE_NAME.includes(descriptionSearch.toUpperCase())))));
 const selected=matches?.[Math.min(current,Math.max(0,matches.length-1))];
 const fallback={author:'SOURCE TEMPLATE',name:mhsu?'MHSU ASSESSMENT':'DYNAMIC FORMS FOCUS AREAS',description:mhsu?'MENTAL HEALTH SUBSTANCE USE ASSESSMENT TEMPLATE':'FOCUS AREA TEMPLATE'};
 const description=covid2020?COVID70476114_TEMPLATE_NAME:ctaFinal?'SOURCE TITLE / PARTIAL CAPTURE — CLINICAL ANSWERS UNPROVIDED; INCOMPLETE DRAFT':ystar?ystar[0].description:sideEffects?'LIST TO DOCUMENT TB MEDICATION SIDE EFFECTS':hfc||ctb||sourceTemplate?'SOURCE TITLE ONLY — CLINICAL ANSWERS UNPROVIDED; INCOMPLETE DRAFT':sop?'SOURCE TITLE ONLY — CLINICAL BODY NOT SUPPLIED; INCOMPLETE DRAFT':wellness?'SOURCE TITLE ONLY — APPROVED CLINICAL BODY NOT SUPPLIED; INCOMPLETE DRAFT':historical?'MENTAL HEALTH & SUBSTANCE USE ASSESSMENT TEMPLATE':draft?'DRAFT — WAITING ON APPROVAL':'FOCUS AREA TEMPLATE';
 const rows=matches?matches.map(row=>({author:'SOURCE TEMPLATE',name:row.name,description})):mhsu&&search&&!'MHSU ASSESSMENT'.includes(search.toUpperCase())?[]:[fallback];
 return <ModalWindow id="cih-focus-areas" title="Text Lookup Service" onClose={onClose} windowClassName={covid2020?"covid2020-focus-lookup":undefined} windowStyle={covid2020?{width:842,height:584}:{width:840,height:580}}>{covid2020&&<style>{'.covid2020-focus-lookup .pb-band{height:22px;min-height:22px;margin:5px 11px 0 10px;border:1px solid #888}'}</style>}<PBBand>Text and Label List</PBBand>{covid2020&&<div className="pb-row" style={{padding:"2px 18px",gap:1,margin:"0 11px"}}><PBInput aria-label="Author filter" w={102} value={authorSearch} data-tutorial-id="host.mois.field.covid70476114-author-filter" onChange={e=>{setAuthorSearch(e.target.value);setCurrent(0)}}/><PBInput aria-label="Name filter" w={274} value={search} data-tutorial-id="host.mois.field.cih-sti-covid-template-search" onChange={e=>{setSearch(e.target.value);setCurrent(0)}}/><PBInput aria-label="Description filter" w="100%" value={descriptionSearch} data-tutorial-id="host.mois.field.covid70476114-description-filter" onChange={e=>{setDescriptionSearch(e.target.value);setCurrent(0)}}/></div>}{!covid2020&&(mhsu||source||hfc||ystar||older)&&<PBInput data-tutorial-id={older?'host.mois.field.covid2020-older-template-search':ystar?'host.mois.field.ystar251-soap-template-search':hfc?'host.mois.field.hfc251-template-search':sideEffects?'host.mois.field.cih-tb2017-side-effects-template-search':sourceTemplate?'host.mois.field.root40-hhm-referral-search':sop?'host.mois.field.nhvc-sop-template-search':wellness?'host.mois.field.wellness-template-search':historical?'host.mois.field.cih-mhsu2017-template-search':draft?'host.mois.field.cih-perinatal-draft-template-search':source?'host.mois.field.cih-sti-covid-template-search':'host.mois.field.cih-mhsu-template-search'} value={search} onChange={e=>{setSearch(e.target.value);setCurrent(0)}} placeholder="Name"/>}<PBDataWindow style={{flex:1,background:'#fff',...(covid2020?{margin:'0 11px'}:{})}} rows={rows} current={Math.min(current,Math.max(0,rows.length-1))} onCurrentChange={setCurrent} rowTutorialId={(_,index)=>'host.mois.row.cih-focus-areas-template'+(index?'-'+index:'')} columns={[{key:'author',header:'Author',width:covid2020?102:130},{key:'name',header:'Name',width:covid2020?274:290},{key:'description',header:'Description'}]}/><div className="pb-row" style={{padding:covid2020?'12px 14px 20px 0':8,justifyContent:'center',gap:covid2020?12:8,position:'relative',...(covid2020?{height:54,flex:'none'}:{})}}>{covid2020&&<PBButton command="covid70476114-template-print" disabled title="The captured Print control is shown; its output is not supplied." style={{position:'absolute',left:11,width:75,height:22}}>Print</PBButton>}<PBButton command="cih-focus-areas-select" style={covid2020?{width:75,height:22,minWidth:0}:undefined} disabled={!!templates&&!selected} onClick={()=>{onSelect(selected?.text??(mhsu?CIH_MHSU_TEMPLATE_TEXT:cihFocusAreasText));onClose()}}>Select</PBButton><PBButton command="cih-focus-areas-cancel" style={covid2020?{width:75,height:22,minWidth:0}:undefined} onClick={onClose}>Cancel</PBButton></div></ModalWindow>
}
