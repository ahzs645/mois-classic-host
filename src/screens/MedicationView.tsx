import {isNhvsuc132Paper} from '../data/cih-nhvsuc132-paper'
import {cppDuplicateRetainsOriginal} from '../data/cih-cpp-duplicate-source'
import {isHfc251Ltm,validHfc251Ltm} from '../data/cih-programme251-hfc-ltm-source'
import {HFC251_LTM_DRUG} from '../data/cih-programme251-hfc-ltm-contract'
import {workspaceStore} from '../data/workspaceStore'
import {isHarbourFax,harbourFaxRxLink} from '../data/cih-harbour-fax-source'
import {HARBOUR_FAX_RX} from '../data/cih-harbour-fax-contract'
import {isHarbourRefill,harbourRefill,harbourRefillRenewedFields} from '../data/cih-harbour-refill-source'
import {isRxLtm263ReadOnly,rxLtm263MayAmend,rxLtm263LifeOutcomes,RX_LTM263_UNAVAILABLE} from '../data/cih-rx-ltm263-lifecycle'
import {CihRxLtm263Workflow} from './CihRxLtm263Workflow'
import {drugList} from '../data/medications'
import {isRxLtm263,rxLtm263OrdinaryCppSaved,rxLtm263DeniedHistoricalSaved,rxLtm263,rxLtm263Outcomes,confirmRxLtm263,RX_LTM263_DRUG} from '../data/cih-rx-ltm263-source'
import {CihRxLtm263Label} from './CihRxLtm263Label'
import {useNoKnown} from './NoKnown'
import {clearNoKnown} from '../data/allergySession'
import {isTb2024RxChange,tbRxChangeBoundary,tbRxChangeSource,isTb2017RxChange,tb2017RxChange,validTb2017RxChangeLtm,ensureTb2017RxChangeNewPaper,tb2017RxChangeOutcomes} from '../data/cih-tb2017-rx-change'
import {TB2017_RX_CHANGE_OLD_LTM,TB2017_RX_CHANGE_OLD_RX,TB2017_RX_CHANGE_NEW_RX,TB2017_RX_CHANGE_MED} from '../data/cih-tb2017-rx-change-contract'
import {currentMarCreation,currentMarCreationRxSeed,reviewCurrentMarCreationRx} from '../data/cih-current-mar-creation'
import {isTb2017Communication,tb2017Communication,tbCurrentCommunicationEdition,tb2017CommunicationCase,tb2017CommunicationOutcomes,validTb2017CommunicationMed} from '../data/cih-tb2017-communication'
import {CihTb2017Communication} from './CihTb2017Communication'
import {isTb2017CdHub,tb2017CdHub,saveTb2017CdHubMed,projectTb2017CdHubLog,tb2017CdHubOutcomes} from '../data/cih-tb2017-cdhub'
import {TB2017_CDHUB_MED,TB2017_CDHUB_PROVENANCE} from '../data/cih-tb2017-cdhub-contract'
import {CihTb2017CdHubLookup} from './CihTb2017CdHubLookup'
import {isTb2017Dot,tb2017DotOutcomes} from '../data/cih-tb2017-dot'
import {isTbCurrentTreatment,tbCurrentTreatmentNotice,tbCurrentTreatmentNoticeOutcomes} from '../data/cih-tb2024-treatment-notice'
import {tb2017TreatmentProfile} from '../data/cih-tb2017-treatment'
import {CihTbCurrentTreatmentNotice} from './CihTbCurrentTreatmentNotice'
import {isTb2017Treatment,tb2017TreatmentOutcomes,validTb2017TreatmentMed} from '../data/cih-tb2017-treatment'
import {isTb2017MedicationChange,validTb2017NonTbLtm,tbNonTbSourcePage,tb2017NonTbOutcomes,TB2017_NON_TB_ID} from '../data/cih-tb2017-medication-change'
import {phaseIICleanupMedicationOutcomes} from '../data/cih-phaseii-cleanup'
import {TagToCarePlanDialog} from './TagToCarePlanDialog'
import {DesktopLayer} from './StageWindow'
import {isScp2017,SCP2017_MEDICATIONS} from '../data/cih-scp2017-contract'
import {scp2017Outcomes,validScp2017Medication} from '../data/cih-scp2017-state'
import {CihScp2017TextField} from './CihScp2017TextField'
import {renewal2016Profile,isRenewal2016,beginRenewal2016,cancelRenewal2016,renewal2016Snapshot} from '../data/cih-renewal2016-source'
import {CihRenewal2016PkWindow,CihRenewal2016InteractionWindow} from './CihRenewal2016Windows'
import {isPhaseIICompositions,phaseIIDrugRows,phaseIIDrugProvenance,validPhaseIILtm,phaseIIMedOutcomes} from '../data/cih-phaseii-compositions'
import {projectOatLtmSession,validOatLtmTranscription,oatLtmTranscriptionOutcomes} from '../data/cih-oat-ltm-transcription'
import {useWorkspaceStore} from '../data/workspaceStore'
import {cihTbAdherencePapers,tbAdherenceFor,tbAdherenceOutcomes,tbAdherenceTaskOutcome} from '../data/cih-tb-adherence'
import {usePBInstrumentation} from '../pb/instrumentation'
import {CihTbAdherenceWindow} from './CihTbAdherenceWindow'
import {cihTransportSource} from '../data/cih-transport-source';
import {sourceLtmChart,sourceLtmOutcomes} from '../data/cih-tb-oat-medication'
import {CIH_STI_SOURCE_DRUGS,cihStiRxProfile,cihStiRxMayAmend,cihStiRxMayChangeEncounter,cihStiRxOutcomes,saveCihStiRx} from '../data/cih-sti-rx-source'
import {CihStiRxDrugWindow,CihStiRxEncounterWindow} from './CihStiRxWindows'
import {cihInjectionSnapshot} from '../data/cih-injection-source'
import {cihCppSourceProfile,cihCppPrinter} from '../data/cih-cpp-source'
import {cppSourceMayEdit,cppRetainsProvidedTrainingPlan} from '../data/cih-cpp-contract'
import {useAttachmentLog} from './AttachmentListWindow'
import { useContext, useEffect, useMemo, useState } from 'react'
import { MoisBrowserPrintContext, moisPrescriptionPrintDocument } from '../host/browser-print'
import { useChartExport, useNodeRecords } from '../data/chart-records'
import {cihHealthIssueRecords,useCihHealthIssueState} from '../data/cih-health-issues'
import {beginMedicationCondition,chooseMedicationCondition,commitMedicationCondition,ownedCondition,type MedicationConditionRequest} from '../data/cih-medication-condition-links'
import {CihMedicationConditionLookup} from './CihMedicationConditionLookup'
import {OFFICE82_CHART,OFFICE82_MEDICATION,OFFICE82_CONDITION,office82RecordOutcomes} from '../data/cih-office82-medication-condition-contract'
import { useFolderReviews } from '../data/folder-reviews'
import { ChartHeaderIdentity, usePatient } from '../data/patient-context'
import { MOIS_TODAY } from '../data/patients'
import { useScreenReport } from '../host/screen-state'
import { useScreenWindow,registerScreenWindows } from '../host/screen-windows'
registerScreenWindows(['cih-tb-adherence','cih-sti-rx-encounter','cih-rx-ltm263-label','rx263-workflow-summary'])
import {
  PBBand, PBButton, PBCheckbox, PBCommandRow, PBDataWindow, PBInput,
  PBLookup, PBTabs, PBTextArea, PBViewHeader, pbSlug, type PBColumn, type PBMenuItem,
} from '../pb'
import { useOpenWindow } from './areaWindowRegistry'
import { blankMed, newMedId, STAGE_USER, useMedRows, useMedSession, type Med } from './medication-model'
import {
  AddFavouriteWindow, DeleteAskBox, DoseWizardWindow, DrugLookupWindow,
  FavouriteListWindow, LtmDoseWindow, MED_WINDOWS, PrescriptionHistoryWindow,
  RenewLtmWindow, UnvoidAskBox, VoidAskBox, VoidReasonWindow,
} from './MedicationWindows'
import {
  DoseTree, DrugInteractionWindow, reviewInteractions, isPrintJob, PharmacokineticsAllergiesWindow, PleaseSignWindow,
  SelectMedsToPrintWindow, useFilePrint, type PrintJob,
} from './PrescriptionPrintWindows'
import { RECORD_OPTION_WINDOWS } from './RecordOptionWindows'
import { ChartIdentityStrip } from './patientKit'
import { recordKeyOf } from './reportRecordEdits'
import { contextPoint, RowContextMenu, type ContextMenuAt } from './RowContextMenu'
import { StageMessageBox } from './StageWindow'
import { useEncounterSession } from '../host/encounterArea'
import {
  CPP_WINDOWS, CppPrescribingWindow, CppPrintWindow, useCppAttachments, cppSummary, isScheduleOneA, useControlledRx, type CppDetails,
} from './ControlledRxWindows'
import './medication.css'

/* ============================================================================
   Rx - Prescription and Long Term Medication are one window family: same
   grid shape, same untabbed detail pane, same instruction checkbox block.

   PROVENANCE
   - Rx: 303229 `bff5df51…png` / `e57da376…png`, 303232 `0949562b…png`,
     303233 `55d29d3f…png`; the command row and the grid's column set are the
     current build's (the tdt_prescription evidence capture, reference/NOTES.md
     "Screens found in the evidence captures" — Order · Medication · Dose /
     Frequency · Amount · Type · M, no CDIC column), which 303236
     `4a1aafbc…png` (current, "Rx Favourite") agrees with as far as it shows.
     The drug's code is picked with the "…" beside Medication.
   - Long Term Medications: the user's MOIS DEV captures of v02.31.23
     b250508 (2026-09-25, chart 10006), which supersede the older manual
     ones (303215 `0baf096f…png`, 303217, 303218, v02.2x): title "Long Term
     Medications - (date of the last review)", the command row New ·
     Rx Favourite · Delete · Save · Undo · Refresh · Duplicate · Renew ·
     Attachment · Print Rx · Review · No Known, a "…" after Medication,
     Dose / Frequency and Indic., and a `Detail` / `CPP` tab pair over the
     detail pane (CPP: Type OAT / Dual OAT / Prescribed Safer Supply,
     Witness and Carries days/week). Dose Detail heads the tree with
     "duration: 0.0 ENTER ON RENEW".
   - Long Term Medications, fidelity pass on 2026-09-29 TRAINING capture c19
     (chart 2429, 2x): Task Bar buttons sized per caption, the Last Reviewed
     band, a flush 237px grid with 18px rows, capture-pitched columns, bare
     "..." cells and the paper-clip column, the detail pane's measured field
     boxes, and Created / ENC# inside the tab page. Rx is unchanged.
   - Rx - Prescription on the current build (user capture 2026-09-25 #36
     (v02.31.23)): the ten-button row New Record · Rx Wizard · Rx Favourite ·
     Delete Record · Save · Undo · Refresh · Duplicate · Attachment · Print
     Rx, and the same Detail / CPP tab pair as Long Term Medication (the
     manual's v02.2x Rx captures are untabbed). Detail: ATC Code · Ordered
     By, Generic Name, Indication, Comment ("Printed on Prescription"),
     Office Note (not Printed), Last Printed + View Print History; the
     Instructions / PRN / Repeat ticks on the right. #36's row has no dose,
     and no Dose Detail box is drawn, so on Rx the box shows only for a row
     that has a dose tree (#39 draws that tree as "⊟ duration: 28.0 DAY").
     The footer has Created and ENC#, and no Last Modified label for a row
     never modified.
   - Voided rows are struck through and greyed, and the detail shows the pink
     VOIDED panel (Voided By / Voided Date / Reason) where Comment and Office
     Note were (303233 `55d29d3f…png`).
   - Rx's footer carries `Last Printed:` and the blue `View Print History`
     link (303229 `e57da376…png`).

   Row right-click menus (user capture 2026-09-25 #36 Rx, #45 LTM
   (v02.31.23)): New Record · Delete Record · Save Changes | Create Task ·
   Create Message · Create Reminder · Create Recall · View Recalls · Tag to
   Care Plan | Attachments | Audit Report · Access Control | Workflow
   Summary | Add to My Favourites — Rx adds Void Prescription · UnVoid
   Prescription straight under it. Neither has Mark for Review (the chart
   report folders' list does, RecordOptionList.tsx). They supersede 303232
   `b6a3367f…png` (v02.22.92).

   Added for 303227 / 3001611 / 3001613 (stream C2):
   - the paper-clip cell: double-clicking its "-" (or count) opens Add
     Attachment for that row (3001611 / 3001613 `b1bbc9de…png`), where the
     PHSA eFORMS band lives; the count adds what was attached this session.
   - controlled prescriptions: Rx Wizard on a Schedule 1A drug, with the
     feature on and the user permitted, opens the CPP prescribing window
     instead of the Dose Wizard (screens/ControlledRxWindows.tsx); Record ▸
     New Historical starts an HX row, which a Schedule 1A drug turns into
     CPP HX (`d7ec0802…`, `ce34e801…`).
   ========================================================================= */

