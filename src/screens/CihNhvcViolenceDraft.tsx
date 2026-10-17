import {usePatient} from '../data/patient-context'
import {useEncounterSession} from '../host/encounterArea'
import {useScreenReport} from '../host/screen-state'
import {NHVC_VIOLENCE_DRAFT_TITLE,NHVC_VIOLENCE_DRAFT_BOUNDARY,nhvcViolenceDraftSource,nhvcViolenceDraftOutcomes,saveNhvcViolenceDraft} from '../data/cih-nhvc-violence-draft'
import {PBInput} from '../pb'
import {MoisViewerWindow} from './MoisViewerWindow'
import {useAttachmentLog} from './AttachmentListWindow'
import {registerAreaWindow,type AreaWindowProps} from './areaWindowRegistry'
function CihNhvcViolenceDraft({args,close}:AreaWindowProps){
 const patient=usePatient(),area=useEncounterSession(),target=typeof args.target==='string'?args.target:'',preference=target.startsWith('preference:')?target.slice(11):'';
 const state=nhvcViolenceDraftSource.use(),old=state.papers.find(p=>p.chart===patient.chart&&p.preference===preference),[log,setLog]=useAttachmentLog(target);
 useScreenReport(nhvcViolenceDraftOutcomes(patient.chart));
 if(patient.chart!=='900235')return null;
 if(args.readOnly===true&&old)return <MoisViewerWindow form={NHVC_VIOLENCE_DRAFT_TITLE+' — INCOMPLETE saved draft'} fileName={old.file} onClose={close}/>;
 return <MoisViewerWindow form={NHVC_VIOLENCE_DRAFT_TITLE} fileName={old?.file??'nhvc-violence-incomplete-draft.pdf'} illustrative onClose={close} neutralPage={(values,onField)=><div style={{background:'white',padding:24}}><h2>{NHVC_VIOLENCE_DRAFT_TITLE}</h2><p>{NHVC_VIOLENCE_DRAFT_BOUNDARY}</p><p>Fictional chart{patient.chart}; actual Preference{preference}. This is an administrative INCOMPLETE draft, not a completed screening instrument.</p><label>Prepared by (administrative name only)<PBInput w={340} data-tutorial-id='host.mois.field.nhvc-violence-prepared-by' value={values.preparedBy??old?.preparedBy??''} onChange={e=>onField('preparedBy',e.target.value)}/></label><p>All clinical ratings and signatures remain unprovided. No HIGH, MED or LOW is selected.</p></div>} onSourceSave={values=>{const record=saveNhvcViolenceDraft(patient.chart,preference,values.preparedBy??old?.preparedBy??'');if(!record)return false;setLog(all=>[{date:'2026.09.18',author:record.preparedBy,docType:'PAPER FORM',note:NHVC_VIOLENCE_DRAFT_TITLE+' — INCOMPLETE',file:record.file},...all.filter(r=>r.file!==record.file)]);if(!log.some(r=>r.file===record.file))area.update(s=>({...s,attachments:{...s.attachments,[target]:(s.attachments[target]??0)+1}}));return true}}/>
}
registerAreaWindow('cih-nhvc-violence-draft',CihNhvcViolenceDraft)
