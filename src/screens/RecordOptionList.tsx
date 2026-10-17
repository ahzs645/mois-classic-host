import {isCurrentPreviousAefi,currentPreviousAefiMessageContext} from '../data/cih-current-aefi-previous-documentary'
import {phaseI175OrderTaskArgs} from '../data/cih-phasei175-orders'
import {phaseI175B12SourceOrder,phaseI175B12RecallArgs} from '../data/cih-phasei175-b12-recall'
import {phaseI175ViolencePreference} from '../data/cih-phasei175-preferences'
import {postpartumOriginTaskArgs} from '../data/cih-postpartum-origins'
import {nhvc119TaskArgs} from '../data/cih-nhvc119-source'
import {isCheat265PgScan} from '../data/cih-cheatsites265-pgscan-source'
import {isCheat265Redirect} from '../data/cih-cheatsites265-redirect-source'
import {isCheat265Gat} from '../data/cih-cheatsites265-gat-source'
import {harbourFaxRecordLink} from '../data/cih-harbour-fax-source'
import {isHfc251Snapshot} from '../data/cih-programme251-hfc-snapshot-source'
import {isSus251OrderPaper} from '../data/cih-programme251-sus-paper-source'
import {isCprpSource} from '../data/cih-cprp-source'
import {aefiManagerEnabled,aefiManagerContext} from '../data/cih-aefi-manager-outgoing'
import {deleteCarePlanTag} from '../data/chartSession'
import {isPhaseIIFacilityRecord,phaseIIFacilityTagIndex,notePhaseIIFacilityTagChange} from '../data/cih-phaseii-facility-tag'
import {cihProgrammeProfile} from '../data/cih-programme-source'
import {isClericalSource} from '../data/cih-clerical-phase-two'
import {useEncounterSession} from '../host/encounterArea'
import {cihRcdSource} from '../data/cih-rcd-source'
import {censusScanningOutcomes} from '../data/cih-census-scanning'
import {appendCihMultiReportFile,removeCihMultiReportFiles} from '../data/cih-multi-report-source'
import { cihOrderWorkflowBasketRows } from '../data/cih-order-workflow'
import { useState, type MouseEvent as ReactMouseEvent, type ReactNode } from 'react'
import { useChartExport, recordsForNode } from '../data/chart-records'
import type { MoisRecord } from '../data/charts'
import { documentAttachmentBinding, documentAttachmentKey, useCihDocumentAttachments, unlinkDocumentAttachment, replaceDocumentAttachment } from '../data/cih-document-attachments'
import { useCihDocuments } from '../data/cih-document-session'
import { AttachmentListWindow } from './AttachmentListWindow'
import { AddAttachmentDialog } from './AddAttachmentDialog'
import { PBMessageBox } from '../pb'
import { usePatient } from '../data/patient-context'
import { useScreenReport } from '../host/screen-state'
import type { PBCommand, PBMenuItem } from '../pb'
import { useOpenWindow } from './areaWindowRegistry'
import { RECORD_OPTION_WINDOWS, reviewKeyOf } from './RecordOptionWindows'
import { recordKeyOf } from './reportRecordEdits'
import { contextPoint, RowContextMenu, type ContextMenuAt } from './RowContextMenu'
import { DesktopLayer } from './StageWindow'
import { tagRecordFor, TagToCarePlanDialog } from './TagToCarePlanDialog'

