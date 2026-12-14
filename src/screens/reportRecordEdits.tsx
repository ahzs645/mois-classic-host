import {PAPER2023_ORIGINAL} from '../data/cih-paper-recovery2023-contract'
import {paperRecovery2023,isPaperRecovery2023,paper2023Readonly,paper2023CanChange,paper2023CanDelete,commitPaper2023BackupDelete} from '../data/cih-paper-recovery2023-source'
import {scp2017ReportProfile,validScp2017Report,scp2017RecordOutcomes} from '../data/cih-scp2017-records'
import {CihScp2017ReportLookup} from './CihScp2017ReportLookup'
import {phaseIICleanupOutcomes} from '../data/cih-phaseii-cleanup'
import {phaseIIFacilityTagState,phaseIIFacilityTagOutcomes,commitPhaseIIFacilityTag} from '../data/cih-phaseii-facility-tag'
import {isPhaseIICompositions,phaseIIHistoryTerm,validPhaseIIProcedure,phaseIIHistoryOutcomes} from '../data/cih-phaseii-compositions'
import {CihPhaseIIHistoryLookup} from './CihPhaseIIHistoryLookup'
import {isCihMhsu2017,cihMhsu2017Outcomes} from '../data/cih-mhsu-2017-source'
import {CihMhsu2017Lookup} from './CihMhsu2017Lookup'
import {cihMultiReportSnapshot} from '../data/cih-multi-report-source'
import {isCihMrrSource,cihMrrOutcomes} from '../data/cih-mrr-source'
import { useMemo, useState } from 'react'
import { CURRENT_USER } from '../data/tasks'
import { MOIS_TODAY } from '../data/patients'
import { usePatient } from '../data/patient-context'
import { cihReportMove, emptyReportFolder, newLocalReport, reportIdentity, reportScope } from '../data/cih-report-move'
import { documentAttachmentBinding, useCihDocumentAttachments } from '../data/cih-document-attachments'
import { rowsFromExport } from '../data/charts/to-rows'
import { reportFieldKeys } from '../data/charts/detail'
import { PBMessageBox, PBTextArea } from '../pb'
import { ModalWindow } from './dialogKit'
import type { MoisRecord } from '../data/charts'
import { useScreenReport } from '../host/screen-state'
import { PBButton, type PBCommand } from '../pb'
import { RecordHistoryDialog, useRecordSignature } from './ChartBasicsWindows'
import { MoveReportPrintWindow } from './MoveReportPrintWindow'
import { useDraftRecords } from './listKit'

/* ============================================================================
   New Record / Delete Record, and the signature link, for the clinical report
   folders ClinicalReportView draws (Imaging, Consults, Procedures, Paper
   Forms and the rest).

   art. 304655 (the Task Bar): New Record "creates an empty record in the
   folder you are in", Delete Record "deletes the selected record". So New
   puts a blank row at the top of the list and makes it current, and Delete
   takes the current row out of the list — in this session only; the export
   behind the list is never written. Measures and Preferences keep their own
   New / Save handling and pass straight through.
   ========================================================================= */

type Listed = { row: Record<string, string>; record: MoisRecord | undefined; src: number }

