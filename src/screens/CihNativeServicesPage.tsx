import {isProgramme251Lsw} from '../data/cih-programme251-vhf-service-source'
import {root40CcmComplementOutcomes} from '../data/cih-root40-ccm-complements'
import {root40CcmKind,root40PassiveEventOnly,root40CcmOutcomes} from '../data/cih-root40-handoff-source'
import {isTopsSource} from '../data/cih-tops-source'
import {nhvcSopOutcomes} from '../data/cih-nhvc-sop-source'
import {isWellnessSource} from '../data/cih-wellness-source'
import {isPostCovidSource} from '../data/cih-postcovid-source'
import {cihCcmSupportConsentOutcomes} from '../data/cih-ccm-support-consent-source'
import {nhvcAssessmentOutcomes} from '../data/cih-nhvc-assessment-source'
import {cihCcmSiblingServiceOutcomes} from '../data/cih-ccm-service-source'
import {oatCompositionOutcomes} from '../data/cih-oat-compositions'
import {isOatSource,oatSourceOutcomes} from '../data/cih-oat-source'
import {cihProgrammeProfile} from '../data/cih-programme-source'
import {isCihCovidSource,cihCovidServiceOutcomes} from '../data/cih-covid-service'
import {cihCcmOutcomes} from '../data/cih-ccm-source'
import {cihRcdSource} from '../data/cih-rcd-source'
import {isCihStiSource,cihStiServiceOutcomes} from '../data/cih-sti-services'
import {cihCoreServiceOutcomes} from '../data/cih-core-compositions'
import {cihBpmhServiceSnapshot} from '../data/cih-bpmh-source'
import {cihFallsServiceOutcomes} from '../data/cih-falls-services'
import { useState } from 'react'
import { useChartExport, useChartRecords } from '../data/chart-records'
import type { MoisRecord } from '../data/charts'
import { usePatient } from '../data/patient-context'
import { useScreenReport } from '../host/screen-state'
import { PBBand, PBButton, PBDataWindow, PBPatientBannerBlue, PBInput, PBSelect } from '../pb'
import { ModalWindow } from './dialogKit'
import { ServiceEventDialog, type ServiceEventRecord, type ServiceEventVisit, type LinkedOrderRow } from './ServiceEventDialog'
import { cihGroupSaved, saveCihDemographics, useCihRows, writeCihRows } from './cih-demographics-session'
const parse=<T,>(text:string|undefined,fallback:T):T=>{try{return JSON.parse(text??'') as T}catch{return fallback}}
/** 70471976 current documented service lifecycle. Baseline exported events are
 * retained; edits create local saved records with an actual encounter link. */
