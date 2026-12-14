import {roi660Profile,roi660Choices,roi660Blank,roi660LookupStamp,roi660CanSave,roi660Outcomes} from '../data/cih-roi660-recall-source'
import {currentImmunizationTaskKind} from '../data/cih-current-immunization-tasks'
import {mar264RecallChoices,mar264RecallStamp} from '../data/cih-mar264-source'
import {path251RecallChoices,stampPath251Recalls} from '../data/cih-programme251-path-recall-source'
import {isMaternity257,maternity257Config} from '../data/cih-maternity257-source'
import {isMhaLeaveSource,MHA_LEAVE_REASON,mhaLeaveSourceOutcomes,stampMhaLeaveRecalls} from '../data/cih-mha-leave-source'
import {historicalRecall2013Enabled,historicalRecall2013Choices,historicalRecall2013Stamp,historicalRecall2013Outcomes} from '../data/cih-historical-recalls'
import {isPostCovidSource} from '../data/cih-postcovid-source'
import {isCihMhsu2017} from '../data/cih-mhsu-2017-source'
import {MHSU2018_RECALLS,cihMhsu2018Outcomes} from '../data/cih-mhsu-2018-followups'
import {cihCcmCtbRoutingOutcomes} from '../data/cih-ccm-ctb-routing-source'
import {cihProgrammeProfile} from '../data/cih-programme-source'
import {PROGRAMME_NGC_INTAKE_RECALL} from '../data/cih-programme-recalls'
import {oatCompositionOutcomes} from '../data/cih-oat-compositions'
import {cihCcmSiblingOutcomes} from '../data/cih-ccm-sibling-source'
import {CIH_CCM_ROLES,cihCcmSource,isCihCcmSource,cihCcmOutcomes,cihCcmRefresh,cihCcmTaskDraft,saveCihCcmTaskDrafts} from '../data/cih-ccm-source'
import {coreDatasetKind} from '../data/cih-core-datasets'
import {CIH_CORE_EXTLEAVE,cihCoreRecallSaved} from '../data/cih-core-recall-report'
import {PBButton} from '../pb'
import {isCensusDeceased,censusClosureOutcomes} from '../data/cih-census-closure'
import {ModalWindow} from './dialogKit'
import {CihDocumentationRoleBand} from './CihDocumentationCensus'
import {isHarbourTask,harbourTaskChartReview} from '../data/cih-harbour-task-source'
import {CihChartTaskFollowUp} from './CihChartTaskFollowUp'
import {cihDocumentationCensus,censusContactOutcomes} from '../data/cih-documentation-census'
import {cihTaskRowKey,cihTaskMarks,saveCihTaskMarks,useCihWorkspaceSession,type CihTaskMark} from '../data/cih-workspace-session'
import {useWorkspaceExtras} from '../data/workspaceExtras'
import {workspaceStore} from '../data/workspaceStore'
import {cihHbFollowupOutcomes} from '../data/cihHbFollowups'
import {historicalAefiProfile} from '../data/cih-historical-immunization'
import {CURRENT_USER} from '../data/tasks'
import {cihSavedReminderStore,EMPTY_CIH_REMINDER_ROWS,setCihReminderDraft,publishCihSavedReminders} from '../data/cih-saved-reminders'
import {isCihFallsSource} from '../data/cih-source-measure-panels'
import {useAllergySession} from '../data/allergySession'
import {cihSavedRecallStore,publishCihSavedRecalls,setCihRecallDraft,EMPTY_CIH_RECALL_ROWS} from '../data/cih-saved-recalls'
import { useEffect, useState, type ReactNode } from 'react'
import { useChartRows } from '../data/chart-records'
import { notificationTabs } from '../data/mois'
import { ChartHeaderIdentity, usePatient } from '../data/patient-context'
import { MOIS_TODAY } from '../data/patients'
import { SESSION_USER } from '../data/session'
import { useWorkspaceStore } from '../data/workspaceStore'
import { useScreenReport } from '../host/screen-state'
import { useSessionState } from '../host/screen-windows'
import {
  PBBand, PBCheckbox, PBCommandRow, PBDataWindow, PBDropDownDataWindow,
  PBInput, PBRadio, PBSelect, PBTabs, PBTextArea,
  PBViewHeader, type PBColumn,
} from '../pb'
import { useOpenWindow } from './areaWindowRegistry'
import { FormLabel } from './formKit'
import { ChartIdentityStrip } from './patientKit'
import { cihRecallSuccessor,cihRecallCanTrigger } from '../data/cih-recalls'

/* ============================================================================
   Notification — the Patient Chart's Notifications folder (art. 303528).

   Five tabs, each its own list with the detail for the current row under it:

     Reminders   303528 `b03ea265…` / 303594 `bc66bd81…`: Detail, Triggering
                 Event (five boxes), Recurring (if applicable) Repeat every
                 [ ] [Month(s)], Other Items — Flag Item / Highlight Row,
                 Start Date, Grace Per. (days before due), Stopped By — and a
                 Record Created / Last Modified line.
     Recalls     `fde48b33…` / `a731266f…`: the same band with Due Date, and a
                 Stop when group (No End / Repeat for / End By) under
                 Recurring; the Code cell drops the recall-code list
                 (303595 `33dda4ac…`).
     Tasks       `e422b6f8…`: Detail / Follow Up Notes tabs; Resp'blty User and
                 Team drop-downs, Priority radios, Due, Status (Acknowledged,
                 Completed), Linked to, Group, Detail, Created / Last Modified.
     Messages    `36b3bf43…`: Priority, Linked to, Subject, Detail, and the
                 Sent To / Copied To grids at the right.
     Responses   `df1f56b7…`: the Inphonite automated-call results, two
                 read-only grids (Response Summary, Call Statistics).

   New Record adds a row to Reminders or Recalls, and raises Create New Task /
   Create New Message on those two tabs, as Action ▸ Create Task / Create
   Message do. Tasks and messages raised for this chart during the session
   (data/workspaceStore.ts) list here.
   ========================================================================= */

const TABS = ['Reminders', 'Recalls', 'Tasks', 'Messages', 'Responses - READ ONLY']