export function useReportRecordEdits(
  node: string,
  rows: Record<string, string>[],
  records: MoisRecord[],
  cur: number,
  setCur: (i: number) => void,
  /* the CIH source record workflow (report move, attachment bindings) runs
     only in a CIH lesson session; every other chart keeps the plain grid */
  cihSession = false,
) {
  const patient = usePatient()
  const state = cihReportMove.use()
  paperRecovery2023.use()
  useScreenReport(patient.chart==='900145'?cihMultiReportSnapshot(patient.chart):{})
  const attachments = useCihDocumentAttachments()
  phaseIIFacilityTagState.use()
  useScreenReport(phaseIIFacilityTagOutcomes(patient.chart))
  const phaseIIFacility=isPhaseIICompositions(patient.chart)&&node==='admissions'
  const scpReport=scp2017ReportProfile(patient.chart,node)
  const [scpLookup,setScpLookup]=useState(false)
  useScreenReport(scp2017RecordOutcomes(patient.chart))
  const phaseIIProcedure=isPhaseIICompositions(patient.chart)&&node==='procedures'
  const [phaseIILookup,setPhaseIILookup]=useState(false)
  useScreenReport({...phaseIICleanupOutcomes(patient.chart),...phaseIIHistoryOutcomes(patient.chart)})
  const historicalMhsu = isCihMhsu2017(patient.chart) && ['socialhx','interventions'].includes(node)
  const [historicalLookup,setHistoricalLookup]=useState(false)
  useScreenReport(isCihMhsu2017(patient.chart)?cihMhsu2017Outcomes(patient.chart):{})
  const managed = scpReport || phaseIIFacility || phaseIIProcedure || historicalMhsu || (cihSession && (node === 'documents' || node === 'consults')) || (node === 'socialhx' && isCihMrrSource(patient.chart))
  const scope = reportScope(patient.chart, node)
  const saved = state.folders[scope] ?? emptyReportFolder()
  const [drafts, setDrafts] = useState<Record<string, MoisRecord>>({})
  const [removed, setRemoved] = useState<string[]>([])
  const [deleting, setDeleting] = useState<null | 'confirm' | 'reason'>(null)
  const [printing, setPrinting] = useState(false)
  const [reason, setReason] = useState('')
  const baseline = [...Object.values(saved.records).filter(entry => !records.some(record => reportIdentity(record) === reportIdentity(entry))).reverse(), ...records.map(record => saved.records[reportIdentity(record)] ?? record)].filter(record => !saved.removed.includes(reportIdentity(record)))
  const currentRecords = [...Object.values(drafts).filter(entry => !baseline.some(record => reportIdentity(record) === reportIdentity(entry))).reverse(), ...baseline.map(record => drafts[reportIdentity(record)] ?? record)].filter(record => !removed.includes(reportIdentity(record)))
  const current = currentRecords[cur]
  const currentBinding = current ? documentAttachmentBinding(patient.chart, current, attachments, node) : null
  const copied = Object.values(state.printed).find(entry => entry.file === currentBinding?.file)
  const fieldsCopied = !!current && !!copied && current.str_description === copied.source.str_note && current.str_order_by === copied.source.str_author && current.dtm_finish_date?.replaceAll('.', '/') === copied.source.dtm_date?.replaceAll('.', '/') && current.str_facility === (copied.source.str_facility ?? '') && current.str_filler_ref_no === (copied.source.str_filler_ref_no ?? '') && current.str_report === (copied.source.str_comment ?? copied.source.str_note ?? '')
  useScreenReport(node==='socialhx'&&isCihMrrSource(patient.chart)?cihMrrOutcomes(patient):{})
  useScreenReport(managed ? { rows: currentRecords.length, draft: Object.keys(drafts).length > 0, reportRecordSaved: !!current && !!saved.records[reportIdentity(current)] && !drafts[reportIdentity(current)], reportMoveFieldsCopied: fieldsCopied, reportMoveTargetAttached: !!copied, reportMoveSourcePrinted: Object.keys(state.printed).length > 0, reportMoveSourceDeleted: Object.values(state.folders).some(folder => folder.removed.some(id => Object.keys(state.printed).some(key => key.endsWith(':'+id))) && folder.removed.every(id => !!folder.reasons[id])), ...(deleting ? { dialog: deleting === 'confirm' ? 'report-delete-confirm' : 'report-delete-reason' } : {}) } : {})
  const enabled = !managed && node !== 'measures' && node !== 'prefs'
  const base = useMemo(() => rows.map((row, i): Listed => ({ row, record: records[i], src: i })), [records, rows])
  const d = useDraftRecords<Listed>({
    base,
    keyOf: (x) => String(x.src),
    cur,
    setCur,
    active: enabled,
    blank: () => ({ row: {}, record: undefined, src: -1 }),
    multiNew: true,
    disableDelete: false,
    wire: ['New Record', 'Delete Record'],
  })

  // The plain consultation folder only creates a local blank row. Check
  // the selected row on Save and leave the empty draft available for Undo.
  const [rejectedDraft, setRejectedDraft] = useState<Listed | null>(null)
  const blankConsult = node === 'consults' && enabled && d.list[cur]?.src === -1
  useScreenReport(enabled ? { rows: d.list.length, draft: d.drafts.length > 0,
    blankConsultSaveRefused: blankConsult && rejectedDraft === d.list[cur] } : {})
  const plainCommands = (cmds: PBCommand[]) => d.commands(cmds).map(command =>
    blankConsult && command?.label === 'Save'
      ? { ...command, onClick: () => setRejectedDraft(d.list[cur] ?? null) }
      : command)

  const change = (label: string, value: string, index?: number, tab?: string) => {
    if (!managed || !current) return
    let key = reportFieldKeys(label, current)[0]
    if (node === 'consults' && label === 'Date:') key = tab === 'Detail' ? index === 4 ? 'dtm_transcribed_date' : 'dtm_report_date' : index === 2 ? 'dtm_finish_date' : 'dtm_report_date'
    if(phaseIIProcedure&&label==='Date:'&&tab==='Detail'&&index===2)key='dtm_finish_date'
    if (key && (!isPaperRecovery2023(patient.chart)||paper2023CanChange(patient.chart,current,key))) setDrafts(all => ({ ...all, [reportIdentity(current)]: { ...current, [key!]: value } }))
  }
  const sourceUnsavedOriginal=!!drafts[PAPER2023_ORIGINAL]
  const sourceDelete=paper2023CanDelete(patient.chart,current,sourceUnsavedOriginal)
  const managedCommands = (cmds: PBCommand[]) => cmds.map(command => { if (!command) return command; const actions: Record<string, () => void> = {
    'Print': () => { if (current) setPrinting(true) },
    'New Record': () => { const record = {...newLocalReport(patient.chart,node),...(scpReport&&node==='procedures'?{str_order_type:'PROCEDURE'}:{})}; setDrafts(all => ({ ...all, [reportIdentity(record)]: record })); setCur(0) },
    'Save': () => { if(isPaperRecovery2023(patient.chart)&&paper2023Readonly(patient.chart,current))return;if(scpReport&&Object.values(drafts).some(record=>!validScp2017Report(patient.chart,node,record)))return;if(phaseIIProcedure&&Object.values(drafts).some(r=>!validPhaseIIProcedure(patient.chart,r)))return;cihReportMove.set(previous => ({ ...previous, folders: { ...previous.folders, [scope]: { records: { ...saved.records, ...drafts }, removed: [...new Set([...saved.removed, ...removed])], reasons: { ...saved.reasons, ...Object.fromEntries(removed.map(id => [id, reason])) } } } })); setDrafts({}); setRemoved([]);if(phaseIIFacility)commitPhaseIIFacilityTag(patient.chart) },
    'Undo': () => { setDrafts({}); setRemoved([]); setReason('') },
    'Delete Record': () => { if (current && (isPaperRecovery2023(patient.chart)?sourceDelete:!currentBinding?.file && !currentBinding?.otherAttachments)) { setReason(''); setDeleting('confirm') } },
  }; return actions[command.label] ? { ...command, disabled: command.label === 'Delete Record' && (isPaperRecovery2023(patient.chart)?!sourceDelete:(!!currentBinding?.file || !!currentBinding?.otherAttachments)), onClick: actions[command.label] } : command })
  const windows = deleting === 'confirm' ? <PBMessageBox title="Confirm: Delete record" icon="warn" buttons={[{ label: 'Yes', value: 'yes', default: true, command: 'report-delete-yes' }, { label: 'No', value: 'no', command: 'report-delete-no' }]} onClose={answer => setDeleting(answer === 'yes' ? 'reason' : null)}>Are you sure you want to delete this record?</PBMessageBox> : deleting === 'reason' ? <ModalWindow id="report-delete-reason" title="Delete Current Record" report onClose={() => setDeleting(null)} windowStyle={{ width: 447, height: 288 }}><div style={{ padding: 18, display: 'grid', gridTemplateColumns: '88px 1fr', gap: 6 }}><span>User Name:</span><b>{CURRENT_USER.name}</b><span>Date:</span><span>{MOIS_TODAY}</span><span>Time:</span><span>14:43</span><span style={{ marginTop: 12 }}>Reason:</span><PBTextArea value={reason} data-tutorial-id="host.mois.field.report-delete-reason" onChange={event => setReason(event.target.value)} /><div className="pb-row" style={{ gridColumn: '1 / -1', justifyContent: 'center', marginTop: 12 }}><PBButton command="report-delete-reason-continue" disabled={!reason.trim()} onClick={() => { if(isPaperRecovery2023(patient.chart)){if(commitPaper2023BackupDelete(patient.chart,current,reason,sourceUnsavedOriginal)){setCur(0);setDeleting(null)}return} if (current) { setRemoved(all => [...all, reportIdentity(current)]); setCur(0) }; setDeleting(null) }}>Continue</PBButton><PBButton command="report-delete-reason-cancel" onClick={() => setDeleting(null)}>Cancel</PBButton></div></div></ModalWindow> : null
  return { sourcePatch:(patch:MoisRecord)=>{if(scpReport&&current)setDrafts(all=>({...all,[reportIdentity(current)]:{...current,...patch}}))},sourceLookup:()=>{if(scpReport&&current)setScpLookup(true)},rows: managed ? rowsFromExport(node, currentRecords.map(record => ({ ...record, num_attachments: String(documentAttachmentBinding(patient.chart, record, attachments, node).otherAttachments + (documentAttachmentBinding(patient.chart, record, attachments, node).file ? 1 : 0)) }))) : d.list.map((x) => x.row), records: managed ? currentRecords : d.list.map((x) => x.record), commands: managed ? managedCommands : plainCommands, change: managed ? change : undefined, windows: <>{scpLookup&&current&&<CihScp2017ReportLookup node={node} onClose={()=>setScpLookup(false)} onPick={term=>{const next={...current,str_code:term.code,str_code_term:term.description,str_description:term.description,str_code_system:'',cih_scp_source:'24806890',...(node==='procedures'?{str_order_type:'PROCEDURE'}:{})};setDrafts(all=>({...all,[reportIdentity(next)]:next}));setScpLookup(false)}}/>}{phaseIIProcedure&&current&&<PBButton command="phaseii-procedure-code" onClick={()=>setPhaseIILookup(true)}>Code (...)</PBButton>}{phaseIILookup&&current&&<CihPhaseIIHistoryLookup kind="procedure" onClose={()=>setPhaseIILookup(false)} onPick={key=>{const next=phaseIIHistoryTerm(patient.chart,current,key);if(next)setDrafts(all=>({...all,[reportIdentity(next)]:next}));setPhaseIILookup(false)}}/>}{historicalMhsu && current && <PBButton command="mhsu2017-advanced-lookup" onClick={()=>setHistoricalLookup(true)}>Advanced Lookup</PBButton>}{historicalLookup && current && <CihMhsu2017Lookup chart={patient.chart} node={node} record={current} onClose={()=>setHistoricalLookup(false)} onSelect={record=>setDrafts(all=>({...all,[reportIdentity(record)]:record}))}/>}{windows}{printing && current && <MoveReportPrintWindow node={node} record={current} onClose={() => setPrinting(false)} />}</> }
}

