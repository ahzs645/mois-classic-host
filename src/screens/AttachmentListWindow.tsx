import {projectCurrentImmHistoryAttachmentLog} from '../data/cih-current-immunization-history-document'
import {projectRecovery563Attachments,openRecovery563Paper} from '../data/cih-downtime563-recovery'
import {projectNhvsuc132Attachment,openNhvsuc132Original} from '../data/cih-nhvsuc132-paper'
import {isTbCurrentConsentPaper,tbCurrentConsentPaper,tbCurrentConsentPaperBound,projectTbCurrentConsentPaper} from '../data/cih-tb-current-consent-paper'
import {isCheat265PgScan,cheat265PgScanFiles} from '../data/cih-cheatsites265-pgscan-source'
import {projectConsistent269Attachments} from '../data/cih-consistent269-source'
import {isCheat265Redirect,cheat265RedirectFiles} from '../data/cih-cheatsites265-redirect-source'
import {isCheat265Gat,cheat265GatFiles} from '../data/cih-cheatsites265-gat-source'
import {isHarbourRoi,harbourRoiPaperFiles,projectHarbourRoiAttachments} from '../data/cih-harbour-roi-source'
import {isCtaFinal,ctaFinalPaperFiles,projectCtaFinalAttachments} from '../data/cih-cta-final-source'
import {isSus251Paper,sus251PaperFiles,projectSus251PaperAttachments} from '../data/cih-programme251-sus-paper-source'
import {isPath251Papers,path251PaperFiles,projectPath251PaperAttachments} from '../data/cih-programme251-path-paper-source'
import {useEffect} from 'react'
import {TB2017_RX_CHANGE_OLD_RX,TB2017_RX_CHANGE_NEW_RX} from '../data/cih-tb2017-rx-change-contract'
import {isTb2017RxChange,tb2017RxChangeInitialAttachmentLog,projectTb2017RxChangeAttachmentLog,openTb2017RxChangePaper} from '../data/cih-tb2017-rx-change'
import {openTb2017CdHubPaper} from '../data/cih-tb2017-cdhub'
import {nhvcViolenceDraftSource,nhvcViolencePaperFiles,nhvcViolencePreference} from '../data/cih-nhvc-violence-draft'
import {tb2017DueLetterFile} from '../data/cih-tb2017-source'
import {root40KnownPaper,projectRoot40PaperAttachments} from '../data/cih-root40-handoff-papers'
import {isMeasures70457124,measures70457124PaperFiles} from '../data/cih-measures-70457124-source'
import {isMhaLeaveSource,mhaLeavePaperFiles,projectMhaLeaveAttachments} from '../data/cih-mha-leave-source'
import {cprpPaperFiles} from '../data/cih-cprp-source'
import {ciiOojPaperFiles,projectCiiOojAttachment,isCiiOoj} from '../data/cih-cii-ooj-source'
import {intake157Enabled,intake157PaperFiles} from '../data/cih-intake157-plan'
import {careContactRoiPaperFiles,projectCareContactRoiAttachments} from '../data/cih-care-contact-roi'
import {tbClientLetterForFile,cihTbRecommendations} from '../data/cih-tb-recommendation-followups'
import {oatPaperFiles} from '../data/cih-oat-papers'
import {oatRiskPapers,oatRiskPaperOutcomes} from '../data/cih-oat-risk-papers'
import {rcdSourcePaper,cihRcdRetainInitialAttachmentLog} from '../data/cih-rcd-source-forms'
import {cihHimInitialAttachmentLog,projectCihHimAttachmentLog,isCihHim,HIM_PDF} from '../data/cih-him-rcd'
import {censusScanPaperFiles} from '../data/cih-census-scanning'
import {cihMultiReportPaperAttachments} from '../data/cih-multi-report-papers'
import {wellnessPaperSource,wellnessPaperFiles,projectWellnessPaperAttachments} from '../data/cih-wellness-paper-source'
import {wellnessCssrsFormId} from '../data/cih-wellness-paper-contract'
import {sourceMoca247} from '../data/cih-source-moca247'
import {sourceMoca247FormId} from '../data/cih-source-moca247-contract'
import {cihTrainingPaperAttachments} from '../data/cih-training-paper-attachments'
import {useEncounterSession} from '../host/encounterArea'
import {useScreenReport} from '../host/screen-state'
import {useCihWrongNotes,cihWrongNoteOutcomes,detachCihWrongNoteAttachment} from '../data/cihWrongNotes'
import { Fragment, useState, type ReactNode } from 'react'
import { MOIS_TODAY } from '../data/patients'
import { useReportDialog, useSessionState } from '../host/screen-windows'
import { usePatient } from '../data/patient-context'
import { PBMessageBox, PBButton, PBCheckbox, PBDataWindow, PBInput, PBLookup, PBTextArea, PBSelect } from '../pb'
import { ModalWindow, type ModalWindowProps } from './dialogKit'
import { useAttachedLetters } from '../data/letterDocs'
import { beginLetter,docOfType,setLetterFlow } from '../data/letterFlow'
import { useOpenWindow } from './areaWindowRegistry'