/** 303595 `33dda4ac…`: the recall codes, verbatim */
const RECALL_CODES = [
  { code: 'CC', description: 'Complex Care' }, { code: 'CHF', description: 'Congestive Heart Failure' },
  { code: 'COLON', description: 'Colonoscopy' }, { code: 'COPD', description: 'COPD Screening' },
  { code: 'CT', description: 'CT Scan' }, { code: 'DIAB', description: 'Diabetes Annual Visit' },
  { code: 'FLU', description: 'Flu Vaccination' }, { code: 'HTN', description: 'Hypertension Screening' },
  { code: 'MAMMO', description: 'Mammogram' }, { code: 'MRI', description: 'MRI Scan' },
  { code: 'PAP', description: 'Pap Test' }, { code: 'XYZ', description: 'XYZ Code' },
  { code: 'OTHER', description: 'Other' },
  // CIH97911356: exact source code; supplied due date only, no calculated interval.
  { code: 'MED REC', description: 'Medication Reconciliation' },
  // Historical CIH18285606 January2014; distinct from June2024 DEPSCREEN.
  {code:'DEP1',description:'Depression Screening (pre/postnatal)'},
  // CIH171213139 June2024 capture, exact public-health codes and labels.
  {code:'ASQ',description:'ASQ Recall'},
  {code:'DEPSCREEN',description:'Depression Screening (pre/postnatal)'},
  {code:'TBSKINTEST',description:'Tuberculin Skin Test Read'},
  {code:'IMR5',description:'HEP B'},
  // Source-visible descriptions; bounded keys do not assert numeric vendor IDs.
  {code:'SUICIDE RISK',description:'SUICIDE RISK'},
  // CIH112853621 March2026 captured Code cells, distinct from their descriptions.
  {code:'RISK HOME 1',description:'PRE - HOME VISIT RISK ASSESSMENT DUE'},
  {code:'RISK HOME 2',description:'INITIAL HOME VISIT RISK ASSESSMENT DUE'},
  {code:'RISK HOME 3',description:'CHANGE IN HOME VISIT RISK'},
  {code:'RISK HOME 4',description:'HOME VISIT RISK ASSESSMENT ANNUAL REVIEW'},
]

const TRIGGERS = ['Patient Arrival', 'Patient Discharge', 'Booking Appointment', 'Open Chart', 'Open Encounter Detail']

/* ----------------------------------------------------------------------------
   The list half of each tab, measured off the 1:1 DEV captures
   (notification-reminders-empty.png, notification-recalls.png,
   notification-tasks.png, notification-messages.png,
   notification-responses.png; MOIS window 705px tall, the stage's ~40px
   taller, so the panes keep DEV's heights and the extra goes to the detail).

   Each list is a framed box inset 6px into the tab page: its caption band,
   then a filter row on the same grey ruled off above and below, then the
   grid. The frame runs y 201–593 on Reminders and Recalls, 201–460 on Tasks,
   201–451 on Messages, 201–557 for Responses' first grid. Column widths are
   the painted pitches (a cell and its 2px rule), x from the frame:
     Reminders  gutter · Reminder 516 · Start Date 105 · Stop 68 · M 16
     Recalls    gutter · Code 94 · Note 422 · Due 105 · Stop 68 · M 16
     Tasks      gutter · (blank) 18 · Due 85 · Task 358 · Ack. 54 ·
                Complete 55 · Created 69 · Created By 108 · M 16
     Messages   gutter · (blank) 18 · Sent 77 · Subject 513 · Sent By 140 · M 16
     Responses  no gutter · Called 118 · Contact 139 · Description 201 ·
                Status 192 · Response · / Last Called 118 · Contact 139 ·
                Contact Data 201 · Status 230 · Total Calls
   Reminders and Recalls draw no column before the first caption but the
   row gutter, and Tasks and Messages one 16px one: the extra `flag` /
   `att` pair the kit config carries is not in any capture. The run stops
   short of the frame and the white runs on (M ends at 1208 / 1268).
   The filter boxes sit over the columns they filter: Reminder; Code and
   Note; Task, with a box under Ack. and Complete; Subject and Sent By.
   With no rows a list is a bare header over white, and the pane under it
   is blank — the detail is a freeform DataWindow with nothing to show.    */
const LIST_FRAME_H: Record<string, number> = {
  Reminders: 392, Recalls: 392, Tasks: 259, Messages: 250, 'Responses - READ ONLY': 356,
}
const COLUMN_WIDTHS: Record<string, Record<string, number | undefined>> = {
  Reminders: { reminder: 516, start: 105, stop: 68, m: 16 },
  Recalls: { code: 94, note: 422, due: 105, stop: 68, m: 16 },
  Tasks: { flag: 18, due: 85, task: 358, ack: 54, complete: 55, created: 69, by: 108, m: 16 },
  Messages: { flag: 18, sent: 77, subject: 513, by: 140, m: 16 },
  'Responses - READ ONLY': { called: 118, contact: 139, desc: 201, status: 192, response: undefined },
}
const LOWER_WIDTHS: Record<string, number | undefined> = { last: 118, contact: 139, data: 201, status: 230, total: undefined }
/** the run's last cell is followed by white to the frame, not stretched —
    header included (the kit's blank caption cell) */
const TAIL = { key: '_tail', header: '', headClassName: 'pb-dw__th--blank' }

/** The tab strip: five 157px tabs from the left, not stretched to the frame
 *  (DEV captures: 480 / 638 / 794 / 951 / 1108 / 1265, white past the last). */
const NOTIF_CSS = [
  '.pb-notif > .pb-tabs > .pb-tabs__strip--justified > .pb-tabs__tab { flex: 0 0 157px; }',
  '.pb-notif-list { display: flex; flex-direction: column; flex: none; margin: 6px 6px 0; border: 1px solid #6d6d6d; background: var(--pb-window); min-height: 0; min-width: 0; overflow: hidden; }',
  /* an editing cell's 100% input must not widen the window past its frame */
  '.pb-notif > .pb-tabs, .pb-notif > .pb-tabs > .pb-tabs__page { min-width: 0; }',
  '.pb-notif-list > .pb-band { min-height: 21px; }',
  '.pb-notif-filter { display: flex; align-items: center; flex: none; height: 23px; background: var(--pb-band); border-top: 1px solid #656565; border-bottom: 1px solid #656565; }',
].join('\n')

/** a filter box at its painted x (from the frame's inner edge) */
const at = (x: number, w: number, prev: number) => ({ marginLeft: x - prev, width: w, flex: 'none' as const })

type NoteRow = Record<string, string | undefined>