/* ============================================================================
   The right-click Option List on a clinical chart folder's record.

   PROVENANCE
   - user capture 2026-09-25 #34 (v02.31.23, Imaging Reports) and #35
     (v02.31.23, Consult Reports) — the current build, which outranks the
     manual below; both folders drop the same fifteen items:
       New Record · Delete Record · Save Changes |
       Create Task · Create Message · Create Reminder · Create Recall ·
       View Recalls · Mark for Review · Tag to Care Plan |
       Attachments |
       Audit Report · Access Control |
       Workflow Summary
     There is no Acknowledge History item any more: the v02.20 captures'
     last group (302837 `2702f065…png`, Measurements: "Acknowledge History ·
     Show History") is Workflow Summary on the current build, and it opens
     the record's Workflow Summary window (RecordOptionWindows), which holds
     the Acknowledgement History the old item showed.
   - 302837 (v02.20.04, Measurements) is still the only capture of the
     Measures list; its Show History ("In the Measures folder, shows the
     history for this item", 304682) stays after Workflow Summary there.
   - 304731 `fc801c1c…png` (v02.20.04, Consult Reports): the same list down to
     Tag to Care Plan, cropped by the Tag Information to Care Plan window it
     opened.
   - 304682 (Right Clicks): the items' meanings; Audit Report is also
     Ctrl+Shift+A. 303741: "Imaging, Consults, Procedures, Documents and Paper
     Forms … Mark for Review", and the same Acknowledgements / Workflow
     Summary rail on Measures, Imaging, Consults, Procedures, Facility
     Admissions, Documents and Orders.
   Documents adds Attach / Unattach / Open File (303741) and keeps its own
   screen, so it is not in this set.

   What each item does:
     New Record / Delete Record / Save Changes  the folder's own command
       buttons (New Record, Delete Record, Save), so both routes agree
     Create Task / Create Message  Create New Task / Message, linked to the
       record (303596, 303597)
     Create Recall / View Recalls  the Notifications windows
     Mark for Review  Mark Record for Review (303764); the review then shows
       in this record's Workflow Summary and on the folder's rail
     Tag to Care Plan  Tag Information to Care Plan for the record clicked
       (304731) — not the folder's first row
     Attachments  the Attachments window
     Audit Report / Access Control / Workflow Summary  RecordOptionWindows
     Show History  Measures' Show History window (302837)
   Create Reminder has no window on this stage and does nothing.

   The list reports `host.dialog = 'record-option-list'` while it is down, so
   a lesson can grade "the menu is open"; items are anchored
   `host.mois.menu.context.<item>` by RowContextMenu. Rows are anchored
   `host.mois.row.<node>-<index>` so `host.mois.rightClickRow` can reach them.
   ========================================================================= */

/** The folders whose records carry this list (ClinicalReportView nodes). */
export const OPTION_LIST_FOLDERS = new Set(['measures', 'imaging', 'consults', 'procedures', 'paper', 'admissions', 'documents'])

/** The tag window the frame opens for a folder's first row, here opened for
    the record right-clicked; it reports itself as the frame's would. */
function TagWindow({ node, source, onClose }: { node: string; source?: MoisRecord; onClose: () => void }) {
  useScreenReport({ dialog: 'tag-to-care-plan' })
  return (
    <DesktopLayer>
      <TagToCarePlanDialog node={node} source={source} onOk={onClose} onClose={onClose} />
    </DesktopLayer>
  )
}