export function CihNativeServicesPage({encounter,visit}:{encounter:string;visit:ServiceEventVisit}) {
 const patient=usePatient(), exportData=useChartExport(), exportedEpisodes=useChartRecords('chart_service'), exportedEvents=useChartRecords('service_event')
 const episodes=useCihRows(patient.chart,'chart_service',exportedEpisodes), events=useCihRows(patient.chart,'service_event',exportedEvents)
 const [cur,setCur]=useState(0),[episodeCur,setEpisodeCur]=useState(0),[picker,setPicker]=useState(false)
 const [editor,setEditor]=useState<{key:number;id?:string;episodeId?:string;record:ServiceEventRecord;orders:LinkedOrderRow[]}|null>(null)
 const shown=events.filter(r=>(r.id_encounter??r.id_object)===encounter), current=shown[cur]
 const sourceCovid=patient.chart==='900171'&&isCihCovidSource(patient.chart)
 const listShown=sourceCovid?shown.filter(row=>row.str_phase!=='One Time'):shown
 const oneTimeShown=sourceCovid?shown.filter(row=>row.str_phase==='One Time'):[]
 const active=episodes, selected=active[episodeCur]
 /* an exported event's health issues are its tdt_service_event_diag rows; a locally saved one carries its own */
 const exportIssues=(event:MoisRecord)=>(exportData?.service_event_diag??[]).filter(d=>d.id_service_event===event.id_service_event).map(d=>({issue:d.str_diag_code_term??'',certainty:d.str_certainty??''}))
 const record=(event:MoisRecord):ServiceEventRecord=>{
  const episode=episodes.find(r=>r.id_chart_service===event.id_chart_service)
  return {start:episode?.dtm_start??event.dtm_start??'',stop:episode?.dtm_end??'',episode:episode?.str_service_code_term??'',episodeCode:episode?.cih_episode_code??'',mrp:episode?.str_service_mrp??event.str_service_mrp??'',memberOf:episode?.str_member_of??'',note:episode?.str_note??'',stopNote:episode?.str_stop_note??'',stopReason:episode?.str_stop_code_term??'',phase:event.str_phase??event.str_service_phase??'',event:event.str_service_code_term??'',eventCode:event.cih_event_code??'',issues:event.cih_health_issues===undefined?exportIssues(event):parse(event.cih_health_issues,[])}
 }
 const open=(phase:string)=>{
  if(isProgramme251Lsw(patient.chart)&&phase!=='Follow Up')return
  if(cihProgrammeProfile(patient.chart)?.kind==='palliative')return
  if(['Follow Up','Discharge'].includes(phase)&&(!selected||!!selected.dtm_end))return
  const existing=['Follow Up','Discharge'].includes(phase)?selected:undefined
  const empty:ServiceEventRecord={start:existing?.dtm_start??'2026.09.18',stop:'',episode:existing?.str_service_code_term??'',episodeCode:existing?.cih_episode_code??'',mrp:existing?.str_service_mrp??'',memberOf:existing?.str_member_of??'',note:existing?.str_note??'',stopReason:'',phase,event:'',eventCode:'',issues:[]}
  const prior=(isWellnessSource(patient.chart)||isPostCovidSource(patient.chart)||isOatSource(patient.chart)||isCihStiSource(patient.chart)||!!cihProgrammeProfile(patient.chart)||cihRcdSource.get()[patient.chart]?.role==='coordinator')&&(phase==='Follow Up'||(isWellnessSource(patient.chart)||isPostCovidSource(patient.chart))&&phase==='Discharge')&&existing?events.find(e=>e.id_chart_service===existing.id_chart_service&&e.str_phase!=='Discharge'):undefined
  if(prior){const previous=record(prior);empty.event=previous.event;empty.eventCode=previous.eventCode;empty.issues=isWellnessSource(patient.chart)&&phase==='Discharge'?[]:structuredClone(previous.issues)}
  setEditor({key:Date.now(),episodeId:existing?.id_chart_service,record:empty,orders:prior&&(isWellnessSource(patient.chart)||isPostCovidSource(patient.chart)||!!cihProgrammeProfile(patient.chart)||cihRcdSource.get()[patient.chart]?.role==='coordinator')?parse(prior.cih_linked_orders,[]):[]});setPicker(false)
 }
 const save=(r:ServiceEventRecord,orders:LinkedOrderRow[],duplicate=false)=>{
  const episodeId=editor?.episodeId??`cih-native-episode-${episodes.length+1}`, eventId=editor?.id??`cih-native-event-${events.length+1}`
  const episode:MoisRecord={...(episodes.find(x=>x.id_chart_service===episodeId)??{}),id_chart_service:episodeId,dtm_start:r.start,dtm_end:r.stop,str_service_code_term:r.episode,cih_episode_code:r.episodeCode??'',str_service_mrp:r.mrp,str_member_of:r.memberOf,str_note:r.note??'',str_stop_note:r.stopNote??'',str_stop_code_term:r.stopReason,str_include_demo:'Y',cih_source:'NH.SERVICE'}
  const event:MoisRecord={id_service_event:eventId,...(root40PassiveEventOnly(patient.chart,r)?{}:{id_chart_service:episodeId}),id_encounter:encounter,id_object:encounter,str_object:'tdt_encounter',dtm_start:visit.date,str_service_code_term:r.event,cih_event_code:r.eventCode??'',str_phase:r.phase,str_service_phase:r.phase,cih_health_issues:JSON.stringify(r.issues),cih_linked_orders:JSON.stringify(orders),cih_source:'NH.SERVICE',...(root40CcmKind(patient.chart)?{str_service_mrp:r.mrp,cih_source_page:'70456564',cih_source_edition:'2020-2021'}:isTopsSource(patient.chart)?{cih_source_page:'44275457'}:{})}
  if(!root40PassiveEventOnly(patient.chart,r))writeCihRows(patient.chart,'chart_service',[episode,...episodes.filter(x=>x.id_chart_service!==episodeId)],exportedEpisodes)
  writeCihRows(patient.chart,'service_event',[event,...events.filter(x=>x.id_service_event!==eventId)],exportedEvents)
  saveCihDemographics(patient.chart);setCur(0)
  if(duplicate)setEditor({key:Date.now(),episodeId,record:{...r,phase:r.phase==='Initial'?'Follow Up':r.phase,event:'',eventCode:'',issues:[]},orders:[]})
 }
 const local=shown.filter(r=>r.id_service_event?.startsWith('cih-native-event-'))
 const dentalEvents=local.filter(event=>episodes.some(ep=>ep.id_chart_service===event.id_chart_service&&['PH09','PH10'].includes(ep.cih_episode_code??'')))
 const dentalCodes=dentalEvents.map(event=>event.cih_event_code??'')
 const dentalActivity=(codes:string[])=>dentalCodes.some(code=>codes.includes(code))
 const dentalFlags={cihDentalKindergartenSaved:dentalActivity(['ACT74']),cihDentalQuestionnaireSaved:dentalActivity(['ACT169','ACT168']),cihDentalScreenSaved:dentalActivity(['ACT73','ACT159','ACT167']),cihDentalFvSaved:dentalActivity(['ACT85','ACT86','ACT87','ACT88','ACT158','ACT160']),cihDentalSdfSaved:dentalActivity(['ACT161','ACT162','ACT166']),cihDentalCombinedSaved:dentalActivity(['ACT85','ACT86','ACT87','ACT88'])&&dentalActivity(['ACT161','ACT162','ACT166']),cihDentalRiskSaved:dentalEvents.some(event=>parse<{code?:string}[]>(event.cih_health_issues,[]).some(issue=>issue.code==='609402003'))}
 useScreenReport({...root40CcmComplementOutcomes(patient.chart),...root40CcmOutcomes(patient.chart),...nhvcSopOutcomes(patient.chart),...nhvcAssessmentOutcomes(patient.chart),...cihCcmSiblingServiceOutcomes(patient.chart),...cihCcmSupportConsentOutcomes(patient.chart),...oatCompositionOutcomes(patient.chart),...oatSourceOutcomes(patient.chart),...cihCovidServiceOutcomes(patient.chart),...cihCcmOutcomes(patient.chart),...cihStiServiceOutcomes(patient.chart),...cihCoreServiceOutcomes(patient.chart),...cihBpmhServiceSnapshot(patient.chart,episodes,local),...dentalFlags,...cihFallsServiceOutcomes(patient.chart),cihNativeServiceSaved:local.length>0&&cihGroupSaved(patient.chart,'service_event'),cihNativeServiceCount:local.length,cihNativeServiceInitial:local.some(r=>r.str_phase==='Initial'),cihNativeServiceFollowUp:local.some(r=>r.str_phase==='Follow Up'),cihNativeServiceDischarge:local.some(r=>r.str_phase==='Discharge'),cihNativeServiceOneTime:local.some(r=>r.str_phase==='One Time'),cihNativeServiceIssueSaved:local.some(r=>parse<unknown[]>(r.cih_health_issues,[]).length>0),cihNativeServiceOrderSaved:local.some(r=>parse<unknown[]>(r.cih_linked_orders,[]).length>0),...(picker?{dialog:'service-episodes'}:{})})
 return <>
  <div className="pb-cmdrow" style={sourceCovid?{display:'flex',gap:0,height:22,flex:'none'}:undefined}><PBButton bare {...(sourceCovid?{className:'pb-cmdrow__btn',style:{width:77,height:22}}:{})} command="new-service" disabled={cihProgrammeProfile(patient.chart)?.kind==='palliative'} onClick={()=>setPicker(true)}>New...</PBButton><PBButton bare {...(sourceCovid?{className:'pb-cmdrow__btn',style:{width:77,height:22}}:{})} command="edit-service" onClick={()=>{if(current)setEditor({key:Date.now(),id:current.id_service_event,episodeId:current.id_chart_service,record:record(current),orders:parse(current.cih_linked_orders,[])})}}>Edit...</PBButton>{sourceCovid&&<PBButton bare className='pb-cmdrow__btn' style={{width:77,height:22}} command='covid2020-delete-service' disabled title='Deleting service events is unavailable in this source example.'>Delete</PBButton>}</div>
  {listShown.length>0?<PBDataWindow style={sourceCovid?{flex:1,minHeight:0}:undefined} rows={listShown} current={sourceCovid?Math.max(0,listShown.findIndex(row=>row.id_service_event===current?.id_service_event)):cur} onCurrentChange={index=>setCur(sourceCovid?shown.findIndex(row=>row.id_service_event===listShown[index]?.id_service_event):index)} rowTutorialId={r=>`host.mois.row.${r.id_service_event}`} columns={[{key:'dtm_start',header:'Start Date',width:100},{key:'str_service_code_term',header:'Service Event'},{key:'str_phase',header:'Service Phase',width:100}]} onActivate={row=>setEditor({key:Date.now(),id:row.id_service_event,episodeId:row.id_chart_service,record:record(row),orders:parse(row.cih_linked_orders,[])})}/>:<div style={{flex:1,background:'#fff'}}/>}
  {sourceCovid&&<section data-tutorial-id="host.mois.group.covid2020-one-time-summary" style={{flex:'none',border:'1px solid #888',background:'#f5f3f5'}}>
   <div style={{display:'flex',height:20,padding:'0 8px',alignItems:'center',background:'linear-gradient(#c5dbfa,#f5f9ff)',borderBottom:'1px solid #999'}}><span style={{flex:1}}>Summary of One Time Service Events</span><span style={{width:154,color:'#888'}}>Certainty</span></div>
   {Array.from({length:Math.max(3,oneTimeShown.length)},(_,index)=>{const event=oneTimeShown[index],issues=parse<{code?:string;issue?:string;certainty?:string}[]>(event?.cih_health_issues,[]);return <div key={event?.id_service_event??'blank-'+index} data-tutorial-id={event?'host.mois.row.'+event.id_service_event:undefined} onClick={()=>{if(event)setCur(shown.findIndex(row=>row.id_service_event===event.id_service_event))}} onDoubleClick={()=>{if(event)setEditor({key:Date.now(),id:event.id_service_event,episodeId:event.id_chart_service,record:record(event),orders:parse(event.cih_linked_orders,[])})}} style={{padding:'2px 8px 0',borderBottom:'1px solid #aaa'}}>
    <div style={{display:'grid',gridTemplateColumns:'76px 80px minmax(160px,372px) minmax(0,1fr) 74px minmax(0,1fr)',alignItems:'center',height:20}}><span style={{color:'#888'}}>Service:</span><span style={{display:'flex'}}><PBInput readOnly w={64} value={event?.cih_event_code??''} data-tutorial-id={'host.mois.field.covid2020-summary-service-'+index}/><PBButton disabled title="Read-only summary; use Edit to review the saved event." style={{minWidth:16,width:16,height:18}}>…</PBButton></span><PBInput readOnly w="100%" value={event?.str_service_code_term??''}/></div>
    {(issues.length?issues:[{}]).map((issue:{code?:string;issue?:string;certainty?:string},issueIndex)=><div key={issueIndex} style={{display:'grid',gridTemplateColumns:'76px 80px minmax(160px,372px) minmax(0,1fr) 74px minmax(0,1fr)',alignItems:'center',height:20}}><span style={{color:'#888'}}>Health Issue:</span><span style={{display:'flex'}}><PBInput readOnly w={64} value={issue.code??''} data-tutorial-id={'host.mois.field.covid2020-summary-issue-'+index+'-'+issueIndex}/><PBButton disabled title="Read-only summary; use Edit to review the saved event." style={{minWidth:16,width:16,height:18}}>…</PBButton></span><PBInput readOnly w="100%" value={issue.issue??''}/><span/><PBSelect disabled w={74} options={issue.certainty?[issue.certainty]:['']} value={issue.certainty??''} data-tutorial-id={'host.mois.field.covid2020-summary-certainty-'+index+'-'+issueIndex}/></div>)}
   </div>})}
  </section>}
  {picker&&<ModalWindow id="service-episodes" title="Patient's Service Episodes" onClose={()=>setPicker(false)} windowStyle={{width:930,height:614}}><div style={{padding:'13px 12px 0'}}><PBPatientBannerBlue top={[{label:'CHART NO.',value:patient.chart,w:85},{label:'PATIENT (F/M/L)',value:patient.full,w:217},{label:'DATE OF BIRTH',value:patient.dob,w:230},{label:'GENDER',value:patient.sex,w:62},{label:'PERSONAL HEALTH NO.',value:patient.bchn,w:140},{label:'PREFERRED PHONE NUMBER',value:patient.phone}]} bottom={[]} /></div><PBBand>Service Episodes</PBBand>{isProgramme251Lsw(patient.chart)&&!active.some(row=>!row.dtm_end)&&<p style={{padding:8}} data-tutorial-id="host.mois.field.programme251-lsw-clinician-required">No active clinician-created episode is available. Ask the most responsible clinician to create the appropriate episode; LSW records follow-up only and does not create an Initial episode.</p>}<PBDataWindow style={{flex:'1 1 auto',margin:'0 12px',background:'#fff'}} rows={active} rowClassName={r=>r.dtm_end?'pb-dw--ended':undefined} current={episodeCur} onCurrentChange={setEpisodeCur} rowTutorialId={r=>`host.mois.row.cih-native-episode-${r.id_chart_service}`} columns={[{key:'str_service_code_term',header:'Service Episode'},{key:'str_service_mrp',header:'Service MRP',width:280},{key:'dtm_start',header:'Start',width:85},{key:'dtm_end',header:'Stop',width:85}]}/><div className="pb-row" style={{padding:'10px 8px',gap:0,justifyContent:'flex-start'}}>{[['initial','Initial'],['follow-up','Follow Up'],['discharge','Discharge'],['one-time','One Time']].map(([id,phase])=><PBButton key={id} command={`cih-service-${id}`} disabled={isProgramme251Lsw(patient.chart)&&phase!=='Follow Up'||['Follow Up','Discharge'].includes(phase)&&(!selected||!!selected.dtm_end)} onClick={()=>open(phase)}>{phase==='Follow Up'?'Follow-Up':phase==='One Time'?'One-Time':phase} Service Event</PBButton>)}<div style={{flex:1}}/><PBButton style={{width:100}} command="cih-native-service-picker-close" onClick={()=>setPicker(false)}>Cancel</PBButton></div></ModalWindow>}
  {editor&&<ServiceEventDialog key={editor.key} native mode={editor.id?'edit':'new'} record={editor.record} visit={visit} linkedOrders={editor.orders} onSave={save} onClose={()=>setEditor(null)}/>}
 </>
}