export function NotificationView() {
  const exportedRows = useChartRows('notifications')
  const patient = usePatient()
  const roi660=roi660Profile.use()
  useScreenReport(roi660Outcomes(patient.chart))
  const openWindow = useOpenWindow()
  const workspace = useWorkspaceStore()
  const allergy=useAllergySession(patient.chart)
  const aefiId=allergy.currentAefi&&['139723639','18284655'].includes(allergy.aefi[allergy.currentAefi]?.['cih:source']??'')?allergy.currentAefi:''
  const [tab, setTab] = useState('Reminders')
  useScreenReport({cihAefiMessageSaved:tab==='Messages'&&!!aefiId&&workspace.messages.some(message=>message.chart===patient.chart&&message.recordId===aefiId&&message.linkedTo==='AEFI'&&message.sentTo==='CD COORDINATOR 1 NH'&&message.subject==='ADVERSE EVENT REVIEW'&&message.p==='V'&&!!message.detail),cihAefiAssignmentSaved:tab==='Tasks'&&!!aefiId&&workspace.tasks.some(task=>task.chart===patient.chart&&task.linkedTo===`AEFI - record id: ${aefiId}`&&task.user==='(MD) STRANGE, STEVEN'&&task.task==='AEFI FOR ASSIGNMENT'&&task.group==='AEFI'&&task.p==='V'&&!!task.detail)})
  useScreenReport(oatCompositionOutcomes(patient.chart))
  useScreenReport({cihHistoricalAefiTask:historicalAefiProfile.get().enabled&&tab==='Tasks'&&!!aefiId&&workspace.tasks.some(t=>t.chart===patient.chart&&t.linkedTo===`AEFI - record id: ${aefiId}`&&t.task==='Review AEFI'&&t.user===CURRENT_USER.name&&t.p==='V'&&t.due==='2026.10.02'&&t.group==='AEFI'&&t.detail==='Follow up on AEFI'&&!t.team)})
  useScreenReport(cihHbFollowupOutcomes(patient.chart))
  const [deathStopConfirm,setDeathStopConfirm]=useState<number|null>(null)
  useScreenReport(deathStopConfirm!==null?{dialog:'census-deceased-reminder-stop'}:{})
  useScreenReport(censusClosureOutcomes(patient.chart))
  const [lower, setLower] = useState('Detail')
  const [cur, setCur] = useState(0)
  /* rows a learner added this session, per chart, kept when the folder is left */
  const [otherAdded, setOtherAdded] = useSessionState<Record<string, NoteRow[]>>(`notifications:${patient.chart}`, {})
  const recallSessions=cihSavedRecallStore.use()
  const reminderSessions=cihSavedReminderStore.use()
  const added:Record<string,NoteRow[]>={...otherAdded,Reminders:reminderSessions[patient.chart]?.draft??EMPTY_CIH_REMINDER_ROWS,Recalls:recallSessions[patient.chart]?.draft??EMPTY_CIH_RECALL_ROWS}
  const setAdded=(next:Record<string,NoteRow[]>|((previous:Record<string,NoteRow[]>)=>Record<string,NoteRow[]>))=>{const current={...otherAdded,Reminders:reminderSessions[patient.chart]?.draft??EMPTY_CIH_REMINDER_ROWS,Recalls:cihSavedRecallStore.get()[patient.chart]?.draft??EMPTY_CIH_RECALL_ROWS};const value=typeof next==='function'?next(current):next;const {Recalls,Reminders,...others}=value;if(Reminders&&Reminders!==current.Reminders)setCihReminderDraft(patient.chart,Reminders);if(Recalls&&Recalls!==current.Recalls)setCihRecallDraft(patient.chart,Recalls);setOtherAdded(others)}
  const [savedRows, setSavedRows] = useSessionState<Record<string, NoteRow[]>>(`notifications-saved:${patient.chart}`, {})

  const cfg = notificationTabs[tab]!
  const own = added[tab] ?? []
  const census=cihDocumentationCensus.use()
  cihCcmSource.use()
  useScreenReport({...cihCcmCtbRoutingOutcomes(patient.chart),...cihCcmOutcomes(patient.chart),...cihCcmSiblingOutcomes(patient.chart)})
  const sourceTasks=!!currentImmunizationTaskKind(patient.chart)||isHarbourTask(patient.chart)||isPostCovidSource(patient.chart)||isCihCcmSource(patient.chart)||census.chart===patient.chart&&['student','contact','death'].includes(census.profile??'')
  useCihWorkspaceSession()
  const taskExtras=useWorkspaceExtras()
  const [ccmAckFilter,setCcmAckFilter]=useState(false),[ccmCompleteFilter,setCcmCompleteFilter]=useState(false)
  const ccmSourceTasks=workspace.tasks.filter(t=>t.chart===patient.chart&&(!isCihCcmSource(patient.chart)||!!cihTaskMarks('ws-task-inbox',t).ack===ccmAckFilter&&!!cihTaskMarks('ws-task-inbox',t).comp===ccmCompleteFilter))
  const [taskMarks,setTaskMarks]=useState<Record<string,CihTaskMark>>({})
  const selectedTask=tab==='Tasks'?workspace.tasks.find(t=>cihTaskRowKey(t)===rowTaskKey()):undefined
  function rowTaskKey(){return String([...own,...ccmSourceTasks.map(t=>({key:cihTaskRowKey(t)}))][cur]?.key??'')}
  const currentTaskNotes=selectedTask?taskExtras.followUps[cihTaskRowKey(selectedTask)]??[]:[]
  useEffect(()=>{harbourTaskChartReview(patient.chart,tab,selectedTask)},[patient.chart,tab,selectedTask])
  useScreenReport(sourceTasks?{...censusContactOutcomes(patient.chart),censusChartTaskNotes:tab==='Tasks'?currentTaskNotes.length:0}: {})
  const workspaceRows: NoteRow[] = tab === 'Tasks'
    ? ccmSourceTasks.map((t) => ({
      key:cihTaskRowKey(t),flag: String(t.p ?? ''), att: '', due: String(t.due ?? ''), task: String(t.task ?? ''), ack: sourceTasks?({...cihTaskMarks('ws-task-inbox',t),...taskMarks[cihTaskRowKey(t)]}.ack?'Y':''):'', complete:sourceTasks?({...cihTaskMarks('ws-task-inbox',t),...taskMarks[cihTaskRowKey(t)]}.comp?'Y':''):'', linkedTo:String(t.linkedTo??''),group:String(t.group??''),
      created: String(t.created ?? ''), by: String(t.createdBy ?? ''), m: '', detail: String(t.detail ?? ''),
      to: String(t.team || t.assignee || ''),
    }))
    : tab === 'Messages'
      ? workspace.messages.filter((m) => m.chart === patient.chart).map((m) => ({
        flag: String(m.p ?? ''), att: '', sent: String(m.sent ?? m.created ?? MOIS_TODAY), subject: String(m.subject ?? m.task ?? ''),
        by: String(m.sentBy ?? m.createdBy ?? ''), m: '', detail: String(m.detail ?? ''), to: String(m.sentTo ?? m.assignee ?? ''),
      }))
      : []
  const rows: NoteRow[] = [...own, ...workspaceRows, ...(exportedRows as NoteRow[])]
  const row = rows[cur]
  useScreenReport(mhaLeaveSourceOutcomes(patient.chart))
  useScreenReport(historicalRecall2013Outcomes(patient.chart,tab==='Recalls'?row:undefined))
  useScreenReport(cihCcmSource.get().kind==='ctb'&&isCihCcmSource(patient.chart)?{cihCcmCtbOriginalSelected:tab==='Tasks'&&row?.key==='ccm-source-upstream-cii-1'}:{})
  const draft = own.some((r) => !r.saved)
  useScreenReport({cihDentalReminderSaved:tab==='Reminders'&&own.some(item=>item.saved==='saved'&&!!item.reminder?.toLowerCase().includes('dental')&&item.triggers==='Open Chart'),cihDentalRecallSaved:tab==='Recalls'&&own.some(item=>item.saved==='saved'&&item.code==='OTHER'&&item.due==='2026.10.18'&&item.grace==='0'&&!Number(item.repeat)&&!item.flag&&item.triggers==='Patient Arrival|Booking Appointment|Open Chart')})
  useScreenReport({ draft, rows: rows.length, record: own.some((r) => r.saved === 'saved') ? 'saved' : '', reminderSaved:tab==='Reminders'&&own.some(r=>r.saved==='saved'&&!!r.reminder), reminderStopped:tab==='Reminders'&&own.some(r=>r.saved==='saved'&&r.stop==='Y'), reminderStandardTriggers:tab==='Reminders'&&own.some(r=>r.saved==='saved'&&r.triggers==='Patient Arrival|Booking Appointment|Open Chart') })
  const [repeatChecked, setRepeatChecked] = useState(false)
  useScreenReport({recallRepeatChecked: tab === 'Recalls' && repeatChecked})
  useScreenReport({recallSavedRows:tab==='Recalls'?own.filter(item=>item.saved==='saved').length:0,recallStopped:tab==='Recalls'&&own.some(item=>item.saved==='saved'&&item.stop==='Y'),recallSuccessors:tab==='Recalls'?own.filter(item=>item.saved==='saved'&&item.successor==='Y').length:0,recallPublicHealthRows:tab==='Recalls'?own.filter(item=>item.saved==='saved'&&['ASQ','DEPSCREEN','TBSKINTEST','IMR5'].includes(item.code??'')&&item.grace==='0'&&!Number(item.repeat)&&!item.flag&&item.triggers==='Patient Arrival|Booking Appointment|Open Chart').length:0,recallRepeatSaved:tab==='Recalls'&&own.some(item=>item.saved==='saved'&&Number(item.repeat)>0),recallRepeatForDecremented:tab==='Recalls'&&own.some(item=>item.successor==='Y'&&item.repeatFor==='0'&&!Number(item.repeat)),recallDueFuture:tab==='Recalls'&&own.some(item=>item.successor==='Y'&&item.due==='2026.10.18')})

  useScreenReport(isCihMhsu2017(patient.chart)?cihMhsu2018Outcomes(patient.chart):{})
  useScreenReport({cihCoreExtendedLeaveRecallSaved:cihCoreRecallSaved(patient.chart),cihFallsRecallSaved:isCihFallsSource(patient.chart)&&tab==='Recalls'&&row?.saved==='saved'&&['1 MONTH','2 MONTH','3 MONTH'].includes(row.code??'')&&['2026.10.18','2026.11.17','2026.12.17'].includes(row.due??''),cihFallsRecallDue:row?.saved==='saved'?row.due??'':'',cihRecallSelectedCode:tab==='Recalls'?row?.code??'':'',cihRecallSelectedStopped:tab==='Recalls'&&row?.saved==='saved'&&row.stop==='Y',cihRecallSelectedGrace14:tab==='Recalls'&&row?.saved==='saved'&&row.grace==='14',cihRecallSelectedStandard:tab==='Recalls'&&row?.saved==='saved'&&['ASQ','DEPSCREEN','TBSKINTEST','IMR5'].includes(row.code??'')&&row.grace==='0'&&!Number(row.repeat)&&!row.flag&&row.triggers==='Patient Arrival|Booking Appointment|Open Chart',cihRecallSelectedFuture:tab==='Recalls'&&row?.saved==='saved'&&row.due==='2026.10.18',cihRecallCountTwoExhausted:tab==='Recalls'&&own.filter(item=>item.saved==='saved'&&item.successor==='Y').length===2&&own.some(item=>item.repeatFor==='0'&&!Number(item.repeat)),cihRecallAnnualSuccessor:tab==='Recalls'&&own.some(item=>item.saved==='saved'&&item.successor==='Y'&&item.repeatUnit==='Year(s)'&&item.repeat==='1'&&item.due==='2027.09.18'),cihRecallOpeningEligible:tab==='Recalls'?own.filter(item=>cihRecallCanTrigger(item,'Open Chart',MOIS_TODAY)).length:0})
  useScreenReport({cihSafetyReminderSaved:tab==='Reminders'&&own.some(item=>item.saved==='saved'&&['HOME RISK - HIGH','VIOLENCE RISK - HIGH','SUICIDE RISK - HIGH'].includes(item.reminder??'')&&item.triggers==='Patient Arrival|Booking Appointment|Open Chart'),cihSafetyRecallSaved:tab==='Recalls'&&own.some(item=>item.saved==='saved'&&['SUICIDE RISK','RISK HOME 1','RISK HOME 2','RISK HOME 3','RISK HOME 4'].includes(item.code??'')&&!!item.detail&&!!item.due),cihSafetyRecallStopped:tab==='Recalls'&&own.some(item=>item.saved==='saved'&&item.stop==='Y'&&['SUICIDE RISK','RISK HOME 1','RISK HOME 2','RISK HOME 3','RISK HOME 4'].includes(item.code??''))})
  useScreenReport({cihPreferenceRiskRecallSaved:patient.chart==='900140'&&tab==='Recalls'&&own.some(item=>item.saved==='saved'&&item.code==='OTHER'&&item.due==='2026.12.18'&&item.detail==='Fictional clinician-supplied Home Risk Assessment review date2026.12.18; no interval calculated.'),cihPreferenceDirectiveRecallSaved:patient.chart==='900140'&&tab==='Recalls'&&own.some(item=>item.saved==='saved'&&item.code==='OTHER'&&item.due==='2026.09.19'&&item.detail==='Fictional authorized-clinician supplied Mental Health Act directive review date2026.09.19. No legal expiry or certification calculated.'),cihPreferenceRoiRecallSaved:patient.chart==='900140'&&tab==='Recalls'&&own.some(item=>item.saved==='saved'&&item.code==='OTHER'&&item.due==='2026.12.18'&&item.detail==='Fictional supplied Release of Information permission renewal review date2026.12.18; no disclosure or interval calculated.')})
  useScreenReport({cihDep1MotherSaved:patient.chart==='900117'&&tab==='Recalls'&&own.some(item=>item.saved==='saved'&&item.code==='DEP1'&&item.detail==='EPDS positive.'),cihDep1ChildSaved:patient.chart==='900108'&&tab==='Recalls'&&own.some(item=>item.saved==='saved'&&item.code==='DEP1'&&item.detail==="EPDS positive; see mother's chart.")})
  useScreenReport({cihBpmhRecallSaved:patient.chart==='900139'&&tab==='Recalls'&&own.some(item=>item.saved==='saved'&&item.code==='MED REC'&&item.due==='2026.12.18'&&item.detail==='Fictional clinician-supplied Medication Reconciliation review date2026.12.18; no interval calculated.')})
  useScreenReport({cihMatureMinorReminderSaved:tab==='Reminders'&&own.some(item=>item.saved==='saved'&&item.reminder==='MATURE MINOR SENSITIVE IMMUNIZATION'&&item.triggers==='Patient Arrival|Booking Appointment|Open Chart'&&item.grace===''&&!item.flag)})
  useScreenReport({cihReminderSelectedSaved:tab==='Reminders'&&row?.saved==='saved',cihReminderSelectedReason:tab==='Reminders'?row?.reminder??'':'',cihReminderSelectedStandard:tab==='Reminders'&&row?.saved==='saved'&&row.triggers==='Patient Arrival|Booking Appointment|Open Chart'&&!row.repeat&&!row.flag&&!row.grace,cihReminderSelectedDetail:tab==='Reminders'?row?.detail??'':'',cihReminderSelectedStopped:tab==='Reminders'&&row?.saved==='saved'&&row.stop==='Y'})
  const setRow = (patch: Partial<NoteRow>) => {
    if (cur >= own.length) return
    setAdded((a) => ({ ...a, [tab]: (a[tab] ?? []).map((r, i) => (i === cur ? { ...r, ...patch, saved: undefined } : r)) }))
  }

  const newRecord = () => {
    if (tab === 'Tasks') { if(patient.chart==='900123'&&aefiId)openWindow('create-task',{chart:patient.chart,patient:`${patient.last}, ${patient.first}`,linkedTo:`AEFI - record id: ${aefiId}`,sourceProfile:'aefi'});else openWindow('chart-create-task'); return }
    if (tab === 'Messages') { if(patient.chart==='900123'&&aefiId)openWindow('create-message',{chart:patient.chart,patient:`${patient.last}, ${patient.first}`,linkedTo:'AEFI',recordId:aefiId,sourceProfile:'aefi'});else openWindow('chart-create-message'); return }
    if (tab === 'Reminders' || tab === 'Recalls') {
      const blank: NoteRow = tab === 'Reminders'
        ? { key:`reminder-${patient.chart}-${(added.Reminders??[]).length+1}`,flag: '', reminder: '', start: MOIS_TODAY, stop: '', m: '', created: `${MOIS_TODAY} 10:05`, by: SESSION_USER, triggers:TRIGGERS.join('|'),grace:'0' }
        : roi660Blank(patient.chart,{ key:`recall-${patient.chart}-${(added.Recalls??[]).length+1}`,flag: '', code: '', note: '', due: MOIS_TODAY, stop: '', m: '', created: `${MOIS_TODAY} 10:05`, by: SESSION_USER,repeat:'',repeatUnit:'Month(s)',stopWhen:'No End',grace:'90',triggers:'Patient Arrival' })
      setAdded((a) => ({ ...a, [tab]: [blank, ...(a[tab] ?? [])] }))
      setCur(0)
      }
  }
  const save = () => {
    if(tab==='Recalls'&&!roi660CanSave(patient.chart,added.Recalls??[]))return
    if(tab==='Tasks'&&sourceTasks){saveCihTaskMarks('ws-task-inbox',taskMarks);setTaskMarks({});workspaceStore.touch();return}
    const next:NoteRow[] = (tab==='Recalls'?mar264RecallStamp(patient.chart,historicalRecall2013Stamp(patient.chart,added[tab]??[])):added[tab]??[]).map(row => ({ ...row, ...(tab==='Recalls'&&cihProgrammeProfile(patient.chart)?.kind==='ngc'&&row.code==='NGC INTAKE'&&row.stop==='Y'?{stoppedAt:MOIS_TODAY,stoppedBy:SESSION_USER}:{}), saved: 'saved' }))
    if(tab==='Recalls'){
      const successors:NoteRow[]=[]
      for(const item of next){const future=cihRecallSuccessor(item,MOIS_TODAY);if(future){item.recurred='Y';successors.push({...future,key:`${item.key}-successor-${next.length+successors.length+1}`,successor:'Y',created:`${MOIS_TODAY} 10:05`,by:SESSION_USER})}}
      // Distinguish saving an exhausted repeat again from creating its last successor.
      setRepeatChecked(successors.length === 0 && next.length > 0 &&
        next.every(item => savedRows.Recalls?.some(row => row.key === item.key && row.stop === item.stop)))
      next.push(...successors)
      publishCihSavedRecalls(patient.chart,stampPath251Recalls(patient.chart,stampMhaLeaveRecalls(patient.chart,next)))
    }
    if(tab==='Reminders')publishCihSavedReminders(patient.chart,next)
    setAdded(values => ({ ...values, [tab]: tab==='Recalls'?stampPath251Recalls(patient.chart,stampMhaLeaveRecalls(patient.chart,next)):next }))
    setSavedRows(values => ({ ...values, [tab]: tab==='Recalls'?stampPath251Recalls(patient.chart,stampMhaLeaveRecalls(patient.chart,next)):next }))
  }
  const undo = () => {
    setAdded(values => ({ ...values, [tab]: tab==='Recalls'?cihSavedRecallStore.get()[patient.chart]?.saved??[]:tab==='Reminders'?cihSavedReminderStore.get()[patient.chart]?.saved??[]:savedRows[tab] ?? [] }))
  }

  const widths = COLUMN_WIDTHS[tab] ?? {}
  const columns = (cfg.columns as PBColumn<NoteRow>[])
    .filter((c) => c.key in widths)
    .map((c): PBColumn<NoteRow> => ({ ...c, width: widths[c.key] }))
    .map((c): PBColumn<NoteRow> => {
    if (c.key === 'stop' || c.key === 'ack' || c.key === 'complete') {
      return { ...c, render: (r,i) => <PBCheckbox checked={r[c.key] === 'Y'} tutorialId={sourceTasks&&tab==='Tasks'&&r.key?`host.mois.field.census-chart-task-${c.key}-${r.key}`:i===0?`host.mois.field.cih-reminder-${c.key}`:tab==='Recalls'?`host.mois.field.cih-recall-${c.key}-${i}`:undefined} onChange={on=>{if(sourceTasks&&tab==='Tasks'&&i>=own.length&&r.key){const field=c.key==='ack'?'ack':'comp';setTaskMarks(previous=>({...previous,[r.key!]:{...previous[r.key!],[field]:on}}));return}if(i<own.length){if(isCensusDeceased(patient.chart)&&tab==='Reminders'&&c.key==='stop'&&on){setDeathStopConfirm(i);return}setCur(i);setAdded(a=>({...a,[tab]:(a[tab]??[]).map((item,index)=>index===i?{...item,[c.key]:on?'Y':'',saved:undefined}:item)}))}}} /> }
    }
    if (tab === 'Recalls' && c.key === 'code') {
      return {
        ...c,
        render: (r, i) => (i < own.length && !r.saved
          ? (
            <PBDropDownDataWindow
              w="100%"
              listW={320}
              value={r.code}
              tutorialId="host.mois.field.recall-code"
              columns={[{ key: 'code', header: 'Code', width: 90 }, { key: 'description', header: 'Description' }]}
              rows={roi660Choices(patient.chart,mar264RecallChoices(patient.chart,path251RecallChoices(patient.chart,historicalRecall2013Choices(patient.chart,isMaternity257(patient.chart)?[...RECALL_CODES,...(maternity257Config()?.team==='MAT 1 PRG'?[{code:'MAT 1 PRG',description:'MAT 1 PRG RECALL'}]:[])]:isMhaLeaveSource(patient.chart)?[MHA_LEAVE_REASON]:isCihMhsu2017(patient.chart)?[...RECALL_CODES,...MHSU2018_RECALLS]:cihProgrammeProfile(patient.chart)?.kind==='ngc'?[...RECALL_CODES,PROGRAMME_NGC_INTAKE_RECALL]:coreDatasetKind(patient.chart)==='mhsu'?[...RECALL_CODES,CIH_CORE_EXTLEAVE]:isCihFallsSource(patient.chart)?[...RECALL_CODES,...[1,2,3].map(months=>({code:months+' MONTH',description:months+' month'}))]:RECALL_CODES))))}
              onSelect={(pick) => setRow({ code: pick.code, note: pick.description,...roi660LookupStamp(patient.chart,pick) })}
            />
          )
          : r.code),
      }
    }
    if (tab === 'Reminders' && c.key === 'start') return { ...c, render: (r,i) => i < own.length ? <PBInput value={r.start ?? ''} data-tutorial-id={i === 0 ? 'host.mois.field.cih-reminder-start' : undefined} onChange={event => { setCur(i); setAdded(values => ({ ...values, [tab]: (values[tab] ?? []).map((row,index) => index === i ? { ...row, start: event.target.value, saved: undefined } : row) })) }} /> : r.start }
    if(tab==='Tasks'&&c.key==='due'&&isCihCcmSource(patient.chart))return {...c,render:r=><PBInput value={cihCcmSource.get().taskDrafts[r.key??'']?.due??r.due??''} data-tutorial-id="host.mois.field.ccm-chart-task-due" onChange={e=>cihCcmTaskDraft(r.key??'',{due:e.target.value})}/>}
    if(tab==='Recalls'&&c.key==='due')return {...c,render:(r,i)=>i<own.length?<PBInput value={r.due??''} data-tutorial-id={i===0?'host.mois.field.cih-recall-due':undefined} onChange={event=>{setCur(i);setAdded(values=>({...values,[tab]:(values[tab]??[]).map((item,index)=>index===i?{...item,due:event.target.value,saved:undefined}:item)}))}}/>:r.due}
    if (tab === 'Reminders' && c.key === 'reminder') {
      return {
        ...c,
        render: (r, i) => (i < own.length && !r.saved
          ? <PBInput w="100%" value={r.reminder} data-tutorial-id="host.mois.field.reminder" onChange={(e) => setRow({ reminder: e.target.value })} />
          : r.reminder),
      }
    }
    return c
  })
  /* the last measured column keeps its width; white runs on to the frame */
  const tail = columns.length > 0 && columns[columns.length - 1]!.width !== undefined
  if (tail) columns.push(TAIL as PBColumn<NoteRow>)

  const onlyTwo = tab === 'Reminders' || tab === 'Recalls'
  const split = !!cfg.split
  const frameH = LIST_FRAME_H[tab] ?? 300
  return (
    <>
      <style href="mois-classic/notification" precedence="medium">{NOTIF_CSS}</style>
      {deathStopConfirm!==null&&<ModalWindow id="census-deceased-reminder-stop" title="Save Changes" onClose={()=>setDeathStopConfirm(null)} zIndex={100} windowStyle={{width:330,height:150}}><div style={{padding:16}}>Would you like to save changes to stop this reminder?</div><div className="pb-row" style={{justifyContent:'center',gap:16}}><PBButton command="census-deceased-reminder-yes" onClick={()=>{const next=(added.Reminders??[]).map((item,index)=>index===deathStopConfirm?{...item,stop:'Y',saved:'saved'}:item);publishCihSavedReminders(patient.chart,next);setAdded(values=>({...values,Reminders:next}));setSavedRows(values=>({...values,Reminders:next}));setDeathStopConfirm(null)}}>Yes</PBButton><PBButton command="census-deceased-reminder-no" onClick={()=>setDeathStopConfirm(null)}>No</PBButton></div></ModalWindow>}
      <PBViewHeader title="Notification" right={<ChartHeaderIdentity />} />
      {roi660.enabled&&roi660.message&&patient.chart==='900336'&&<div role="alert" style={{padding:6}}>{roi660.message}</div>}
      <PBCommandRow
        commands={[
          /* black on Responses - READ ONLY too (notification-responses.png):
             MOIS leaves the Task Bar alone and the read-only grids ignore it */
          { label: 'New Record', onClick: newRecord },
          { label: 'Delete Record' },
          /* Save and Undo are drawn enabled at rest — all five DEV captures
             of this window show the five buttons in full black. They only
             do something while a row is being added. */
          { label: 'Save', onClick:()=>{save();if(isCihCcmSource(patient.chart))saveCihCcmTaskDrafts()} },
          { label: 'Undo', onClick: undo },
          { label: 'Refresh',onClick:()=>cihCcmRefresh() },
        ]}
      />

      <ChartIdentityStrip noEncounter />

      <div className="pb-notif" style={{ flex: '1 1 auto', minHeight: 0, display: 'flex', padding: 3 }}>
        <PBTabs tabs={historicalRecall2013Enabled(patient.chart)?TABS.filter(item=>item!=='Responses - READ ONLY'):TABS} active={tab} onChange={(t) => { setTab(t); setCur(0) }} justified>
          <div className="pb-notif-list" style={{ height: frameH }}>
            <PBBand>{cfg.list}</PBBand>

            {/* each list has its own filter row above the grid */}
            {cfg.filters !== 'none' && (
              <div className="pb-notif-filter">
                {tab === 'Messages' && (<><PBInput style={at(113, 511, 0)} /><PBInput style={at(626, 138, 624)} /></>)}
                {cfg.filters === 'recall' && (<><PBInput style={at(16, 93, 0)} /><PBInput style={at(110, 421, 109)} /></>)}
                {cfg.filters === 'task' && (
                  <>
                    <PBInput style={at(121, 357, 0)} />
                    <span style={{ marginLeft: 499 - 478, flex: 'none', display: 'flex' }}><PBCheckbox checked={isCihCcmSource(patient.chart)?ccmAckFilter:undefined} onChange={value=>{setCcmAckFilter(value);setCur(0)}} tutorialId={isCihCcmSource(patient.chart)?'host.mois.field.ccm-chart-filter-ack':undefined}/></span>
                    <span style={{ marginLeft: 553 - 512, flex: 'none', display: 'flex' }}><PBCheckbox checked={isCihCcmSource(patient.chart)?ccmCompleteFilter:undefined} onChange={value=>{setCcmCompleteFilter(value);setCur(0)}} tutorialId={isCihCcmSource(patient.chart)?'host.mois.field.ccm-chart-filter-complete':undefined}/></span>
                  </>
                )}
                {cfg.filters === 'one' && <PBInput style={at(16, 515, 0)} />}
              </div>
            )}

            <div style={{ flex: '1 1 auto', minHeight: 0, display: 'flex' }}>
              <PBDataWindow
                flush
                gutter={!split}
                style={{ ['--pb-dw-gutter-width' as string]: '17px' }}
                rows={rows}
                current={cur}
                onCurrentChange={setCur}
                columns={columns}
                rowTutorialId={(item, i) => (i === 0 ? `host.mois.row.${tab === 'Recalls' ? 'recall' : tab === 'Reminders' ? 'reminder' : 'notification'}-first` : tab==='Tasks'&&isCihCcmSource(patient.chart)&&item.key?`host.mois.row.notification-${item.key}`:tab==='Recalls'&&i<own.length?`host.mois.row.cih-recall-${i}`:undefined)}
                empty={false}
              />
            </div>
          </div>

          {/* Responses stacks a second read-only grid instead of a detail pane */}
          {split && cfg.lower && (
            <div className="pb-notif-list" style={{ flex: '1 1 auto', marginTop: 2, marginBottom: 4 }}>
              <PBBand>{cfg.lower.list}</PBBand>
              <div style={{ flex: '1 1 auto', minHeight: 0, display: 'flex' }}>
                <PBDataWindow
                  flush
                  gutter={false}
                  rows={[]}
                  columns={(cfg.lower.columns as PBColumn<Record<string, string>>[]).map((c) => ({ ...c, width: LOWER_WIDTHS[c.key] }))}
                  empty={false}
                />
              </div>
            </div>
          )}

          {/* the detail under a list is drawn only for a row the list has */}
          {onlyTwo && (row
            ? <ReminderBand key={tab} recall={tab === 'Recalls'} row={row} onDetail={(v) => setRow({ detail: v })} onTriggers={v=>setRow({triggers:v})} onRecallPatch={setRow} />
            : <div style={{ flex: '1 1 auto', borderTop: '1px solid #9a9a9a', marginTop: 1 }} />)}
          {tab === 'Tasks' && (
            <div style={{ flex: '1 1 auto', minHeight: 0, display: 'flex', flexDirection:'column', padding: '5px 6px 4px' }}>
              <CihDocumentationRoleBand/><PBTabs tabs={['Detail', `Follow Up Notes (${sourceTasks?currentTaskNotes.length:0})`]} active={lower === 'Detail' ? 'Detail' : `Follow Up Notes (${sourceTasks?currentTaskNotes.length:0})`} onChange={setLower} compact face>
                {lower === 'Detail' ? (row ? <TaskDetail row={row} onMark={sourceTasks&&row.key?(field,on)=>setTaskMarks(previous=>({...previous,[row.key!]:{...previous[row.key!],[field]:on}})):undefined} /> : null) : sourceTasks?<CihChartTaskFollowUp task={selectedTask}/>:null}
              </PBTabs>
            </div>
          )}
          {tab === 'Messages' && <MessageDetail row={row} />}
        </PBTabs>
      </div>
    </>
  )
}