export function useRecordOptionList({ node, record, commands, setCur, sourceOrderTaskOnly = false }: {
  node: string
  /** Narrow captured service-request task route, enabled only for a clean saved Order. */
  sourceOrderTaskOnly?: boolean
  /** the record current in the folder (after a right-click, the one clicked) */
  record: MoisRecord | undefined
  /** the folder's command row, so the menu's New / Delete / Save press the same buttons */
  commands: PBCommand[]
  setCur: (index: number) => void
}): {
  active: boolean
  onContextMenu: (event: ReactMouseEvent<HTMLElement>) => void
  rowTutorialId?: (row: unknown, index: number) => string
  /** the popup itself: render it inside the grid's positioned box */
  menu: ReactNode
  /** the windows it raises that the folder draws (Tag to Care Plan) */
  windows: ReactNode
  /** the rail's View Detail... — the same window the Workflow Summary item opens */
  openAttachments: () => void
  openWorkflowSummary: () => void
} {
  const patient = usePatient()
  const sourcePhaseI175B12Order=node==='orders'&&!!phaseI175B12SourceOrder(patient.chart,record?.id_order??'')
  const sourcePhaseI175Preference=node==='prefs'&&!!phaseI175ViolencePreference(patient.chart,record?.id_chart_preference)
  const sourceAefi=node==='events'&&aefiManagerEnabled(patient.chart)
  const sourcePreviousAefi=node==='events'&&isCurrentPreviousAefi(patient.chart)
  const sourceArea=useEncounterSession()
  const sourceHfcOrder=node==='orders'&&isHfc251Snapshot(patient.chart)&&!!record?.id_order
  const active = sourcePhaseI175B12Order || sourcePhaseI175Preference || sourceHfcOrder || sourceAefi || sourcePreviousAefi || OPTION_LIST_FOLDERS.has(node) || (sourceOrderTaskOnly && node==='orders' && !!record?.id_order)
  const [at, setAt] = useState<ContextMenuAt>(null)
  const [tagging, setTagging] = useState(false)
  const [untagging,setUntagging]=useState(false)
  const [unlinking, setUnlinking] = useState(false)
  const [attachmentList, setAttachmentList] = useState(false)
  const [attaching, setAttaching] = useState(false)
  const attachments = useCihDocumentAttachments()
  const files = useCihDocuments()
  const open = useOpenWindow()
  useScreenReport(censusScanningOutcomes(patient.chart))
  const data = useChartExport()

  const named = tagRecordFor(node, data, record)
  const value = node === 'measures' && record
    ? [record.str_value && `Value: ${record.str_value}${record.str_units ? ` ${record.str_units}` : ''}`, record.str_flag && `Flag: ${record.str_flag}`].filter(Boolean).join('   ')
    : ''
  const recordKey = recordKeyOf(patient.chart, node, record)
  const binding = (node === 'documents' || node === 'consults' || node === 'measures' || (node==='orders'&&(isCheat265PgScan(patient.chart)||isCheat265Redirect(patient.chart)||isCheat265Gat(patient.chart)||isCprpSource(patient.chart)||patient.chart==='900229'||isSus251OrderPaper(patient.chart)))) && record ? documentAttachmentBinding(patient.chart, record, attachments, node) : null
  useScreenReport(binding ? { documentAttachmentLinked: !!binding.file, documentAttachmentUnlinked: binding.unlinks > 0 && !binding.file, documentAttachmentReplaced: binding.replacements > 0, documentAttachmentRecordId: String(record?.id_document ?? ''), documentAttachmentCount: binding.otherAttachments + (binding.file ? 1 : 0), documentAttachmentMode: binding.mode, documentAttachmentSourcePresent: !!binding.file && files.files.some(file => file.name === binding.file), ...(unlinking ? { dialog: 'document-unlink-confirm' } : attaching ? { dialog: 'add-attachment' } : {}) } : {})
  const about = { recordKey, category: named.category, date: named.date, description: named.description, value }
  const who = { chart: patient.chart, patient: `${patient.last}, ${patient.first}`.toUpperCase() }
  const rcdRecordLink=cihRcdSource.get()[patient.chart]?.role==='coordinator'&&node==='measures'&&!!record?.id_measure
  const linkedTo = harbourFaxRecordLink(patient.chart,node,record)??(rcdRecordLink ? `Measure - record id: ${record?.id_measure}` : sourceOrderTaskOnly ? `Order - record id: ${record?.id_order ?? ''}` : [named.category, named.date, named.description].filter(Boolean).join(' '))
  const press = (label: string) => commands.find((c) => c?.label === label)?.onClick

  const sourceOrderRow = sourceOrderTaskOnly ? cihOrderWorkflowBasketRows('ws-orders').find(row => row.chart===patient.chart && row.sourceOrderId===record?.id_order) : undefined
  const items: PBMenuItem[] = sourcePhaseI175B12Order ? [{label:'Create Recall',onSelect:()=>{const args=phaseI175B12RecallArgs(patient.chart,record?.id_order??'');if(args)open('phasei175-b12-recall',args)}}] : sourcePreviousAefi ? [{label:'Create Message',disabled:!currentPreviousAefiMessageContext(patient.chart,record?.id_adverse_event??''),onSelect:()=>{const context=currentPreviousAefiMessageContext(patient.chart,record?.id_adverse_event??'');if(context)open('create-message',{...who,...context})}}] : sourceAefi ? [
    {label:'Create Message',disabled:!record?.id_adverse_event,onSelect:()=>{const event=record?.id_adverse_event;if(event&&aefiManagerContext(patient.chart,event,'message'))open('create-message',{...who,linkedTo:'AEFI',recordId:event,sourceProfile:'aefi'})}},
    {label:'Create Task',disabled:!record?.id_adverse_event,onSelect:()=>{const event=record?.id_adverse_event;if(event&&aefiManagerContext(patient.chart,event,'task'))open('create-task',{...who,linkedTo:`AEFI - record id: ${event}`,sourceProfile:'aefi'})}},
  ] : sourceOrderTaskOnly&&!sourceHfcOrder ? [
    ...(cihRcdSource.get()[patient.chart]?.role==='coordinator'?[{label:'Attachments',disabled:!record?.id_order,onSelect:()=>{if(record?.id_order){const target=documentAttachmentKey(patient.chart,record,'orders');sourceArea.update(s=>({...s,attachTarget:target}));open(record.str_link?'cih-rcd-order-attachments':'add-attachment',{order:record.id_order,target})}}}]:[]),
    ...(['900167','900168'].includes(patient.chart)||!!cihProgrammeProfile(patient.chart)||cihRcdSource.get()[patient.chart]?.role==='coordinator'?[{label:'Create Message',disabled:!record?.id_order,onSelect:()=>{if(record?.id_order)open('create-message',{...who,linkedTo})}}]:[]),
    { label:'Create Task', disabled:!record?.id_order, onSelect:()=>{ if(record?.id_order)open('create-task',{...who,linkedTo,...phaseI175OrderTaskArgs(patient.chart,record),...nhvc119TaskArgs(patient.chart,record),...postpartumOriginTaskArgs(patient.chart)}) } },
    { label:'Workflow Summary', disabled:!sourceOrderRow, onSelect:()=>{ if(sourceOrderRow)open('basket-workflow-summary',{...who,folder:'ws-orders',row:sourceOrderRow,detail:sourceOrderRow.report,recordDate:sourceOrderRow.ordDate}) } },
  ] : [
    { label: 'New Record', onSelect: press('New Record') },
    { label: 'Delete Record', disabled: !record, onSelect: press('Delete Record') },
    { label: 'Save Changes', onSelect: press('Save') },
    { sep: true },
    { label: 'Create Task', onSelect: () => { open('create-task', { ...who, linkedTo }) } },
    /* on Measures a PHQ-9 questionnaire row opens New Message, which can send
       it to the patient (302837 `563168db…`; MeasureEntryWindows.tsx) */
    { label: 'Create Message', onSelect: () => { open(node === 'measures' ? 'measure-create-message' : 'create-message', { ...who, linkedTo }) } },
    { label: 'Create Reminder',...(sourcePhaseI175Preference?{onSelect:()=>open('phasei175-preference-reminder',{chart:patient.chart,preferenceId:record?.id_chart_preference})}:{}) },
    { label: 'Create Recall', onSelect: () => { open('create-recall', who) } },
    { label: 'View Recalls', onSelect: () => { open('patient-recall-list', who) } },
    { label: 'Mark for Review', disabled: !record, onSelect: () => { open('mark-for-review', { rowKey: reviewKeyOf(recordKey) }) } },
    { label: 'Tag to Care Plan', disabled: !record, onSelect: () => {if(node==='admissions'&&isPhaseIIFacilityRecord(patient.chart,record)&&phaseIIFacilityTagIndex(patient.chart)>=0)setUntagging(true);else setTagging(true)} },
    { sep: true },
    ...(node === 'documents' ? [
      { label: 'Attachments', disabled: !record, onSelect: () => setAttachmentList(true) },
      { label: 'Attach File', disabled: !record || !!binding?.file, onSelect: () => setAttaching(true) },
      { label: 'Unattach File', disabled: !record || !binding?.file, onSelect: () => setUnlinking(true) },
      { label: 'Open File', disabled: !record || !binding?.file, onSelect: () => open('document-file', { index: recordsForNode(data, 'documents').findIndex(row => row.id_document === record?.id_document) }) },
    ] : [{ label: 'Attachments', onSelect: () => { (node === 'consults'||node==='measures') ? setAttachmentList(true) : open('add-attachment') } }]),
    { sep: true },
    { label: 'Audit Report', disabled: !record, onSelect: () => { open(RECORD_OPTION_WINDOWS.auditReport, about) } },
    { label: 'Access Control', disabled: !record, onSelect: () => { open(RECORD_OPTION_WINDOWS.accessControl, about) } },
    { sep: true },
    { label: isClericalSource(patient.chart)?'Acknowledge History':'Workflow Summary', disabled: !record, onSelect: () => { open(isClericalSource(patient.chart)?'cih-clerical-ack-history':patient.chart==='900145'?'cih-multi-report-workflow':RECORD_OPTION_WINDOWS.workflowSummary,patient.chart==='900145'?{node,recordId:record?.id_document??record?.id_order}:about) } },
    ...(node === 'measures' ? [{ label: 'Show History', disabled: !record, onSelect: () => { open('show-history') } }] : []),
  ]

  /* the row under the pointer becomes current first, as a left click would
     make it — MOIS acts on the row right-clicked (MedicationView does the
     same); a click below the last row opens the list on no record */
  const onContextMenu = (event: ReactMouseEvent<HTMLElement>) => {
    if (!active) return
    const tr = (event.target as HTMLElement).closest('tbody tr')
    if (tr?.parentElement) {
      const i = Array.from(tr.parentElement.children).indexOf(tr)
      if (i >= 0) setCur(i)
    }
    setAt(contextPoint(event))
  }

  return {
    active,
    onContextMenu,
    rowTutorialId: active && node !== 'measures' ? (_row, index) => `host.mois.row.${node}-${index}` : undefined,
    menu: at && active ? <RowContextMenu at={at} items={items} onClose={() => setAt(null)} reportDialog="record-option-list" /> : null,
    openAttachments: () => { if (binding?.file) setAttachmentList(true); else setAttaching(true) },
    windows: <>{untagging&&<DesktopLayer><PBMessageBox title="Tag to Care Plan" icon="question" buttons={[{label:'Yes',value:'yes',command:'phaseii-untag-yes'},{label:'No',value:'no',command:'phaseii-untag-no'}]} onClose={answer=>{if(answer==='yes'&&isPhaseIIFacilityRecord(patient.chart,record)){const index=phaseIIFacilityTagIndex(patient.chart);if(index>=0){deleteCarePlanTag(patient.chart,index);notePhaseIIFacilityTagChange(patient.chart,'remove')}}setUntagging(false)}}>Would you like to remove?</PBMessageBox></DesktopLayer>}{attachmentList && record && <AttachmentListWindow target={documentAttachmentKey(patient.chart, record, node)} exported={0} boundFile={{ file: binding?.file ?? null, note: record.str_note ?? record.str_description ?? '' }} additionalFiles={['900145','900233'].includes(patient.chart)?binding?.additionalFiles:undefined} onSourceFileRemovals={patient.chart==='900145'?removed=>removeCihMultiReportFiles(patient.chart,record,node,removed):undefined} onDeleteBoundFile={() => unlinkDocumentAttachment(patient.chart, record, node)} onAddAttachment={() => { setAttachmentList(false); setAttaching(true) }} onClose={() => setAttachmentList(false)} />}{tagging && <TagWindow node={node} source={record} onClose={() => setTagging(false)} />}{unlinking && record && <DesktopLayer><PBMessageBox title="Confirm: Unlink file" icon="warn" buttons={[{ label: 'Yes', value: 'yes', default: true, command: 'document-unlink-yes' }, { label: 'No', value: 'no', command: 'document-unlink-no' }]} onClose={answer => { if (answer === 'yes') unlinkDocumentAttachment(patient.chart, record); setUnlinking(false) }}>Would you like to remove / unlink the file currently associated with this record?</PBMessageBox></DesktopLayer>}{attaching && record && <DesktopLayer><AddAttachmentDialog fileLocation={(node === 'consults'||node==='measures') ? 'OneDrive' : 'Temp'} target={documentAttachmentKey(patient.chart, record, node)} onClose={() => setAttaching(false)} onOk={() => setAttaching(false)} onFilesAttached={(selected, move) => { if(patient.chart==='900145'){for(const file of selected)appendCihMultiReportFile(patient.chart,record,file.file,move,node)}else if (selected[0]) replaceDocumentAttachment(patient.chart, record, selected[0].file, move, node) }} /></DesktopLayer>}</>,
    openWorkflowSummary: () => { open(patient.chart==='900145'?'cih-multi-report-workflow':RECORD_OPTION_WINDOWS.workflowSummary,patient.chart==='900145'?{node,recordId:record?.id_document??record?.id_order}:about) },
  }
}
