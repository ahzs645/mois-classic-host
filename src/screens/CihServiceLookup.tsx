import {isCihCovidSource} from '../data/cih-covid-service'
import {care52ConditionChoices} from '../data/cih-careplan52-source'
import {olderCovidChoices} from '../data/cih-covid2020-older-source'
import {covid2020ServiceChoices} from '../data/cih-covid2020-nursing-source'
import {cheat265ResidualChoices} from '../data/cih-cheatsites265-residual-source'
import {cheat265FinalChoices} from '../data/cih-cheatsites265-final-source'
import {isNhvc119} from '../data/cih-nhvc119-source'
import {postpartumDocServiceChoices,isPostpartumDocumentation} from '../data/cih-postpartum-documentation'
import {cheat265ReferralServiceChoices} from '../data/cih-cheatsites265-referral-source'
import {maternity257ServiceChoices,isMaternity257} from '../data/cih-maternity257-source'
import {isProgramme251,programme251HfcServiceChoices} from '../data/cih-programme251-source'
import {root40HhmOrderChoices} from '../data/cih-root40-ccm-complements'
import {root40OldServiceChoices} from '../data/cih-root40-handoff-source'
import {topsServiceChoices} from '../data/cih-tops-source'
import {nhvcSopServiceChoices,isNhvcSopSource} from '../data/cih-nhvc-sop-source'
import {wellnessServiceChoices} from '../data/cih-wellness-source'
import {postCovidServiceChoices,isPostCovidSource} from '../data/cih-postcovid-source'
import {NHVC_ASSESSMENT_ORDER_CHOICES} from '../data/cih-nhvc-assessment-orders-contract'
import {nhvcAssessmentCase,NHVC_ASSESSMENT_PROVIDER} from '../data/cih-nhvc-assessment-contract'
import {CIH_CCM_SERVICE_PROVIDERS,CIH_CCM_SERVICE_STOPS} from '../data/cih-ccm-service-source'
import {isOatSource,OAT_DIRECTORY,OAT_CAPTURED_HEALTH_ISSUE} from '../data/cih-oat-source'
import {cihProgrammeServiceChoices} from '../data/cih-programme-source'
import {isCihCcmSource,CIH_CCM_HEALTH_ISSUES} from '../data/cih-ccm-source'
import {cihCoreServiceIssueChoices} from '../data/cih-core-compositions'
import {isCihFallsSource} from '../data/cih-source-measure-panels'
import {usePatient} from '../data/patient-context'
import { useState } from 'react'
import { PBButton, PBDataWindow, PBInput, PBSelect, PBCheckbox, PBBand } from '../pb'
import { ModalWindow } from './dialogKit'
import { useScreenReport } from '../host/screen-state'
import { cihServiceEpisodes, cihServiceEvents, cihServiceProviders, cihServiceMemberships, cihServiceIssues, cihServiceStops } from '../data/cihServiceCatalog'
export type CihServiceLookupKind = 'episode' | 'event' | 'mrp' | 'memberOf' | 'issue' | 'stopReason'
export function CihServiceLookup({kind,onSelect,onClose,orderRequest=false}:{kind:CihServiceLookupKind;orderRequest?:boolean;onSelect:(row:{code:string;description:string})=>void;onClose:()=>void}) {
 const [query,setQuery]=useState(''), [cur,setCur]=useState(0)
 const patient=usePatient()
 const base={episode:cihServiceEpisodes,event:cihServiceEvents,mrp:cihServiceProviders,memberOf:cihServiceMemberships,issue:cihServiceIssues,stopReason:cihServiceStops}[kind]
 const oatRows=isOatSource(patient.chart)?kind==='issue'?[OAT_CAPTURED_HEALTH_ISSUE]:kind==='mrp'||kind==='memberOf'?OAT_DIRECTORY.map(r=>({code:r.name,description:r.name})):undefined:undefined
 const ccmRows=isCihCcmSource(patient.chart)?kind==='mrp'?[...base,...CIH_CCM_SERVICE_PROVIDERS]:kind==='stopReason'?[...base,...CIH_CCM_SERVICE_STOPS]:kind==='issue'?CIH_CCM_HEALTH_ISSUES:undefined:undefined
 const nhvc=nhvcAssessmentCase(patient.chart),nhvcRows=nhvc?orderRequest&&kind==='episode'?[...NHVC_ASSESSMENT_ORDER_CHOICES,...base]:kind==='mrp'?[{code:NHVC_ASSESSMENT_PROVIDER,description:NHVC_ASSESSMENT_PROVIDER}]:kind==='issue'?[{code:'',description:nhvc.kind==='interrai'?'ASSESSMENT OF HEALTH AND SOCIAL NEEDS':'PROVIDED RESOURCE NAVIGATION CONCERN'}]:undefined:undefined
 const programme251Rows=isProgramme251(patient.chart)&&kind==='mrp'?[{code:'TRAINING CLINICIAN',description:'TRAINING CLINICIAN'}]:undefined
 const sourceRows=care52ConditionChoices(patient.chart,kind)??olderCovidChoices(patient.chart,kind)??covid2020ServiceChoices(patient.chart,kind)??cheat265ResidualChoices(patient.chart,kind,orderRequest)??cheat265FinalChoices(patient.chart,kind,orderRequest)??(isNhvc119(patient.chart)&&kind==='episode'&&orderRequest?[{code:'HCC53',description:'CONSULTATION'}]:undefined)??postpartumDocServiceChoices(patient.chart,kind)??cheat265ReferralServiceChoices(patient.chart,kind,orderRequest)??maternity257ServiceChoices(patient.chart,kind,orderRequest)??programme251HfcServiceChoices(patient.chart,kind,orderRequest)??programme251Rows??(kind==='episode'?root40HhmOrderChoices(patient.chart,orderRequest):undefined)??root40OldServiceChoices(patient.chart,kind)??topsServiceChoices(patient.chart,kind)??nhvcSopServiceChoices(patient.chart,kind,orderRequest)??wellnessServiceChoices(patient.chart,kind)??postCovidServiceChoices(patient.chart,kind)??nhvcRows??oatRows??cihProgrammeServiceChoices(patient.chart,kind)??ccmRows??(isCihCcmSource(patient.chart)&&kind==='issue'?CIH_CCM_HEALTH_ISSUES:kind==='issue'&&cihCoreServiceIssueChoices(patient.chart).length?cihCoreServiceIssueChoices(patient.chart):isCihFallsSource(patient.chart)&&(kind==='episode'||kind==='event')?[{code:'PC18',description:'SIREN FALLS'},...base]:base)
 const rows=sourceRows.filter(r=>`${r.code} ${r.description}`.toUpperCase().includes(query.toUpperCase())), selected=rows[cur]
 const service=kind==='episode'||kind==='event'
 const covid2020=patient.chart==='900171'&&isCihCovidSource(patient.chart)&&service
 useScreenReport({dialog:'cih-native-service-lookup'})
 const pick=()=>{if(selected){onSelect(selected);onClose()}}
 return <ModalWindow id="cih-native-service-lookup" title="Advanced Lookup Service" onClose={onClose} windowClassName={covid2020?"covid2020-service-lookup":undefined} windowStyle={{width:covid2020?888:885,height:covid2020?697:660}}>
  {covid2020&&<style>{'.covid2020-service-lookup .pb-band{height:26px;margin:6px 8px 0;border:1px solid #888;padding-right:0}.covid2020-service-lookup .pb-dw__table>thead>tr>th{height:19px}'}</style>}<PBBand right={covid2020?<span style={{background:'#ffff00',padding:'0 7px',width:141,flex:'none',fontWeight:400,height:25,lineHeight:'25px'}} data-tutorial-id='host.mois.field.covid2020-service-row-count'>Row Count = {rows.length}</span>:undefined}>{service?'Master Service Code List':kind==='issue'?'Health Issues':kind==='mrp'?'Providers':kind==='memberOf'?'Organizations':'Stop Reasons'}</PBBand>
  <div className="pb-row" style={{padding:covid2020?'2px 4px':8,gap:covid2020?2:8,...(covid2020?{background:'#92ca45',border:'1px solid #888'}:{})}}><span>Search For:</span><PBInput w={covid2020?'100%':320} value={query} data-tutorial-id="host.mois.field.cih-native-service-search" onChange={e=>{setQuery(e.target.value);setCur(0)}}/>{covid2020&&<PBButton disabled title='Search options are not demonstrated in the supplied capture.' style={{minWidth:18,width:18}}>…</PBButton>}{service&&!covid2020&&<><span>Source:</span><PBSelect options={nhvc&&orderRequest?['NH.SERVICE','Provided case — uncoded']:['NH.SERVICE']} value={nhvc&&orderRequest&&selected&&!selected.code?'Provided case — uncoded':'NH.SERVICE'} w={140}/></>}</div>
  <PBDataWindow style={{flex:'1 1 auto',margin:'0 8px',background:'#fff',...(covid2020?{['--pb-dw-row-h' as string]:'18px',['--pb-dw-gutter-width' as string]:'15px'}:{})}} rows={rows} current={cur} onCurrentChange={setCur} onActivate={pick} rowTutorialId={r=>`host.mois.row.cih-native-service-code-${(r.code||(isPostpartumDocumentation(patient.chart)||isMaternity257(patient.chart)||isNhvcSopSource(patient.chart)||nhvc&&orderRequest||isPostCovidSource(patient.chart)?r.description:'')).toLowerCase().replace(/[^a-z0-9]+/g,'-')}`} columns={[{key:'code',header:'Code',width:covid2020?92:130},{key:'description',header:'Description',...(covid2020?{width:432}:{})},...(service?[{key:'msp',header:'MSP',width:covid2020?74:70},{key:'wcb',header:'WCB',width:covid2020?74:70},{key:'private',header:'Private',width:covid2020?74:70},{key:'system',header:'Code System',width:covid2020?106:100,render:(row:{code:string;description?:string})=>isNhvcSopSource(patient.chart)&&orderRequest&&(!row.code||row.code==='V018')?'':isMaternity257(patient.chart)&&orderRequest?(['PREGNANCY','POSTPARTUM CARE','NEWBORN CARE SERVICE'].includes(row.description??'')?'SNOMED-CT':'NHA Custom'):nhvc&&orderRequest&&!row.code?'':'NH.SERVICE'}]:[])]}/>
  {covid2020&&<div style={{height:116,margin:"0 8px",border:"1px solid #888",background:"white"}}>This is the master service code selection list</div>}
  <div className="pb-row" style={{justifyContent:'center',padding:8,gap:8,...(covid2020?{position:'relative' as const}:{})}}>{covid2020&&<><PBButton disabled style={{position:'absolute',left:8,width:78}} title='Paging is not demonstrated in the supplied capture.'>Home</PBButton><PBButton disabled style={{position:'absolute',left:86,width:78}} title='Paging is not demonstrated in the supplied capture.'>PgUp</PBButton></>}<PBButton command="cih-native-service-lookup-ok" disabled={!selected} onClick={pick}>Ok</PBButton><PBButton command="cih-native-service-lookup-cancel" onClick={onClose}>Cancel</PBButton>{covid2020&&<><PBButton disabled style={{position:'absolute',right:86,width:78}} title="Paging is not demonstrated in the supplied capture.">PgDwn</PBButton><PBButton disabled style={{position:'absolute',right:8,width:78}} title="Paging is not demonstrated in the supplied capture.">End</PBButton></>}</div>
  {covid2020&&<div className="pb-row" style={{padding:"0 16px 8px",gap:8}}><span>Source:</span><PBSelect options={["NH.SERVICE"]} value="NH.SERVICE" w={190}/><PBCheckbox label="Save on Close" checked={false} disabled tutorialId="host.mois.field.covid2020-service-save-on-close"/></div>}
 </ModalWindow>
}