const label = (text: ReactNode, w?: number) => <FormLabel w={w} flex={!!w}>{text}</FormLabel>

/* the Reminders / Recalls detail band */
function ReminderBand({ recall, row, onDetail, onTriggers,onRecallPatch }: { recall: boolean; row?: NoteRow; onDetail: (v: string) => void; onTriggers:(value:string)=>void;onRecallPatch:(value:Partial<NoteRow>)=>void }) {
  const triggers = new Set((row?.triggers??(recall?'Patient Arrival':TRIGGERS.join('|'))).split('|'))
  const stopWhen=row?.stopWhen??'No End'
  return (
    <div data-tutorial-id="host.mois.group.notification-detail" style={{ flex: '1 1 auto', minHeight: 0, display: 'flex', flexDirection: 'column', borderTop: '1px solid #9a9a9a', padding: '6px 10px 4px' }}>
      <div style={{ display: 'grid', gridTemplateColumns: '230px 158px 204px 1fr', columnGap: 14, flex: '1 1 auto', minHeight: 0 }}>
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          {label('Detail:')}
          <PBTextArea
            key={row?.created ?? 'none'}
            value={row?.detail ?? ''}
            onChange={(e) => onDetail(e.target.value)}
            data-tutorial-id="host.mois.field.notification-detail"
            style={{ flex: '1 1 auto', height: 104, marginTop: 3 }}
          />
        </div>
        <div data-tutorial-id="host.mois.group.triggering-event">
          {label('Triggering Event:')}
          {TRIGGERS.map((t) => (
            <div key={t} style={{ padding: '1px 0' }}>
              <PBCheckbox label={t} checked={triggers.has(t)} tutorialId={`host.mois.field.cih-trigger-${t.toLowerCase().replace(/[^a-z0-9]+/g,'-')}`} onChange={on=>{const next=new Set(triggers);on?next.add(t):next.delete(t);onTriggers(TRIGGERS.filter(x=>next.has(x)).join('|'))}} />
            </div>
          ))}
        </div>
        <div data-tutorial-id="host.mois.group.recurring">
          {label('Recurring (if applicable):')}
          <div className="pb-row" style={{ gap: 4, paddingLeft: 8, marginTop: 4 }}>
            {label('Repeat every')}{recall?<><PBInput w={32} value={row?.repeat??''} onChange={e=>onRecallPatch({repeat:e.target.value})} data-tutorial-id="host.mois.field.cih-recall-repeat"/><PBSelect w={74} options={['Month(s)','Year(s)']} value={row?.repeatUnit??'Month(s)'} onChange={e=>onRecallPatch({repeatUnit:e.target.value})} data-tutorial-id="host.mois.field.cih-recall-repeat-unit"/></>:<><PBInput w={32} value={row?.repeat??''} onChange={e=>onRecallPatch({repeat:e.target.value})} data-tutorial-id="host.mois.field.cih-reminder-repeat"/><PBInput w={58} value="Month(s)" readOnly/></>}
          </div>
          {recall && Number(row?.repeat)>0 && (
            <div style={{ paddingLeft: 8, marginTop: 8 }}>
              {label('Stop when:')}
              {['No End', 'Repeat for', 'End By'].map((s) => (
                <div key={s} style={{ paddingLeft: 4 }}><PBRadio name="recall-stop-when" label={s} checked={stopWhen === s} onChange={() => onRecallPatch({stopWhen:s})} tutorialId={`host.mois.field.cih-recall-stop-${s.toLowerCase().replaceAll(' ','-')}`}/>{stopWhen===s&&s==='Repeat for'&&<PBInput w={36} value={row?.repeatFor??''} onChange={e=>onRecallPatch({repeatFor:e.target.value})} data-tutorial-id="host.mois.field.cih-recall-repeat-for"/>}{stopWhen===s&&s==='End By'&&<span><PBInput w={80} value={row?.endBy??''} onChange={e=>onRecallPatch({endBy:e.target.value})} data-tutorial-id="host.mois.field.cih-recall-end-by"/><small>Source: ITS investigating End By operation.</small></span>}</div>
              ))}
            </div>
          )}
        </div>
        <div data-tutorial-id="host.mois.group.other-items" style={{ display: 'grid', gridTemplateColumns: '78px 1fr', rowGap: 3, alignContent: 'start' }}>
          <span className="pb-form__label" style={{ gridColumn: 'span 2' }}>Other Items:</span>
          <span className="pb-form__label" style={{ textAlign: 'right' }}>Flag Item:</span><PBCheckbox label="Highlight Row" checked={row?.flag==='Y'} onChange={on=>onRecallPatch({flag:on?'Y':''})} tutorialId={recall?'host.mois.field.cih-recall-flag':'host.mois.field.cih-reminder-flag'}/>
          <span className="pb-form__label" style={{ textAlign: 'right' }}>{recall ? 'Due Date:' : 'Start Date:'}</span>
          <PBInput w={82} value={(recall ? row?.due : row?.start) ?? ''} readOnly />
          <span className="pb-form__label" style={{ textAlign: 'right' }}>Grace Per.:</span>{recall?<PBInput w={38} value={row?.grace??'90'} onChange={e=>onRecallPatch({grace:e.target.value})} align="center" data-tutorial-id="host.mois.field.cih-recall-grace"/>:<PBInput w={38} value={row?.grace??'0'} onChange={event=>onRecallPatch({grace:event.target.value})} align="center" data-tutorial-id="host.mois.field.cih-reminder-grace"/>}
          <span /><span>(days before due)</span>
          <span className="pb-form__label" style={{ textAlign: 'right' }}>Stopped By:</span><span>{row?.stoppedBy}{row?.stoppedAt?` ${row.stoppedAt}`:''}</span>
        </div>
      </div>
      <div className="pb-row" style={{ gap: 12, paddingTop: 4, flex: 'none' }}>
        {label('Record Created:')}<span style={{ width: 240 }}>{row?.created ? `${row.created}  ${row.by ?? ''}` : ''}</span>
        {label('Last Modified:')}
      </div>
    </div>
  )
}