/** what is left of a medication grid's width: the DataWindow's own white,
    not a column (c19; evidence/MATRIX-R0754-comment) */
const PAD_COLUMN: PBColumn<Med> = {
  key: '_pad', header: <span style={{ position: 'absolute', inset: 0, background: 'var(--pb-dw-row)' }} />,
  render: () => <span style={{ display: 'block', margin: '0 calc(-1 * var(--pb-dw-pad-x, 4px))', height: 'var(--pb-dw-row-h)', background: 'var(--pb-dw-row)' }} />,
}

/* Rx - Prescription's grid, measured off evidence/MATRIX-R0754-comment and
   MATRIX-R0741-order (MOIS DEV v02.31.23, the window at 100%): gutter 17 ·
   Order 78 · Medication 338 · … 17 · Dose / Frequency 140 (text left,
   caption centred) · … 16 · Amount 98 · Type 53 · M 18 · the paper clip 18,
   then the DataWindow's own white to the edge — Long Term's build (c19). */
const RX_COLUMNS: PBColumn<Med>[] = [
  { key: 'order', header: 'Order', width: 78, align: 'center' },
  { key: 'med', header: 'Medication', width: 338, headAlign: 'center' },
  { key: 'd1', header: '', dots: true, width: 17 },
  { key: 'dose', header: 'Dose / Frequency', width: 140, headAlign: 'center' },
  { key: 'd2', header: '', dots: true, width: 16 },
  { key: 'amount', header: 'Amount', width: 98, headAlign: 'center' },
  { key: 'type', header: 'Type', width: 53, align: 'center' },
  { key: 'm', header: 'M', width: 18, align: 'center' },
  { key: 'clip', header: '\u{1F4CE}', width: 18, align: 'center' },
  PAD_COLUMN,
]

/* both folders (user capture 2026-09-25 #36 Rx, #45 LTM (v02.31.23)) */
const DETAIL_TABS = ['Detail', 'CPP']

/* Long Term Medications' grid (2026-09-29 TRAINING capture c19, chart
   2429, v02.31.23): column pitches measured off the 2x capture and halved —
   gutter 17 · Start 76 · End 77 · Medication 297 · … 17 · Dose / Frequency
   139 (its text left-aligned) · … 17 · Indic. 51 · … 17 · Type 53 · M 18 and
   a captionless 18px paper-clip column printing "-" — then the columns stop
   and the DataWindow's white runs on to the window edge, header included.
   The detail band is 18px, not the kit's 20. */
const LTM_COLUMNS: PBColumn<Med>[] = [
  { key: 'order', header: 'Start', width: 76, align: 'center' },
  { key: 'end', header: 'End', width: 77, align: 'center' },
  { key: 'med', header: 'Medication', width: 297 },
  { key: 'd1', header: '', dots: true, width: 17 },
  { key: 'dose', header: 'Dose / Frequency', width: 139, headAlign: 'center' },
  { key: 'd2', header: '', dots: true, width: 17 },
  { key: 'indic', header: 'Indic.', width: 51, align: 'center' },
  { key: 'd3', header: '', dots: true, width: 17 },
  { key: 'type', header: 'Type', width: 53, align: 'center' },
  { key: 'm', header: 'M', width: 18, align: 'center' },
  { key: 'clip', header: '', width: 18, align: 'center' },
  PAD_COLUMN,
]
const LTM_GRID_STYLE = { ['--pb-dw-row-h' as string]: '18px', ['--pb-dw-gutter-width' as string]: '17px' }

/* c19's Task Bar: each button sized to its caption, not the kit's uniform
   80.5px (separators at 381 · 476 · 618 · 732 · 850 · 962 · 1092 · 1222 ·
   1352 · 1512 · 1672 · 1832 · 1974 in the 2x capture) */
const LTM_COMMAND_WIDTHS: Record<string, number> = {
  New: 47.5, 'Rx Favourite': 71, Delete: 57, Save: 59, Undo: 56, Refresh: 65,
  Duplicate: 65, Renew: 65, Attachment: 80, 'Print Rx': 80, Review: 80, 'No Known': 71,
}

