import {rcdContactSnapshot} from '../data/cih-rcd-contact'
import {cihRcdSourceForms,rcdSourceFormOutcomes} from '../data/cih-rcd-source-forms'
import {cihRcdNoLabSnapshot} from '../data/cih-rcd-no-lab'
import {useDesktopProvider} from '../data/chart-basics-state'
import {cihRcdWorkspaceSnapshot,RCD_ROLE,RCD_ASSISTANT_ROLE} from '../data/cih-rcd-workspace'
import {useState} from 'react'
import {cihRcdAssistantFollowups,RCD_NON_NH_FAX} from '../data/cih-rcd-assistant-followups'
import {useCarePlanRecords} from '../data/carePlanRecords'
import {cihRcdConsentSnapshot} from '../data/cih-rcd-consents'
import {MoisViewerWindow} from './MoisViewerWindow'
import {cihHim,cihHimOutcomes,useCihHimAttachmentLogs,useCihHimRxSessions} from '../data/cih-him-rcd'
import {useCihHealthIssueState} from '../data/cih-health-issues'
import {cihRcdCompletionOutcomes} from '../data/cih-rcd-completion'
import {useCihRows} from './cih-demographics-session'
import {useWorkspaceExtras} from '../data/workspaceExtras'
import {usePatient} from '../data/patient-context'
import {useEncounterSession} from '../host/encounterArea'
import {useScreenReport} from '../host/screen-state'
import {cihRcdSource,cihRcdSourceOutcomes,copyCihRcdFax,RCD_FAX} from '../data/cih-rcd-source'
import {useCihOrderSession} from '../data/cih-order-records'
import {useCihDocumentAttachments} from '../data/cih-document-attachments'
import {useWorkspaceStore} from '../data/workspaceStore'
import {useCihWorkspaceSession} from '../data/cih-workspace-session'
import {cihReportMove} from '../data/cih-report-move'
import {PBButton,PBBand,PBDataWindow} from '../pb'
import {WorkspaceDialogFrame} from './WorkspaceDialogFrame'
import {registerAreaWindow,type AreaWindowProps} from './areaWindowRegistry'
/** Snapshot exposes supplied-case structural proof only; report bytes and recipient text stay private. */
export function CihRcdSourceReporter(){cihRcdSourceForms.use();const chart=usePatient().chart,area=useEncounterSession(),desktop=useDesktopProvider();useCarePlanRecords(chart);cihHim.use();useCihHimAttachmentLogs();useCihHimRxSessions();cihRcdSource.use();useCihHealthIssueState();useCihRows(chart,'chart_service',[]);useCihRows(chart,'service_event',[]);useWorkspaceExtras();useCihOrderSession();useCihDocumentAttachments();useWorkspaceStore();useCihWorkspaceSession();cihReportMove.use();useScreenReport({...cihRcdSourceOutcomes(chart,area.session),...cihRcdCompletionOutcomes(chart,area.session),...cihHimOutcomes(chart),...cihRcdConsentSnapshot(chart),...cihRcdAssistantFollowups(chart,area.session),...cihRcdWorkspaceSnapshot(chart),...cihRcdNoLabSnapshot(chart,area.session),...rcdSourceFormOutcomes(chart,area.session),...rcdContactSnapshot(chart,area.session),...(cihRcdSource.get()[chart]?{cihRcdDesktopRoleDefaultSaved:desktop.provider===desktop.saved&&desktop.provider===(cihRcdSource.get()[chart]?.role==='coordinator'?RCD_ROLE:RCD_ASSISTANT_ROLE)}:{})});return null}
function CihRcdFaxFiles({close}:AreaWindowProps){const [selected,setSelected]=useState(0);const received=[{name:RCD_FAX},{name:RCD_NON_NH_FAX}];const chart=usePatient().chart,state=cihRcdSource.use()[chart];useScreenReport({dialog:'cih-rcd-fax-files',...cihRcdSourceOutcomes(chart)});return <WorkspaceDialogFrame id="cih-rcd-fax-files" title="Received fax — local training file copy" width={720} height={300} onClose={close}><div style={{padding:12}}><p>Copy the supplied fictional fax from CD Fax drive to the local Cloud Drive, then attach the same file to each separately saved reportable Measure.</p><div style={{display:'grid',gridTemplateColumns:'1fr 1fr',gap:12}}><div><PBBand>CD Fax drive — supplied fictional file</PBBand><PBDataWindow rows={received} current={selected} onCurrentChange={setSelected} rowTutorialId={(_row,index)=>`host.mois.row.cih-rcd-received-fax-${index}`} columns={[{key:'name',header:'Name'}]}/><PBButton command="cih-rcd-fax-copy" disabled={state?.role!=='assistant'} onClick={()=>copyCihRcdFax(chart,received[selected]?.name)}>Copy to Cloud Drive</PBButton></div><div><PBBand>Cloud Drive — local training copy</PBBand>{state?.faxCopied?<p data-tutorial-id="host.mois.field.cih-rcd-cloud-file">{RCD_FAX}</p>:<p>Not copied</p>}</div></div></div><div style={{padding:12}}><PBButton command="cih-rcd-fax-close" onClick={close}>Close</PBButton></div></WorkspaceDialogFrame>}
registerAreaWindow('cih-rcd-fax-files',CihRcdFaxFiles)

function CihHimPdfViewer({args,close}:AreaWindowProps){return <MoisViewerWindow form="Supplied fictional RCD packet — historical HIM workflow" fileName={String(args.file??'')} embedded={false} onClose={close}/>}
registerAreaWindow('cih-him-pdf-viewer',CihHimPdfViewer)
