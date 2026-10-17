import {cihClericalRecallReport} from '../data/cih-clerical-recall-report'
import {ReportSpecParams} from './ReportSpecWindow'
import {usePatient} from '../data/patient-context'
import {workspaceExtras,useWorkspaceExtras} from '../data/workspaceExtras'
import {clericalPhaseTwo,clericalRecipients,clericalOutcomes,CLERICAL_KEY,CLERICAL_RESULT} from '../data/cih-clerical-phase-two'
import {localMeasureRecord} from '../data/cih-moved-measures'
import {WorkflowSummary,type WorkflowLine} from './RecordOptionWindows'
import {registerAreaWindow,type AreaWindowProps} from './areaWindowRegistry'
function ClericalAcknowledgmentHistory({close}:AreaWindowProps){const patient=usePatient(),source=clericalPhaseTwo.use();useWorkspaceExtras();const record=localMeasureRecord(patient.chart,CLERICAL_RESULT),owners=clericalRecipients();const lines:WorkflowLine[]=[...owners.map((owner,i)=>({id:'clerical-recipient-'+i,section:'acks' as const,date:source.acknowledgments[owner]??'',description:owner,status:source.acknowledgments[owner]?'CHECKED':'NOT CHECKED',detail:`Workspace: ${owner}\n${source.acknowledgments[owner]?'Acknowledged: '+source.acknowledgments[owner]:'Not acknowledged'}\nActual local recipient retained.`,anchor:'host.mois.row.clerical-recipient-'+i})),...workspaceExtras.get().history.filter(h=>h.key===CLERICAL_KEY).map((h,i)=>({id:'clerical-history-'+i,section:'acks' as const,date:h.at,description:h.action,status:h.action,detail:`By: ${h.by}\nFor: ${h.to.join('; ')}\n${h.note}`,anchor:'host.mois.row.clerical-history-'+i}))];return <WorkflowSummary id="clerical-acknowledge-history" title="Acknowledgement History" patient={patient} record={'MEASUREMENT — '+(record?.str_description??'')} lines={lines} showEmpty report={()=>({dialog:'clerical-acknowledge-history',...clericalOutcomes(),clericalHistoryWindowActual:!!record,clericalHistoryRecipientCount:owners.length})} onClose={close}/>}
registerAreaWindow('cih-clerical-ack-history',ClericalAcknowledgmentHistory)

function ClericalRecall(props:AreaWindowProps){return <ReportSpecParams {...props} spec={cihClericalRecallReport}/>}
registerAreaWindow('cih-clerical-recall-params',ClericalRecall)