/* ============================================================================
   Document / Attachment List — what Attachment opens on a record that
   already has one.

   "When adding a 2nd, 3rd, 4th, etc. attachment to the same Encounter the
   Attachment window will look slightly different. It will now show an
   attachment list … Press New Record (which will enter a new line in the
   Attachment List) and then press Add Attachment and follow the previously
   mentioned steps." (303793)

   PROVENANCE: 303793 `0f6603c1…png` (the current build, Windows 10 frame):
   a paper-clip icon and "Document / Attachment List"; a flat toolbar New
   Record · Delete Record · Save · Add Attachment · Open Attachment · Unlink
   Attachment with Close at the right; the grid Date · Author · "…" ·
   Document Type · Note · S · M · Link · paper clip; under it Note (with
   "File Name:" at the right), Attending "…", Primary Recipient "…", Author
   "…", Copies To "…", Responsible Org. "…", Facility, Transcribed + Date,
   Facility Ref., Service Event "…", Facility Loc., Comment.

   AddAttachmentDialog draws this in place of itself while the record it was
   opened for already carries an attachment; Add Attachment hands back to it.
   Rows: one per attachment filed on the stage (kept in the frame session by
   the record they hang from) and one unnamed row per attachment the chart
   export already counts, whose documents the stage does not carry.

   Anchors: host.mois.dialog.attachment-list; host.mois.command.attach-list-
   {new-record, delete-record, save, add-attachment, open-attachment,
   unlink-attachment, close}; rows host.mois.row.attach-list-<n>.
   ========================================================================= */

/* --- the window, whichever capture it is drawn from ----------------------
   One MOIS window drawn from three captures of three builds, each keeping
   its own toolbar, columns and detail block:
     AttachmentListWindow (below)       303793 `0f6603c1…` — current build
     ManualEntryView DocumentAttachmentListWindow
                                        303489 `b5550316…` — Data Exchange
     WorkspaceWindows BasketAttachmentsDialog
                                        303765 `30cd15ce…`, `cc577eb0…`
   `DocumentAttachmentFrame` is the modal window and its face; the flat
   toolbar the 303793 and 303765 builds share is `AttachmentToolbar` (303489
   has the older Task Bar, the kit's PBCommandRow). */
export function DocumentAttachmentFrame({ face, toolbar, children, ...window }: Omit<ModalWindowProps, 'title' | 'children'> & {
  title?: ReactNode
  /** the window face's background (303793 white, 303765 the face grey) */
  face?: string
  toolbar: ReactNode
  children: ReactNode
}) {
  return (
    <ModalWindow title="Document / Attachment List" {...window}>
      <div style={{ display: 'flex', flexDirection: 'column', flex: '1 1 auto', minHeight: 0, ...(face ? { background: face } : null) }}>
        {toolbar}
        {children}
      </div>
    </ModalWindow>
  )
}

const TOOLS = [
  ['new-record', 'New Record', '\u{1F5CB}'], ['delete-record', 'Delete Record', '✕'], ['save', 'Save', '\u{1F4BE}'],
  ['add-attachment', 'Add Attachment'], ['open-attachment', 'Open Attachment'], ['unlink-attachment', 'Unlink Attachment'],
] as const
export type AttachmentTool = (typeof TOOLS)[number][0] | 'close'