/* the Tasks tab's Detail page */
function TaskDetail({ row,onMark }: { row?: NoteRow;onMark?:(field:'ack'|'comp',on:boolean)=>void }) {
  const pri = row?.flag || 'M'
  const patient=usePatient(),source=cihCcmSource.use(),editable=isCihCcmSource(patient.chart)&&['cii','cn','ctb'].includes(source.kind??''),draft=source.taskDrafts[row?.key??'']??{}
  const patch=(value:{user?:string;detail?:string;p?:string;task?:string})=>{if(editable&&row?.key)cihCcmTaskDraft(row.key,value)}
  return (
    <div data-tutorial-id="host.mois.group.task-detail" style={{ flex: '1 1 auto', minHeight: 0, display: 'grid', gridTemplateColumns: '84px 1fr 1fr', rowGap: 4, padding: '4px 8px', alignContent: 'start' }}>
      {label("Resp'blty:")}
      <span className="pb-row" style={{ gap: 6 }}><PBSelect w={180} options={editable?[...CIH_CCM_ROLES]:[row?.to??'']} value={draft.user??row?.to??''} onChange={event=>patch({user:event.target.value})} data-tutorial-id={editable?'host.mois.field.ccm-chart-task-responsibility':undefined}/>(User)</span>
      <span>Created By: {row?.by ?? ''}</span>
      <span />
      <span className="pb-row" style={{ gap: 6 }}><PBSelect w={180} options={['']} />(Team)</span>
      <span>{row?.created ?? ''}</span>
      {label('Priority:')}
      <span className="pb-row" style={{ gap: 18, gridColumn: 'span 2' }}>
        {[['L', 'Low'], ['M', 'Medium'], ['H', 'High'], ['V', 'V. High']].map(([c, l]) => <PBRadio key={c} name="task-priority" label={l} checked={(draft.p??pri)===c} onChange={()=>patch({p:c})} tutorialId={editable?'host.mois.field.ccm-chart-task-priority-'+c.toLowerCase():undefined}/>)}
      </span>
      {label('Due:')}<span style={{ gridColumn: 'span 2' }}><PBInput w={90} value={row?.due ?? ''} readOnly /></span>
      {label('Status:')}
      <span><PBCheckbox label="Acknowledged" checked={row?.ack==='Y'} onChange={on=>onMark?.('ack',on)} /><br /><PBCheckbox label="Completed" checked={row?.complete==='Y'} onChange={on=>onMark?.('comp',on)} /></span>
      <span>Linked to: {row?.linkedTo??''}</span>
      {label('Group:')}<span style={{ gridColumn: 'span 2' }}><PBSelect w={200} options={[row?.group??'']} /></span>
      {editable&&<>{label('Task:')}<PBInput value={draft.task??row?.task??''} onChange={event=>patch({task:event.target.value})} data-tutorial-id="host.mois.field.ccm-chart-task-subject" style={{gridColumn:'span 2'}}/></>}
      {label('Detail:')}
      <PBTextArea key={row?.task ?? 'none'} value={editable?draft.detail??row?.detail??'':undefined} defaultValue={!editable?row?.detail??'':undefined} onChange={event=>patch({detail:event.target.value})} data-tutorial-id={editable?'host.mois.field.ccm-chart-task-detail':undefined} rows={4} style={{ gridColumn: 'span 2' }} />
    </div>
  )
}

