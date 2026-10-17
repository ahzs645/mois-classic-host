import {createStore} from './sessionStore'
import {cihReportMove} from './cih-report-move'
import {carePlanRecords} from './carePlanRecords'
import type {MoisRecord} from './charts'
export const cihMhsu2017=createStore(()=>({chart:''}))
export const enableCihMhsu2017=(chart:string)=>{if(chart==='900215'||chart==='900266')cihMhsu2017.set(()=>({chart}))}
export const isCihMhsu2017=(chart:string)=>(chart==='900215'||chart==='900266')&&cihMhsu2017.get().chart===chart
export const MHSU2017_INTERVENTIONS=[
 {code:'MHSU1',description:'COGNITIVE BEHAVIOURAL THERAPY-INDIVIDUAL'},
 {code:'MHSU2',description:'COGNITIVE BEHAVIOURAL THERAPY-GROUP'},
 {code:'MHSU3',description:'DIALECTICAL BEHAVIOURAL THERAPY-INDIVIDUAL'},
 {code:'MHSU4',description:'DIALECTICAL BEHAVIOUR THERAPY-GROUP'},
 {code:'MHSU5',description:'MENTAL HEALTH ACT-EXTENDED LEAVE'}]
export const MHSU2017_SOCIAL=[
 'BEEN ARRESTED, NOT IN CUSTODY AWAITING TRIAL','BEEN ARRESTED, IN CUSTODY AWAITING TRIAL','CONVICTED AND CURRENTLY INCARCERATED','CONVICTED AND SERVING COMMUNITY ORDER','CONVICTED OF CRIMES AGAINST PERSON','CONVICTED OF CRIMES AGAINST PROPERTY','CONVICTED OF CRIMES AGAINST PERSON AND PROPERTY','NOT CURRENTLY PROVIDING CARE TO CHILDREN','CURRENTLY PROVIDING CARE TO CHILDREN','CURRENTLY HAS CHILDREN IN THE CARE OF OTHERS'
].map((description,index)=>({code:'MHSU'+(index+1),description}))
export const MHSU2017_LEAVE='MENTAL HEALTH ACT-EXTENDED LEAVE'
export function mhsu2017Terms(chart:string,node:string){return isCihMhsu2017(chart)?node==='interventions'?MHSU2017_INTERVENTIONS:node==='socialhx'?MHSU2017_SOCIAL:[]:[]}
export function mhsu2017Record(chart:string,node:string,record:MoisRecord,code:string,date:string,by:string):MoisRecord|null{
 const term=mhsu2017Terms(chart,node).find(t=>t.code===code)
 // The 2017 workflow explicitly prohibits Extended Leave in Interventions,
 // despite that catalog row being present in the screenshot.
 if(!term||(node==='interventions'&&code==='MHSU5')||date!=='2026.09.18'||(node==='interventions'&&by!=='TRAINING CLINICIAN'))return null
 return {...record,str_code:term.code,str_description:term.description,str_source_page:'27989395',str_source_attachment:'27989422',str_source_edition:'2017',str_source_namespace:node==='interventions'?'MasterInterventionList':'SocialHistory',...(node==='interventions'?{dtm_date:date,str_performed_by:by,str_decline:'N',str_not_inclined:'N'}:{dtm_start:date,dtm_end:'',str_sensitive:''})}
}
export function cihMhsu2017Outcomes(chart:string){const enabled=isCihMhsu2017(chart),records=(node:string)=>enabled?Object.values(cihReportMove.get().folders[chart+':'+node]?.records??{}):[];const interventions=records('interventions'),social=records('socialhx');const valid=(r:MoisRecord,node:string)=>r.str_source_page==='27989395'&&r.str_source_edition==='2017'&&r.str_source_namespace===(node==='interventions'?'MasterInterventionList':'SocialHistory')&&mhsu2017Terms(chart,node).some(t=>t.code===r.str_code&&t.description===r.str_description);return {
 cihMhsu2017InterventionCount:interventions.filter(r=>valid(r,'interventions')&&r.dtm_date==='2026.09.18'&&r.str_performed_by==='TRAINING CLINICIAN'&&r.str_code!=='MHSU5').length,
 cihMhsu2017SocialCount:social.filter(r=>valid(r,'socialhx')&&r.dtm_start==='2026.09.18').length,
 cihMhsu2017SocialMhsu1:social.some(r=>valid(r,'socialhx')&&r.str_code==='MHSU1'&&r.dtm_start==='2026.09.18'),
 cihMhsu2017SocialMhsu10:social.some(r=>valid(r,'socialhx')&&r.str_code==='MHSU10'&&r.dtm_start==='2026.09.18'),
 ...Object.fromEntries(MHSU2017_SOCIAL.map(t=>['cihMhsu2017Social'+t.code,social.some(r=>valid(r,'socialhx')&&r.str_code===t.code&&r.dtm_start==='2026.09.18')])),
 cihMhsu2017NoLeaveIntervention:enabled&&!interventions.some(r=>r.str_code==='MHSU5'),
 ...Object.fromEntries(MHSU2017_INTERVENTIONS.slice(0,4).map(t=>['cihMhsu2017Intervention'+t.code,interventions.some(r=>valid(r,'interventions')&&r.str_code===t.code&&r.dtm_date==='2026.09.18'&&r.str_performed_by==='TRAINING CLINICIAN')])),
 cihMhsu2017LeavePreference:enabled&&carePlanRecords(chart).preferences.some(p=>p.type==='Directive'&&p.subject==='INTERVENTION'&&p.identifiedBy==='Code'&&p.code===MHSU2017_LEAVE&&p.instruction==='NOT DESIRED'&&p.reason==='UNMANAGED PSYCHIATRIC ILLNESS'&&p.start==='2026.09.18'&&p.end==='2026.12.18'&&p.form==='IN PERSON'&&p.by==='CLIENT'&&p.showOnDemo),
 cihMhsu2017ExportTransmitted:false}}