/** The flat toolbar: New Record · Delete Record · Save · Add Attachment ·
    Open Attachment · Unlink Attachment, Close at the right. Each button is
    `host.mois.command.{prefix}{tool}` and reports its press. */
export function AttachmentToolbar({ prefix, height, divided, icons, closeTint, on }: {
  /** `attach-list-` (303793) / `attach-` (303765) */
  prefix: string
  height: number
  /** a rule between the buttons (303793) */
  divided?: boolean
  /** New Record / Delete Record / Save carry their glyphs (303793) */
  icons?: boolean
  /** Close on a light-blue tile (303793) */
  closeTint?: string
  on: Partial<Record<AttachmentTool, () => void>>
}) {
  const tool = (id: AttachmentTool, label: string, icon?: string) => (
    <PBButton
      bare
      className="pb-cmdrow__btn"
      style={{ width: 'auto', padding: '0 8px', border: 0, ...(divided ? { borderRight: '1px solid #c8c8c8' } : null), background: 'transparent' }}
      command={`${prefix}${id}`}
      onClick={() => on[id]?.()}
    >
      {icons && icon && <span style={{ marginRight: 4 }}>{icon}</span>}{label}
    </PBButton>
  )
  const close = tool('close', 'Close')
  return (
    <div className="pb-row" style={{ gap: 0, height, flex: 'none', borderBottom: '1px solid #a0a0a0', background: '#f0f0f0' }}>
      {TOOLS.map(([id, label, icon]) => <Fragment key={id}>{tool(id, label, icon)}</Fragment>)}
      <span style={{ flex: '1 1 auto' }} />
      {closeTint ? <span style={{ background: closeTint, alignSelf: 'stretch', display: 'flex' }}>{close}</span> : close}
    </div>
  )
}

export type AttachmentListRow = {
  date: string; author: string; docType: string; note: string; file: string
  /** a row for an attachment the export counts but does not carry: it has no file name to show */
  exported?: boolean
  letterId?:string
  cihWrongFile?:boolean
}

/** The attachments the stage has filed on one record, by chart and record. */
export function useAttachmentLog(target: string | null) {
  const { chart } = usePatient()
  useScreenReport(oatRiskPaperOutcomes(chart))
  const changedTbRx=isTb2017RxChange(chart)
  const [ordinaryRows,setOrdinary]=useSessionState<AttachmentListRow[]>(`attachment-log:${chart}:${target ?? ''}`,cihRcdRetainInitialAttachmentLog(chart,target)??cihHimInitialAttachmentLog(chart,target)??[])
  const [sourceLogs,setSourceLogs]=useSessionState<Record<string,AttachmentListRow[]>>(`tb2017-rx-change-attachment-logs:${chart}`,changedTbRx?Object.fromEntries([TB2017_RX_CHANGE_OLD_RX,TB2017_RX_CHANGE_NEW_RX].map(id=>['rx:'+id,tb2017RxChangeInitialAttachmentLog(chart,'rx:'+id)??[]])):{})
  const rows=changedTbRx?(sourceLogs[target??'']??[]):ordinaryRows
  const set=(change:AttachmentListRow[]|((current:AttachmentListRow[])=>AttachmentListRow[]))=>changedTbRx?setSourceLogs(current=>({...current,[target??'']:typeof change==='function'?change(current[target??'']??[]):change})):setOrdinary(change)
  useEffect(()=>projectRecovery563Attachments(chart,target,rows),[chart,target,rows])
  useEffect(()=>projectCurrentImmHistoryAttachmentLog(chart,target,rows),[chart,target,rows])
  useEffect(()=>{projectNhvsuc132Attachment(chart,target,rows);projectConsistent269Attachments(chart,target,rows)},[chart,target,rows])
  useEffect(()=>{projectTb2017RxChangeAttachmentLog(chart,target,rows)},[chart,target,rows])
  useEffect(()=>{projectPath251PaperAttachments(chart,target,rows)},[chart,target,rows])
  useEffect(()=>{projectTbCurrentConsentPaper(chart,target,rows)},[chart,target,rows])
  useEffect(()=>{projectSus251PaperAttachments(chart,target,rows)},[chart,target,rows])
  useEffect(()=>{projectCtaFinalAttachments(chart,target,rows)},[chart,target,rows])
  projectCihHimAttachmentLog(chart,target,rows)
  useEffect(()=>projectHarbourRoiAttachments(chart,target,rows),[chart,target,rows])
  projectCareContactRoiAttachments(chart,target,rows)
  projectCiiOojAttachment(chart,target,rows)
  projectMhaLeaveAttachments(chart,target,rows)
  return [rows,(change:AttachmentListRow[]|((current:AttachmentListRow[])=>AttachmentListRow[]))=>set(current=>{const next=typeof change==='function'?change(current):change;projectCurrentImmHistoryAttachmentLog(chart,target,next);projectRecovery563Attachments(chart,target,next);projectNhvsuc132Attachment(chart,target,next);projectConsistent269Attachments(chart,target,next);projectTb2017RxChangeAttachmentLog(chart,target,next);projectCihHimAttachmentLog(chart,target,next);projectCareContactRoiAttachments(chart,target,next);projectHarbourRoiAttachments(chart,target,next);projectCiiOojAttachment(chart,target,next);projectMhaLeaveAttachments(chart,target,next);projectPath251PaperAttachments(chart,target,next);projectTbCurrentConsentPaper(chart,target,next);projectRoot40PaperAttachments(chart,target,next);projectWellnessPaperAttachments(chart,target,next);projectSus251PaperAttachments(chart,target,next);projectCtaFinalAttachments(chart,target,next);return next})] as const
}