/* The Messages tab's lower half: a Detail / Attachments tab set on the left
   and the Sent To / Copied To grids at the right (notification-messages.png,
   DEV 1:1: tabs from 487, page to 1072; the grids 1077–1285, Sent To 120 ·
   Ack 40 · Comp the rest, Copied To from y 600). Detail is drawn only for a
   message the list has; Attachments was captured on an empty list only, so
   its page stays blank. */
function MessageDetail({ row }: { row?: NoteRow }) {
  const pri = row?.flag || 'M'
  const [page, setPage] = useState('Detail')
  return (
    <div data-tutorial-id="host.mois.group.message-detail" style={{ flex: '1 1 auto', minHeight: 0, display: 'flex', gap: 5, padding: '1px 6px 4px' }}>
      <div style={{ flex: '1 1 auto', minWidth: 0, display: 'flex' }}>
        <PBTabs tabs={['Detail', 'Attachments']} active={page} onChange={setPage} compact face>
          {page === 'Detail' && row && (
            <div style={{ flex: '1 1 auto', display: 'grid', gridTemplateColumns: '74px 1fr', rowGap: 5, alignContent: 'start', padding: '5px 6px' }}>
              {label('Priority:')}
              <span className="pb-row" style={{ gap: 18 }}>
                {[['L', 'Low'], ['M', 'Medium'], ['H', 'High'], ['V', 'V. High']].map(([c, l]) => <PBRadio key={c} name="message-priority" label={l} checked={pri === c} />)}
              </span>
              {label('Linked to:')}<span />
              {label('Subject:')}<PBInput w="100%" value={row.subject ?? ''} readOnly />
              {label('Detail:')}<PBTextArea key={row.subject ?? 'none'} defaultValue={row.detail ?? ''} rows={5} />
            </div>
          )}
        </PBTabs>
      </div>
      <div style={{ width: 208, flex: 'none', display: 'flex', flexDirection: 'column', gap: 2 }}>
        {(['Sent To', 'Copied To'] as const).map((who) => (
          <div key={who} style={{ flex: '1 1 0', minHeight: 0, display: 'flex', border: '1px solid #6d6d6d', background: 'var(--pb-window)' }}>
            <PBDataWindow
              flush
              gutter={false}
              rows={who === 'Sent To' && row?.to ? [{ to: row.to, ack: '', comp: '' }] : []}
              columns={[
                { key: 'to', header: who, width: 120 },
                { key: 'ack', header: 'Ack', width: 40, align: 'center' },
                { key: 'comp', header: 'Comp', align: 'center' },
              ]}
              empty={false}
            />
          </div>
        ))}
      </div>
    </div>
  )
}