export function MedicationView({ mode }: { mode: 'rx' | 'ltm' }) {
  const patient = usePatient()
  const rx263=isRxLtm263(patient.chart),harbourRenewal=isHarbourRefill(patient.chart)
  rxLtm263.use()
  const [moveConfirmation,setMoveConfirmation]=useState<Med|null>(null)
  const [rx263Duplicate,setRx263Duplicate]=useState<Med|null>(null)
  const rx263ReadOnly=isRxLtm263ReadOnly(patient.chart)
  const changedTbRx=isTb2017RxChange(patient.chart)
  tb2017RxChange.use()
  useScreenReport(tb2017RxChangeOutcomes(patient.chart))
  currentMarCreation.use()
  const creationRx=mode==='rx'?currentMarCreationRxSeed(patient.chart):null
  useScreenReport(creationRx?{cihTeladoc256PriorRxReviewed:currentMarCreation.get().reviewedRx===creationRx.id,cihTeladoc256PriorRxRetained:JSON.stringify(currentMarCreation.get().rx?.rxAdded[0])===JSON.stringify(creationRx)}:{})
  tbCurrentTreatmentNotice.use()
  useScreenReport(tbCurrentTreatmentNoticeOutcomes(patient.chart))
  const currentTreatmentNotice=isTbCurrentTreatment(patient.chart)&&tb2017TreatmentProfile.get()===1&&mode==='ltm'
  const commSource=isTb2017Communication(patient.chart)&&mode==='ltm'&&tb2017CommunicationCase(patient.chart)?.key!=='temporary-dose'
  tb2017Communication.use()
  useScreenReport(tb2017CommunicationOutcomes(patient.chart))
  const stiProfile=cihStiRxProfile(patient.chart)
  const sourceLtm=(isHfc251Ltm(patient.chart)||sourceLtmChart(patient.chart)||isScp2017(patient.chart)||isTb2017MedicationChange(patient.chart)||isTb2017Treatment(patient.chart)||isTb2017Communication(patient.chart)||changedTbRx||rx263)&&mode==='ltm'
  useScreenReport(scp2017Outcomes(patient.chart))
  const cdHub=isTb2017CdHub(patient.chart)&&mode==='rx'
  tb2017CdHub.use()
  useScreenReport(tb2017CdHubOutcomes(patient.chart))
  const rx = mode === 'rx'
  const rows = useMedRows(mode)
  const [medicationSession, update] = useMedSession()
  renewal2016Profile.use()
  useScreenReport(renewal2016Snapshot(patient.chart,medicationSession))
  const renewalSource=isRenewal2016(patient.chart)
  const RenewalPk=renewalSource?CihRenewal2016PkWindow:PharmacokineticsAllergiesWindow
  const win = useScreenWindow()
  const openFrameWindow = useOpenWindow()
  const [reviews] = useFolderReviews(mode)
  const noKnown=useNoKnown(rx263&&mode==='ltm'?'ltm':'',rows.length,'Long Term Medications')
  useEffect(()=>{if(rx263&&mode==='ltm'&&rows.length&&noKnown.asserted)clearNoKnown(patient.chart,'ltm')},[rx263,mode,rows.length,noKnown.asserted,patient.chart])
  useScreenReport({...rxLtm263Outcomes(patient.chart,medicationSession),...rxLtm263LifeOutcomes(patient.chart,medicationSession),...(rx263?{cihRxLtm263Reviewed:reviews.some(r=>r.note==='Supplied client review completed; directions verified without changes.'),cihRxLtm263NoKnown:noKnown.asserted&&rows.length===0}:{})})
  useScreenReport(isPhaseIICompositions(patient.chart)&&mode==='ltm'?{cihPhaseIILtmReviewCount:reviews.length}:{})
  /* an unsaved row — New Record, Duplicate, a favourite or the wizard's pick —
     sits at the top of the list until Save or Undo */
  const [draft, setDraft] = useState<Med | null>(null)
  const [record, setRecord] = useState('')
  const [cur, setCur] = useState(0)
  const [menuAt, setMenuAt] = useState<ContextMenuAt>(null)
  /* the print chain's checks and filing (PrescriptionPrintWindows.tsx) */
  const data = useChartExport()
  const conditionState=useCihHealthIssueState()
  const conditionRows=cihHealthIssueRecords(data,patient.chart,conditionState).filter(row=>!row.id_chart||row.id_chart===patient.chart)
  const [indicationLookup,setIndicationLookup]=useState<MedicationConditionRequest|null>(null)
  const [pendingIndication,setPendingIndication]=useState<MedicationConditionRequest|null>(null)
  const rxRows = useMedRows('rx')
  const ltmRows = useMedRows('ltm')
  const filePrint = useFilePrint()
  const browserPrint = useContext(MoisBrowserPrintContext)
  const [printError, setPrintError] = useState('')
  const requestPrescriptionPrint = async (items: readonly Med[], signed: boolean, pharmacy?: string) => {
    if (!browserPrint) return
    setPrintError('')
    try {
      await browserPrint(moisPrescriptionPrintDocument(document, `${patient.first} ${patient.last} · Chart ${patient.chart}`, items, signed, pharmacy))
    } catch (error) {
      setPrintError(error instanceof Error ? error.message : 'The print view could not be opened.')
    }
  }
  const finishPrescription = (job: PrintJob, signed: boolean, trustedClick: boolean) => filePrint(job, signed, items => {
    if (trustedClick && (job.mode === 'print' || job.mode === 'sign-print')) {
      void requestPrescriptionPrint(items, signed, job.pharmacy ? job.pharmacyName : undefined)
    }
  })
  const interactionsFor = (job: PrintJob) => reviewInteractions(rxRows.filter((m) => job.include.includes(m.id) && !m.voided), ltmRows, data?.allergy ?? [])
  /* Print (F2) prints; the Sign and … buttons sign first */
  const printJob = (job: PrintJob, trustedClick: boolean) => {
    if (job.mode === 'print') { finishPrescription(job, false, trustedClick); win.close(); setRecord('printed') }
    else win.open(MED_WINDOWS.pleaseSign, { job })
  }
  const [sourceCodeText,setSourceCodeText]=useState<string|null>(null)
  const [filterText, setFilterText] = useState('')
  const [filterTerm, setFilterTerm] = useState('')
  const filtered = rx && filterTerm ? rows.filter(row => row.med.includes(filterTerm)) : rows
  const shown = draft ? [draft, ...filtered] : filtered
  const current = shown[Math.min(cur, shown.length - 1)]
  /* the paper clip's target and the CPP windows (303227, 3001611, 3001613) */
  const area = useEncounterSession()
  const controlled = useControlledRx()
  useScreenReport(rx263&&rxLtm263.get().kind.startsWith('denied-')?{cihRxLtm263CppPrescribingAllowed:controlled,cihRxLtm263DeniedHistoricalSaved:rxLtm263DeniedHistoricalSaved(medicationSession),cihRxLtm263OrdinaryCppSaved:rxLtm263OrdinaryCppSaved(medicationSession)}:{})
  const [cpp, setCpp] = useState<CppDetails | null>(null)
  const [scpTag,setScpTag]=useState<Med|null>(null)
  const [tbPaperMed,setTbPaperMed]=useState<Med|null>(null)
  const [phaseIIDuplicate,setPhaseIIDuplicate]=useState<Med|null>(null)
  const cellInstrumentation=usePBInstrumentation()
  useWorkspaceStore()
  cihTbAdherencePapers.use()
  useScreenReport({...tbAdherenceOutcomes(patient.chart,medicationSession.ltmAdded),...tbAdherenceTaskOutcome(patient.chart,medicationSession.ltmAdded)})
  const cppSource=cihCppSourceProfile.use()
  const [cppAttachments]=useCppAttachments()
  const cppSaved=medicationSession.rxAdded.filter(row=>row.cppDetails?.sourceEdition==='cih-2.31.23')
  useScreenReport({cihCppDuplicateOriginalRetained:cppSource.enabled&&cppDuplicateRetainsOriginal(cppSaved),cihCppProvidedPlan:patient.chart==='900153'&&cppSaved.length>0&&cppSaved.every((m,i)=>cppRetainsProvidedTrainingPlan(m,cppSaved.length===2&&i===0?'2026.09.20':'2026.09.18')),cihCppAttachmentRetained:cppSource.enabled&&cppSaved.some(m=>cppAttachments[m.id]?.file==='CPP-COPY-TRAINING.pdf'&&cppAttachments[m.id]?.folio==='TRAINING CPP FOLIO 1'&&cppAttachments[m.id]?.method==='Digital Signature'),cihCppHistoricalSaved:medicationSession.rxAdded.some(m=>m.type==='CPP HX'&&m.cdic==='00705438'&&m.dose==='1 TAB ORAL DAILY'&&m.amount==='2 TABLETS'),cihCppHistoricalPrintBlocked:record==='cpp-history-print-blocked',cihCppPrintedCount:medicationSession.printLog.filter(e=>e.items.some(m=>m.cppDetails?.sourceEdition==='cih-2.31.23')).length,cihCppPrintedSigned:!!medicationSession.printLog[0]?.signed,cihCppPrintCopy:medicationSession.printLog[0]?.version==='Copy',cihCppPrintDevice:medicationSession.printLog[0]?.printer??'',cihCppSavedCount:cppSaved.length,cihCppSavedLayout:cppSaved[0]?.cppDetails?.indication??'',cihCppSavedPrn:!!cppSaved[0]?.cppDetails?.prn,cihCppSavedMultistep:!!cppSaved[0]?.cppDetails?.multistep,cihCppSavedPartial:!!cppSaved[0]?.cppDetails?.partialDispense,cihCppSavedComment:!!cppSaved[0]?.cppDetails?.comment,cihCppSavedRoute:cppSaved[0]?.cppDetails?.route??'',cihCppFavouriteRetained:medicationSession.favourites.some(f=>f.cppDetails?.sourceEdition==='cih-2.31.23'),cihCppRecordReopened:!!current?.cppDetails&&win.is(CPP_WINDOWS.prescribing)})
  const attachRow = (m: Med) => {
    if(mode==='ltm'&&(patient.chart==='900173'||isTb2017Treatment(patient.chart)||isTb2017Dot(patient.chart)||isTb2017Communication(patient.chart)||changedTbRx)&&tbAdherenceFor(patient.chart,m.id)){setTbPaperMed(m);win.open('cih-tb-adherence');return}
    area.update((s) => ({ ...s, attachTarget: `rx:${m.id}` }))
    openFrameWindow('add-attachment')
  }

  const [sourceAttachmentLog]=useAttachmentLog(current?`rx:${current.id}`:null)
  useEffect(()=>{if(cdHub)projectTb2017CdHubLog(patient.chart,current?'rx:'+current.id:null,sourceAttachmentLog)},[cdHub,patient.chart,current?.id,sourceAttachmentLog])
  useScreenReport({...phaseIICleanupMedicationOutcomes(patient.chart,medicationSession),...sourceLtmOutcomes(patient.chart,medicationSession),...phaseIIMedOutcomes(patient.chart,medicationSession),...tb2017NonTbOutcomes(patient.chart),...tb2017TreatmentOutcomes(patient.chart),...tb2017DotOutcomes(patient.chart)})
  projectOatLtmSession(patient.chart,medicationSession)
  useScreenReport(oatLtmTranscriptionOutcomes(patient.chart,medicationSession,sourceAttachmentLog.map(row=>row.file),current?.id))
  useScreenReport(cihInjectionSnapshot(patient.chart,medicationSession,sourceAttachmentLog.map(row=>row.file),current?.id))
  /* `row` is the current row's anchor slug, which host.mois.selectRow grades */
  const rowSlug = (m?: Med) => (!m ? '' : m === draft ? `${mode}-new` : isHarbourFax(patient.chart)&&m.id===HARBOUR_FAX_RX?'harbour-fax-rx':harbourRenewal?`harbour-refill-${m.id}`:rx263?`rx263-${m.id}`:changedTbRx?rx?`rx-tb2017-${m.id===TB2017_RX_CHANGE_OLD_RX?'expired':'updated'}`:`ltm-tb2017-prescription-${m.id===TB2017_RX_CHANGE_OLD_LTM?'original':'replacement'}`: isTb2017MedicationChange(patient.chart)&&mode==='ltm'?`ltm-tb2017-${m.id===TB2017_NON_TB_ID?'original':'replacement'}`:`${mode}-${pbSlug(m.med).slice(0, 32)}`)
  useScreenReport({ draft: !!draft, record, rows: shown.length, row: rowSlug(current), cihRxFiltered: rx && !!filterTerm, cihRxFullRows: rows.length,
    cihDispensingNoteApplied: !!draft && draft.sourceLot === 'TRAINING-LOT-1'
      && draft.sourceDispensedDate === '2026.09.18'
      && !!draft.comment?.includes('Nurse Dispensing: TRAINING RN.')
      && rows.some(row => row.id === draft.id && row.dose === draft.dose),
    // Save / Close applies the wizard to the selected draft. Filing is a separate action.
    cihDoseDraftApplied: !!draft?.ordinaryDoseState && draft.doses.length > 0
      && draft.doses.every(dose => !!dose.trim()) && !!draft.dose.trim(),
  })
  useEffect(() => {
    if (!rx) return;
    const keydown = (event: KeyboardEvent) => {
      if (event.ctrlKey && event.key.toLowerCase() === 'f' && current) { event.preventDefault(); setFilterText(current.med); setFilterTerm(current.med); setCur(0) }
    };
    document.addEventListener('keydown', keydown);
    return () => document.removeEventListener('keydown', keydown);
  }, [rx, current])

  useScreenReport({...cihStiRxOutcomes(patient.chart),cihStiRxLocked:!!stiProfile&&!!current&&!cihStiRxMayAmend(current)})
  const startDraft = (m: Med) => { if(rx263ReadOnly){setRecord('source-readonly');return}setSourceCodeText(null);setDraft(m); setCur(0); setRecord('') }
  const save = () => {
    if(rx263ReadOnly||rx263&&rx&&draft&&medicationSession.rxAdded.some(m=>m.id===draft.id)&&!rxLtm263MayAmend(patient.chart,draft)){setRecord('source-ordinary-locked');return}
    if(changedTbRx&&rx){setRecord('source-returned-copies-read-only');return}
    if(pendingIndication){
      if(draft||!current){setRecord('indication-stale');return}
      const next=commitMedicationCondition(pendingIndication,patient.chart,mode,current.id,rows,conditionRows,medicationSession)
      if(!next){setRecord('indication-stale');return}
      update(()=>next);setPendingIndication(null);setRecord('saved');return
    }
    if (!draft) return
    if(mode==='ltm'&&!validHfc251Ltm(patient.chart,draft)){setRecord('source-hfc-provided-history-incomplete');return}
    if(mode==='ltm'&&!validTb2017RxChangeLtm(patient.chart,draft)){setRecord('source-tb2017-changed-prescription-incomplete');return}
    if(mode==='ltm'&&!validTb2017CommunicationMed(patient.chart,draft)){setRecord('source-tb2017-communication-incomplete');return}
    if(mode==='ltm'&&!validTb2017TreatmentMed(patient.chart,draft)){setRecord('source-tb2017-treatment-incomplete');return}
    if(mode==='ltm'&&!validTb2017NonTbLtm(patient.chart,draft)){setRecord('source-tb2017-ltm-incomplete');return}
    if(mode==='ltm'&&!validScp2017Medication(patient.chart,draft)){setRecord('source-scp2017-incomplete');return}
    if(mode==='ltm'&&!validPhaseIILtm(patient.chart,draft)){setRecord('source-phaseii-ltm-incomplete');return}
    if(mode==='ltm'&&!validOatLtmTranscription(patient.chart,draft)){setRecord('source-oat-ltm-incomplete');return}
    const saved:Med = { ...draft, modified: `${MOIS_TODAY}  ${STAGE_USER}`, ...(rx263?{record:{...draft.record,str_rx_ltm263_source:'84882366',...(rx?{id_prescription:draft.id}:{id_medication_lt:draft.id})}}:{}) }
    if(cdHub){const next=saveTb2017CdHubMed(patient.chart,medicationSession,saved);if(!next){setRecord('source-cdhub-incomplete');return}update(()=>next)}
    else if(rx263&&rx)update(s=>({...s,rxAdded:[saved,...s.rxAdded.filter(m=>m.id!==saved.id)]}))
    else if(rx263&&!rx)update(s=>{const previous=saved.record?.str_supersedes_ltm_id;return{...s,ltmAdded:[saved,...s.ltmAdded.filter(m=>m.id!==saved.id)],ltmEnded:{...s.ltmEnded,[saved.id]:saved.end,...(previous?{[previous]:MOIS_TODAY}:{})},...(previous?{rxAdded:[{...saved,id:newMedId('rx'),record:{str_rx_ltm263_source:'84882366',str_source_ltm_id:saved.id}},...s.rxAdded]}:{})}})
    else if(stiProfile&&rx){const next=saveCihStiRx(patient.chart,medicationSession,saved);if(!next){setRecord('source-rx-locked');return}update(()=>next)}
    else if(!rx&&isPhaseIICompositions(patient.chart))update(s=>({...s,ltmAdded:[saved,...s.ltmAdded.filter(r=>r.id!==saved.id)],...(saved.record?.str_phaseii_previous_id?{ltmEnded:{...s.ltmEnded,[saved.record.str_phaseii_previous_id]:MOIS_TODAY}}:{})}))
    else update((s) => (rx ? { ...s, rxAdded: [saved, ...s.rxAdded] } : { ...s, ltmAdded: [saved, ...(sourceLtm?s.ltmAdded.filter(row=>row.id!==saved.id):s.ltmAdded)], ...(sourceLtm?{ltmEnded:{...s.ltmEnded,[saved.id]:saved.end}}:{}) }))
    if(mode==='ltm')ensureTb2017RxChangeNewPaper(patient.chart,saved)
    setDraft(null)
    setRecord('saved')
  }
  const undo = () => { setPendingIndication(null);setIndicationLookup(null);setDraft(null);setRecord('') }
  /* the CPP prescribing window's Save: the row, typed CPP, with what the
     window built as its dose, amount and comment */
  const saveCpp = (c: CppDetails): string => {
    if(cppSource.enabled&&!draft&&current?.cppDetails&&!cppSourceMayEdit(current,cppSource.actor)){setRecord('cpp-locked');return current.id}
    setCpp(c)
    const s = cppSummary(c)
    const base = draft ?? (cppSource.enabled&&current?.cppDetails?current:blankMed(newMedId('rx')))
    const saved: Med = {
      ...base, type: 'CPP', order: c.date || MOIS_TODAY, dose: s.directions, amount: s.total ? `${s.total} ${s.unit}` : '',
      comment: c.comment, indic: c.indication === 'Other' ? c.description : c.indication, modified: `${MOIS_TODAY}  ${STAGE_USER}`,
      cppDetails:structuredClone(c),workflow:'CPP',partFill:!!c.partialDispense,deliveryNotAuthorized:c.noDelivery,
      ...(cppSource.enabled?{cppAuthor:!draft&&current?.cppDetails?base.cppAuthor:cppSource.actor,created:!draft&&current?.cppDetails?base.created:`${MOIS_TODAY} 09:00 ${cppSource.actor}`}:{}) ,
    }
    update((x) => ({ ...x, rxAdded: [saved, ...x.rxAdded.filter(row=>row.id!==saved.id)] }))
    setDraft(null)
    setCur(0)
    setRecord('cpp-saved')
    return saved.id
  }
  const duplicate = () => {
    if (!current||rx263ReadOnly) return
    if(rx263&&!rx){setRx263Duplicate(current);return}
    if (!rx&&isPhaseIICompositions(patient.chart)){if(current.med==='METOPROLOL'&&current.dose==='50 MG ORAL DAILY'&&validPhaseIILtm(patient.chart,current))setPhaseIIDuplicate(current);return}
    if (!rx) { win.open(MED_WINDOWS.ltmDose); return }
    if(cppSource.enabled&&controlled&&current.cppDetails){const details=structuredClone(current.cppDetails);startDraft({...current,id:newMedId('rx'),order:MOIS_TODAY,voided:undefined,lastPrinted:'',created:`${MOIS_TODAY} 09:00 ${cppSource.actor}`,modified:'',cppAuthor:cppSource.actor,cppDetails:details,record:{str_cpp_duplicate_original_id:current.id,str_cpp_duplicate_original_snapshot:JSON.stringify(current)}});setCpp(details);win.open(CPP_WINDOWS.prescribing);setRecord('duplicated');return}
    startDraft({ ...current, id: newMedId('rx'), order: MOIS_TODAY, voided: undefined, lastPrinted: '', created: `${MOIS_TODAY}  ${STAGE_USER}`, modified: '', record: rx263?{str_rx_ltm263_source:'84882366',str_duplicate_rx_id:current.id}:undefined })
    setRecord('duplicated')
  }
  const addToLtm = (chosen=current) => {
    if (!chosen) return
    if(rx263){update(s=>({...s,ltmAdded:[{...chosen,id:newMedId('ltm'),voided:undefined,record:{str_rx_ltm263_source:'84882366',str_source_prescription_id:chosen.id}},...s.ltmAdded]}));confirmRxLtm263(patient.chart,chosen.id);setRecord('added-to-long-term');return}
    update((s) => ({ ...s, ltmAdded: [{ ...chosen, id: newMedId('ltm'), voided: undefined, record: undefined }, ...s.ltmAdded] }))
    setRecord('added-to-long-term')
  }

  /* The Action menu's row commands arrive by name (data/menus/chart-meds.ts):
     do the thing, then clear the slot. */
  const openPrint=()=>{if(!rx&&current?.type==='CPP'){setRecord('cpp-ltm-print-blocked');return}if(changedTbRx){setRecord('source-provided-documentary-copy-not-a-prescription');return}if(cdHub){setRecord('source-cdhub-not-a-prescription');return}if(cppSource.enabled&&current?.type==='CPP HX'){setRecord('cpp-history-print-blocked');return}if(cppSource.enabled&&current?.cppDetails){setCpp(current.cppDetails);win.open(CPP_WINDOWS.print,{id:current.id})}else win.open(MED_WINDOWS.allergyWarning)}
  const slot = win.window?.id
  useEffect(() => {
    if (slot === MED_WINDOWS.duplicate) { win.close(); duplicate() }
    else if (slot === MED_WINDOWS.addToLtm) { win.close(); if(rx263&&current)setMoveConfirmation(current);else addToLtm() }
    else if (slot === MED_WINDOWS.printRx) { openPrint() }
    /* Record ▸ New Historical (303227 `3404d09b…`): an HX row */
    else if (slot === CPP_WINDOWS.newHistorical && (rx||rx263)) { win.close(); startDraft({ ...blankMed(newMedId(mode)), type: 'HX' }) }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [slot])

  const reviewed = reviews[0]
  const [detailTab, setDetailTab] = useState<string>(DETAIL_TABS[0]!)
  const title = rx ? 'Rx - Prescription' : `Long Term Medications${reviewed ? ` - (${reviewed.date})` : ''}`

  const commands = rx
    ? [
        { label: 'New Record', onClick: () => startDraft(blankMed(newMedId('rx'))) },
        { label: 'Rx Wizard', onClick: () => {if(rx263)startDraft(blankMed(newMedId('rx')));win.open(MED_WINDOWS.drugLookup, { then: MED_WINDOWS.doseWizard })} },
        { label: 'Rx Favourite', onClick: () => win.open(MED_WINDOWS.favourites) },
        { label: 'Delete Record', disabled: !current, onClick: () => (current === draft ? undo() : win.open(MED_WINDOWS.deleteAsk)) },
        { label: 'Save', onClick: save },
        { label: 'Undo', onClick: undo },
        { label: 'Refresh', onClick: () => { setRecord(''); setFilterTerm(''); setFilterText(''); setCur(0) } },
        { label: 'Duplicate', disabled: !current, onClick: duplicate },
        { label: 'Attachment', onClick: () => {if(isHarbourFax(patient.chart)&&current?.id===HARBOUR_FAX_RX){openFrameWindow('cih-harbour-fax-rx-attachments');return}if((['900139','900173','900174'].includes(patient.chart)||isNhvsuc132Paper(patient.chart)||cdHub)&&current)attachRow(current);else openFrameWindow('add-attachment')} },
        { label: 'Print Rx', disabled:cdHub||changedTbRx, onClick: openPrint },
      ]
    : [
        { label: 'New', onClick: () => startDraft({...blankMed(newMedId('ltm')),...(isHfc251Ltm(patient.chart)?{order:'',orderBy:'',type:'Hx'}:isPhaseIICompositions(patient.chart)?{orderBy:''}:{})}) },
        { label: 'Rx Favourite', onClick: () => win.open(MED_WINDOWS.favourites) },
        { label: 'Delete', disabled: !current, onClick: () => (current === draft ? undo() : win.open(MED_WINDOWS.deleteAsk)) },
        { label: 'Save', onClick: save },
        { label: 'Undo', onClick: undo },
        { label: 'Refresh', onClick: () => setRecord('') },
        { label: 'Duplicate', disabled: !current, onClick: duplicate },
        { label: 'Renew', onClick: () => win.open(MED_WINDOWS.renew, { preselect: current?.id }) },
        { label: 'Attachment', onClick: () => {if(isHarbourFax(patient.chart)&&current?.id===HARBOUR_FAX_RX){openFrameWindow('cih-harbour-fax-rx-attachments');return}if((['900139','900173','900174'].includes(patient.chart)||isNhvsuc132Paper(patient.chart)||cdHub)&&current)attachRow(current);else openFrameWindow('add-attachment')} },
        { label: 'Print Rx', disabled:isHfc251Ltm(patient.chart)||cdHub||changedTbRx||current?.type==='CPP', onClick: openPrint },
        /* the frame opens the Reviewing window on this button (onKitAction) */
        ...(currentTreatmentNotice?[{label:'Current TB Advisory',disabled:!current||!!draft,onClick:()=>win.open('cih-tb-current-treatment-notice')}]:[]),
        ...(commSource?[{label:tbCurrentCommunicationEdition.get()==='current'?'Current TB Communication':'TB2017 Communication',disabled:!current||!!draft,onClick:()=>win.open('cih-tb2017-communication')}]:[]),
        { label: 'Review' },
        { label: 'No Known' },
      ].map((c) => ({ ...c, exactWidth: LTM_COMMAND_WIDTHS[c.label] }))

  const about = {
    recordKey: recordKeyOf(patient.chart, mode, current?.record),
    category: rx ? 'PRESCRIPTION' : 'LONG TERM MEDICATION',
    date: current?.order ?? '', description: [current?.med, current?.dose].filter(Boolean).join('  '),
  }
  const who = { chart: patient.chart, patient: `${patient.last}, ${patient.first}`.toUpperCase() }
  const linkedTo = harbourFaxRxLink(patient.chart,current?.id)??((patient.chart==='900173'||isTb2017MedicationChange(patient.chart)||isTb2017Treatment(patient.chart)||isTb2017Dot(patient.chart)||isTb2017Communication(patient.chart)||changedTbRx)&&mode==='ltm'&&current?`LONG TERM MEDICATION - record id: ${current.id}`:[about.category, about.date, current?.med].filter(Boolean).join(' '))
  const contextItems: PBMenuItem[] = [
    { label: 'New Record', onSelect: () => startDraft({...blankMed(newMedId(mode)),...(isHfc251Ltm(patient.chart)&&!rx?{order:'',orderBy:'',type:'Hx'}:isPhaseIICompositions(patient.chart)&&!rx?{orderBy:''}:{})}) },
    { label: 'Delete Record', disabled: !current, onSelect: () => (current === draft ? undo() : win.open(MED_WINDOWS.deleteAsk)) },
    { label: 'Save Changes', disabled: !draft&&!pendingIndication, onSelect: save },
    { sep: true },
    { label: 'Create Task', onSelect: () => openFrameWindow('create-task', { ...who, linkedTo }) },
    { label: 'Create Message', onSelect: () => openFrameWindow('create-message', { ...who, linkedTo }) },
    { label: 'Create Reminder' },
    { label: 'Create Recall', onSelect: () => openFrameWindow('create-recall', who) },
    { label: 'View Recalls', onSelect: () => openFrameWindow('patient-recall-list', who) },
    { label: 'Tag to Care Plan', onSelect: () => {if(isScp2017(patient.chart)&&current){setScpTag(current);return}openFrameWindow('tag-to-care-plan')} },
    { sep: true },
    { label: 'Attachments', onSelect: () => {if((['900139','900173','900174'].includes(patient.chart)||isNhvsuc132Paper(patient.chart)||cdHub)&&current)attachRow(current);else openFrameWindow('add-attachment')} },
    { sep: true },
    /* the record's provenance windows (RecordOptionWindows.tsx) */
    { label: 'Audit Report', disabled: !current?.record, onSelect: () => openFrameWindow(RECORD_OPTION_WINDOWS.auditReport, about) },
    { label: 'Access Control', disabled: !current?.record, onSelect: () => openFrameWindow(RECORD_OPTION_WINDOWS.accessControl, about) },
    { sep: true },
    { label: 'Workflow Summary', disabled: !current?.record, onSelect: () => {if(rx263)win.open('rx263-workflow-summary');else openFrameWindow(RECORD_OPTION_WINDOWS.workflowSummary, about)} },
    { sep: true },
    { label: 'Add to My Favourites', onSelect: () => win.open(MED_WINDOWS.addFavourite) },
    ...(rx ? [
      { label: 'Void Prescription', disabled: !!current?.voided, onSelect: () => win.open(MED_WINDOWS.voidAsk) },
      { label: 'UnVoid Prescription', disabled: !current?.voided, onSelect: () => win.open(MED_WINDOWS.unvoid) },
    ] : []),
  ]

  const dots = (m: Med, i: number, which: 'd1' | 'd2') => (
    <button
      type="button"
      /* c19 prints Long Term's "..." as bare text, bold on the current row;
         so does Rx (evidence/MATRIX-R0754-comment), not a dots button */
      style={{ all: 'unset', display: 'block', width: '100%', textAlign: 'center', letterSpacing: 0, fontWeight: i === cur ? 700 : undefined, color: i === cur ? '#000' : undefined }}
      data-tutorial-id={i === cur ? `host.mois.lookup.${which === 'd1' ? 'medication' : 'dose'}` : undefined}
      disabled={rx263&&(rx263ReadOnly||rx&&!rxLtm263MayAmend(patient.chart,m))}
      onMouseDown={() => setCur(i)}
      onClick={(event) => {
        if(rx263&&(rx263ReadOnly||rx&&!rxLtm263MayAmend(patient.chart,m))){setRecord('source-ordinary-locked');return}
        if(stiProfile&&rx&&!m.cppDetails&&!cihStiRxMayAmend(m)){setRecord('source-rx-locked');return}
        if(changedTbRx||event.isTrusted)cellInstrumentation?.report('lookup',{field:which==='d1'?'medication':'dose'})
        if (m !== draft) startDraft(rx263||stiProfile&&rx||patient.chart==='900174'&&!!m.cdic?{...m}:{ ...m, id: newMedId(mode), order: MOIS_TODAY, record: undefined, voided: undefined })
        win.open(which === 'd1' ? MED_WINDOWS.drugLookup : MED_WINDOWS.doseWizard)
      }}
    >...</button>
  )
  const columns = (stiProfile&&rx?[{key:'sourceStiCode',header:'Code',width:100,render:(m:Med,i:number)=><PBInput w="100%" value={i===cur?(sourceCodeText??m.sourceStiCode??m.cdic):(m.sourceStiCode??m.cdic)} readOnly={i!==cur||!cihStiRxMayAmend(m)} data-tutorial-id={i===cur?'host.mois.field.cih-sti-rx-code':undefined} onChange={e=>setSourceCodeText(e.target.value)} onKeyDown={e=>{if(e.key!=='Enter')return;e.preventDefault();const term=CIH_STI_SOURCE_DRUGS.find(d=>d.code===sourceCodeText?.trim());if(term){setDraft({...m,med:term.term,generic:term.term,cdic:term.code,sourceStiCode:term.code,sourceStiProvenance:'Captured MOIS literal 153356708/145883851; canonical drug system unverified',atc:''});setCur(0);setSourceCodeText(null)}else setRecord('source-unknown-code')}}/>},...RX_COLUMNS]:(rx ? RX_COLUMNS : LTM_COLUMNS)).map((c) => (
    cdHub&&c.key==='order'?{...c,render:(m:Med,i:number)=>i===cur?<PBInput w="100%" value={m.order} onChange={e=>intoDraft({order:e.target.value})} data-tutorial-id="host.mois.field.cih-tb2017-cdhub-written"/>:m.order}:
    cdHub&&c.key==='amount'?{...c,render:(m:Med,i:number)=>i===cur?<PBInput w="100%" value={m.amount} onChange={e=>intoDraft({amount:e.target.value})} data-tutorial-id="host.mois.field.cih-tb2017-cdhub-days"/>:m.amount}:
    changedTbRx&&!rx&&c.key==='med'?{...c,header:'Provided medication (code unverified)',render:(m:Med,i:number)=>i===cur?<PBInput w="100%" value={m.med} readOnly={m.id===TB2017_RX_CHANGE_OLD_LTM} data-tutorial-id="host.mois.field.cih-tb2017-changed-medication" onChange={e=>intoDraft({med:e.target.value,cdic:'',generic:'',atc:'',orderBy:'TRAINING PRESCRIBER',record:{...m.record,id_chart:patient.chart,str_tb2017_source:tbRxChangeSource(),str_tb2017_rx_change:'Y',str_tb2017_given_rx:TB2017_RX_CHANGE_NEW_RX,str_product_identity_unverified:'Y'}})}/>:m.med}:
    isTb2017MedicationChange(patient.chart)&&!rx&&c.key==='med'?{...c,render:(m:Med,i:number)=>i===cur?<PBInput w="100%" value={m.med} readOnly={m.id===TB2017_NON_TB_ID} onChange={e=>intoDraft({med:e.target.value,generic:'',record:{...m.record,str_tb2017_source:tbNonTbSourcePage(),...(tbNonTbSourcePage()==='179799026'?{id_chart:patient.chart}:{})}})} data-tutorial-id="host.mois.field.cih-tb2017-medication-name"/>:m.med}:
    isPhaseIICompositions(patient.chart)&&!rx&&c.key==='order'?{...c,render:(m:Med,i:number)=>i===cur?<PBInput w="100%" value={m.order} onChange={e=>intoDraft({order:e.target.value})} data-tutorial-id="host.mois.field.cih-phaseii-ltm-start"/>:m.order}:
    stiProfile&&rx&&c.key==='order'?{...c,render:(m:Med,i:number)=>i===cur?<PBInput w="100%" value={m.order} readOnly={!cihStiRxMayAmend(m)} onChange={e=>intoDraft({order:e.target.value})} data-tutorial-id="host.mois.field.cih-sti-rx-order-date"/>:m.order}:
    sourceLtm&&c.key==='end'?{...c,render:(m:Med,i:number)=>i===cur?<PBInput w="100%" value={m.end} readOnly={rx263ReadOnly} onChange={e=>intoDraft({end:e.target.value})} data-tutorial-id="host.mois.field.cih-source-ltm-end"/>:m.end}:
    c.key === 'd1' || c.key === 'd2'
      ? { ...c, render: (m: Med, i: number) => dots(m, i, c.key as 'd1' | 'd2') }
      : c.key === 'd3' ? { ...c, render: (_m: Med, i: number) => <span style={{ letterSpacing: 0, fontWeight: i === cur ? 700 : undefined, color: i === cur ? '#000' : undefined }}>...</span> }
      : c.key === 'clip' ? {
        ...c,
        render: (m: Med, i: number) => {
          const n = (Number(m.record?.num_attachments) || 0) + (area.session.attachments[`rx:${m.id}`] ?? 0)+(mode==='ltm'&&tbAdherenceFor(patient.chart,m.id)?1:0)
          return (
            <span style={{ display: 'block' }} data-tutorial-id={i === cur ? 'host.mois.cell.rx-attachment' : `host.mois.cell.rx-attachment-${i}`}
              onMouseDown={() => setCur(i)} onDoubleClick={event => {if(changedTbRx||(patient.chart==='900173'||isTb2017Treatment(patient.chart)||isTb2017Dot(patient.chart)||isTb2017Communication(patient.chart))&&mode==='ltm'){event.stopPropagation();cellInstrumentation?.report('activateCell',{cell:i===cur?'rx-attachment':`rx-attachment-${i}`})}attachRow(m)}}>{n ? String(n) : '-'}</span>
          )
        },
      }
      : c
  ))

  /* what the drug lookup and the wizard write into: the draft, or a new one */
  const intoDraft = (patch: Partial<Med>) => {
    if(rx263&&(rx263ReadOnly||rx&&!draft&&current&&!rxLtm263MayAmend(patient.chart,current))){setRecord('source-ordinary-locked');return}
    const base = draft ?? ((rx263||stiProfile&&rx)&&current?current:blankMed(newMedId(mode)))
    const actualBase=sourceLtm&&!draft&&current?current:base
    setDraft({ ...actualBase, ...patch })
    setCur(0)
  }

  const linkedCondition=ownedCondition(patient.chart,conditionRows,
    pendingIndication?.chart===patient.chart&&pendingIndication.medId===current?.id
      ?pendingIndication.conditionId??'':current?.conditionLink?.chart===patient.chart?current.conditionLink.conditionId:'')
  useScreenReport({...office82RecordOutcomes(patient.chart,medicationSession,conditionRows),...(patient.chart===OFFICE82_CHART?{
    office82SameMedicationSelected:mode==='ltm'&&current?.id===OFFICE82_MEDICATION&&!draft,
    office82IndicationPending:pendingIndication?.chart===patient.chart&&pendingIndication.medId===OFFICE82_MEDICATION&&pendingIndication.conditionId===OFFICE82_CONDITION&&!draft,
  }:{})})
  // Existing locked/source-specific prescription policies remain authoritative.
  const canLinkIndication=!!current&&!current.cppDetails&&!draft&&!pendingIndication&&!rx263ReadOnly&&!changedTbRx&&!(stiProfile&&rx&&!cihStiRxMayAmend(current))&&!(rx263&&rx&&!rxLtm263MayAmend(patient.chart,current))
  return (
    <>
      {indicationLookup&&<CihMedicationConditionLookup rows={conditionRows} onClose={()=>setIndicationLookup(null)} onPick={id=>{
        if(draft||!current||current.id!==indicationLookup.medId||indicationLookup.mode!==mode)return false
        const next=chooseMedicationCondition(indicationLookup,patient.chart,rows,conditionRows,id)
        if(!next)return false
        setPendingIndication(next);return true
      }}/>} 
      {rx263&&win.is('rx263-workflow-summary')&&<CihRxLtm263Workflow onClose={win.close}/>}
      {rx263Duplicate&&<StageMessageBox id="rx263-duplicate-confirm" title="Duplicate Medication" prefix="rx263-duplicate-" buttons={[{label:'Yes',value:'yes'},{label:'No',value:'no'}]} onClose={value=>{const old=rx263Duplicate;setRx263Duplicate(null);if(value!=='yes')return;startDraft({...old,id:newMedId('ltm'),order:MOIS_TODAY,end:'',created:`${MOIS_TODAY}  ${STAGE_USER}`,modified:'',record:{str_rx_ltm263_source:'84882366',str_supersedes_ltm_id:old.id}});win.open(MED_WINDOWS.doseWizard)}}>Would you like to duplicate the selected medication? You will need to adjust dosage when completed.</StageMessageBox>}
      {rx263&&win.is('cih-rx-ltm263-label')&&<CihRxLtm263Label med={current} onClose={win.close}/>}
      {moveConfirmation&&<StageMessageBox id="rx263-add-ltm-confirm" title="Confirmation: Add to Long Term Medications" prefix="rx263-add-ltm-" buttons={[{label:'Yes',value:'yes'},{label:'No',value:'no'}]} onClose={value=>{const chosen=moveConfirmation;setMoveConfirmation(null);if(value==='yes')addToLtm(chosen)}}>Would you like to add the selected Prescription to the Long Term Medications List?</StageMessageBox>}
      {mode==='ltm'&&(patient.chart==='900173'||isTb2017Treatment(patient.chart)||isTb2017Dot(patient.chart)||isTb2017Communication(patient.chart)||changedTbRx)&&win.is('cih-tb-adherence')&&(tbPaperMed??current)&&<CihTbAdherenceWindow key={(tbPaperMed??current)!.id} med={(tbPaperMed??current)!} onClose={()=>{setTbPaperMed(null);win.close()}}/>}
      <PBViewHeader title={title} right={<ChartHeaderIdentity />} />
      <div className={rx ? undefined : 'pb-ltm-cmdrow'}>
        <PBCommandRow commands={noKnown.commands(commands.map(c=>rx263ReadOnly&&['New','New Record','Rx Wizard','Rx Favourite','Duplicate','Save','Delete','Delete Record','Renew','Review','No Known'].includes(c.label)?{...c,disabled:true}:c))} />
        {noKnown.windows}
        {changedTbRx&&<p>Provided returned documentary copies and completed clinician directions only. {tbRxChangeBoundary()} Provided label:{TB2017_RX_CHANGE_MED}. {isTb2024RxChange()?'Current source requires the completed old-adherence Data Entry task.':'Archived2017 source requires no Data Entry task for this TB prescription change.'}</p>}
        {creationRx&&<PBButton command="current-mar-review-prior-rx" disabled={!current||current.id!==creationRx.id} onClick={()=>{if(current)reviewCurrentMarCreationRx(patient.chart,current)}}>Review Given Prior Rx and Office Note</PBButton>}
        {cppSource.enabled&&record==='cpp-history-print-blocked'&&<p role="alert">Historical CPP records cannot use Printer Friendly Sheets. Use Prescriptions for Patient for the patient list.</p>}
        {cppSource.enabled&&current?.cppDetails&&<PBButton command="cih-cpp-reopen" disabled={!cppSourceMayEdit(current,cppSource.actor)} onClick={()=>{setCpp(current.cppDetails!);win.open(CPP_WINDOWS.prescribing)}}>Open saved CPP</PBButton>}
      </div>

      <ChartIdentityStrip search lookup={rx ? { value: filterText, onChange: setFilterText, fieldId: 'host.mois.field.cih-rx-filter', onEnter: value => { setFilterTerm(value); setCur(0) } } : undefined} />

      {/* c19: a band on the face under Search For, 26px from the Search For
          rule to the grid's — "Last Reviewed" 4px in, the date at 87.5 and
          the reviewer at 151.5 */}
      {!rx && (reviewed
        ? <div className="pb-row" style={{ padding: '0 0 0 4px', height: 25.5, gap: 0, flex: 'none' }} data-tutorial-id="host.mois.field.last-reviewed">
            <span style={{ width: 83.5, flex: 'none' }}>Last Reviewed</span><span style={{ width: 64, flex: 'none' }}>{reviewed.date}</span><span>{reviewed.name}</span>{noKnown.label}
          </div>
        : <div className="pb-row" style={{ padding: '0 0 0 4px', height: 25.5, flex: 'none' }} data-tutorial-id="host.mois.field.review-banner">Long Term Medications have not been reviewed for this patient{noKnown.label}</div>)}

      <div
        /* c19: Long Term's grid runs flush to the work area's edges, 237px tall.
           Rx's does too (evidence/MATRIX-R0754-comment), and with no review
           band over it the grid takes that band's 25.5px: its detail pane
           starts where Long Term's does */
        style={{ padding: 0, height: rx ? 262.5 : 237, flex: 'none', display: 'flex', position: 'relative' }}
        onContextMenu={(e) => {
          const tr = (e.target as HTMLElement).closest('tbody tr')
          if (!tr) return
          const i = Array.from(tr.parentElement!.children).indexOf(tr)
          if (i >= 0 && i < shown.length) setCur(i)
          setMenuAt(contextPoint(e))
        }}
      >
        <PBDataWindow
          columns={columns}
          rows={shown}
          current={Math.min(cur, Math.max(0, shown.length - 1))}
          onCurrentChange={setCur}
          rowClassName={(m) => (m.voided ? 'pb-dw--struck' : !rx && m.end ? 'pb-dw--checked' : undefined)}
          rowTutorialId={(m) => `host.mois.row.${rowSlug(m)}`}
          style={LTM_GRID_STYLE}
          empty={rx ? 'No prescriptions on file.' : 'No long term medications on file.'}
        />
        {/* reported as `host.dialog = 'record-option-list'` while it is down,
            the way the report folders' Option List is */}
        {menuAt && <RowContextMenu at={menuAt} items={contextItems.map(c=>rx263ReadOnly&&'label' in c&&['New Record','Delete Record','Save Changes','Void Prescription','UnVoid Prescription'].includes(c.label??'')?{...c,disabled:true}:c)} onClose={() => setMenuAt(null)} reportDialog="record-option-list" />}
      </div>

      {/* both folders' detail pane is c19's (evidence/MATRIX-R0754-comment
          draws Rx's to the same measure) */}
      <div style={{ flex: '1 1 auto', minHeight: 0, display: 'flex', padding: '0 0 11.5px 5px' }}>
        <div data-tutorial-id="host.mois.group.medication-detail" style={{ flex: '1 1 auto', minWidth: 0, background: 'var(--pb-face)', border: 0, overflow: 'hidden', display: 'flex', flexDirection: 'column' }}>
          <PBTabs tabs={DETAIL_TABS} active={detailTab} onChange={setDetailTab} compact>
            <DetailPage key={current?.id ?? 'none'} indication={linkedCondition?.str_problem_name??current?.indic??''} indicationLinked={!!linkedCondition} onIndicationLookup={canLinkIndication?()=>{if(current)setIndicationLookup(beginMedicationCondition(patient.chart,mode,rows,current.id))}:undefined} rx={rx} cpp={detailTab === 'CPP'} med={current} sourcePrefix={cdHub?'cih-tb2017-cdhub':undefined} sourceEditable={rx263?!rx263ReadOnly&&(!rx||!current||rxLtm263MayAmend(patient.chart,current)):cdHub||sourceLtm||!!stiProfile&&rx&&!current?.cppDetails&&(!current||cihStiRxMayAmend(current))} onSourcePatch={rx263?(patch)=>intoDraft(patch):cdHub?(patch)=>intoDraft(patch):sourceLtm?(patch)=>intoDraft(patch):stiProfile&&rx?(patch)=>{if(current&&!cihStiRxMayAmend(current)){setRecord('source-rx-locked');return}intoDraft(patch)}:undefined} onPrintHistory={() => win.open(MED_WINDOWS.history)} />
            {/* c19: the Created line and ENC# link sit inside the tab page,
                under a rule, the value on the fields' left edge — on Rx too
                (evidence/MATRIX-R0754-comment). Last Modified starts 348px
                in, where R0754 prints it after a stamp of either length */}
            <div className="pb-row" style={{ marginTop: 'auto', padding: '0 3px 14px 8px', height: 28.5, borderTop: '1px solid #c8c8c8', gap: 0, flex: 'none' }}>
              <span style={{ width: 76, flex: 'none' }}>Created:</span>
              <span style={current?.modified ? { minWidth: 272, flex: 'none', whiteSpace: 'pre' } : { whiteSpace: 'pre' }}>{current?.created}</span>
              {current?.modified && <span style={{ whiteSpace: 'pre' }}>Last Modified: {current.modified}</span>}
              <span className="pb-row__spacer" />
              <PBButton bare className="pb-link" command={stiProfile?'cih-sti-rx-change-encounter':undefined} disabled={!!stiProfile&&(!current||!cihStiRxMayAmend(current))} onClick={()=>{if(stiProfile&&current)win.open('cih-sti-rx-encounter')}}>ENC# {current?.encounter && current.encounter !== '-1' ? current.encounter : 'EMPTY'}</PBButton>
            </div>
          </PBTabs>
        </div>
      </div>

      {/* ---- the windows this folder raises ---- */}
      {currentTreatmentNotice&&current&&win.is('cih-tb-current-treatment-notice')&&<CihTbCurrentTreatmentNotice medication={current.id} onClose={win.close}/>}
      {commSource&&current&&win.is('cih-tb2017-communication')&&<CihTb2017Communication medication={current.id} onClose={win.close}/>} 
      {scpTag&&<DesktopLayer><TagToCarePlanDialog node="ltm" source={{id_medication_lt:scpTag.id,str_cdic:scpTag.cdic,str_medication:scpTag.med,dtm_start:scpTag.order,dtm_end:scpTag.end,str_dose_freq:scpTag.dose,str_office_note:scpTag.office}} onClose={()=>setScpTag(null)} onOk={()=>setScpTag(null)}/></DesktopLayer>}
      {phaseIIDuplicate&&<StageMessageBox id="cih-phaseii-duplicate-confirm" title="Long Term Medications" prefix="cih-phaseii-duplicate-" buttons={[{label:'Yes',value:'yes'},{label:'No',value:'no'}]} onClose={value=>{const old=phaseIIDuplicate;setPhaseIIDuplicate(null);if(value!=='yes')return;startDraft({...old,id:newMedId('ltm'),order:MOIS_TODAY,end:'',dose:'',doses:[],ordinaryDoseState:undefined,record:{...old.record,str_phaseii_previous_id:old.id}});win.open(MED_WINDOWS.doseWizard)}}>Duplicate this Long Term Medication with a new dose? The supplied fictional scenario confirms the Primary Care Provider has already been informed and agrees to25mg daily. Save the new dose to retain and end the original50mg record.</StageMessageBox>}
      {stiProfile&&win.is('cih-sti-rx-encounter')&&<CihStiRxEncounterWindow rows={area.session.saved.map(e=>({id:e.id,date:e.date,description:e.reason}))} onClose={win.close} onPick={id=>{if(current&&cihStiRxMayChangeEncounter(patient.chart,current,id,area.session.saved.map(e=>e.id))){const updated={...current,encounter:id};const next=saveCihStiRx(patient.chart,medicationSession,updated);if(next){update(()=>next);setDraft(null);setRecord('source-rx-linked');win.close()}}}}/>}
      {stiProfile&&rx&&win.is(MED_WINDOWS.drugLookup)&&<CihStiRxDrugWindow onClose={win.close} onPick={d=>{intoDraft({med:d.term,generic:d.term,cdic:d.code,sourceStiCode:d.code,sourceStiProvenance:'Captured MOIS literal 153356708/145883851; canonical drug system unverified',atc:''});if(win.window?.args?.then===MED_WINDOWS.doseWizard)win.open(MED_WINDOWS.doseWizard);else win.close()}}/>}
      {cdHub&&win.is(MED_WINDOWS.drugLookup)&&<CihTb2017CdHubLookup onClose={win.close} onPick={()=>{intoDraft({med:TB2017_CDHUB_MED,generic:'',cdic:'',atc:'',dose:'',dispense:'',doses:[],orderBy:'',record:{id_chart:patient.chart,str_tb2017_cdhub:'Y',str_product_identity_unverified:'Y',str_product_provenance:TB2017_CDHUB_PROVENANCE}});win.close()}}/>}
      {!cdHub&&!(stiProfile&&rx)&&win.is(MED_WINDOWS.drugLookup) && (
        <DrugLookupWindow
          sourceRows={isHfc251Ltm(patient.chart)&&!rx?[HFC251_LTM_DRUG]:rx263?(rxLtm263.get().kind.startsWith('denied-')?drugList.filter(d=>d.cdic==='00705438'&&d.generic==='HYDROMORPHONE HYDROCHLORIDE 1MG TABLET'):[RX_LTM263_DRUG]):isScp2017(patient.chart)?SCP2017_MEDICATIONS.map(row=>({f:row.code,generic:row.name,brand:'',atc:row.atc,atcName:'',cost:'',lca:'',cdic:row.code,manufacturer:''})):phaseIIDrugRows(patient.chart)}
          initial={typeof win.window?.args?.search === 'string' ? win.window.args.search : draft?.med ? draft.med.split(' ')[0] : ''}
          onClose={win.close}
          onPick={(d) => {
            const drugSchedule1A = isScheduleOneA(d)
            const historical = draft?.type === 'HX' || draft?.type === 'CPP HX'
            /* Historical classification is independent of CPP prescribing permission.
               Historical entries retain ordinary dose controls; this grants no CPP access. */
            const cppDrug = rx && controlled && drugSchedule1A && !historical
            const type = historical ? (drugSchedule1A ? 'CPP HX' : 'HX') : drugSchedule1A ? 'CPP' : draft?.type==='CPP'?'':draft?.type??''
            intoDraft({ med: d.generic, generic: d.generic, atc: d.atc, cdic: d.cdic, type,...(isScp2017(patient.chart)?{record:{str_scp_source_page:'24806890',str_scp_source_code:d.cdic,str_scp_source_code_system:'',str_scp_source_provenance:'Captured2017 Code/Name/ATC; current product master unverified'}}:isPhaseIICompositions(patient.chart)?{record:phaseIIDrugProvenance(patient.chart,d)}:{}) })
            const then = win.window?.args?.then
            /* "Once you have selected your Schedule 1A drug and selected 'OK'
               this will open a new prescribing window" */
            if (then === MED_WINDOWS.doseWizard && cppDrug) { setCpp(null); win.open(CPP_WINDOWS.prescribing) }
            else if (then === MED_WINDOWS.doseWizard) win.open(MED_WINDOWS.doseWizard)
            else win.close()
          }}
        />
      )}
      {win.is(MED_WINDOWS.doseWizard) && (
        <DoseWizardWindow
          sourceProfile={rx263||!!stiProfile&&rx||patient.chart==='900174'||isPhaseIICompositions(patient.chart)||isTb2017MedicationChange(patient.chart)||changedTbRx}
          sourceLtmDoseOnly={(isPhaseIICompositions(patient.chart)||isTb2017MedicationChange(patient.chart)||changedTbRx)&&!rx}
          sourceNoteOnly={!!stiProfile&&rx&&rows.some(m=>m.id===(draft??current)?.id)}
          med={draft ?? current}
          multi={win.window?.args?.multi === true}
          onClose={win.close}
          onSave={(built, close) => {
            intoDraft({ dose: built.dose, amount: built.amount, dispense: built.dispense, doses: built.doses, doseKind: built.doseKind??'S',ordinaryInstructions:built.ordinaryInstructions,ordinaryDoseState:built.ordinaryDoseState,...(built.comment!==undefined?{comment:built.comment,...(stiProfile?{sourceLot:built.comment.match(/LOT(?: NUMBER| #)?:\s*([^;\n]+)/i)?.[1]?.trim()??'',sourceDispensedDate:built.comment.match(/(?:DATE DISPENSED|DATE):\s*(\d{4}\.\d{2}\.\d{2})/i)?.[1]??''}:{})}:{}) })
            if (close) win.close()
          }}
        />
      )}
      {win.is(MED_WINDOWS.favourites) && (
        <FavouriteListWindow
          onClose={win.close}
          onPick={(f) => {
            if(cppSource.enabled&&f.cppDetails){const details={...structuredClone(f.cppDetails),start:''};intoDraft({med:f.med,generic:f.generic,cdic:f.cdic,dose:f.dose,amount:f.amount,doseKind:'F',type:'CPP',cppDetails:details});setCpp(details);win.open(CPP_WINDOWS.prescribing)}
            else{intoDraft({ med: f.med, generic: f.generic, cdic: f.cdic, dose: f.dose, amount: f.amount, doseKind: 'F',...(stiProfile&&f.sourceStiPrescription?structuredClone(f.sourceStiPrescription):{}) });win.close()}
          }}
        />
      )}
      {win.is(MED_WINDOWS.addFavourite) && (
        <AddFavouriteWindow med={current} onClose={win.close} onDone={() => { win.close(); setRecord('favourite') }} />
      )}
      {/* The print chain, in the current build's order (user capture
          2026-09-25 #37–#47 (v02.31.23), PrescriptionPrintWindows.tsx): Print
          Rx and Renew / Print (F2) open Pharmacokinetics and Allergies;
          closing it opens Select Medications to Print (a renewal's new rows
          ticked); its buttons check the ticked drugs for interactions —
          Drug Interaction Results when there are any — then print, or, for
          the Sign and … buttons, open Please Sign; Sign and Task ends on
          Create New Task. */}
      {win.is(MED_WINDOWS.allergyWarning) && (
        <RenewalPk
          onClose={() => {
            const include = win.window?.args?.include
            win.open(MED_WINDOWS.selectToPrint, { include: Array.isArray(include) ? include : [] })
          }}
        />
      )}
      {win.is(MED_WINDOWS.selectToPrint) && (
        <SelectMedsToPrintWindow
          reviewSelection={renewalSource || rx263 ? undefined : interactionsFor}
          include={Array.isArray(win.window?.args?.include) ? (win.window!.args!.include as string[]) : []}
          onClose={win.close}
          onPrint={(job, trustedClick) => {
            /* nothing ticked, nothing to print */
            if (!job.include.length) { win.close(); return }
            if (renewalSource || rx263 || interactionsFor(job).found.length) win.open(MED_WINDOWS.interaction, { job })
            else printJob(job, trustedClick)
          }}
        />
      )}
      {win.is(MED_WINDOWS.interaction) && isPrintJob(win.window?.args?.job) && (
        renewalSource?<CihRenewal2016InteractionWindow onClose={()=>{cancelRenewal2016(patient.chart);win.close()}} onPrint={trustedClick=>printJob(win.window!.args!.job as PrintJob,trustedClick)}/>:<DrugInteractionWindow
          unavailableReason={rx263?RX_LTM263_UNAVAILABLE:undefined} {...(rx263 ? { found: [] } : interactionsFor(win.window!.args!.job as PrintJob))}
          onClose={win.close}
          onPrint={trustedClick => printJob(win.window!.args!.job as PrintJob, trustedClick)}
        />
      )}
      {win.is(MED_WINDOWS.pleaseSign) && isPrintJob(win.window?.args?.job) && (
        <PleaseSignWindow
          requireInk={rx263}
          job={win.window!.args!.job as PrintJob}
          onClose={win.close}
          onAccept={(_ink, trustedClick) => {
            const job = win.window!.args!.job as PrintJob
            const actualLocalPrintId=finishPrescription(job, true, trustedClick)
            if(rx263&&!actualLocalPrintId){win.close();return}
            win.close()
            setRecord('printed')
            /* SRFax (2616562 `c85ea0f7…`): Sign and Fax queues it — C3 */
            if (job.mode === 'sign-fax') {const draft=cihTransportSource.get().drafts.filter(r=>r.chart===patient.chart).slice(-1)[0];if(patient.chart==='900166'&&draft)openFrameWindow('cih-source-fax',{id:draft.id});else openFrameWindow('fax-queued')}
            /* #47: Create New Task, "PLEASE SEND PRESCRIPTION", linked to the
               prescription log record the signed print made. The stage keeps
               no tdt_prescription_log rows, so the first prescription's id
               stands in for the log record's */
            if (job.mode === 'sign-task') {
              openFrameWindow('create-task', {
                chart: patient.chart,
                patient: `${patient.last}, ${patient.first}`.toUpperCase(),
                task: 'PLEASE SEND PRESCRIPTION',
                linkedTo: `tdt_prescription_log - record id: ${rx263?actualLocalPrintId:job.include[0]?.replace(/\D/g, '') || '1'}`,
              })
            }
          }}
        />
      )}
      {win.is(MED_WINDOWS.history) && <PrescriptionHistoryWindow onClose={win.close} onReprint={(items, trustedClick) => {
        setRecord('reprinted')
        if (trustedClick) void requestPrescriptionPrint(items, true)
      }} />}
      {printError && <StageMessageBox id="prescription-print-error" title="Prescription Print"
        prefix="prescription-print-error-" buttons={[{ label: 'OK', value: 'ok' }]} onClose={() => setPrintError('')}>{printError}</StageMessageBox>}
      {win.is(MED_WINDOWS.renew) && (
        <RenewLtmWindow
          sourceProfile={rx263||harbourRenewal}
          preselect={typeof win.window?.args?.preselect === 'string' ? win.window.args.preselect : rows.find((m) => !m.end)?.id}
          onClose={win.close}
          onRenewed={(made, print) => {
            if(harbourRenewal&&harbourRefill.get().kind!=='authorized-renewal'){win.close();setRecord('source-case-provides-no-renewal-authority');return}
            const scripts = made.map((m) => ({
              ...m, ...harbourRefillRenewedFields(patient.chart,m), ...(rx263?{record:{str_rx_ltm263_source:'84882366',str_renewed_ltm_id:m.id}}:{}), id: newMedId('rx'), order: MOIS_TODAY, end: '', lastPrinted: '', created: `${MOIS_TODAY}  ${STAGE_USER}`, modified: '', ...(!rx263&&!harbourRenewal?{record:undefined}:{}),
              dispense: m.amount === '0 ENTER ON RENEW' ? '0.0 ENTER ON RENEW' : m.amount,
            }))
            update((s) => ({ ...s, rxAdded: [...scripts, ...s.rxAdded] }))
            setRecord('renewed')
            /* Renew / Print (F2): Pharmacokinetics and Allergies, then the list (303229) */
            if(renewalSource)beginRenewal2016(patient.chart,print?'alternate':'direct',scripts.map(m=>m.id))
            if (print) win.open(MED_WINDOWS.allergyWarning, { include: scripts.map((m) => m.id) })
            else if(rx263&&scripts.length)win.open(MED_WINDOWS.interaction,{job:{mode:'print',include:scripts.map(m=>m.id),pharmacy:false,printer:'Default',fax:'DEFAULT'}})
            else if(renewalSource&&scripts.length)win.open(MED_WINDOWS.interaction,{job:{mode:'print',include:scripts.map(m=>m.id),pharmacy:false,printer:'',fax:''}})
            else win.close()
          }}
        />
      )}
      {win.is(MED_WINDOWS.ltmDose) && (
        <LtmDoseWindow
          onClose={win.close}
          onOk={(dose) => {
            if (!current) { win.close(); return }
            /* 303132: the old record gets an end date with its old dose; the
               new dose starts today, and the issue lands in Prescriptions */
            const newDose = dose.trim() || current.dose
            const fresh = { ...current, dose: newDose, order: MOIS_TODAY, end: '', created: `${MOIS_TODAY}  ${STAGE_USER}`, modified: '', record: undefined, doses: [] }
            update((s) => ({
              ...s,
              ltmEnded: { ...s.ltmEnded, [current.id]: MOIS_TODAY },
              ltmAdded: [{ ...fresh, id: newMedId('ltm') }, ...s.ltmAdded],
              rxAdded: [{ ...fresh, id: newMedId('rx'), amount: current.amount }, ...s.rxAdded],
            }))
            win.close()
            setCur(0)
            setRecord('duplicated')
          }}
        />
      )}
      {win.is(CPP_WINDOWS.prescribing) && (draft ?? current) && (
        <CppPrescribingWindow
          med={(draft ?? current)!}
          initial={(draft?.cppDetails??current?.cppDetails??cpp) ?? undefined}
          onClose={()=>{if(cppSource.enabled&&draft?.record?.str_cpp_duplicate_original_id){const original=draft.record.str_cpp_duplicate_original_id;setDraft(null);setCpp(null);setCur(Math.max(0,medicationSession.rxAdded.findIndex(row=>row.id===original)));setRecord('cpp-duplicate-cancelled')}win.close()}}
          onSave={(c) => { saveCpp(c); win.close() }}
          onPrint={(c) => { const id = saveCpp(c); win.open(CPP_WINDOWS.print, { id }) }}
        />
      )}
      {win.is(CPP_WINDOWS.print) && cpp && (current || draft) && (
        <CppPrintWindow
          med={rows.find((m) => m.id === win.window?.args?.id) ?? (draft ?? current)!}
          c={cpp}
          onClose={win.close}
          onPrint={(signed) => {
            const id = typeof win.window?.args?.id === 'string' ? win.window.args.id : current?.id
            if (id) filePrint({ mode: 'sign-print', include: [id], pharmacy: false, printer: cppSource.enabled?cihCppPrinter.get().printer:'Default', fax: 'DEFAULT' }, cppSource.enabled?!!signed:true)
            setRecord('cpp-printed')
            win.close()
          }}
        />
      )}
      {win.is(MED_WINDOWS.voidAsk) && <VoidAskBox med={current} onClose={win.close} onYes={() => win.open(MED_WINDOWS.voidReason)} />}
      {win.is(MED_WINDOWS.voidReason) && (
        <VoidReasonWindow
          onClose={win.close}
          onVoid={(reason) => {
            if((stiProfile||rx263)&&!reason.trim())return
            if (current) update((s) => ({ ...s, voided: { ...s.voided, [current.id]: { by: STAGE_USER, date: MOIS_TODAY, reason } } }))
            win.close()
            setRecord('voided')
          }}
        />
      )}
      {win.is(MED_WINDOWS.unvoid) && (
        <UnvoidAskBox
          onClose={win.close}
          onYes={() => {
            if (current) update((s) => { const voided = { ...s.voided }; delete voided[current.id]; return { ...s, voided } })
            win.close()
            setRecord('unvoided')
          }}
        />
      )}
      {win.is(MED_WINDOWS.deleteAsk) && (
        <DeleteAskBox
          onClose={win.close}
          onYes={() => {
            if (current) update((s) => ({ ...s, deleted: [...s.deleted, current.id] }))
            win.close()
            setRecord('deleted')
          }}
        />
      )}
    </>
  )
}

export function DetailPage({ rx, cpp = false, med, onPrintHistory,sourceEditable,onSourcePatch,sourcePrefix,indication,onIndicationLookup,indicationLinked }: { indicationLinked?:boolean;indication?:string;onIndicationLookup?:()=>void;rx: boolean; cpp?: boolean; med?: Med; onPrintHistory: () => void;sourceEditable?:boolean;sourcePrefix?:string;onSourcePatch?:(patch:Partial<Med>)=>void }) {
  const flag = (key: string) => med?.record?.[key] === 'Y'
  /* Long Term's pane is laid out to c19 (2026-09-29 TRAINING capture, halved):
     labels 14.5px in, a 77px label column, 408px fields (ATC 87 · Started By
     233.5) 17px tall, Generic Name 44 · Instructions 102 · Office Note 45,
     2px apart; the tick block and Dose Detail in a 296.5px column 9.5px to
     their right.
     Rx's is the same pane (evidence/MATRIX-R0754-comment, MATRIX-R0749-atc-code
     … R0755, MOIS DEV v02.31.23 at 100%): every box on Long Term's rows, the
     "Ordered By:" caption left-aligned 8px after ATC Code, Office Note 34px
     tall so "Last Printed:" fits under it on the fields' edge, and Repeat
     [tick] [42px box] ✗ under PRN. */
  /* a dose tree to draw: Rx keeps #36's rule; on Long Term a free-text dose
     has none (evidence/MATRIX-R0724-start: the "2 mg daily" row draws no Dose
     Detail box, where #45's wizard-built row draws "duration: 0.0 ENTER ON
     RENEW") */
  const tree = !!med && (rx ? !!(med.dispense || med.dose) : med.doses.length > 0 || !!med.dispense || (med.doseKind === 'S' && !!med.dose))
  const label = { lineHeight: '17px' }
  return (
    <div className="pb-medication-detail" style={{ display: 'flex', gap: 9.5, padding: '4px 0 0 9.5px', alignItems: 'stretch', minWidth: 0, ['--pb-row-h' as string]: '17px' }}>
      <div className="pb-form" style={{ padding: 0, gridTemplateColumns: '77px 408px', gap: '2px 0', flex: 'none', minWidth: 0, alignItems: 'start' }}>
        <span className="pb-form__label" style={label}>ATC Code:</span>
        <div className="pb-row" style={{ gap: 0 }}>
          <PBInput w={87} readOnly defaultValue={med?.atc ?? ''} style={{ background: 'var(--pb-face)' }} />
          {rx
            ? <span style={{ width: 84, flex: 'none', paddingLeft: 8 }}>Ordered By:</span>
            : <span style={{ width: 84, flex: 'none', textAlign: 'right', paddingRight: 7 }}>Started By:</span>}
          {onSourcePatch&&rx&&!cpp?<PBLookup w={233.5} value={med?.orderBy??''} readOnly={!sourceEditable} onChange={value=>onSourcePatch({orderBy:value})} fieldId="host.mois.field.cih-sti-rx-ordered-by"/>:<PBLookup w={233.5} defaultValue={med?.orderBy ?? ''} />}
        </div>

        <span className="pb-form__label" style={label}>Generic Name:</span>
        <PBTextArea rows={2} w="100%" readOnly defaultValue={med?.generic ?? ''} style={{ background: 'var(--pb-face)', height: 44 }} />

        <span className="pb-form__label" style={label}>Indication:</span>
        {sourcePrefix&&onSourcePatch?<PBLookup w="100%" value={indication??med?.indic??''} readOnly={indicationLinked} onChange={indicationLinked?undefined:value=>onSourcePatch({indic:value})} onDots={onIndicationLookup} fieldId={'host.mois.field.'+sourcePrefix+'-indication'}/>:<PBLookup w="100%" name="medication-condition-indication" value={indication??med?.indic??''} readOnly disabled={!onIndicationLookup&&!med?.conditionLink} onDots={onIndicationLookup} />}

        {cpp ? (
          <>
            {/* CPP: the controlled-prescription flags (the tdt_prescription
                columns str_is_oat / str_is_oat_dual / str_safer_supply) and
                the witnessed-dose and carry schedule */}
            <span className="pb-form__label" style={{ lineHeight: '19px' }}>Type:</span>
            <div className="pb-row" style={{ gap: 18 }}>
              <PBCheckbox label="OAT" checked={flag('str_is_oat')} />
              <PBCheckbox label="Dual OAT" checked={flag('str_is_oat_dual')} />
              <PBCheckbox label="Prescribed Safer Supply" checked={flag('str_safer_supply')} />
            </div>
            <span className="pb-form__label" style={{ lineHeight: '19px' }}>Witness:</span>
            <div className="pb-row" style={{ gap: 6 }}>
              <PBInput w={46} /><span>days/week</span>
              <span style={{ marginLeft: 70 }}>Carries:</span><PBInput w={46} /><span>days/week</span>
            </div>
          </>
        ) : med?.voided ? (
          <>
            <span className="pb-form__label" style={{ color: '#d00', fontWeight: 700, lineHeight: '19px' }}>VOIDED</span>
            <div data-tutorial-id="host.mois.field.voided" className="pb-form" style={{ background: '#fbbcbc', gridTemplateColumns: '80px 1fr', padding: '8px 10px', minHeight: 90, alignContent: 'start' }}>
              <span>Voided By:</span><b>{med.voided.by}</b>
              <span>Voided Date:</span><b>{med.voided.date}</b>
              <span>Reason:</span><b>{med.voided.reason}</b>
            </div>
          </>
        ) : (
          <>
            <span className="pb-form__label" style={{ lineHeight: '14px' }}>
              {rx ? <>Comment:<br /><br />Printed on<br />Prescription</> : <>Instructions:<br /><br />(copied to<br />prescriptions)</>}
            </span>
            <PBTextArea rows={5} w="100%" {...(onSourcePatch?{value:med?.comment??'',readOnly:!sourceEditable,onChange:(e)=>onSourcePatch({comment:e.target.value})}:{defaultValue:med?.comment??''})} data-tutorial-id={sourcePrefix?'host.mois.field.'+sourcePrefix+'-comment':onSourcePatch?rx?'host.mois.field.cih-sti-rx-comment':'host.mois.field.cih-source-ltm-comment':undefined} style={{ height: 102 }} />

            <span className="pb-form__label" style={{ lineHeight: '14px' }}>Office Note<br />(not Printed):</span>
            <CihScp2017TextField onTemplate={text=>onSourcePatch?.({office:text})} rows={2} w="100%" {...(onSourcePatch?{value:med?.office??'',readOnly:!sourceEditable,onChange:(e)=>{const value=e.target.value;onSourcePatch({office:value})}}:{defaultValue:med?.office??''})} data-tutorial-id="host.mois.field.office-note" style={{ height: rx ? 34 : 45 }} />
          </>
        )}

        {rx && (
          <>
            <span />
            <div className="pb-row" style={{ gap: 0, height: 17 }}>
              <span style={{ width: 70 }}>Last Printed:</span>
              <span style={{ width: 140 }}>{med?.lastPrinted}</span>
              {med?.lastPrinted && (
                <PBButton bare className="pb-link" command="view-print-history" onClick={onPrintHistory}>View Print History</PBButton>
              )}
            </div>
          </>
        )}
      </div>

      {/* the instruction flags and the Dose Detail tree, on the right. The
          box is white with a bold "Dose Detail" caption over a black rule
          (user capture 2026-09-25 #45 (v02.31.23)); it is drawn only for a
          row with a dose tree (#36; evidence/MATRIX-R0724-start) */}
      <div style={{ width: 296.5, flex: 'none', alignSelf: 'stretch', display: 'flex', flexDirection: 'column' }}>
        <div className="pb-form" style={{ padding: 0, gridTemplateColumns: '58px 1fr', gap: '0px 14px' }}>
          <span className="pb-form__label pb-form__label--right">Instructions:</span>
          <div className="pb-row" style={{ gap: 0 }}>
            <span style={{ width: 118.5, flex: 'none' }}><PBCheckbox label="Do Not Substitute" checked={med?.ordinaryInstructions?.noSubstitute??(med?.record?.str_no_substitute === 'Y')} /></span>
            <PBCheckbox label="Do Not Adapt" checked={med?.ordinaryInstructions?.noAdapt??(med?.record?.str_do_not_adapt === 'Y')} />
          </div>
          <span className="pb-form__label pb-form__label--right">PRN:</span>
          <PBCheckbox label="(when necessary)" checked={med?.ordinaryInstructions?.prn??(med?.record?.str_prn === 'Y')} />
          {rx && (
            <>
              <span className="pb-form__label pb-form__label--right">Repeat:</span>
              <div className="pb-row" style={{ gap: 0 }}>
                <PBCheckbox checked={med?.ordinaryInstructions?.repeat??(med?.record?.str_refill === 'Y')} />
                <span style={{ marginLeft: 5, display: 'inline-flex' }}><PBInput w={42} defaultValue={med?.ordinaryInstructions?.repeat?med.ordinaryInstructions.repeatCount:med?.record?.str_refill === 'Y' ? med.record.num_repeat ?? '' : ''} /></span>
                <span style={{ marginLeft: 4, fontWeight: 700 }}>&#10005;</span>
              </div>
            </>
          )}
        </div>
        {tree && (
          <div data-tutorial-id="host.mois.group.dose-detail" style={{ marginTop: rx ? 8 : 32, flex: '1 1 auto', minHeight: 118, border: '1px solid #000', background: '#fff' }}>
            <div style={{ fontWeight: 700, padding: '0 4px', borderBottom: '1px solid #000' }}>Dose Detail</div>
            <DoseTree med={med} rx={rx} />
          </div>
        )}
      </div>
    </div>
  )
}

/* ============================================================================
   `Prescription Print Hx` — the chart view that appears under Prescriptions
   once e-signatures are on (303227 `557a4dc1…png`): Refresh · Preview; the
   identity strip with Active ENC#; Search For; Created By / Create Date &
   Time / Signed / Method / By / Date & Time / Version; Prescription Items |
   Distribution under it with the Workflow Summary box.

   Rows: every prescription the export records a print for (its
   `dtm_last_printed`, signed when it carries a signing method) and every print
   or re-print made on this stage — Version Original for a print, Copy for a
   Reprint Prescription. The other print-history surface, the `Prescription
   History` modal behind the Rx footer's View Print History link, is
   PrescriptionHistoryWindow.
   ========================================================================= */

type PrintHxRow = { localId?:string; by: string; created: string; signed: string; method: string; mby: string; mwhen: string; version: string; items: Med[] }

export function PrintHistoryView() {
 const win=useScreenWindow()
  const patient = usePatient()
  const [session] = useMedSession()
  useScreenReport(rxLtm263LifeOutcomes(patient.chart,session))
  const records = useNodeRecords('rx')
  const rxRows = useMedRows('rx')
  const [tab, setTab] = useState('Prescription Items')
  const [cur, setCur] = useState(0)
  const rows = useMemo<PrintHxRow[]>(() => {
    const dot = (v?: string) => (v ?? '').replace(/\//g, '.').replace(/:\d\d$/, '').replace(' ', ' @ ')
    const fromStage = session.printLog.map((e) => ({
      localId:e.id,by: isRxLtm263(patient.chart)?(e.items[0]?.created??'').replace(/^\d{4}\.\d{2}\.\d{2}\s+\d{2}:\d{2}\s+/,''):e.by, created: (isRxLtm263(patient.chart)?e.signedAt??e.items[0]?.created??e.date:e.date).replace('  ', ' @ '), signed: e.signed ? 'Y' : '', method: e.method ?? 'PRINT', mby: isRxLtm263(patient.chart)?e.completedBy??'':e.by, mwhen: (isRxLtm263(patient.chart)?e.completedAt??'':e.date).replace('  ', ' @ '), version: e.version, items: e.items,
    }))
    const fromExport = records.filter((r) => r.dtm_last_printed).map((r) => ({
      by: r.stp_user_create ?? '', created: dot(r.stp_date_create), signed: r.str_signing_method ? 'Y' : '',
      method: 'PRINT', mby: r.stp_user_modify ?? r.stp_user_create ?? '', mwhen: dot(r.dtm_last_printed), version: 'Original',
      items: rxRows.filter((m) => m.id === r.id_prescription),
    }))
    return [...fromStage, ...fromExport]
  }, [records, rxRows, session.printLog])
  const row = rows[Math.min(cur, rows.length - 1)]
  /* 303227 Administrator Actions: printing the signed script from here asks
     "Would you like to update your task to completed?" (`b1ca3582…png`) */
  const [asking, setAsking] = useState(false)
  const [printed, setPrinted] = useState('')
  useScreenReport({ record: printed || null })
  return (
    <>
      {isRxLtm263(patient.chart)&&win.is('rx263-workflow-summary')&&<CihRxLtm263Workflow onClose={win.close}/>}
      <PBViewHeader title="Prescription Print Hx" right={<ChartHeaderIdentity />} />
      <PBCommandRow commands={[{ label: 'Refresh' }, { label: 'Preview', disabled: !row, onClick: () => { setPrinted('reprinted'); if (row?.signed === 'Y') setAsking(true) } }]} />
      {asking && (
        <StageMessageBox id="rx-completed-task" title="Completed Task?" icon="question"
          buttons={[{ label: 'Yes', value: 'yes', default: true }, { label: 'No', value: 'no' }]}
          onClose={(v) => { setAsking(false); if (v === 'yes') setPrinted('task-completed') }}>
          Would you like to update your task to completed?
        </StageMessageBox>
      )}
      <ChartIdentityStrip search />
      <div style={{ padding: '0 3px', height: 190, display: 'flex', flex: 'none' }}>
        <PBDataWindow
          rows={rows}
          current={cur}
          onCurrentChange={setCur}
          rowTutorialId={(_r, i) => `host.mois.row.print-hx-${i}`}
          columns={[
            { key: 'by', header: 'Created By', width: 150 },
            { key: 'created', header: 'Create Date & Time', width: 140, align: 'center' },
            { key: 'signed', header: 'Signed', width: 52, align: 'center', render: (r) => <PBCheckbox checked={r.signed === 'Y'} /> },
            { key: 'method', header: 'Method', width: 62, align: 'center' },
            { key: 'mby', header: 'By', width: 150 },
            { key: 'mwhen', header: 'Date & Time', width: 140, align: 'center' },
            { key: 'version', header: 'Version' },
          ]}
          empty="No prescription has been printed for this patient."
        />
      </div>

      <div style={{ flex: '1 1 auto', minHeight: 0, display: 'flex', gap: 4, padding: '4px 3px 3px' }}>
        <div style={{ flex: '1 1 auto', minWidth: 0, display: 'flex' }}>
          <PBTabsCompact tab={tab} setTab={setTab} items={tab === 'Prescription Items' ? row?.items ?? [] : []}
            faxes={row?.method === 'FAX' ? [{ date: row.created, pharmacy: patient.pharmacy?.name ?? '', fax: patient.pharmacy?.fax ?? '', status: 'QUEUED' }] : []} />
        </div>
        <div style={{ width: 170, display: 'flex', flexDirection: 'column', border: '1px solid var(--pb-border)' }}>
          <PBBand>Workflow Summary</PBBand>
          <div className="pb-form" style={{ gridTemplateColumns: '1fr auto', padding: '6px 8px', gap: 4 }}>
            <span>Messages:</span><span>0</span>
            <span>Tasks:</span><span>{isRxLtm263(patient.chart)?workspaceStore.get().tasks.filter(t=>t.chart===patient.chart&&t.linkedTo==='tdt_prescription_log - record id: '+row?.localId).length:0}</span>
            <span>Acknowledgements:</span><span>0</span>
          </div>
          <PBButton bare className="pb-link" command={isRxLtm263(patient.chart)?'rx263-print-workflow':undefined} onClick={()=>{if(isRxLtm263(patient.chart))win.open('rx263-workflow-summary')}}>View Detail...</PBButton>
        </div>
      </div>
    </>
  )
}

function PBTabsCompact({ tab, setTab, items, faxes = [] }: {
  tab: string
  setTab: (t: string) => void
  items: Med[]
  /** a Sign and Fax print's fax: 2616562 `d5512c5a…` (Date · Pharmacy ·
      Fax · Status), QUEUED until SRFax reports — C3 */
  faxes?: { date: string; pharmacy: string; fax: string; status: string }[]
}) {
  return (
    <PBTabs tabs={['Prescription Items', 'Distribution']} active={tab} onChange={setTab} compact>
      <div style={{ flex: '1 1 auto', minHeight: 0, display: 'flex', padding: 3 }}>
        {tab === 'Distribution' ? (
          <PBDataWindow
            rows={faxes}
            gutter={false}
            rowTutorialId={(_r, i) => `host.mois.row.rx-distribution-${i}`}
            columns={[
              { key: 'date', header: 'Date', width: 150 },
              { key: 'pharmacy', header: 'Pharmacy', width: 220 },
              { key: 'fax', header: 'Fax', width: 130 },
              { key: 'status', header: 'Status' },
            ]}
            empty="This print was not faxed."
          />
        ) : (
        <PBDataWindow
          /* the Distribution tab exists in the capture but is never the
             active tab anywhere in the corpus, so its columns are unknown */
          rows={items}
          gutter={false}
          columns={[
            { key: 'cdic', header: 'Code', width: 90 },
            { key: 'med', header: 'Medication' },
            { key: 'dose', header: 'Dose / Frequency', width: 180 },
            { key: 'amount', header: 'Amount', width: 90 },
          ]}
          empty="Select a print above."
        />
        )}
      </div>
    </PBTabs>
  )
}