/** A record's identity for its Record History: its own `id_*` key. */
export function recordKeyOf(chart: string, node: string, record: MoisRecord | undefined): string {
  const id = record ? Object.entries(record).find(([k, v]) => k.startsWith('id_') && k !== 'id_chart' && k !== 'id_encounter' && v)?.[1] : undefined
  return `${chart}:${node}:${id ?? 'new'}`
}

/**
 * The blue SIGNED / UNSIGNED link at the bottom right of a clinical window,
 * and the Record History window it opens (art. 304732 `a2e5c9af…png`,
 * `d600f569…png`). A record that arrived over an interface starts signed;
 * one entered in MOIS starts unsigned; signing or unsigning in Record History
 * changes the link.
 */
export function SignatureLink({ recordKey, source, hidden }: { recordKey: string; source?: string; hidden?: boolean }) {
  const signed = useRecordSignature(recordKey, source)
  const [open, setOpen] = useState(false)
  if (hidden) return null
  return (
    <>
      <PBButton bare className="pb-link" command="signature" onClick={() => setOpen(true)}>
        {signed ? 'SIGNED' : 'UNSIGNED'}
      </PBButton>
      {open && <RecordHistoryDialog recordKey={recordKey} signed={signed} onClose={() => setOpen(false)} />}
    </>
  )
}
