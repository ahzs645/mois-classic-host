import {kidneyInternalOutcomes} from '../data/cih-kidney-internal-source'
import {useSchedulerStore} from '../data/schedulerStore'
import {useCihOrderWorkflowChildren} from '../data/cih-order-workflow'
import {useState} from 'react'
import {PBInput,PBLookup,PBSelect,PBTextArea,usePBInstrumentation} from '../pb'
import {CihDemographicLookup} from './cih-demographics-lookups'
import {useScreenReport} from '../host/screen-state'
import {usePatient} from '../data/patient-context'
import {useCihOrderSession} from '../data/cih-order-records'
import {useCihDocuments} from '../data/cih-document-session'
import {useCihDocumentAttachments} from '../data/cih-document-attachments'
import {useCihRows} from './cih-demographics-session'
import {kidneySource,kidneySourceOutcomes,type KidneyReferralFields} from '../data/cih-kidney-source'
import {KIDNEY_EXTERNAL_PROVIDER,KIDNEY_PROVIDERS,KIDNEY_PROVIDER_SNIPPETS} from '../data/cih-kidney-source-contract'
export function CihKidneySourceReporter(){const chart=usePatient().chart;kidneySource.use();useSchedulerStore();useCihOrderWorkflowChildren();useCihOrderSession();useCihDocuments();useCihDocumentAttachments();useCihRows(chart,'connection',[]);useScreenReport({...kidneySourceOutcomes(chart),...kidneyInternalOutcomes(chart)});return null}
/** Only the source229 AttachFiles Order band uses these actual source-listed
 * controls. Original2017 labels are retained; unknown vendor IDs stay blank. */
export function CihKidneyAttachRecord({value,onChange}:{value:KidneyReferralFields;onChange:(value:KidneyReferralFields)=>void}){
 const [lookup,setLookup]=useState<'by'|'to'|null>(null),host=usePBInstrumentation();const set=(patch:Partial<KidneyReferralFields>)=>onChange({...value,...patch});const directory=lookup==='by'?[{code:KIDNEY_EXTERNAL_PROVIDER,description:'Provided fictional external referring clinician; vendor ID not supplied'}]:KIDNEY_PROVIDERS.map(code=>({code,description:'Literal source24806905 renal schedule role; vendor numeric identity unprovided'}));
 return <><div style={{display:'grid',gridTemplateColumns:'82px 1fr 86px 1fr',gap:4,padding:'5px 8px',flex:1}}>
 <span>Date:</span><PBInput value={value.date} onChange={e=>set({date:e.target.value})} data-tutorial-id="host.mois.field.kidney-referral-date"/>
 <span>Order Type:</span><PBSelect value={value.orderType} options={['','CONSULTATION']} onChange={e=>set({orderType:e.target.value})} data-tutorial-id="host.mois.field.kidney-referral-type"/>
 <span>Source:</span><PBSelect value={value.source} options={['','EXT']} onChange={e=>set({source:e.target.value})} data-tutorial-id="host.mois.field.kidney-referral-source"/>
 <span>Ordered By:</span><PBLookup name="kidney-referral-by" value={value.by} onChange={by=>set({by,bySelected:false})} onDots={()=>setLookup('by')} fieldId="host.mois.field.kidney-referral-by"/>
 <span>Referred To:</span><PBLookup name="kidney-referral-to" value={value.to} onChange={to=>set({to,toSelected:false})} onDots={()=>setLookup('to')} fieldId="host.mois.field.kidney-referral-to" onKeyDown={e=>{const key=value.to.replace(/^`/,'').toUpperCase();if((e.key==='Tab'||e.key==='Enter')&&key in KIDNEY_PROVIDER_SNIPPETS){e.preventDefault();set({to:KIDNEY_PROVIDER_SNIPPETS[key as keyof typeof KIDNEY_PROVIDER_SNIPPETS],toSelected:true});host?.report('key',{field:'kidney-referral-to',key:e.key})}}}/>
 <span>Order Status:</span><PBSelect value={value.status} options={['','WAITLISTED','IN PROCESS','COMPLETED']} onChange={e=>set({status:e.target.value})} data-tutorial-id="host.mois.field.kidney-referral-status"/>
 <span>Note:</span><PBTextArea value={value.note} rows={2} onChange={e=>set({note:e.target.value})} data-tutorial-id="host.mois.field.kidney-referral-note" style={{gridColumn:'span 3'}}/>
 </div>{lookup&&<CihDemographicLookup kind="connection" directory={directory} onClose={()=>setLookup(null)} onSelect={selected=>{if(lookup==='by')set({by:selected,bySelected:true});else set({to:selected,toSelected:true});setLookup(null)}}/>}</>
}
