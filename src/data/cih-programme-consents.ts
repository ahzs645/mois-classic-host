import {carePlanRecords} from './carePlanRecords'
import {cihRows} from '../screens/cih-demographics-session'
import {workspaceStore} from './workspaceStore'
import {cihProgrammeProfile} from './cih-programme-source'
/** The source names preferences; known coded choices use the captured training dictionary.
 * The learner preference has no source coding ID and uses the standard Free Text exception. */
export const PROGRAMME_NGC_CONSENTS={
 virtual:{code:'01100',name:'CONSENT FOR VIRTUAL CARE',type:'Consent',subjectDetail:'Northern Gender Clinic'},
 electronic:{code:'01015',name:'ELECTRONIC COMMUNICATION CONSENT',type:'Consent',subjectDetail:'Northern Gender Clinic'},
 automated:{code:'01000',name:'AUTOMATED CALL SERVICE',type:'Consent',subjectDetail:'Northern Gender Clinic'},
 disclosure:{code:'03003',name:'RELEASE OF INFORMATION (ROI)',type:'Disclosure',subjectDetail:'TRAINING REFERRING PROVIDER — supplied PCP'},
 learner:{code:'',name:'CONSENT FOR HEALTHCARE LEARNER PARTICIPATING IN CARE',type:'Consent',subjectDetail:'NGC 1 NURSE 1 NHA — provided connected clinician'},
} as const;
export type ProgrammeNgcConsent=keyof typeof PROGRAMME_NGC_CONSENTS;
export const programmeNgcConsentDetail=(kind:ProgrammeNgcConsent,instruction:'ALLOW'|'NOT ALLOW')=>'Provided fictional client response '+instruction+' for '+PROGRAMME_NGC_CONSENTS[kind].name+' within the specified training scope; documented verbal response on2026.09.18. No consent is obtained or capacity decision made.';
export const PROGRAMME_NGC_LEARNER_TASK_DETAIL='The fictional client has already documented ALLOW for the supplied healthcare learner. Notify the actual connected NGC 1 NURSE 1 NHA locally; no consent decision or external notification is performed.';
export function programmeNgcConsentSaved(chart:string,kind:ProgrammeNgcConsent,instruction:'ALLOW'|'NOT ALLOW'){const cfg=PROGRAMME_NGC_CONSENTS[kind];return cihProgrammeProfile(chart)?.kind==='ngc'&&carePlanRecords(chart).preferences.some(p=>p.type===cfg.type&&p.subject==='OTHER'&&p.identifiedBy===(kind==='learner'?'Free Text':'Code')&&p.code===cfg.code&&p.concept===cfg.name&&p.subjectDetail===cfg.subjectDetail&&p.instruction===instruction&&p.instructionDetail===programmeNgcConsentDetail(kind,instruction)&&p.start==='2026.09.18'&&!p.end&&p.showOnDemo&&p.form==='VERBAL'&&p.by==='CLIENT'&&(instruction==='ALLOW'?!p.reason:p.reason==='SELF CHOICE'));}
export function cihProgrammeConsentSnapshot(chart:string):Record<string,boolean|number|string>{if(cihProgrammeProfile(chart)?.kind!=='ngc')return {};const result:Record<string,boolean|number|string>={};for(const kind of Object.keys(PROGRAMME_NGC_CONSENTS)as ProgrammeNgcConsent[])for(const response of ['ALLOW','NOT ALLOW']as const)result['cihProgrammeNgcConsent'+kind[0]!.toUpperCase()+kind.slice(1)+(response==='ALLOW'?'Allow':'Decline')]=programmeNgcConsentSaved(chart,kind,response);const linked=cihRows(chart,'connection',[],true).some(r=>r.str_connection_type==='MRC'&&r.str_provider_source==='Org Role (INT)'&&r.str_provider==='NGC 1 NURSE 1 NHA'&&r.dtm_start==='2026.09.18'&&!r.dtm_end&&r.cih_lookup_selected==='Y');result.cihProgrammeNgcLearnerConnectedTask=programmeNgcConsentSaved(chart,'learner','ALLOW')&&linked&&workspaceStore.get().tasks.some(t=>t.chart===chart&&t.user==='NGC 1 NURSE 1 NHA'&&t.task==='CONSENT'&&t.due==='2026.09.18'&&t.detail===PROGRAMME_NGC_LEARNER_TASK_DETAIL);return result;}