export function AttachmentListWindow({ target, exported, onAddAttachment, onClose, boundFile, onDeleteBoundFile, additionalFiles, onSourceFileRemovals,onOpenFile }: {
  /** the record the attachments hang from (`encounter:<id>`, `rx:<id>` …) */
  target: string | null
  /** attachments the chart export already counts on the record */
  exported: number
  onAddAttachment: () => void
  onClose: () => void
  boundFile?: { file: string | null; note: string }
  additionalFiles?:string[]
  onOpenFile?:(file:string)=>boolean
  onSourceFileRemovals?:(files:string[])=>void
  onDeleteBoundFile?: () => void
}) {
  const [confirmDelete, setConfirmDelete] = useState(false)
  const [sourceTypeDraft,setSourceTypeDraft]=useState<Record<string,string>>({})
  useReportDialog(confirmDelete ? 'report-attachment-delete-confirm' : 'attachment-list')
  const [log,setLog] = useAttachmentLog(target)
  const source=useCihWrongNotes(),encounters=useEncounterSession();cihTbRecommendations.use()
  const [removedFiles,setRemovedFiles]=useState<string[]>([]),[denied,setDenied]=useState(false)
  const [protectedSave, setProtectedSave] = useState(false)
  useScreenReport({...cihWrongNoteOutcomes(),cihWrongAttachmentRemovalDenied:denied,
    protectedAttachmentSave: denied && protectedSave && !removedFiles.length})
  const { chart } = usePatient()
  useScreenReport(oatRiskPaperOutcomes(chart))
  const [letters]=useAttachedLetters()
  const openWindow=useOpenWindow()
  const linkedLetters=target?.startsWith('encounter:')?letters.filter(letter=>letter.chart===chart&&letter.encounterId===target.slice('encounter:'.length)):[]
  const base: AttachmentListRow[] = boundFile ? (boundFile.file ? [{ date: MOIS_TODAY, author: '', docType: 'ATTACHMENT', note: boundFile.note, file: boundFile.file },...(additionalFiles??[]).map(file=>({date:MOIS_TODAY,author:'TRAINING',docType:'ATTACHMENT',note:'Second distinct supplied administrative PDF; no clinical contents.',file}))] : []) : [
    ...(source?.attachmentLinks.filter(link=>link.chart===chart&&`encounter:${link.encounter}`===target).map(link=>({date:MOIS_TODAY,author:'TRAINING',docType:'ATTACHMENT',note:'Fictional supplied document retained for authorized chart correction',file:link.file,cihWrongFile:true}))??[]),
    ...linkedLetters.map(letter=>({date:letter.date,author:letter.author,docType:letter.type,note:letter.note||letter.template,file:'',letterId:letter.id})),
    ...log.filter(row=>!source?.attachmentLinks.some(link=>link.chart===chart&&`encounter:${link.encounter}`===target&&link.file===row.file)),
    ...Array.from({ length: exported }, () => ({ date: '', author: '', docType: 'ATTACHMENT', note: '', file: '', exported: true })),
  ]
  const [added, setAdded] = useState<AttachmentListRow[]>([])
  const rows = [...base, ...added].filter(row=>!removedFiles.includes(row.file))
  // Pending removals are local to the list until Save. Expose identities as
  // flags only, so unrelated chart filenames never enter a tutorial snapshot.
  useScreenReport({
    attachmentRemovalCount: removedFiles.length,
    attachmentFirstSourceStaged: !!onSourceFileRemovals && removedFiles.includes('MULTI-ATTACHMENT-A-TRAINING.pdf'),
    attachmentSecondSourceStaged: !!onSourceFileRemovals && removedFiles.includes('MULTI-ATTACHMENT-B-TRAINING.pdf'),
    attachmentWrongLinkStaged: !!source?.canRemoveAttachment && source.wrongChart === chart &&
      source.attachmentLinks.some(link => link.chart === chart && target === 'encounter:' + link.encounter && removedFiles.includes(link.file)),
  })
  const [cur, setCur] = useState(0)
  const r = rows[Math.min(cur, rows.length - 1)]
  const openLetter=(row:AttachmentListRow|undefined)=>{if(row?.file&&openRecovery563Paper(chart,target,row.file)){onClose();openWindow('cih-downtime563-recovery-paper',{file:row.file});return}
    if(row?.file&&openNhvsuc132Original(chart,target,row.file)){onClose();openWindow('cih-training-paper-viewer',{file:row.file,title:'NHVSUC original administrative metadata — NOT A PRESCRIPTION'});return}
    if(isHarbourRoi(chart)&&row?.file&&harbourRoiPaperFiles[row.file]){onClose();openWindow('cih-harbour-roi-paper',{file:row.file});return}
    if(row?.file&&openTb2017RxChangePaper(chart,target,row.file)){onClose();openWindow('cih-training-paper-viewer',{file:row.file,title:'Given returned documentary copy — NOT A PRESCRIPTION'});return}
    if(isCtaFinal(chart)&&row?.file&&ctaFinalPaperFiles[row.file]){onClose();openWindow('cih-training-paper-viewer',{file:row.file,title:'Provided neutral CCM export illustration — no clinical case answers'});return}
    if(isCheat265PgScan(chart)&&row?.file&&cheat265PgScanFiles[row.file]){onClose();openWindow('cih-training-paper-viewer',{file:row.file,title:'Original neutral PG OT/PT training referral — not an approved clinical form'});return}
    if(isCheat265Redirect(chart)&&row?.file&&cheat265RedirectFiles[row.file]){onClose();openWindow('cih-cheat265-redirect-paper',{file:row.file});return}
    if(isCheat265Gat(chart)&&row?.file&&cheat265GatFiles[row.file]){onClose();openWindow('cih-training-paper-viewer',{file:row.file,title:'ESP original neutral training referral — not approved clinical documentation'});return}
    if(isSus251Paper(chart)&&row?.file&&sus251PaperFiles[row.file]){onClose();openWindow('cih-training-paper-viewer',{file:row.file,title:'SUS neutral supporting paper — not approved clinical documentation'});return}
    if(isTbCurrentConsentPaper(chart)&&row?.file&&tbCurrentConsentPaperBound(chart,target,row.file)){tbCurrentConsentPaper.set(s=>({...s,viewed:target!}));onClose();openWindow('cih-training-paper-viewer',{file:row.file,title:'TB neutral provided supporting file — no clinical questionnaire or signature'});return}
    if(isPath251Papers(chart)&&target?.startsWith('preference:')&&row?.file&&path251PaperFiles[row.file]){onClose();openWindow('cih-training-paper-viewer',{file:row.file,title:'PATH neutral supporting file — not a completed clinical form or signed consent'});return}
    if(row?.file&&openTb2017CdHubPaper(chart,target,row.file)){onClose();openWindow('cih-training-paper-viewer',{file:row.file,title:'Supplied neutral CDHub administrative copy — NOT A PRESCRIPTION'});return}
    const cssrs=chart==='900226'?Object.values(wellnessPaperSource.get().cssrs).find(saved=>saved.chart===chart&&wellnessCssrsFormId(saved.measure)===row?.file):undefined;if(cssrs){onClose();openWindow('cih-wellness-cssrs-draft',{measure:cssrs.measure});return}if(chart==='900226'&&row?.file&&wellnessPaperFiles[row.file]){onClose();openWindow('cih-training-paper-viewer',{file:row.file,title:'Supplied neutral Wellness paper — actual saved artifact'});return}
    const moca=chart==='900247'?Object.values(sourceMoca247.get()).find(saved=>saved.chart===chart&&sourceMoca247FormId(saved.measure)===row?.file):undefined;if(moca){onClose();openWindow('cih-source-moca247',{measure:moca.measure});return}
    const nhvcPaper=chart==='900235'&&row?.file?nhvcViolenceDraftSource.get().papers.find(p=>p.chart===chart&&p.file===row.file&&target===`preference:${p.preference}`&&!!nhvcViolencePreference(chart,p.preference)&&nhvcViolencePaperFiles[p.file]?.url==='data:application/pdf;base64,'+btoa(p.pdf)):undefined;
    if(nhvcPaper){onClose();openWindow('cih-nhvc-violence-draft',{target,readOnly:true});return}
    if(row?.file&&onOpenFile?.(row.file))return
    if(row?.file&&root40KnownPaper(chart,row.file)){onClose();openWindow('root40-source-paper',{file:row.file});return}
    const tb2017=tb2017DueLetterFile(chart,row?.file??'');if(tb2017&&target===`encounter:${tb2017.encounter}`){onClose();openWindow('cih-tb2017-due-letter',{letterId:tb2017.id,title:tb2017.title,target});return}
    const tb=tbClientLetterForFile(chart,row?.file??'');if(tb&&target===`encounter:${tb.encounter}`){onClose();openWindow('cih-tb-client-letter',{letterId:tb.id,title:tb.title,target});return}
    const letter=letters.find(value=>value.id===row?.letterId)
    if(!letter){if(isMeasures70457124(chart)&&row?.file&&measures70457124PaperFiles[row.file]){onClose();openWindow('cih-training-paper-viewer',{file:row.file,title:'Supplied fictional POCT worksheet — actual saved PDF'});return}if(isMhaLeaveSource(chart)&&row?.file&&mhaLeavePaperFiles[row.file]){onClose();openWindow('cih-training-paper-viewer',{file:row.file,title:'Provided fictional completed-form metadata copy — not a legal certificate'});return}if(chart==='900233'&&row?.file&&cprpPaperFiles[row.file]){onClose();openWindow('cih-training-paper-viewer',{file:row.file,title:'CPRP local training draft — actual saved PDF'});return}if(isCiiOoj(chart)&&row?.file&&ciiOojPaperFiles[row.file]){onClose();openWindow('cih-training-paper-viewer',{file:row.file});return}const oatPaper=oatRiskPapers.get().find(p=>p.chart===chart&&p.file===row?.file&&target===`preference:${p.preference}`);if(oatPaper){onClose();openWindow('cih-oat-risk-paper',{kind:oatPaper.kind,target,readOnly:true});return}if(intake157Enabled(chart)&&row?.file&&intake157PaperFiles[row.file]){onClose();openWindow('cih-training-paper-viewer',{file:row.file,title:'Provided fictional Home Support Service Plan'});return}if(chart==='900224'&&row?.file&&careContactRoiPaperFiles[row.file]){onClose();openWindow('cih-training-paper-viewer',{file:row.file});return}if(chart==='900174'&&row?.file&&oatPaperFiles[row.file]){onClose();openWindow('cih-training-paper-viewer',{file:row.file});return}const paper=rcdSourcePaper(chart,row?.file??'');if(paper){onClose();openWindow('cih-rcd-source-form',{kind:paper.kind,target:paper.encounter?`encounter:${paper.encounter}`:`${chart}:orders:${paper.order}`});return}if(isCihHim(chart)&&row?.file===HIM_PDF){onClose();openWindow('cih-him-pdf-viewer',{file:row.file});return}if(chart==='900159'&&row?.file&&censusScanPaperFiles[row.file]){onClose();openWindow('cih-training-paper-viewer',{file:row.file});return}if(chart==='900145'&&row?.file&&cihMultiReportPaperAttachments[row.file]){onClose();openWindow('cih-multi-report-viewer',{file:row.file});return}if(['900138','900139','900140'].includes(chart)&&row?.file&&cihTrainingPaperAttachments[row.file]){onClose();openWindow('cih-training-paper-viewer',{file:row.file})}return}
    const doc=docOfType(letter.type)
    beginLetter(doc);setLetterFlow({letterId:letter.id,doc,template:letter.template,orderId:letter.orderId||null,author:letter.author})
    onClose();openWindow('letter-writer')
  }
  const sourcePaper=['900139','900140'].includes(chart)||isPath251Papers(chart)
  useScreenReport({cihBpmhPaperSaved:chart==='900139'&&!!target?.startsWith('encounter:')&&log.some(row=>row.file==='BPMH-PAPER-TRAINING.pdf'&&!!cihTrainingPaperAttachments[row.file]&&row.docType==='BPMH'),cihAllergyPaperSaved:chart==='900139'&&!!target?.startsWith('encounter:')&&log.some(row=>row.file==='ALLERGY-PAPER-TRAINING.pdf'&&!!cihTrainingPaperAttachments[row.file]&&row.docType==='Allergy/Sensitivity Record'),cihRoiSupportingPaperSaved:chart==='900140'&&!!target?.startsWith('preference:')&&log.some(row=>row.file==='ROI-SUPPORT-TRAINING.pdf'&&!!cihTrainingPaperAttachments[row.file]&&row.docType==='SUPPORTING DOCUMENT'),cihRiskSupportingPaperSaved:chart==='900140'&&!!target?.startsWith('preference:')&&log.some(row=>row.file==='RISK-SUPPORT-TRAINING.pdf'&&!!cihTrainingPaperAttachments[row.file]&&row.docType==='SUPPORTING DOCUMENT')})
  const label = (text: string) => <span className="pb-form__label">{text}</span>
  return (
    <><DocumentAttachmentFrame id="attachment-list" title={<>&#128206; Document / Attachment List</>} onClose={onClose} zIndex={80}
      windowStyle={{ width: 'min(1089px, calc(100% - 24px))', height: 'min(614px, calc(100% - 24px))' }}
      face="#fff"
      toolbar={(
        <AttachmentToolbar prefix="attach-list-" height={26} divided icons closeTint="#cfe3f7" on={{
          'new-record': () => { setAdded((a) => [...a, { date: MOIS_TODAY, author: '', docType: '', note: '', file: '' }]); setCur(rows.length) },
          'delete-record': () => { if(onSourceFileRemovals&&r?.file){setRemovedFiles(files=>[...files,r.file]);return}if(r?.cihWrongFile){if(source?.canRemoveAttachment)setRemovedFiles(files=>[...files,r.file]);else setDenied(true);return}; if (onDeleteBoundFile && boundFile?.file) { setConfirmDelete(true); return }; if (cur >= base.length) setAdded((a) => a.filter((_, i) => i !== cur - base.length)) },
          save:()=>{if(onSourceFileRemovals&&removedFiles.length){onSourceFileRemovals(removedFiles);setRemovedFiles([])}if(sourcePaper){setLog(records=>records.map(row=>sourceTypeDraft[row.file]?{...row,docType:sourceTypeDraft[row.file]!}:row));setSourceTypeDraft({})}if(!target?.startsWith('encounter:'))return;setProtectedSave(denied && !removedFiles.length);for(const file of removedFiles){if(detachCihWrongNoteAttachment(chart,target.slice(10),file))encounters.update(session=>({...session,attachments:{...session.attachments,[target]:Math.max(0,(session.attachments[target]??0)-1)}}))}setRemovedFiles([])},
          'add-attachment': onAddAttachment,
          'open-attachment':()=>openLetter(r),
          close: onClose,
        }} />
      )}>
        {denied&&<div role="alert">You cannot remove this supplied attachment. Follow the source ServiceNow support route; no deletion, relink or ticket is claimed.</div>}
        <div style={{ flex: '1 1 auto', minHeight: 0, display: 'flex' }}>
          <PBDataWindow
            rows={rows}
            current={Math.min(cur, Math.max(0, rows.length - 1))}
            onCurrentChange={setCur}
            onActivate={row=>openLetter(row)}
            rowTutorialId={(_x, i) => `host.mois.row.attach-list-${i}`}
            columns={[
              { key: 'date', header: 'Date', width: 90, align: 'center' },
              { key: 'author', header: 'Author', width: 120 },
              { key: 'd', header: '', dots: true },
              { key: 'docType', header: 'Document Type', width: 150,render:(row,i)=>sourcePaper&&(!!cihTrainingPaperAttachments[row.file]||!!path251PaperFiles[row.file])?<PBSelect w="100%" options={['ATTACHMENT','BPMH','Allergy/Sensitivity Record','SUPPORTING DOCUMENT']} value={sourceTypeDraft[row.file]??row.docType} data-tutorial-id={i===cur?'host.mois.field.cih-source-paper-document-type':undefined} onChange={event=>setSourceTypeDraft(draft=>({...draft,[row.file]:event.target.value}))}/>:row.docType },
              { key: 'note', header: 'Note' },
              { key: 's', header: 'S', width: 22, align: 'center', render: () => <PBCheckbox checked={false} /> },
              { key: 'm', header: 'M', width: 22, align: 'center', render: (x) => (x.file ? '⇩' : '') },
              { key: 'link', header: 'Link', width: 34, align: 'center', render: (x) => (x.file ? '↷' : '') },
              { key: 'clip', header: '\u{1F4CE}', width: 22, align: 'center', render: (x) => (x.docType ? '1' : '-') },
            ]}
            empty="No attachments."
          />
        </div>
        <div className="pb-form" style={{ flex: 'none', gridTemplateColumns: '120px 410px 1fr 360px', padding: '6px 10px', gap: '3px 8px', borderTop: '1px solid #a0a0a0', background: 'var(--pb-face)' }}>
          {label('Note:')}<PBInput w={404} readOnly value={r?.note ?? ''} />
          <span />
          <span style={{ textAlign: 'right' }}>File Name: {r?.file || (r?.docType && !r.exported ? `${chart}_${500000 + cur}.pdf` : '')}</span>
          {label('Attending:')}<PBLookup w={410} />{label('Primary Recipient:')}<PBLookup w={354} />
          {label('Author:')}<PBLookup w={410} value={r?.author ?? ''} />{label('Copies To:')}<PBLookup w={354} />
          {label('Responsible Org.:')}<PBLookup w={410} />{label('Facility:')}<PBInput w={354} />
          {label('Transcribed:')}<div className="pb-row"><PBInput w={190} /><span style={{ marginLeft: 20 }}>Date:</span><PBInput w={90} /><PBInput w={50} /></div>
          {label('Facility Ref.:')}<PBInput w={354} />
          {label('Service Event:')}<PBLookup w={410} />{label('Facility Loc.:')}<PBInput w={354} />
          {label('Comment:')}<PBTextArea rows={2} style={{ gridColumn: 'span 3' }} />
        </div>
    </DocumentAttachmentFrame>{confirmDelete && <PBMessageBox zIndex={98} tutorialId="host.mois.dialog.report-attachment-delete-confirm" title="Confirm: Delete attachment" icon="warn" buttons={[{ label: 'Yes', value: 'yes', default: true, command: 'report-attachment-delete-yes' }, { label: 'No', value: 'no', command: 'report-attachment-delete-no' }]} onClose={answer => { if (answer === 'yes') onDeleteBoundFile?.(); setConfirmDelete(false) }}>Are you sure you want to delete this attachment?</PBMessageBox>}</>
  )
}
