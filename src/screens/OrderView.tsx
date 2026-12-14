import {phaseI175B12SourceOrder} from '../data/cih-phasei175-b12-recall'
import {nhvsuc132Metadata,validNhvsuc132Order,recordNhvsuc132NativeSave,nhvsuc132Statuses} from '../data/cih-nhvsuc132-source'
import {admin110Metadata,recordAdmin110Save,isAdmin110} from '../data/cih-admin110-source'
import {overview615Metadata,validOverview615Order,recordOverview615NativeSave,overview615Statuses} from '../data/cih-overview615-source'
import {datedNhvcDefinition} from '../data/cih-nhvc-dated-contract'
import {isCheat265Residual,cheat265ResidualMetadata} from '../data/cih-cheatsites265-residual-source'
import {isPostpartumOrigin} from '../data/cih-postpartum-origins'
import {exposureCase} from '../data/cih-nhvc-exposure-source'
import {isCheat265Final,cheat265FinalMetadata} from '../data/cih-cheatsites265-final-source'
import {isNhvc119,nhvc119Metadata,retainNhvc119Order} from '../data/cih-nhvc119-source'
import {programme251PriorityChoices} from '../data/cih-programme251-source-priorities'
import {colon251ComplementKind,colon251ComplementMetadata} from '../data/cih-programme251-colon-complements-source'
import {isCheat265Nurse} from '../data/cih-cheatsites265-nurse-source'
import {isCheat265Referral,cheat265ReferralMetadata,validCheat265ReferralOrder,retainCheat265ReferralOrder} from '../data/cih-cheatsites265-referral-source'
import {isCheat265PgScan} from '../data/cih-cheatsites265-pgscan-source'
import {isCheat265Redirect} from '../data/cih-cheatsites265-redirect-source'
import {isCheat265Gat} from '../data/cih-cheatsites265-gat-source'
import {isMhsu266,mhsu266,mhsu266OrderMetadata,validMhsu266Order} from '../data/cih-mhsu266-source'
import {hfc251SnapshotOrderMetadata,isHfc251Snapshot} from '../data/cih-programme251-hfc-snapshot-source'
import {witset251IntakeMetadata} from '../data/cih-programme251-witset-intake-source'
import {isSus251OrderPaper} from '../data/cih-programme251-sus-paper-source'
import {isHarbourOrder} from '../data/cih-harbour-order-source'
import {HARBOUR_ORDER_LITERAL_CHOICES} from '../data/cih-harbour-order-contract'
import {isMaternity257Lab,validMaternity257LabOrder,MATERNITY257_LAB_ORDER} from '../data/cih-maternity257-lab'
import {leadershipOrderSelectionSnapshot} from '../data/cih-leadership-order-source'
import { MATERNITY257_ORDER } from '../data/cih-maternity257-contract'
import {isMaternity257,maternity257OrderMetadata,validMaternity257Order} from '../data/cih-maternity257-source'
import {isProgramme251Colon,validColon251Order} from '../data/cih-programme251-colon-source'
import {CihProgramme251ColonCompletion} from './CihProgramme251ColonCompletion'
import {CihFocusAreasPrompt} from './CihFocusAreasPrompt'
import {ROOT40_HHM_TEMPLATE,ROOT40_HHM_TEMPLATE_DRAFT,root40CcmComplementOutcomes} from '../data/cih-root40-ccm-complements'
import {root40CcmKind,root40CcmOutcomes,root40HandoffOrderMetadata} from '../data/cih-root40-handoff-source'
import {ROOT40_OLD_SNIPPETS} from '../data/cih-root40-handoff-contract'
import {isPnrSource} from '../data/cih-pnr-source'
import {isCollateralSource,COLLATERAL_SOURCE_REASON} from '../data/cih-collateral-source'
import {CihKidneyInternalOrderCell} from './CihKidneyInternalOrderCell'
import {isKidneyInternalSource,kidneyInternalMetadata} from '../data/cih-kidney-internal-source'
import {isNhvcSopSource,nhvcSopReferralDrafts,nhvcSopOutcomes,nhvcSopOrderMetadata} from '../data/cih-nhvc-sop-source'
import {CihNhvcSopCompletion} from './CihNhvcSopCompletion'
import {sourceBehaviour} from '../data/cih-source-behaviour'
import {phaseIICleanupFollowups,phaseIICleanupFollowupOutcomes,canDeletePhaseIIHousingOrder,recordPhaseIIHousingOrderDeletion} from '../data/cih-phaseii-cleanup-followups'
import {removeCihPhaseIITrainingOrder} from '../data/cih-order-records'
import {isCprpSource,cprpOrderMetadata} from '../data/cih-cprp-source'
import {CPRP_PROVIDER,CPRP_DESCRIPTION} from '../data/cih-cprp-source-contract'
import {documentAttachmentBinding} from '../data/cih-document-attachments'
import {isWellnessSource,wellnessSourceOrderMetadata} from '../data/cih-wellness-source'
import {CihWellnessOrderCompletion} from './CihWellnessOrderCompletion'
import {isPhaseIICompositions} from '../data/cih-phaseii-compositions'
import {phaseIIOrderOutcomes} from '../data/cih-phaseii-letter-source'
import {isPostCovidSource} from '../data/cih-postcovid-source'
import {POSTCOVID_ORDER,POSTCOVID_SOURCE,POSTCOVID_STATUS_CHOICES} from '../data/cih-postcovid-contract'
import {bindNhvcAssessmentOrder,nhvcAssessmentOrderOutcomes} from '../data/cih-nhvc-assessment-orders'
import {nhvcAssessmentCase} from '../data/cih-nhvc-assessment-contract'
import {isOatSource,OAT_SNIPPETS,oatSourceOutcomes} from '../data/cih-oat-source'
import {cihProgrammeProfiles,cihProgrammeProfile,cihProgrammeSnapshot,CIH_PROGRAMME_THIRD_PARTY_MODES,cihProgrammeSnippet,cihProgrammeOrderStatusChoices,validCihProgrammeOrder} from '../data/cih-programme-source'
import {CIH_PROGRAMME_CLIENT_INCLUDED_MODES} from '../data/cih-programme-contract'
import {PROGRAMME_NGC_LAB_ORDER} from '../data/cih-programme-lab-contract'
import {validNhvcBpmhOrder,recordNhvcBpmhNativeSave} from '../data/cih-nhvc-bpmh'
import {nhvcGuideProfiles,NHVC_GUIDE_STATUS_ROWS,validNhvcGuideOrder,recordNhvcGuideSave} from '../data/cih-nhvc-guides'
import {CihRcdLinkedEncounter} from './CihRcdSourceFormWindows'
import {documentAttachmentKey} from '../data/cih-document-attachments'
import {cihCcmVisitReason} from '../data/cih-ccm-source'
import {cihClinicalSourceOrderOutcomes} from '../data/cih-rnc-order-compositions'
import {phaseI175OrderKind,phaseI175OrderMetadata,phaseI175SavedOrder,phaseI175OrderPaper} from '../data/cih-phasei175-orders'
import {CihPhaseI175OrderPaper} from './CihPhaseI175OrderPaper'
import {CihSourceClinicalOrderLookup} from './CihSourceClinicalOrderLookup'
import {isCihStiSource} from '../data/cih-sti-services'
import {cihRcdSource,cihRcdSourceOutcomes} from '../data/cih-rcd-source'
import {CihDeceasedOrderHistory} from './CihDeceasedOrderHistory'
import {isCensusDeceased,censusClosureOutcomes} from '../data/cih-census-closure'
import {CihTbOrderLookup,CihTbAttachmentList} from './CihTbPapers'
import {cihTbPaperOutcomes,cihTbPapers} from '../data/cihTbPapers'
import {CIH_BPMH_ORDER_CODES,cihBpmhOrderSnapshot} from '../data/cih-bpmh-source'
import {useCihNarrative2014,cihNarrative2014Outcomes} from '../data/cihNarrative2014'
import { useRecordOptionList } from './RecordOptionList'
import {isCihWrongNoteChart,cihWrongNoteOutcomes} from '../data/cihWrongNotes'
import {CihHistoricalEncounterPicker} from './CihHistoricalReferralWindows'
import {apptStatusCodes} from '../data/encounterPickers'
import { useEffect, useMemo, useState } from 'react'
import { isCihFallsSource } from '../data/cih-source-measure-panels'
import { contextPoint, RowContextMenu, type ContextMenuAt } from './RowContextMenu'
import { recordsForNode, useChartExport, useChartRows } from '../data/chart-records'
import { cihOrderWorkflowChildren, cihOrderWorkflowOutcomes, saveCihOrderWorkflowChildren, useCihOrderWorkflowChildren, type CihOrderOfficeNote } from '../data/cih-order-workflow'
import { DesktopLayer } from './StageWindow'
import { CihOrderOfficeNoteDialog } from './CihOrderOfficeNoteDialog'
import {billing252,isBilling252} from '../data/cih-billing252-source'
import { cihOrders, saveCihOrder, useCihOrderSession } from '../data/cih-order-records'
import { useCihEncounterReasons } from '../data/cih-encounter-corrections'
import { cihEncounterProcedureProfile, cihVisitModeShort, saveCihEncounterMetadata, useCihEncounterMetadata } from '../data/cihEncounterMetadata'
import { visitCodeRows } from '../data/daybook'
import { rowsFromExport } from '../data/charts/to-rows'
import type { MoisRecord } from '../data/charts'
import { UniversalSearchDialog } from './CodeLookupDialogs'
import {CihPublicHealthAssignment} from './CihPublicHealthAssignment'
import { CihServiceLookup } from './CihServiceLookup'
import { CihOrderProviderLookup } from './cih-order-lookups'
import { date, encounterStamp } from '../data/charts/relations'
import { finishTime, orderRecordModel } from '../data/charts/orders'
import {
  encounterRows, orderPayors, orderPriorities, orderReferralSources,
  type OrderDetail, type OrderRecipient, type OrderRow
} from '../data/mois'
import { ChartHeaderIdentity, usePatient } from '../data/patient-context'
import { MOIS_TODAY } from '../data/patients'
import { DESKTOP_PROVIDER_DEFAULT, SESSION_USER } from '../data/session'
import { nextEncounterId, useEncounterSession } from '../host/encounterArea'
import { useScreenReport } from '../host/screen-state'
import { PATH251_DOT_DESCRIPTION } from '../data/cih-programme251-path-dot-contract'
import { PATH251_ORDER } from '../data/cih-programme251-path-contract'
import { useChartSession } from '../data/chartSession'
import { ENCOUNTER_SUMMARY_SHUT } from '../data/encounterForms'
import { BAND_GAP, ENCOUNTER_SUMMARY_CSS, SUMMARY_BAND_ACCENT, SUMMARY_ROW_ALT, SummaryCheckGlyph } from './EncounterWindow'
import { DESKTOP_PROVIDER, setCurrentOrder } from '../data/letterFlow'
import { SEED_DISTRIBUTIONS } from '../data/letterDocs'
import { VISIT_MODE_CONCEPTS } from '../data/clinicManagement'
import { CIH_ORDER_WORKFLOW_STATUS_ROWS, ORDER_STATUS_ROWS, ORDER_TYPES, orderStatusWord } from '../data/orderVocab'
import { useRespondToOrder, useResponseLinks } from './LetterResponseWindows'
import { useOpenWindow } from './areaWindowRegistry'
import { ChartIdentityStrip } from './patientKit'
import type { QuickEntryApplied } from './quickEntryApply'
import {
  PBMessageBox, PBButton, PBCheckbox, PBCommandRow, PBDataWindow, PBDropDownDataWindow, PBFixed, PBGroup, PBInput,
  PBLookup, PBRadio, PBSelect, PBTabs, PBTextArea, PBViewHeader,
  type PBColumn, usePBInstrumentation,
} from '../pb'

/* ============================================================================
   Order — the Patient Chart ▸ Orders window.

   PROVENANCE: reference/order-report.png, order-distribution.png,
   order-links.png, order-office-notes.png, order-history.png.

   The window is painted at ~1060px and nothing in it stretches: on a wide
   monitor it is content on the left and window face to the right (`PBFixed`).
   In the capture the order list's own control is right-anchored, so its white
   canvas reaches the frame while the columns stop where they were painted;
   the stage keeps every window at its design width instead, because a grid
   running past the rest of the screen reads as a bug rather than as MOIS.

   The five tab pages belong to the current order, not to the window: the
   captions carry that row's child counts and MOIS re-retrieves them as the
   current row moves.
   ========================================================================= */

/** The width the Order window was painted at, measured from the 1:1 capture:
 *  a 13px gutter plus 810px of columns. The old 1060 was inferred from a
 *  scaled screenshot and made every child of this window a third too wide. */
const DESIGN_W = 823

/* Measured off the 1:1 capture of this window, where the column run is 810px
   against a ~815px work area. They were ~1.3x larger, which made the window
   overflow the stage's work area: ST, Links and the paper clip fell off the
   right edge, Appointment Booking was clipped to "Appo…", and the footer
   collided with the Referral Note. */
const columns: PBColumn<OrderRow>[] = [
  { key: 'date', header: 'Date', width: 62, align: 'center' },
  /* Order Type's cells are left in their column, under a centred caption —
     CONSULTATION / IMAGE / LAB start at the column's left edge in both the
     DEV capture (order-office.png) and the TRAINING one (order-report.png) */
  { key: 'type', header: 'Order Type', width: 93, headAlign: 'center' },
  { key: 'by', header: 'Ordered By', width: 138 },
  { key: 'd1', header: '', dots: true, width: 19 },
  { key: 'to', header: 'Order To', width: 134 },
  { key: 'd2', header: '', dots: true, width: 18 },
  { key: 'for', header: 'Order For', width: 212 },
  { key: 'd3', header: '', dots: true, width: 19 },
  { key: 'st', header: 'ST', width: 37, align: 'center' },
  { key: 'links', header: 'Links', width: 30, align: 'center' },
  { key: 'attach', header: '\u{1F4CE}', width: 35, align: 'center' },
]

/* the Order Type (303588) and Status (2961349) DDDWs live in data/orderVocab;
   ORDER_STATUS_ROWS stays exported from here for the windows that import it */
export { ORDER_STATUS_ROWS }
const statusWord = orderStatusWord

const TABS = ['Report', 'Distribution', 'Links', 'Office Notes', 'History'] as const
type Tab = typeof TABS[number]

export function OrderView({ onAttachment,sourceProfile,sourceCommunication=false,sourceReferralEncounter }: {sourceReferralEncounter?:string; onAttachment: () => void;sourceProfile?:'publichealth'|'cch'|'falls'|'workflow'|'medication'|'tb'|'rnc'|'covid'|'postcovid';sourceCommunication?:boolean }) {
  /* a chart with a real export behind it lists its own orders */
  const exportData = useChartExport()
  const orderSession = useCihOrderSession()
  const historicalEncounters=useEncounterSession()
  const [historicalEncounterOpen,setHistoricalEncounterOpen]=useState(false)
  const patient = usePatient()
  const sourcePhaseI175=phaseI175OrderKind(patient.chart);const [phaseI175Paper,setPhaseI175Paper]=useState('');
  const phaseIILetter=isPhaseIICompositions(patient.chart);const sopReferral=nhvcSopReferralDrafts.use()[patient.chart]
  const [cleanupOrder,setCleanupOrder]=useState<MoisRecord|null>(null)
  phaseIICleanupFollowups.use();useScreenReport(phaseIICleanupFollowupOutcomes(patient))
  useScreenReport(phaseIIOrderOutcomes(patient.chart))
  const nhvcGuide=nhvcGuideProfiles.use()[patient.chart]
  const [nhvcRequired,setNhvcRequired]=useState(false)
  const rcdCoordinator=cihRcdSource.use()[patient.chart]?.role==='coordinator'
  const programme=cihProgrammeProfiles.use()[patient.chart]
  const communication=sourceCommunication||rcdCoordinator||!!programme
  const session = useChartSession(patient.chart)
  const [tab, setTab] = useState<Tab>('Report')
  const [cur, setCur] = useState(0)
  /* New Record (303588): a row at the top dated today, Ordered By the Desktop
     Provider, and an Order Type to pick — held until Save or Undo */
  const mhsu266Pending=mhsu266.use().referralEncounter
  const [draft, setDraft] = useState<OrderRow | null>(()=>sourceReferralEncounter||sopReferral?{date:MOIS_TODAY,type:'CONSULTATION',by:DESKTOP_PROVIDER,to:'',for:'',st:'IN PROCESS',links:'-',attach:'-'}:null)
  const openWindow = useOpenWindow()

  /* the export's orders in the folder's own order (newest first), as the grid always listed them */
  const savedRecords = cihOrders(exportData ? { ...exportData, order: recordsForNode(exportData, 'orders') } : null, patient.chart, orderSession)
  const exported = rowsFromExport('orders', savedRecords, exportData) as unknown as OrderRow[]
  const [patch, setPatch] = useState<MoisRecord>(()=>sopReferral?{id_chart:patient.chart,id_encounter:sopReferral,cih_source_page:'108496806'}:sourceReferralEncounter?{id_chart:patient.chart,id_encounter:sourceReferralEncounter,cih_source_page:isCheat265Referral(patient.chart)?'186024165':isBilling252(patient.chart)?'239404745':'32279596'}:{})
  const [lookup, setLookup] = useState<'by' | 'to' | 'for' | 'assign' | null>(null)
  const [assignmentTarget,setAssignmentTarget]=useState('')
  const [colonStatus,setColonStatus]=useState(false);const [colonRequired,setColonRequired]=useState(false);const [wellnessStatus,setWellnessStatus]=useState(false);const [sopStatus,setSopStatus]=useState(false);useScreenReport(nhvcSopOutcomes(patient.chart))
  const [deathStatus,setDeathStatus]=useState<{code:string;label:string}|null>(null)
  useScreenReport(censusClosureOutcomes(patient.chart))
  const workflowChildren = useCihOrderWorkflowChildren()
  const [officeNotesDraft, setOfficeNotesDraft] = useState<CihOrderOfficeNote[] | null>(null)
  const [officeNoteOpen, setOfficeNoteOpen] = useState(false)
  const [descriptionEdit, setDescriptionEdit] = useState<string | null>(null)
  useEffect(()=>{if(isMhsu266(patient.chart)&&mhsu266Pending){setDraft({date:MOIS_TODAY,type:'CONSULTATION',by:DESKTOP_PROVIDER,to:'',for:'',st:'IN PROCESS',links:'-',attach:'-'});setPatch({id_chart:patient.chart,id_encounter:mhsu266Pending,cih_source_page:'20986916'});setCur(0)}},[patient.chart,mhsu266Pending])
  const [descriptionConfirm, setDescriptionConfirm] = useState(false)
  useScreenReport(descriptionConfirm ? { dialog: 'cih-order-description-confirm' } : {})
  const exportedOrders = draft ? [draft, ...exported] : exported
  const offset = draft ? 1 : 0

  const records = savedRecords
  const chartData = useChartExport()
  /* the current order, by the id its row is anchored on, so a lesson can
     grade "that order is the one you are on" (host.screen.row) */
  const currentOrderId = draft && cur === 0 ? null : records[cur - offset]?.id_order
  useScreenReport(leadershipOrderSelectionSnapshot(patient.chart,currentOrderId??''))
  useScreenReport(currentOrderId === PATH251_ORDER ? {
    pathReassessmentDescriptionReady: descriptionEdit === PATH251_DOT_DESCRIPTION,
  } : {})
  const baseRecord = records[cur - offset]
  // Check the visible referral's value while it is being edited. The saved
  // assignment is graded independently by the maternity reporter.
  useScreenReport(isMaternity257(patient.chart) && currentOrderId === MATERNITY257_ORDER ? {
    maternity257RoutinePrioritySelected: (patch.str_priority_code ?? baseRecord?.str_priority_code) === 'ROUTINE',
  } : {})
  const savedCurrent = (orderSession.records[patient.chart] ?? []).find(x => x.id_order === currentOrderId)
  const original = exportData?.order.find(x => x.id_order === currentOrderId)
  const savedWorkflowChildren = currentOrderId ? workflowChildren[patient.chart]?.[currentOrderId] : undefined
  const displayedOfficeNotes = officeNotesDraft ?? savedWorkflowChildren?.notes ?? []
  const [tbAttachments,setTbAttachments]=useState(false),[tbRequired,setTbRequired]=useState(false)
  cihTbPapers.use()
  useScreenReport(cihClinicalSourceOrderOutcomes(patient.chart))
  useScreenReport({...root40CcmComplementOutcomes(patient.chart),...root40CcmOutcomes(patient.chart),...nhvcAssessmentOrderOutcomes(patient.chart)})
  useScreenReport(sourceProfile==='tb'?{...cihTbPaperOutcomes(patient.chart,currentOrderId??undefined),cihTbOrderRequired:tbRequired}:{})
  useScreenReport(sourceProfile==='medication'?cihBpmhOrderSnapshot(savedCurrent):{})
  useScreenReport(cihRcdSourceOutcomes(patient.chart,historicalEncounters.session))
  useScreenReport(cihProgrammeSnapshot(patient.chart,historicalEncounters.session,cihOrderWorkflowChildren(patient.chart,currentOrderId??'').notes))
  useScreenReport(sourceProfile === 'workflow' ? cihOrderWorkflowOutcomes(patient.chart, savedCurrent) : {})
  useScreenReport({ draft: !!draft || Object.keys(patch).length > 0 || officeNotesDraft !== null, row: draft && cur === 0 ? 'order-new' : currentOrderId ? `order-${currentOrderId}` : null, orderSaves: orderSession.saves, orderToSaved: !!savedCurrent?.str_performed_by && savedCurrent.str_performed_by !== original?.str_performed_by, orderForSaved: !!savedCurrent?.str_code && savedCurrent.str_code !== original?.str_code, orderNoteSaved: !!savedCurrent?.str_note, orderTypeSaved: savedCurrent?.str_order_type ?? '',cihHistoricalOrderEncounterLinked:!!savedCurrent?.id_encounter&&historicalEncounters.session.saved.some(e=>e.id===savedCurrent.id_encounter),cihHistoricalOrderInternal:savedCurrent?.cih_referral_source==='INTERNAL',cihHistoricalOrderExternal:savedCurrent?.cih_referral_source==='EXTERNAL',cihFallsSirenOrderSaved:sourceProfile==='falls'&&savedCurrent?.str_order_type==='CONSULTATION'&&savedCurrent?.str_code==='PC18'&&savedCurrent?.str_order_by==='SELF'&&savedCurrent?.str_performed_by==='NORTHERN HEALTH VIRTUAL CLINIC 1 NHA'&&savedCurrent?.str_assignedto==='NORTHERN HEALTH VIRTUAL CLINIC 1 NHA'&&savedCurrent?.str_status==='ROUTINE'&&!!savedCurrent?.str_note?.includes('SIREN - FALLS'),cihCchOrderSaved:sourceProfile==='cch'&&savedCurrent?.str_order_type==='CONSULTATION'&&savedCurrent?.str_code==='MHSU94'&&savedCurrent?.str_order_by==='TRAINING CLINICIAN'&&savedCurrent?.str_performed_by==='TRAINING CCH TEAM'&&savedCurrent?.str_assignedto==='TRAINING CCH TEAM',cihPublicHealthOrderSaved:sourceProfile==='publichealth'&&savedCurrent?.str_code==='PH01'&&['CD COORDINATOR 1 NH','PH PRINCE GEORGE'].includes(savedCurrent?.str_performed_by??''),cihPublicHealthOrderAssigned:sourceProfile==='publichealth'&&savedCurrent?.str_assignedto==='CD COORDINATOR 1 NH',cihPublicHealthOrderAcknowledgeRequested:sourceProfile==='publichealth'&&savedCurrent?.cih_publichealth_ack==='Y' })
  const edit = (key: string, value: string) => {
    setPatch(x => ({ ...x, [key]: value }))
    if (draft) setDraft(x => x ? { ...x, ...(key === 'str_order_by' ? { by: value } : key === 'str_performed_by' ? { to: value } : key === 'str_description' ? { for: value } : {}) } : x)
  }
  const sourcePhaseI175B12Order=!!phaseI175B12SourceOrder(patient.chart,baseRecord?.id_order??'')&&!draft&&!Object.keys(patch).length&&officeNotesDraft===null&&descriptionEdit===null
  const sourceOrderOptions = useRecordOptionList({ node:'orders', record:baseRecord, commands:[], setCur, sourceOrderTaskOnly:(sourceProfile==='workflow'||rcdCoordinator||sourceCommunication) && !draft && !Object.keys(patch).length && officeNotesDraft===null && descriptionEdit===null && !!baseRecord?.id_order })
  const save = () => {
    if (!draft && !Object.keys(patch).length && officeNotesDraft === null) return
    const record: MoisRecord = { ...(baseRecord ?? {}), ...(draft ? { id_order: `cih-order-${orderSession.saves + 1}`, dtm_ord_date: draft.date.replace(/\./g, '/'), str_order_type: draft.type, str_order_by: draft.by, str_performed_by: draft.to, str_description: draft.for, str_status: draft.st } : {}), ...patch }
    Object.assign(record,phaseI175OrderMetadata(patient.chart,record,!!draft))
    Object.assign(record,witset251IntakeMetadata(patient.chart),hfc251SnapshotOrderMetadata(patient.chart),cheat265ReferralMetadata(patient.chart),colon251ComplementMetadata(patient.chart,record),nhvc119Metadata(patient.chart,record),cheat265FinalMetadata(patient.chart),cheat265ResidualMetadata(patient.chart))
    Object.assign(record,nhvsuc132Metadata(patient.chart,record,historicalEncounters.activeEncounter??undefined));if(!validNhvsuc132Order(patient.chart,record)){setNhvcRequired(true);return}
    Object.assign(record,admin110Metadata(patient.chart))
    Object.assign(record,overview615Metadata(patient.chart,record,historicalEncounters.activeEncounter??undefined));if(!validOverview615Order(patient.chart,record)){setNhvcRequired(true);return}
    if(isCheat265Referral(patient.chart)&&!validCheat265ReferralOrder(patient.chart,record)){setNhvcRequired(true);return}
    if(isSus251OrderPaper(patient.chart))Object.assign(record,{id_chart:patient.chart,id_encounter:baseRecord?.id_encounter??historicalEncounters.activeEncounter??(historicalEncounters.session.saved.some(enc=>enc.id==='500001')?'500001':undefined),cih_source_page:'236028273'})
    if(patient.chart==='900239')Object.assign(record,{id_chart:patient.chart,id_encounter:baseRecord?.id_encounter??historicalEncounters.activeEncounter??undefined,cih_source_page:'44275457'})
    if(sourceReferralEncounter&&isBilling252(patient.chart))Object.assign(record,{id_chart:patient.chart,id_encounter:sourceReferralEncounter,cih_source_page:'239404745'});
    if(sourceReferralEncounter&&patient.chart==='900240')Object.assign(record,{id_chart:patient.chart,id_encounter:sourceReferralEncounter,cih_source_page:'32279596'})
    if(isCprpSource(patient.chart))Object.assign(record,cprpOrderMetadata(patient.chart,record))
    if(isKidneyInternalSource(patient.chart))Object.assign(record,kidneyInternalMetadata(patient.chart,record))
    if(isWellnessSource(patient.chart))Object.assign(record,wellnessSourceOrderMetadata(patient.chart,record));if(isNhvcSopSource(patient.chart))Object.assign(record,nhvcSopOrderMetadata(patient.chart,{...record,id_encounter:baseRecord?.id_encounter??historicalEncounters.activeEncounter??undefined}))
    if(nhvcAssessmentCase(patient.chart))Object.assign(record,bindNhvcAssessmentOrder(patient.chart,record,historicalEncounters.activeEncounter??undefined))
    if(programme){if(record.cih_programme_provided_lab!=='Y')record.cih_programme_profile='Y';if(!validCihProgrammeOrder(patient.chart,record)){setNhvcRequired(true);return}setNhvcRequired(false)}
    if(patient.chart==='900197'&&!nhvcGuide){record.id_chart=patient.chart;record.id_encounter=baseRecord?.id_encounter??historicalEncounters.activeEncounter??undefined;if(!validNhvcBpmhOrder(patient.chart,record)){setNhvcRequired(true);return}setNhvcRequired(false)}
    if(isPostpartumOrigin(patient.chart))record.cih_primary_source='119538109'
    if(nhvcGuide){if(nhvcGuide.kind==='clinical'){record.id_chart=patient.chart;record.id_encounter=baseRecord?.id_encounter??historicalEncounters.activeEncounter??undefined}if(!validNhvcGuideOrder(patient.chart,record)){setNhvcRequired(true);return}setNhvcRequired(false)}
    if(phaseIILetter){record.id_chart=patient.chart;record.cih_source_page='17538410';record.cih_source_edition='2016 script/PPT';if(record.str_order_type==='CONSULTATION'&&!record.str_source)record.str_source='INT'}
    if(sourceProfile==='tb'&&(!record.dtm_ord_date||!record.str_order_by||!['PLAIN X-RAY OF CHEST','STANDARD CHEST X-RAY','TB SPUTUM X3'].includes(record.cih_tb_term??'')||record.str_order_type!==(record.cih_tb_term==='TB SPUTUM X3'?'LAB':'IMAGE'))){setTbRequired(true);return}
    if(isMhsu266(patient.chart)){Object.assign(record,mhsu266OrderMetadata(patient.chart,record,historicalEncounters.activeEncounter));if(!validMhsu266Order(patient.chart,record)){setNhvcRequired(true);return}setNhvcRequired(false)}
    if(isMaternity257(patient.chart)){Object.assign(record,maternity257OrderMetadata(patient.chart,record));if(!validMaternity257Order(patient.chart,record)){setNhvcRequired(true);return}setNhvcRequired(false)}
    if(patient.chart==='900256'&&isMaternity257Lab(patient.chart)&&record.id_order===MATERNITY257_LAB_ORDER){if(!validMaternity257LabOrder(patient.chart,record)){setNhvcRequired(true);return}setNhvcRequired(false)}
    if(isProgramme251Colon(patient.chart)){if(!validColon251Order(patient.chart,record)){setColonRequired(true);return}setColonRequired(false);record.id_chart=patient.chart;record.cih_source_page='186027001'}
    setTbRequired(false)
    if(isCensusDeceased(patient.chart)&&(!['CA','CM'].includes(record.str_status??'')||record.cih_closure_reason!=='DECEASED'))return
    if (sourceProfile === 'workflow' || communication || isCensusDeceased(patient.chart)) {
      if(root40CcmKind(patient.chart))Object.assign(record,root40HandoffOrderMetadata(patient.chart,record))
      if(sourceProfile==='workflow'||sourceProfile==='rnc'||sourceProfile==='covid'||sourceProfile==='postcovid')record.cih_workflow_profile = 'Y'
      if(sourceProfile==='postcovid'){record.id_chart=patient.chart;record.cih_source_page=POSTCOVID_SOURCE}
      if(sourceProfile==='publichealth'&&patient.chart==='900174'){record.id_chart=patient.chart;record.id_encounter=baseRecord?.id_encounter??historicalEncounters.activeEncounter??undefined;record.cih_source_page='160269568'}
      if(sourceProfile==='publichealth'&&['900169','900170'].includes(patient.chart)){record.id_chart=patient.chart;record.id_encounter=baseRecord?.id_encounter??historicalEncounters.activeEncounter??undefined;record.cih_source_page='145883851'}
      if(sourceProfile==='rnc'||sourceProfile==='covid'){record.id_chart=patient.chart;record.id_encounter=baseRecord?.id_encounter??historicalEncounters.activeEncounter??undefined;record.cih_source_page=sourceProfile==='rnc'?'156795490':'70471875'}
      saveCihOrderWorkflowChildren(patient.chart, record, baseRecord, officeNotesDraft ?? cihOrderWorkflowChildren(patient.chart, record.id_order ?? '').notes)
    }
    saveCihOrder(patient.chart, record);recordAdmin110Save(patient.chart,record);recordNhvsuc132NativeSave(patient.chart,record);recordOverview615NativeSave(patient.chart,record);if(isNhvc119(patient.chart)&&retainNhvc119Order(patient.chart,record)&&draft)openWindow('cih-nhvc119-template');if(isCheat265Referral(patient.chart)&&retainCheat265ReferralOrder(patient.chart,record)&&draft)openWindow('cih-cheat265-referral-template');if(isMhsu266(patient.chart)&&mhsu266.get().referralEncounter)mhsu266.set(s=>({...s,referralEncounter:''}));if(sourceReferralEncounter&&isBilling252(patient.chart))billing252.set(state=>({...state,referralEncounter:''}));if(sopReferral)nhvcSopReferralDrafts.set(s=>Object.fromEntries(Object.entries(s).filter(([chart])=>chart!==patient.chart)));if(sourceReferralEncounter&&patient.chart==='900240')sourceBehaviour.set(state=>({...state,referralEncounter:''}));recordNhvcBpmhNativeSave(patient.chart,record);recordNhvcGuideSave(patient.chart,record); setOfficeNotesDraft(null); setDescriptionEdit(null); setDraft(null);setPatch({});setCur(0)
  }
  /* Standard Mode's Create Referral Note and Respond act on this order
     (data/letterFlow.ts currentOrderId, screens/LetterResponseWindows.tsx) */
  useEffect(() => { setCurrentOrder(currentOrderId ?? null) }, [currentOrderId])
  const respond = useRespondToOrder()
  const responseLinks = useResponseLinks(currentOrderId ?? undefined)
  const r = baseRecord ? { ...baseRecord, ...patch } : undefined
  /* a letter distributed from this order this session (screens/LetterWindows.tsx) */
  const sent = [
    ...session.distributions,
    /* the training overlay's already-sent letter (data/letterDocs.ts) */
    ...SEED_DISTRIBUTIONS.filter((d) => d.chart === patient.chart),
  ].filter((d) => d.orderId && d.orderId === r?.id_order)
  useScreenReport(oatSourceOutcomes(patient.chart))
  const order: OrderRow | undefined = draft && cur === 0 ? { ...draft, detail: { orderedBy: draft.by, referredTo: draft.to, referralNote: patch.str_note ?? '', status: patch.str_status??'IP',source:patch.str_source??'', priority: sourceProfile?(patch.str_priority_code??''): 'ROUTINE',assignedTo:patch.str_assignedto??'',referralSource:patch.cih_referral_source??'',bookedDate:patch.cih_workflow_booked_date??'',bookedTime:patch.cih_workflow_booked_time??'',finishedOn:patch.dtm_finish_date?.replaceAll('/','.'),finishedTime:patch.dtm_finish_time??'' } }
    : exportedOrders?.[cur] ? { ...exportedOrders[cur], by: r?.str_order_by ?? exportedOrders[cur].by, to: r?.str_performed_by ?? exportedOrders[cur].to, for: r?.str_description ?? exportedOrders[cur].for, linkRows: [...(exportedOrders[cur].linkRows ?? []), ...responseLinks], distribution: sent.map((d) => ({
      sentAt: d.date, document: d.title, by: SESSION_USER,
      recipients: d.rows.map((x) => ({ method: x.method, type: x.type, name: x.name, location: '', status: x.status })),
    })), detail: {
    attending: r?.str_attending, orderedBy: r?.str_order_by, responsibleOrg: r?.str_responsible_org,
    referredTo: r?.str_performed_by, copiesTo: r?.str_copy_to, facility: r?.str_facility,
    facilityRef: r?.str_filler_ref_no, facilityLoc: r?.str_facility_loc,
    referralNote: r?.str_note, referralSource:r?.cih_referral_source, assignedTo: r?.str_assignedto, priority: r?.str_priority_code,
    status: r?.str_status, finishedOn: r?.dtm_finish_date?.replace(/\//g, '.'),
    /* Finished is a date and a time (303526 "the date and time of its
       completion"): dtm_finish_date + dtm_finish_time */
    finishedTime: finishTime(r),
    bookedDate: r?.cih_workflow_booked_date, bookedTime: r?.cih_workflow_booked_time,
    /* ids and flags no captured control prints (charts/orders.ts) */
    record: r ? orderRecordModel(r, chartData) : undefined,
    /* The footer, as evidence/MATRIX-R1060-attending (DEV) and
       order-report.png (TRAINING) both print it: "Source: SYSTEM" is the
       interface the order came in on (str_interface — str_source is only
       INT / EXT), Sent Date is the order date in both captures, the
       right-hand link is the record state (UNSIGNED / SIGNED), "Created:"
       is `yyyy.mm.dd hh:mm  USER`, and an order raised off any encounter
       links "ENC# EMPTY" rather than nothing. */
    source: r ? (r.str_interface || r.str_source) : undefined,
    sentDate: r?.dtm_ord_date?.replace(/\//g, '.'),
    signature: r?.stp_record_state,
    created: r ? [r.stp_date_create?.replace(/\//g, '.').replace(/(\d\d:\d\d):\d\d$/, '$1'), r.stp_user_create].filter(Boolean).join('  ') : undefined,
    encounter: r ? (r.id_encounter && r.id_encounter !== '0' ? r.id_encounter : 'EMPTY') : undefined,
  } } : undefined
  if (order && (sourceProfile === 'workflow'||communication||isCensusDeceased(patient.chart))) {
    order.notes = displayedOfficeNotes
    order.history = savedWorkflowChildren?.history ?? []
    order.st = r?.str_status ?? patch.str_status ?? draft?.st ?? 'IN PROCESS'
  }
  const rcdLinkedEncounter=rcdCoordinator?historicalEncounters.session.saved.find(e=>e.id===r?.id_encounter):undefined
  if(order&&rcdLinkedEncounter)order.linkRows=[...(order.linkRows??[]).filter(x=>x.section!=='ENCOUNTER'),{section:'ENCOUNTER',date:rcdLinkedEncounter.date,desc:'ENC# '+rcdLinkedEncounter.id}]
  /* MOIS counts the children of the current order in the tab captions, and
     a distribution counts its recipients rather than its events. */
  const counts = useMemo(() => ({
    Report: null,
    Distribution: (order?.distribution ?? []).reduce((n, d) => n + d.recipients.length, 0),
    Links: order?.linkRows?.length ?? 0,
    'Office Notes': order?.notes?.length ?? 0,
    History: order?.history?.length ?? 0,
  }), [order])

  const confirmDescriptionEdit = (previous:string) => {
    if(descriptionEdit===null || descriptionEdit===previous)return
    const existingCode=r?.str_code??patch.str_code??''
    // Capture116622229 documents terminal# suppression. It does not show
    // whether the vendor strips the marker, so the supplied term is retained
    // literally and only the proven prompt/code behavior is modelled.
    if(!existingCode || descriptionEdit.endsWith('#')) {
      edit('str_description',descriptionEdit);edit('cih_workflow_description_modified','Y')
      if(existingCode && descriptionEdit.endsWith('#'))edit('cih_workflow_description_prompt_suppressed','Y')
      setDescriptionEdit(null);setDescriptionConfirm(false);return
    }
    setDescriptionConfirm(true)
  }
  const captions = TABS.map((t) => (counts[t] === null ? t : `${t} (${counts[t]})`))
  const caption = counts[tab] === null ? tab : `${tab} (${counts[tab]})`

  return (
    <div className="pb-screen" style={{ ['--pb-design-w' as string]: `${DESIGN_W}px` }}>
      <PBViewHeader title="Order" right={<ChartHeaderIdentity />} />
      {/* One row, never wrapped. This Task Bar is text-sized, not the uniform
          80.5: the DEV capture at 1:1 (order-office.png, the same window
          width as the stage's) puts the edges at 480 / 556 / 632 / 708 / 774
          / 840 / 906 / 994 / 1070 / 1130 / 1237, and the TRAINING capture
          (order-report.png) agrees to a pixel per button and gives Respond
          its 63. In a window this wide MOIS lets Respond run off the right
          edge, cut through its caption, and so does the stage. */}
      <style href="mois-classic/order-cmds" precedence="medium">{'.pb-order-cmds > .pb-cmdrow { flex-wrap: nowrap; overflow: hidden; }'}</style>
      <div className="pb-order-cmds" style={{ flex: 'none', minWidth: 0 }}>
        <PBCommandRow
          commands={[
            {
              label: 'New Record',
              exactWidth: 76,
              onClick: () => {
                setDraft({ date: MOIS_TODAY, type: '', by: DESKTOP_PROVIDER, to: '', for: '', st: sourceProfile === 'workflow' ? 'IN PROCESS' : 'IP', links: '-', attach: '-' })
                setCur(0)
                setPatch({})
                setOfficeNotesDraft(null)
                setDescriptionEdit(null)
                setTab('Report')
              },
            },
            /* art. 3071982 "Using Quick Entry in Orders": the searchable
               Quick Entry - Chart Order window (screens/QuickEntryWindows.tsx);
               Continue puts the templated order in as the new record */
            {
              label: 'Quick Entry',
              exactWidth: 76,
              onClick: () => openWindow('quick-entry-chart', {
                group: 'Order',
                onApply: ({ template, values }: QuickEntryApplied) => {
                  saveCihOrder(patient.chart, { id_order: `cih-order-${orderSession.saves + 1}`, dtm_ord_date: (values.orderDate || MOIS_TODAY).replace(/\./g,'/'), str_order_type: template.order?.type ?? '', str_order_by: values.orderBy || DESKTOP_PROVIDER, str_performed_by: values.orderTo ?? '', str_description: template.order?.orderFor ?? '', str_note: values.note ?? '', str_copy_to: [values.copyTo1,values.copyTo2].filter(Boolean).join('; '), str_attending: values.attending ?? '', str_status: 'IP' })
                  setDraft(null);setPatch({})
                  setCur(0)
                  setTab('Report')
                },
              }),
            },
            { label: 'Delete Record', exactWidth: 76,...(phaseIILetter?{disabled:!!draft||Object.keys(patch).length>0||!canDeletePhaseIIHousingOrder(patient.chart,savedCurrent),onClick:()=>savedCurrent&&setCleanupOrder(structuredClone(savedCurrent))}:{}) },
            /* MOIS draws Save and Undo in full black here, not greyed — both
               captures of this window show them enabled at rest. */
            { label: 'Save', exactWidth: 66, onClick: save },
            { label: 'Undo', exactWidth: 66, onClick: () => { setDraft(null); setPatch({}); setOfficeNotesDraft(null); setDescriptionEdit(null); setCur(0) } },
            { label: 'Refresh', exactWidth: 66 },
            { label: 'Mark for Review', exactWidth: 88 }, { label: 'Attachment', exactWidth: 76, onClick:sourcePhaseI175?()=>{if(!draft&&!Object.keys(patch).length&&officeNotesDraft===null&&currentOrderId&&phaseI175SavedOrder(patient.chart,currentOrderId))setPhaseI175Paper(currentOrderId)}:isAdmin110(patient.chart)?sourceOrderOptions.openAttachments:isHarbourOrder(patient.chart)?()=>openWindow('cih-harbour-referral-attachments'):isCheat265PgScan(patient.chart)||isCheat265Redirect(patient.chart)||isCheat265Gat(patient.chart)||isCprpSource(patient.chart)||isKidneyInternalSource(patient.chart)||isSus251OrderPaper(patient.chart)?sourceOrderOptions.openAttachments:isPostCovidSource(patient.chart)&&currentOrderId===POSTCOVID_ORDER?()=>openWindow('cih-postcovid-referral',{order:currentOrderId}):isMaternity257Lab(patient.chart,currentOrderId??'')?()=>openWindow('cih-maternity257-lab-attachments'):programme?.kind==='ngc'&&programme.scenario==='lab-cc'&&currentOrderId===PROGRAMME_NGC_LAB_ORDER?()=>openWindow('cih-programme-lab-attachments'):rcdCoordinator&&baseRecord?()=>{const target=documentAttachmentKey(patient.chart,baseRecord,'orders');historicalEncounters.update(s=>({...s,attachTarget:target}));openWindow(baseRecord.str_link?'cih-rcd-order-attachments':'add-attachment',{order:baseRecord.id_order,target})}:sourceProfile==='tb'?()=>setTbAttachments(true): ['900149','900167','900168','900218'].includes(patient.chart)?()=>openWindow('attached-letters',{orderId:currentOrderId??''}):onAttachment },
            { label: 'Print', exactWidth: 60 }, { label: 'Paste Provider Addr.', exactWidth: 107 },
            /* 2961349 `ad5aba34…`: answer the Information Request on this row */
            { label: 'Respond', exactWidth: 63, onClick: () => respond(currentOrderId ?? undefined, openWindow) },
          ]}
        />
      </div>

      {/* patient identity strip — fields sit at the offsets they were painted
          at: FIRST / MIDDLE / LAST / DoB / Active ENC# at 492 / 662 / 801 /
          972 / 1092 in the 1:1 DEV capture (order-office.png), the same
          170 / 139 / 171 / 120 run the TRAINING capture gives at 200% and
          the Encounter window paints. The old 186 / 145 / 208 / 113 pushed
          Active ENC# off the right edge ("NO ENCOUNTE…"). */}
      <ChartIdentityStrip
        widths={{ first: 170, middle: 139, last: 171, dob: 120 }}
        encounter={patient.encounter ?? 'NO ENCOUNTER'}
        search
        fixedSearch
      />

      {/* The order list is the part of this window that takes up its height:
          the 1:1 DEV capture (order-office.png, MOIS window 705px tall) draws
          it 138px from header top to frame bottom, the TRAINING capture's
          taller window ~347. The stage's window is ~40px taller than DEV's,
          so the list is 138 + 40 — which leaves the Report tab its four
          group boxes and the Source / Created footer, as DEV shows them. At
          207 the tab page started 87px lower than DEV's and Order
          Management's Finished row and the footer fell off the bottom. */}
      <div className="pb-fixed" style={{ padding: '0 3px', height: 178, display: 'flex', position:'relative' }} onContextMenu={sourcePhaseI175B12Order||sourceProfile==='workflow'||rcdCoordinator||sourceCommunication?sourceOrderOptions.onContextMenu:undefined}>
        <PBDataWindow
columns={(isCprpSource(patient.chart)||isKidneyInternalSource(patient.chart)?[...columns.slice(0,2),{key:'source',header:'Source',width:54,render:(_row:OrderRow,i:number)=>i===cur?<PBSelect options={['','EXT','INT']} value={patch.str_source??baseRecord?.str_source??''} onChange={event=>edit('str_source',event.target.value)} data-tutorial-id={isKidneyInternalSource(patient.chart)?'host.mois.field.kidney-internal-source':'host.mois.field.cprp-order-source'}/>:records[i-offset]?.str_source},...columns.slice(2)]:columns).map((c) => (isKidneyInternalSource(patient.chart)&&['date','by','to'].includes(c.key)?{...c,render:(row:OrderRow,i:number)=>i===cur?<CihKidneyInternalOrderCell field={c.key as 'date'|'by'|'to'} value={c.key==='date'?(patch.dtm_ord_date??baseRecord?.dtm_ord_date??draft?.date??'').replaceAll('/','.'):c.key==='by'?(patch.str_order_by??row.by):(patch.str_performed_by??row.to)} onChange={value=>{edit(c.key==='date'?'dtm_ord_date':c.key==='by'?'str_order_by':'str_performed_by',c.key==='date'?value.replaceAll('.','/'):value);if(c.key==='to')edit('cih_kidney_ren10','N')}} onExpanded={()=>edit('cih_kidney_ren10','Y')}/>:c.key==='date'?row.date:c.key==='by'?row.by:row.to}:isCprpSource(patient.chart)&&c.key==='date'?{...c,render:(row:OrderRow,i:number)=>i===cur?<PBInput w='100%' value={(patch.dtm_ord_date??baseRecord?.dtm_ord_date??draft?.date??'').replaceAll('/','.')} onChange={event=>edit('dtm_ord_date',event.target.value.replaceAll('.','/'))} data-tutorial-id='host.mois.field.cprp-order-date'/>:row.date}:isCprpSource(patient.chart)&&c.key==='to'?{...c,render:(row:OrderRow,i:number)=>i===cur?<PBInput w='100%' value={patch.str_performed_by??row.to} onChange={event=>{edit('str_performed_by',event.target.value);edit('cih_cprp_to_selected','N')}} onKeyDown={event=>{if(['Tab','Enter'].includes(event.key)&&(patch.str_performed_by??row.to)==='`CPRP3'){if(event.key==='Enter')event.preventDefault();edit('str_performed_by',CPRP_PROVIDER);edit('cih_cprp_to_selected','Y')}}} data-tutorial-id='host.mois.field.cprp-order-to'/>:row.to}:(isCprpSource(patient.chart)||isKidneyInternalSource(patient.chart))&&c.key==='attach'?{...c,render:(_row:OrderRow,i:number)=>{const record=records[i-offset];const binding=record?documentAttachmentBinding(patient.chart,record,undefined,'orders'):undefined;return binding?.file?String(1+binding.otherAttachments):'-'}}:sourcePhaseI175&&c.key==='attach'?{...c,render:(_row:OrderRow,i:number)=>{const record=records[i-offset],saved=record&&phaseI175SavedOrder(patient.chart,record.id_order??'');return <span data-tutorial-id={i===cur?'host.mois.cell.phasei175-order-attachment':undefined} style={{display:'block',minHeight:18}} onDoubleClick={()=>{if(i===cur&&saved&&!draft&&!Object.keys(patch).length&&officeNotesDraft===null)setPhaseI175Paper(saved.id_order!)}}>{saved&&phaseI175OrderPaper(patient.chart,saved.id_order??'')?'1':'-'}</span>}}:isPostCovidSource(patient.chart)&&c.key==='attach'?{...c,render:(_row:OrderRow,i:number)=><span data-tutorial-id={i===cur?'host.mois.cell.postcovid-order-attachment':undefined} style={{display:'block'}} onDoubleClick={()=>{const record=records[i-offset];if(record?.id_order===POSTCOVID_ORDER&&record.str_link)openWindow('cih-postcovid-referral',{order:record.id_order})}}>{records[i-offset]?.str_link?'1':'-'}</span>}:(sourceProfile==='rnc'||sourceProfile==='covid'||phaseIILetter||!!sourcePhaseI175)&&((phaseIILetter||sourcePhaseI175)?['by','for','to']:['by','for']).includes(c.key)?{...c,render:(row:OrderRow,i:number)=>i===cur?<PBInput w='100%' value={c.key==='by'?(patch.str_order_by??row.by):c.key==='to'?(patch.str_performed_by??row.to):(patch.str_description??row.for)} data-tutorial-id={'host.mois.field.cih-clinical-order-'+c.key} onChange={event=>edit(c.key==='by'?'str_order_by':c.key==='to'?'str_performed_by':'str_description',event.target.value)} onKeyDown={event=>{if(phaseIILetter&&c.key==='by'&&event.key==='F4'){event.preventDefault();setLookup('by')}}}/>:(c.key==='by'?row.by:row.for)}:sourceProfile === 'workflow' && c.key === 'for' ? { ...c, render: (row: OrderRow, i: number) => i === cur ? <PBInput w="100%" value={descriptionEdit ?? row.for} data-tutorial-id="host.mois.field.cih-workflow-order-description" onChange={event=>setDescriptionEdit(event.target.value)} onKeyDown={event=>{if(isCprpSource(patient.chart)&&['Tab','Enter'].includes(event.key)&&descriptionEdit==='`CPRP1'){if(event.key==='Enter')event.preventDefault();edit('str_description',CPRP_DESCRIPTION);setDescriptionEdit(null);return}if(event.key==='Enter'){event.preventDefault();confirmDescriptionEdit(row.for)}}} onBlur={event=>{
        // The step card takes focus while the learner is still editing.
        // Confirm on Enter or when focus moves to another application field.
        if(event.relatedTarget instanceof Element && event.relatedTarget.closest('[data-testid="tutorial-overlay"]'))return
        confirmDescriptionEdit(row.for)
      }} /> : row.for } : ['d1','d2','d3'].includes(c.key) ? { ...c, dots: false, render: (_row: OrderRow, i: number) => <PBButton bare size="sm" command={i === cur ? `cih-order-${c.key === 'd1' ? 'by' : c.key === 'd2' ? 'to' : 'for'}-lookup` : undefined} style={{ width: '100%', padding: 0, ...(sourceProfile==='workflow' && c.key==='d3' && r?.cih_workflow_description_modified==='Y' && r?.str_code ? { color:'#0000ff' } : {}) }} onClick={() => setLookup(c.key === 'd1' ? 'by' : c.key === 'd2' ? 'to' : 'for')}>...</PBButton> } : c.key === 'type'
            ? {
              ...c,
              render: (row: OrderRow, i: number) => (draft && i === 0
                ? (
                  <PBDropDownDataWindow
                    w="100%"
                    listW={280}
                    value={row.type}
                    tutorialId="host.mois.field.order-type"
                    columns={[{ key: 'type', header: 'Type', width: 100 }, { key: 'description', header: 'Description' }]}
                    rows={ORDER_TYPES}
                    onSelect={(pick) => {setDraft((d) => (d ? { ...d, type: pick.type } : d));if(phaseIILetter&&pick.type==='CONSULTATION')setPatch(p=>({...p,str_source:'INT'}))}}
                  />
                )
                : row.type),
            }
            : c))}
          rows={exportedOrders}
          current={cur}
          onCurrentChange={i => { if (i !== cur) { setCur(i); setPatch({}); setOfficeNotesDraft(null); setDescriptionEdit(null) } }}
          /* by order id, so a lesson can put the cursor on the one it means */
          rowTutorialId={(_, i) => (draft && i === 0 ? 'host.mois.row.order-new'
            : records[i - offset]?.id_order ? `host.mois.row.order-${records[i - offset]!.id_order}` : undefined)}
        />
        {(sourcePhaseI175B12Order||sourceProfile==='workflow'||rcdCoordinator||sourceCommunication) && sourceOrderOptions.menu}
      </div>

      <PBFixed style={{ flex: '1 1 auto', minHeight: 0, display: 'flex', padding: '4px 3px 3px' }}>
        <PBTabs
          /* a new row shifts every row down one, so the pages re-read */
          key={`${cur}:${draft ? 'new' : ''}`}
          tabs={captions}
          tutorialSlugs={sourceProfile==='workflow'||communication?Object.fromEntries(captions.map((caption,index)=>[caption,TABS[index]!.toLowerCase().replaceAll(' ','-')])):undefined}
          active={caption}
          onChange={(next) => setTab(TABS.find((t) => next.startsWith(t)) ?? 'Report')}
          compact
          face
        >
          {tab === 'Report' && <ReportPage sourcePriorityChoices={programme251PriorityChoices(patient.chart,patch.str_code??baseRecord?.str_code??'')} nurseDistribute={patch.cih_cheatsites_distribute??baseRecord?.cih_cheatsites_distribute} ngcLabCopy={isHarbourOrder(patient.chart)||isMaternity257Lab(patient.chart,currentOrderId??'')||programme?.kind==='ngc'&&programme.scenario==='lab-cc'&&currentOrderId===PROGRAMME_NGC_LAB_ORDER} coordinator={communication} order={order} onNote={value => edit('str_note', value)} publicHealth={!!sourceProfile} falls={sourceProfile==='falls'} workflow={sourceProfile==='workflow'} medication={sourceProfile==='medication'} onEdit={edit} onAssigned={()=>setLookup('assign')} onEncounter={patient.chart==='900149'||rcdCoordinator?()=>setHistoricalEncounterOpen(true):undefined} onWellnessComplete={isProgramme251Colon(patient.chart)?()=>setColonStatus(true):isNhvcSopSource(patient.chart)&&patient.chart==='900235'?()=>setSopStatus(true):isWellnessSource(patient.chart)?()=>setWellnessStatus(true):undefined} onDeathStatus={isCensusDeceased(patient.chart)?(code,label)=>setDeathStatus({code,label}):undefined} />}
          {tab === 'Distribution' && <DistributionPage order={order} />}
          {tab === 'Links' && <LinksPage order={order} sourceEncounter={rcdLinkedEncounter} />}
          {tab === 'Office Notes' && <OfficeNotesPage order={order} onNew={sourceProfile==='workflow'||communication||isCensusDeceased(patient.chart)?()=>setOfficeNoteOpen(true):undefined} />}
          {tab === 'History' && <HistoryPage order={order} />}
        </PBTabs>
      </PBFixed>
      {historicalEncounterOpen&&<CihHistoricalEncounterPicker rows={historicalEncounters.session.saved} onClose={()=>setHistoricalEncounterOpen(false)} onPick={id=>{edit('id_encounter',id);setHistoricalEncounterOpen(false)}}/>}
      {cleanupOrder&&<DesktopLayer><PBMessageBox title='Delete Record' icon='question' buttons={[{label:'Yes',value:'yes',command:'phaseii-order-delete-yes'},{label:'No',value:'no',default:true,command:'phaseii-order-delete-no'}]} onClose={answer=>{if(answer==='yes')recordPhaseIIHousingOrderDeletion(patient.chart,cleanupOrder,removeCihPhaseIITrainingOrder);setCleanupOrder(null);setCur(0)}}>Delete this saved synthetic Housing and Finance training Order?</PBMessageBox></DesktopLayer>}
      {descriptionConfirm && <DesktopLayer><PBMessageBox title="Modifying a Coded Entry" icon="warn" buttons={[{ label: 'Yes', value: 'yes', command: 'cih-workflow-description-yes' }, { label: 'No', value: 'no', command: 'cih-workflow-description-no' }, { label: 'Cancel', value: 'cancel', default:true, command: 'cih-workflow-description-cancel' }]} onClose={answer=>{if(answer!=='cancel' && descriptionEdit!==null){edit('str_description',descriptionEdit);edit('cih_workflow_description_modified','Y');if(answer==='no')edit('str_code','')}setDescriptionEdit(null);setDescriptionConfirm(false)}}><div><p>You are modifying the term associated with a coded entry.<br />Would you like to keep the existing code ({r?.str_code??patch.str_code??''})?</p><p>Click 'Yes' to keep the existing code with the new term.<br />Click 'No' to remove the code, and use this term uncoded.<br />Click 'Cancel' to undo your changes.</p><p>Hint: add a hash symbol # at the end of your text to suppress this prompt and use the new term with the existing code.</p></div></PBMessageBox></DesktopLayer>}
      {officeNoteOpen && <CihOrderOfficeNoteDialog count={displayedOfficeNotes.length} onClose={()=>setOfficeNoteOpen(false)} onOk={note=>{setOfficeNotesDraft([note,...displayedOfficeNotes]);setOfficeNoteOpen(false)}} />}
      {colonRequired&&<div role='alert'>Select a source-supported Order code and, for Complete, the supplied Reason for Change before Save.</div>}
      {colonStatus&&<CihProgramme251ColonCompletion close={()=>setColonStatus(false)} commit={code=>{edit('str_status','COMPLETED');edit('cih_colon_reason_code',code);setColonStatus(false)}}/>}
      {sopStatus&&<CihNhvcSopCompletion onClose={()=>setSopStatus(false)} onContinue={(reason,comment)=>{edit('str_status','COMPLETED');edit('cih_nhvc_sop_reason',reason);edit('cih_nhvc_sop_comment',comment);setSopStatus(false)}}/>}
      {wellnessStatus&&<CihWellnessOrderCompletion onClose={()=>setWellnessStatus(false)} onContinue={(reason,comment)=>{edit('str_status','COMPLETED');edit('cih_wellness_reason',reason);edit('cih_wellness_comment',comment);setWellnessStatus(false)}}/>}
      {deathStatus&&<CihDeceasedOrderHistory status={deathStatus.label} onClose={()=>setDeathStatus(null)} onConfirm={(reason,note)=>{edit('str_status',deathStatus.code);edit('cih_closure_reason',reason);edit('cih_closure_note',note);edit('cih_closure_date',MOIS_TODAY);setDeathStatus(null)}}/>}
      {assignmentTarget&&<CihPublicHealthAssignment target={assignmentTarget} requested={sourceProfile==='cch'?(patch.cih_cch_ack??baseRecord?.cih_cch_ack)==='Y':(patch.cih_publichealth_ack??baseRecord?.cih_publichealth_ack)==='Y'} onClose={()=>setAssignmentTarget('')} onConfirm={(ack,reason,comment,time)=>{edit('str_assignedto',assignmentTarget);edit(sourceProfile==='cch'?'cih_cch_ack':'cih_publichealth_ack',ack?'Y':'N');edit('cih_publichealth_assignment_reason',reason);edit('cih_publichealth_assignment_comment',comment);edit('cih_publichealth_assignment_date',MOIS_TODAY);edit('cih_publichealth_assignment_time',time);setAssignmentTarget('')}}/>}
      {lookup === 'for' && sourceProfile==='medication'&&<UniversalSearchDialog systems={['SNOMED-CT','NH.SERVICE']} referenceSets={[]} checkedSets={[]} more={false} page={CIH_BPMH_ORDER_CODES} onClose={()=>setLookup(null)} onPick={row=>{edit('str_code',row.code);edit('str_description',row.term);edit('cih_bpmh_code_system',row.system);setLookup(null)}}/>}
      {lookup === 'for' && !!sourceProfile&&sourceProfile!=='medication'&&sourceProfile!=='tb'&&sourceProfile!=='rnc'&&sourceProfile!=='covid'&&sourcePhaseI175!=='lab'&&<CihServiceLookup kind="episode" orderRequest={isCheat265Residual(patient.chart)||!!datedNhvcDefinition(patient.chart)||!!exposureCase(patient.chart)||isCheat265Final(patient.chart)||isNhvc119(patient.chart)||isCheat265Referral(patient.chart)||isSus251OrderPaper(patient.chart)||isMaternity257(patient.chart)||isProgramme251Colon(patient.chart)||!!nhvcAssessmentCase(patient.chart)||!!root40CcmKind(patient.chart)} onClose={()=>setLookup(null)} onSelect={row=>{if(isMaternity257(patient.chart))edit('cih_maternity_term_selected','Y');edit('str_code',row.code);edit('str_description',row.description);edit('cih_publichealth_code_system',(isMaternity257(patient.chart)||nhvcAssessmentCase(patient.chart)||isNhvcSopSource(patient.chart))&&!row.code||!!exposureCase(patient.chart)&&row.code==='V018'?'':'NH.SERVICE');if(nhvcAssessmentCase(patient.chart))edit('cih_nhvc_order_for_selected','Y');setLookup(null)}}/>}
      {lookup==='for'&&sourcePhaseI175==='lab'&&<CihSourceClinicalOrderLookup profile='phasei175-lab' onClose={()=>setLookup(null)} onPick={term=>{edit('str_code',term.code);edit('str_code_system',term.system);edit('str_description',term.term);setLookup(null)}}/>}
      {phaseI175Paper&&<CihPhaseI175OrderPaper orderId={phaseI175Paper} onClose={()=>setPhaseI175Paper('')}/>}
      {lookup==='for'&&(sourceProfile==='rnc'||sourceProfile==='covid')&&<CihSourceClinicalOrderLookup profile={sourceProfile} onClose={()=>setLookup(null)} onPick={term=>{edit('str_code',term.code);edit('str_code_system',term.system);edit('str_description',term.term);edit('cih_source_page',sourceProfile==='rnc'?'153356708':'70471875');setLookup(null)}}/>}
      {lookup==='for'&&sourceProfile==='tb'&&<CihTbOrderLookup onClose={()=>setLookup(null)} onPick={term=>{edit('str_code','');edit('str_description',term.term);edit('cih_tb_term',term.term);edit('cih_tb_code_system',term.system);edit('cih_tb_source_attachment',term.sourceAttachment);edit('cih_tb_source',term.term==='STANDARD CHEST X-RAY'?'20973033':'212274063');setLookup(null)}}/>}
      {nhvcRequired&&<p role="alert">{isCheat265Referral(patient.chart)?'Retain the actual saved Encounter and explicitly supplied physician, team, assignee, HCC55 request, source and incomplete neutral note. Priority remains unprovided.':'Preserve the source branch’s responsible recipient, original description/priority and actual encounter. A responsible-team Order cannot be completed.'}</p>}
      {sourceProfile==='tb'&&tbRequired&&<div role="alert">Enter the supplied Date, ordering provider and matching source IMAGE/chest or LAB/sputum term before saving.</div>}
      {sourceProfile==='tb'&&tbAttachments&&currentOrderId&&savedCurrent&&<CihTbAttachmentList parentKind="order" parentId={currentOrderId} kind={savedCurrent.cih_tb_term==='PLAIN X-RAY OF CHEST'?'chest':'sputum'} onClose={()=>setTbAttachments(false)}/>}
      {lookup === 'for' && !sourceProfile&&<UniversalSearchDialog preset="consult-requests" onClose={() => setLookup(null)} onPick={row => {edit('str_code',row.code);edit('str_description',row.term);setLookup(null)}} />}
      {(isAdmin110(patient.chart)||isCheat265PgScan(patient.chart)||isCheat265Redirect(patient.chart)||isCheat265Gat(patient.chart)||isCprpSource(patient.chart)||isKidneyInternalSource(patient.chart)||isSus251OrderPaper(patient.chart)||isHfc251Snapshot(patient.chart))&&sourceOrderOptions.windows}
      {(lookup === 'by' || lookup === 'to' || lookup==='assign') && <CihOrderProviderLookup initialSource={phaseIILetter?(patch.str_source??baseRecord?.str_source??'INT'):undefined} sourceProfile={sourceProfile} onClose={() => setLookup(null)} onPick={name => {if(isCprpSource(patient.chart)&&(lookup==='by'||lookup==='to'))edit(lookup==='by'?'cih_cprp_by_selected':'cih_cprp_to_selected','Y');if(lookup==='assign'){if(sourceProfile==='workflow'||sourceProfile==='medication')edit('str_assignedto',name);else setAssignmentTarget(name)}else edit(lookup === 'by' ? 'str_order_by' : 'str_performed_by', name);setLookup(null)}} />}
    </div>
  )
}

/* --- Report ---------------------------------------------------------------
   Four group boxes in two columns, then the window's footer line: where the
   order came from and whether it has been signed, with the encounter it was
   raised on hyperlinked at the right.

   Measured off the 1:1 DEV capture of this page
   (evidence/MATRIX-R1060-attending/ui-original.png), every offset from its
   group box's left edge, and checked against the TRAINING capture at 200%
   (reference/order-report.png), which gives the same numbers halved:
     Detail Information  555 wide; captions at 9, fields at 100; the three
                         lookups and Referred To / Copies To all 260 wide
                         (with their "…"); the right-hand captions end at
                         426 and their boxes run 430–545; Transcribed is
                         135 / 61 / 40.
     Appointment Booking 233 wide, 5px right of Detail Information;
                         controls at 88; Office at 88, Patient at 149; the
                         date box 72, the time box 44; Patient Notified at 96.
     Order Management    Order Assigned to: over a 209 lookup; drop-downs at
                         93, 127 wide; Finished 72 + 50.
   Every row is on a 20px pitch (a 19px field and 1px), not the kit's 22.
   The footer keys sit 76px apart, Source's value 107: Sent Date at +183.
   The Referral Note is a monospaced text column ("ORDER BY: GHATAVI, …").  */
const REPORT_ROWS = { ['--pb-row-gap' as string]: '1px' }

function ReportPage({ sourcePriorityChoices,nurseDistribute,ngcLabCopy, coordinator, order, onNote,publicHealth,falls,workflow,medication,onEdit,onAssigned,onEncounter,onDeathStatus,onWellnessComplete }: { sourcePriorityChoices?:readonly(string|{value:string;label:string})[];nurseDistribute?:string;ngcLabCopy?:boolean;coordinator?:boolean;order?: OrderRow; onNote: (value: string) => void;publicHealth?:boolean;falls?:boolean;workflow?:boolean;medication?:boolean;onEdit:(key:string,value:string)=>void;onAssigned:()=>void;onEncounter?:()=>void;onDeathStatus?:(code:string,label:string)=>void;onWellnessComplete?:()=>void }) {
  const patient=usePatient()
  const nhvcGuide=nhvcGuideProfiles.use()[patient.chart]
  const [root40HhmPrompt,setRoot40HhmPrompt]=useState(false)
  const root40Host=usePBInstrumentation()
  const [copyLookup,setCopyLookup]=useState(false)
  const [responsibleLookup,setResponsibleLookup]=useState(false)
  const d: OrderDetail = order?.detail ?? {}
  return (
    /* the page scrolls rather than letting the boxes run under the footer
       when the tab is shorter than the window it was painted in */
    <div className="pb-order-report" style={{ overflowY: 'auto' }}>
      {root40HhmPrompt&&<CihFocusAreasPrompt sourceTemplate={{name:ROOT40_HHM_TEMPLATE,text:ROOT40_HHM_TEMPLATE_DRAFT}} onClose={()=>setRoot40HhmPrompt(false)} onSelect={text=>{onNote(text);setRoot40HhmPrompt(false)}}/>}
      {(['900212','900239'].includes(patient.chart)||!!exposureCase(patient.chart)||!!datedNhvcDefinition(patient.chart)||isCheat265Gat(patient.chart))&&responsibleLookup&&<CihOrderProviderLookup sourceProfile="workflow" onPick={name=>{onEdit('str_responsible_org',name);setResponsibleLookup(false)}} onClose={()=>setResponsibleLookup(false)}/>}
      {ngcLabCopy&&copyLookup&&<CihOrderProviderLookup sourceProfile="workflow" onPick={name=>{onEdit('str_copy_to',name);if(isHarbourOrder(patient.chart))onEdit('cih_harbour_copy_selected','Y');if(isMaternity257Lab(patient.chart))onEdit('cih_maternity_lab_copies_selected','Y');setCopyLookup(false)}} onClose={()=>setCopyLookup(false)}/>}
      <div className="pb-order-report__grid" style={{ flex: '1 0 auto', minHeight: 262, gap: '5px 5px' }}>
        <PBGroup title="Detail Information" style={{ width: 555 }}>
          <div className="pb-form" style={{ gridTemplateColumns: '84px 1fr', padding: '2px 0 0', ...REPORT_ROWS }}>
            <DetailRow label="Attending:" value={d.attending} right="Facility:" rightValue={d.facility} />
            <DetailRow label="Ordered By:" value={d.orderedBy} right="Facility Ref.:" rightValue={d.facilityRef} />
            {(['900212','900239'].includes(patient.chart)||!!exposureCase(patient.chart)||!!datedNhvcDefinition(patient.chart)||isCheat265Gat(patient.chart))?<><span className="pb-form__label">Responsible Org.:</span><div className="pb-row"><span style={{flex:'none'}}><PBLookup w={260} name={isCheat265Gat(patient.chart)?'cih-cheat265-responsible-org':patient.chart==='900239'?'cih-tops-responsible-org':'cih-nhvc-responsible-org'} value={d.responsibleOrg??''} onDots={()=>setResponsibleLookup(true)}/></span><span style={{flex:'1 1 auto',textAlign:'right',whiteSpace:'nowrap'}}>Facility Loc.:</span><PBInput w={115} defaultValue={d.facilityLoc??''}/></div></>:<DetailRow label="Responsible Org.:" value={d.responsibleOrg} right="Facility Loc.:" rightValue={d.facilityLoc} />}

            <span className="pb-form__label">Referred To:</span>
            <div className="pb-row">
              <span style={{ flex: 'none' }}><PBLookup w={260} defaultValue={d.referredTo ?? ''} /></span>
              <span style={{ flex: '1 1 auto', textAlign: 'right' }}>Payor:</span>
              <PBSelect options={orderPayors} w={115} defaultValue={d.payor ?? ''} />
            </div>

            <span className="pb-form__label">Copies To:</span>
            <div className="pb-row"><span style={{ flex: 'none' }}>{ngcLabCopy?<PBLookup w={260} name="cih-programme-lab-copies" fieldId="host.mois.field.cih-programme-lab-copies" value={d.copiesTo??''} onChange={value=>{onEdit('str_copy_to',value);if(isHarbourOrder(patient.chart))onEdit('cih_harbour_copy_selected','N');if(isMaternity257Lab(patient.chart))onEdit('cih_maternity_lab_copies_selected','N')}} onDots={()=>setCopyLookup(true)}/>:<PBLookup w={260} defaultValue={d.copiesTo ?? ''} />}</span></div>

            <span className="pb-form__label">Transcribed:</span>
            <div className="pb-row" style={{ gap: 3 }}>
              <PBInput w={135} defaultValue={d.transcribed?.[0] ?? ''} />
              <PBInput w={61} defaultValue={d.transcribed?.[1] ?? ''} />
              <PBInput w={40} defaultValue={d.transcribed?.[2] ?? ''} />
            </div>
          </div>
        </PBGroup>

        <PBGroup title="Appointment Booking" style={{ width: 233 }}>
          <div className="pb-form" style={{ gridTemplateColumns: '72px 1fr', padding: '2px 0 0', ...REPORT_ROWS }}>
            <span className="pb-form__label">Responsibility:</span>
            <div className="pb-row" style={{ gap: 15 }}>
              <PBRadio name="order-responsibility" label="Office" checked={d.responsibility === 'Office'} />
              <PBRadio name="order-responsibility" label="Patient" checked={d.responsibility === 'Patient'} />
            </div>

            <span className="pb-form__label">Date / Time:</span>
            <div className="pb-row" style={{ gap: 4 }}>
              <PBInput w={72} value={workflow ? d.bookedDate ?? '' : undefined} defaultValue={workflow ? undefined : d.bookedDate ?? ''} onChange={workflow?event=>onEdit('cih_workflow_booked_date',event.target.value):undefined} data-tutorial-id={workflow?'host.mois.field.cih-workflow-booked-date':undefined} />
              <PBInput w={44} align="center" value={workflow ? d.bookedTime ?? '' : undefined} defaultValue={workflow ? undefined : d.bookedTime ?? ':'} onChange={workflow?event=>onEdit('cih_workflow_booked_time',event.target.value):undefined} data-tutorial-id={workflow?'host.mois.field.cih-workflow-booked-time':undefined} />
            </div>

            <span className="pb-form__label">Notify:</span>
            <div className="pb-row" style={{ paddingLeft: 8 }}>
              <PBCheckbox label="Patient Notified" checked={!!d.notified} />
            </div>
          </div>
        </PBGroup>

        <PBGroup title="Referral Note" fill style={{ width: 555 }}>
          <PBTextArea
            style={{ flex: '1 1 auto', width: '100%', height: '100%', fontFamily: 'var(--pb-font-mono)' }}
            value={d.referralNote ?? ''} onChange={e => onNote(e.target.value)} onKeyDown={root40CcmKind(patient.chart)?event=>{if(event.key==='F4'){event.preventDefault();setRoot40HhmPrompt(true);root40Host?.report('key',{field:'cih-order-referral-note',key:'F4'})}}:undefined} data-tutorial-id="host.mois.field.cih-order-referral-note"
          />
        </PBGroup>

        <PBGroup title="Order Management" style={{ width: 233 }}>
          <div className="pb-stack" style={{ paddingTop: 2 }}>
            <span>Order Assigned to:</span>{isCheat265Nurse(patient.chart)&&<PBCheckbox label='Distribute' checked={nurseDistribute==='Y'} onChange={value=>onEdit('cih_cheatsites_distribute',value?'Y':'N')} tutorialId='host.mois.field.cheat265-order-distribute'/>}
            {publicHealth?<PBLookup w={209} name="cih-publichealth-order-assigned" value={d.assignedTo??''} onDots={onAssigned}/>:<PBLookup w={209} defaultValue={d.assignedTo ?? ''} />}
          </div>
          <div className="pb-form" style={{ gridTemplateColumns: '77px 1fr', padding: '4px 0 0', ...REPORT_ROWS }}>
            <span className="pb-form__label">Referral Source:</span>
            <PBSelect options={[...orderReferralSources,...(isSus251OrderPaper(patient.chart)?['ACUTE CARE']:[]),'INTERNAL','EXTERNAL']} w={127} value={d.referralSource??''} onChange={event=>onEdit('cih_referral_source',event.target.value)} data-tutorial-id="host.mois.field.historical-referral-source"/>
            <span className="pb-form__label">Priority:</span>
            {publicHealth?<PBSelect options={sourcePriorityChoices??orderPriorities} w={127} value={d.priority??''} data-tutorial-id="host.mois.field.cih-publichealth-order-priority" onChange={e=>onEdit('str_priority_code',e.target.value)}/>:<PBSelect options={orderPriorities} w={127} defaultValue={d.priority ?? ''} />}
            <span className="pb-form__label">Status:</span>
            <PBDropDownDataWindow
              w={127}
              listW={300}
              display="status"
              value={statusWord(d.status)}
              tutorialId="host.mois.field.order-status"
              columns={[{ key: 'status', header: 'Status', width: 120 }, { key: 'description', header: 'Description' }]}
              rows={nhvsuc132Statuses(patient.chart)??overview615Statuses(patient.chart)??(isSus251OrderPaper(patient.chart)?[...CIH_ORDER_WORKFLOW_STATUS_ROWS,{code:'REFERRED OUT',status:'REFERRED OUT',description:'Referred Out — literal source236028273'}]:isHarbourOrder(patient.chart)?HARBOUR_ORDER_LITERAL_CHOICES.map(status=>({status,description:status==='Service in Place'?'Workspace paragraph literal; absent from eight-row Order table':status})):(isPhaseIICompositions(patient.chart)||phaseI175OrderKind(patient.chart)==='pcn')?[...ORDER_STATUS_ROWS,{status:'Assessment Complete',description:'Assessment Complete — source literal'}]:isPostCovidSource(patient.chart)?POSTCOVID_STATUS_CHOICES.map(status=>({code:status,status,description:status})):isOatSource(patient.chart)?[...ORDER_STATUS_ROWS,{code:'SERVICES IN PLACE',status:'SERVICES IN PLACE',description:'Services in place — source literal'}]:cihProgrammeProfile(patient.chart)?cihProgrammeOrderStatusChoices(patient.chart):workflow?(nhvcGuide?NHVC_GUIDE_STATUS_ROWS:CIH_ORDER_WORKFLOW_STATUS_ROWS):coordinator?[...ORDER_STATUS_ROWS,{code:'CONTACT ATTEMPTED',status:'CONTACT ATTEMPTED',description:'Contact attempted'},{code:'DECLINE SERVICES',status:'DECLINE SERVICES',description:'Decline services'}]:falls?[...ORDER_STATUS_ROWS,{status:'ROUTINE',description:'ROUTINE'}]:ORDER_STATUS_ROWS)}
              onSelect={onWellnessComplete?row=>{if(row.status==='COMPLETED')onWellnessComplete();else onEdit('str_status',row.status)}:onDeathStatus?row=>{'code' in row&&['CA','CM'].includes(String(row.code))&&onDeathStatus(String(row.code),row.status)}:isPhaseIICompositions(patient.chart)||workflow||falls||medication||coordinator?row=>onEdit('str_status',(medication||coordinator)&&'code' in row?String(row.code??row.status):row.status):undefined}
            />
            <span className="pb-form__label">Finished:</span>
            <div className="pb-row" style={{ gap: 5 }}>
              <PBInput w={72} value={workflow ? d.finishedOn ?? '' : undefined} defaultValue={workflow ? undefined : d.finishedOn ?? ''} onChange={workflow?event=>onEdit('dtm_finish_date',event.target.value.replaceAll('.','/')):undefined} data-tutorial-id={workflow?'host.mois.field.cih-workflow-finished-date':undefined} />
              <PBInput w={50} value={workflow ? d.finishedTime ?? '' : undefined} defaultValue={workflow ? undefined : d.finishedTime ?? ''} onChange={workflow?event=>onEdit('dtm_finish_time',event.target.value):undefined} data-tutorial-id={workflow?'host.mois.field.cih-workflow-finished-time':undefined} />
            </div>
          </div>
        </PBGroup>
      </div>

      <div className="pb-order-report__footer">
        <div className="pb-order-report__line">
          <span className="pb-order-report__key" style={{ width: 76 }}>Source:</span>
          {isPhaseIICompositions(patient.chart)?<PBSelect options={['','INT','EXT']} value={d.source??''} onChange={event=>onEdit('str_source',event.target.value)} w={107} data-tutorial-id='host.mois.field.phaseii-order-source'/>:<span className="pb-order-report__val" style={{ width: 107 }}>{d.source ?? ''}</span>}
          <span className="pb-order-report__key pb-order-report__key--2" style={{ width: 56 }}>Sent Date:</span>
          <span>{d.sentDate ?? ''}</span>
          <span className="pb-row__spacer" />
          {d.signature && <button className="pb-link">{d.signature}</button>}
        </div>
        <div className="pb-order-report__line">
          <span className="pb-order-report__key" style={{ width: 76 }}>Created:</span>
          <span>{d.created ?? ''}</span>
          <span className="pb-row__spacer" />
          {d.encounter && (onEncounter?<PBButton bare className="pb-link" command="historical-order-encounter" onClick={onEncounter}>ENC# {d.encounter}</PBButton>:<button className="pb-link">ENC# {d.encounter}</button>)}
        </div>
      </div>
    </div>
  )
}

/** One `label [field] … right-label [field]` row of the Detail Information
 *  box: the lookup keeps its 260 whatever the right-hand caption's length,
 *  and the caption is right-aligned against its box, as MOIS paints it. */
function DetailRow({ label, value, right, rightValue }: {
  label: string; value?: string; right: string; rightValue?: string
}) {
  return (
    <>
      <span className="pb-form__label">{label}</span>
      <div className="pb-row">
        <span style={{ flex: 'none' }}><PBLookup w={260} defaultValue={value ?? ''} /></span>
        <span style={{ flex: '1 1 auto', textAlign: 'right', whiteSpace: 'nowrap' }}>{right}</span>
        <PBInput w={115} defaultValue={rightValue ?? ''} />
      </div>
    </>
  )
}

/* --- Distribution ---------------------------------------------------------
   A grey-headed grid whose bands are the distribution events: the document
   that went out is a hyperlink in the band, and each recipient under it is
   painted yellow.

   The captions and cells are left in their columns, and both start at the
   same x: Method / Recipient Type / Name / Location / Status at 35 / 127 /
   269 / 460 / 730 from the page's left edge, in the TRAINING capture with a
   distribution in it (reference/order-distribution.png: INTERNAL, PRIMARY
   RECIPIENT, SUS NOW 1 TER, the location text, SUCCESS) and in the 1:1 DEV
   capture of an empty one (order-distribution.png) alike. There is no gutter:
   the event band's ⊟ sits at 13, so the run opens on a blank 31px column.
   The header is the window face with no weight and no rule under it.     */
type DistRow = OrderRecipient & { event: string; document: string; by: string }

/** the grey caption band of the Distribution and Links pages: MOIS letters
 *  it in the body weight, with no rule under it (order-distribution.png,
 *  order-links.png, and both TRAINING captures) — the kit's grey header is
 *  Patient Summary's bold one */
const PLAIN_HEAD_CSS = '.pb-order-plainhead .pb-dw--head-grey .pb-dw__table > thead > tr > th { font-weight: 400; border-bottom: 0; }'

function DistributionPage({ order }: { order?: OrderRow }) {
  const rows: DistRow[] = (order?.distribution ?? []).flatMap((d) =>
    d.recipients.map((r) => ({ ...r, event: d.sentAt, document: d.document, by: d.by })),
  )
  return (
    <div className="pb-order-plainhead" style={{ flex: '1 1 auto', minHeight: 0, display: 'flex' }}>
      <style href="mois-classic/order-plainhead" precedence="medium">{PLAIN_HEAD_CSS}</style>
      <PBDataWindow
        head="grey"
        gutter={false}
        zebra={false}
        rows={rows}
        rowStatus={() => 'highlight' as const}
        groupBy={(r) => r.event}
        groupLabel={(_g, band) => (
          <span className="pb-dist-band">
            <b>{band[0].event}</b>
            <button className="pb-link pb-link--strong">{band[0].document}</button>
            <span className="pb-row__spacer" />
            <span>Distributed By: {band[0].by}</span>
          </span>
        )}
        columns={[
          { key: '_lead', header: '', width: 31 },
          { key: 'method', header: 'Method', width: 92 },
          { key: 'type', header: 'Recipient Type', width: 142 },
          { key: 'name', header: 'Name', width: 191 },
          { key: 'location', header: 'Location', width: 270 },
          { key: 'status', header: 'Status' },
        ]}
        /* an order with no distribution shows the bare header over white */
        empty={false}
      />
    </div>
  )
}

/* --- Links ----------------------------------------------------------------
   Section is captioned at its left edge, Date centred over right-aligned
   dates, Description at its left: 19 / 156 (centre) / 193 from the page's
   edge in order-links.png (DEV, 1:1), the DOCUMENT · 2025.07.09 · ANXIETY
   row in reference/order-links.png (TRAINING) giving the same 104 / 69
   column run. The kit's gutter is 13 to MOIS's 17, so Section takes the
   difference and Date and Description land where they were painted.      */
function LinksPage({ order,sourceEncounter }: { order?: OrderRow;sourceEncounter?:import('../host/encounterArea').SessionEncounter }) {
  return (
    <div className="pb-order-plainhead" style={{ flex: '1 1 auto', minHeight: 0, display: 'flex' }}>
      <style href="mois-classic/order-plainhead" precedence="medium">{PLAIN_HEAD_CSS}</style>
      <PBDataWindow
        head="grey"
        zebra={false}
        rows={order?.linkRows ?? []}
        rowStatus={() => 'highlight' as const}
        columns={[
          { key: 'section', header: 'Section', width: 108, headAlign: 'left' },
          { key: 'date', header: 'Date', width: 69, align: 'right', headAlign: 'center' },
          {
            key: 'desc', header: 'Description', headAlign: 'left',
            render: (r) => sourceEncounter&&r.section==='ENCOUNTER'?<CihRcdLinkedEncounter encounter={sourceEncounter}/>:<button className="pb-link">{r.desc}</button>,
          },
        ]}
        empty={false}
      />
    </div>
  )
}

/* --- Office Notes ---------------------------------------------------------
   Date 85, Author 134, Note the rest (order-office.png, DEV 1:1, separators
   at 579 / 713; reference/order-office-notes.png, TRAINING, 2024.10.03 ·
   SINGH, SANDEEP · CONTACT THE CLIENT): the date centred, the author and
   the note left in their columns. An order with no notes shows the header
   over white, no message.                                                  */
function OfficeNotesPage({ order, onNew }: { order?: OrderRow; onNew?: () => void }) {
  return (
    <>
      <PBBandRow title="Office Notes" actions={['New', 'Delete']} onNew={onNew} />
      <div style={{ flex: '1 1 auto', minHeight: 0, display: 'flex' }}>
        <PBDataWindow
          flush
          columns={[
            { key: 'date', header: 'Date', width: 85, align: 'center' },
            { key: 'author', header: 'Author', width: 134, headAlign: 'center' },
            { key: 'note', header: 'Note', headAlign: 'center' },
          ]}
          rows={order?.notes ?? []}
          empty={false}
        />
      </div>
    </>
  )
}

/* --- History --------------------------------------------------------------
   Date / Time 94, Changed By 173, Field 127, Changed To 177, Reason for
   Change the rest — the caption run of order-history.png (DEV 1:1, cells at
   497 / 591 / 764 / 891 / 1068). The audit's Comment (MATRIX-R1133) is not
   a column here; it was not testable on an order with no history.          */
function HistoryPage({ order }: { order?: OrderRow }) {
  return (
    <>
      <PBBandRow title="Status / Assigned to History" actions={['Edit', 'Delete']} />
      <div style={{ flex: '1 1 auto', minHeight: 0, display: 'flex' }}>
        <PBDataWindow
          flush
          columns={[
            { key: 'when', header: 'Date / Time', width: 94, align: 'center' },
            { key: 'by', header: 'Changed By', width: 173, align: 'center' },
            { key: 'field', header: 'Field', width: 127, align: 'center' },
            { key: 'to', header: 'Changed To', width: 177, align: 'center' },
            { key: 'reason', header: 'Reason for Change', align: 'center' },
          ]}
          rows={order?.history ?? []}
          empty={false}
        />
      </div>
    </>
  )
}

/** The caption band over Office Notes and History: a 22px band ruled top
 *  and bottom, its two buttons the band's full height, flat and
 *  black-edged like the Task Bar's, 52 / 53 wide (order-office.png and
 *  order-history.png, DEV 1:1: band y 363–386, New / Edit at 1185–1236,
 *  Delete at 1237–1289; the TRAINING office-notes capture agrees). */
function PBBandRow({ title, actions, onNew }: { title: string; actions: string[]; onNew?: () => void }) {
  return (
    <div className="pb-band" style={{ minHeight: 22, paddingRight: 0, borderTop: '1px solid #656565', borderBottom: '1px solid #656565' }}>
      {title}
      <span className="pb-band__spacer" />
      <span style={{ display: 'flex', alignSelf: 'stretch' }}>
        {actions.map((a, i) => (
          <PBButton key={a} bare command={a==='New'&&onNew?'cih-workflow-note-new':undefined} onClick={a==='New'?onNew:undefined} className="pb-cmdrow__btn" style={{ width: i === 0 ? 52 : 53, height: 'auto', fontWeight: 400 }}>{a}</PBButton>
        ))}
      </span>
    </div>
  )
}

/* ============================================================================
   Encounter — the Patient Chart ▸ Encounters window.

   PROVENANCE: `reference/encounter-current-screen.png` and the Ctrl+Shift+A
   field audit's `MATRIX-R0361-date/ui-original.png`. The two are the same
   window one column apart — the second has been scrolled right by one — so
   every painted width from Date to Service Location is readable twice, and
   the two readings agree to the pixel.

   Everything below is measured off those captures in a window whose work
   area runs x 480..1293 (813px) and whose grid therefore runs edge to edge
   with no inset of its own.
   ========================================================================= */

type EncounterListRow = typeof encounterRows[number] & {attach?:string;as?:string}

/** A row of the lower pane's Report list, when a chart's export carries one. */
type EncounterReportRow = {
  date?: string; description?: string; detail?: string; link?: string
  /** an ENCOUNTER NOTES row's note, printed under its description */
  note?: string
  /** the band the row hangs under, which Expand All / Collapse All work on */
  section?: string
}

/** A row of the lower pane's Distribution list. */
type EncounterDistRow = {
  method?: string; type?: string; name?: string; location?: string; status?: string
}

/**
 * The encounter list's columns.
 *
 * Widths are the painted pixels: an empty row's cell fills start at 497 / 561
 * / 584 / 608 / 648 / 688 / 712 / 806 / 951 / 1017 / 1034 / 1084 / 1101 /
 * 1151 / 1202, off a grid whose own left edge is 480. Both captures give the
 * same numbers although their windows differ in width, so these are painted
 * pixels and not proportions — a wider window only shows more of the run.
 *
 * `AS` onward are the eight columns the field audit lists after Service
 * Location (MATRIX-R0374..R0381). No capture reaches them: MOIS clips the
 * grid at the window edge and draws no horizontal scroll bar, so in the
 * 813px window Service Location is the last column anyone sees. Their widths
 * are the Day Book's, which paints the same seven status columns beside a
 * paper clip — the captures cannot confirm them here.
 */
const encounterColumns: PBColumn<EncounterListRow>[] = [
  { key: 'date', header: 'Date', width: 64, align: 'center', italic: true },
  { key: 'hr', header: 'HR', width: 23, align: 'center', italic: true },
  { key: 'mn', header: 'MN', width: 24, align: 'center', italic: true },
  { key: 'code', header: 'Code', width: 40, align: 'center', italic: true },
  { key: 'mode', header: 'Mode', width: 40, align: 'center', italic: true },
  { key: 'nbr', header: '#', width: 24, align: 'center', italic: true },
  { key: 'provider', header: 'Provider', width: 94, italic: true },
  { key: 'reason', header: 'Visit Reason', width: 145 },
  { key: 'issue', header: 'Health Issue', width: 66 },
  { key: 'd1', header: '', dots: true, width: 17 },
  { key: 'services', header: 'Services', width: 50 },
  { key: 'd2', header: '', dots: true, width: 17 },
  { key: 'payor', header: 'Payor', width: 50 },
  { key: 'room', header: 'Room', width: 51 },
  /* the last column the window has room for; its full width is cut off in
     both captures, so 138 is the emulator's own reading and not a measured
     one — all it has to do is carry "DAW HEALTH UNIT" */
  { key: 'loc', header: 'Service Location', width: 138 },
  { key: 'as', header: 'AS', width: 30, align: 'center' },
  { key: 'ds', header: 'DS', width: 30, align: 'center' },
  { key: 'bs', header: 'BS', width: 30, align: 'center' },
  { key: 'tm', header: 'TM', width: 32, align: 'center' },
  { key: 'rp', header: 'RP', width: 30, align: 'center' },
  { key: 'tk', header: 'TK', width: 30, align: 'center' },
  { key: 'mg', header: 'MG', width: 32, align: 'center' },
  { key: 'attach', header: '\u{1F4CE}', width: 32, align: 'center' },
]

/**
 * The row New Record puts at the top of the list. The manual's "How to Create
 * an Encounter" says the date and the doctor arrive filled in and the rest is
 * typed, and that `#` is the number of five-minute slots the visit needs — so
 * the draft carries those three and leaves the rest blank.
 */
const DRAFT_ENCOUNTER: EncounterListRow = {
  /* "The date and doctor fields will be automatically populated" (303061):
     today, and the desktop provider */
  id: 'draft', date: MOIS_TODAY, hr: '', mn: '', code: '', mode: '', nbr: '',
  provider: DESKTOP_PROVIDER_DEFAULT, reason: '', loc: '', alert: false,
}


const ENCOUNTER_TABS = ['Report', 'Distribution'] as const
type EncounterTab = typeof ENCOUNTER_TABS[number]

export function EncounterListView({ onOpen, draft = false, onDraft }: {
  onOpen?: (row: EncounterListRow) => void
  /** a New Record is in progress: the list carries an unsaved row */
  draft?: boolean
  onDraft?: (next: boolean) => void
}) {
  const patient = usePatient()
  const narrativeProfile=useCihNarrative2014(),historical2014=narrativeProfile?.chart===patient.chart
  const sourceProfile = cihEncounterProcedureProfile.use()
  const metadata = useCihEncounterMetadata()[patient.chart] ?? {}
  const [newFields, setNewFields] = useState<EncounterListRow>({ ...DRAFT_ENCOUNTER })
  const [savedReasons]=useCihEncounterReasons(patient.chart)
  const openWindow=useOpenWindow()
  const instrumentation=usePBInstrumentation()
  const [fallsContextAt, setFallsContextAt] = useState<ContextMenuAt>(null)
  const [fallsContextId, setFallsContextId] = useState('')
  const [cur, setCur] = useState(0)
  const [pendingApptStatus,setPendingApptStatus]=useState<Record<string,string>>({})
  const [tab, setTab] = useState<EncounterTab>('Report')
  /* the two filters over the grid. MOIS really drops rows from the retrieval
     when they are ticked; the captures only ever show them clear, so here
     they carry their state and nothing else. */
  const [hideSeries, setHideSeries] = useState(false)
  const [hideFuture, setHideFuture] = useState(false)
  /* a chart with a real export behind it lists its own encounters */
  const exported = useChartRows('encounters')
  /* a saved New Record, and any paper clips attached this session, come
     from the frame's session copy (host/encounterArea) */
  const { session, update } = useEncounterSession()
  const listed = [...session.saved, ...exported].map((r) => ({
    ...r,
    ...(metadata[r.id ?? ''] ? { loc: metadata[r.id ?? '']!.str_service_location ?? r.loc, mode: metadata[r.id ?? '']!.str_visit_mode ?? r.mode } : {}),
    ...(isBilling252(patient.chart)&&metadata[r.id??'']?{issue:metadata[r.id??'']!.str_diag_code_1??'',services:metadata[r.id??'']!.str_fee_code_1??'',payor:metadata[r.id??'']!.str_payor??'',room:metadata[r.id??'']!.str_room_number??'',nbr:metadata[r.id??'']!.num_time_slots??r.nbr}:{}),
    as:pendingApptStatus[r.id??'']??metadata[r.id??'']?.str_appt_status??(r as EncounterListRow).as,
    reason:savedReasons[r.id??'']??r.reason,
    /* Mode is stored as a SNOMED CT concept; the list prints its short name */
    mode: cihVisitModeShort(metadata[r.id ?? '']?.str_visit_mode ?? VISIT_MODE_CONCEPTS[r.mode ?? '']?.short ?? r.mode ?? ''),
    attach: session.attachments[`encounter:${r.id}`]
      ? String((Number((r as { attach?: string }).attach) || 0) + session.attachments[`encounter:${r.id}`]!)
      : (r as { attach?: string }).attach,
  })) as unknown as EncounterListRow[]
  const rows = draft ? [sourceProfile ? newFields : DRAFT_ENCOUNTER, ...listed] : listed
  const current = rows[cur] ?? rows[0]
  /* Attachment acts on the row the cursor is on */
  const target = current?.id && current.id !== 'draft' ? `encounter:${current.id}` : null
  useEffect(() => {
    update((s) => (s.attachTarget === target ? s : { ...s, attachTarget: target }))
  }, [target, update])
  useScreenReport({
    ...censusClosureOutcomes(patient.chart),...cihNarrative2014Outcomes(patient.chart),...cihWrongNoteOutcomes(),savedEncounters: session.saved.length,
    cihEncounterCreated: session.saved.some(row => !!row.date && !!row.hr && !!row.mn && !!row.code && !!row.mode && !!row.nbr && !!row.provider && !!row.reason && !!row.loc),
    cihEncounterCode: session.saved[0]?.code ?? '',
    cihEncounterMode: session.saved[0]?.mode ?? '',
    cihEncounterSlots: session.saved[0]?.nbr ? Number(session.saved[0].nbr) : null,
    attached: Object.entries(session.attachments).filter(([k]) => k.startsWith('encounter:')).reduce((n, [, v]) => n + v, 0),
  })
  /* Save (F2) commits the draft: it becomes an encounter with a number */
  const saveDraft = () => {
    if(isCihWrongNoteChart(patient.chart)||isCensusDeceased(patient.chart)||isPostCovidSource(patient.chart))for(const[id,status]of Object.entries(pendingApptStatus))saveCihEncounterMetadata(patient.chart,id,{...metadata[id],str_appt_status:status})
    setPendingApptStatus({})
    if (draft) {
      const id = nextEncounterId(patient.chart, session.saved)
      const committed = sourceProfile ? { ...newFields, id } : { ...DRAFT_ENCOUNTER, id, date: MOIS_TODAY, hr: '', mn: '', code: '', mode: '', nbr: '', reason: '', loc: '' }
      update((s) => ({
        ...s,
        saved: [committed, ...s.saved],
      }))
      if (sourceProfile) saveCihEncounterMetadata(patient.chart, id, { id_encounter: id, dtm_date: committed.date, num_time_slots: committed.nbr, str_visit_code: committed.code, str_visit_mode: committed.mode, str_service_location: committed.loc, str_appt_note: committed.reason, lkp_provider: committed.provider })
    }
    onDraft?.(false)
  }

  /* MOIS paints an encounter that has not happened yet on a red band — every
     row in both captures is a 2030 appointment and every one of them is red.
     A fixture says so outright; a row that arrived from a chart export is
     judged by its date. */
  const today = MOIS_TODAY
  const future = (r: EncounterListRow) =>
    (typeof r.alert === 'boolean' ? r.alert : (r.date ?? '') > today)

  const distribution = readRowList<EncounterDistRow>(current, 'distribution')
  const captions = ['Report', `Distribution (${distribution.length})`]

  return (
    <>
      <style>{`.cih-source-encounter-cancelled td{text-decoration:line-through}`}</style>
      <PBViewHeader title="Encounter" right={<ChartHeaderIdentity />} />
      <PBCommandRow
        commands={[
          { label: 'New Record', onClick: () => { setNewFields({ ...DRAFT_ENCOUNTER }); onDraft?.(true); setCur(0) } },
          { label: 'Delete Record' },
          /* enabled at rest, as the capture shows; the click still only means
             something while a draft row is open */
          { label: 'Save', onClick: saveDraft },
          { label: 'Undo', onClick: () => { onDraft?.(false); setCur(0) } },
          { label: 'Refresh' }, { label: 'Print' }, { label: 'Attachment' },
        ]}
      />
      {/* the four captions are painted at 13 / 183 / 322 / 493 across the work
          area, and this window has no Active ENC# block after them */}
      <ChartIdentityStrip widths={{ first: 170, middle: 139, last: 171 }} noEncounter />

      {/* The search band: six unlabelled boxes on the window's grey, ruled off
          top and bottom. They are painted where the capture puts them — 125 /
          231 / 325 / 470 / 553 from the work area's left edge — and nothing in
          the capture says what any of them searches, so none of them carries a
          caption. The sixth finishes flush with the window's right edge in
          both captures although the two windows differ in width, so it is
          anchored there rather than painted at an offset. */}
      <div
        className="pb-row"
        style={{
          padding: '2px 0',
          background: 'var(--pb-band)',
          borderTop: '1px solid #656565',
          borderBottom: '1px solid #656565',
          gap: 0,
          flex: 'none',
        }}
      >
        <PBInput w={39} style={{ marginLeft: 125, flex: 'none' }} />
        <PBInput w={93} style={{ marginLeft: 67, flex: 'none' }} />
        <PBInput w={144} style={{ marginLeft: 1, flex: 'none' }} />
        <PBInput w={65} style={{ marginLeft: 1, flex: 'none' }} />
        <PBInput w={49} style={{ marginLeft: 18, flex: 'none' }} />
        <PBInput w={93} style={{ marginLeft: 'auto', flex: 'none' }} />
      </div>

      <div className="pb-row" style={{ padding: '4px 0 5px 24px', gap: 25, flex: 'none' }}>
        <PBCheckbox
          label="Hide Future Appointment Series"
          checked={hideSeries}
          onChange={setHideSeries}
        />
        <PBCheckbox
          label="Hide Future Appointments All"
          checked={hideFuture}
          onChange={setHideFuture}
        />
      </div>

      {/* the grid runs the full width; live TRAINING comparison gives a 240px list */}
      <div
        style={{ height: 240, display: 'flex', flex: 'none', position: 'relative' }}
        onContextMenu={isCihFallsSource(patient.chart) ? event => {
          const tr = (event.target as HTMLElement).closest('tbody tr')
          const index = tr?.parentElement ? Array.from(tr.parentElement.children).indexOf(tr) : -1
          const clicked = rows[index]
          if (!clicked?.id || clicked.id === 'draft') return
          setCur(index); setFallsContextId(clicked.id); setFallsContextAt(contextPoint(event))
        } : undefined}
        onKeyDown={(event) => {
          if (!event.ctrlKey || event.altKey || event.shiftKey || event.metaKey
            || event.key.toLowerCase() !== 'z' || !current || current.id === 'draft') return
          event.preventDefault()
          event.stopPropagation()
          onOpen?.(current)
        }}
      >
        <PBDataWindow
          rows={rows}
          current={cur}
          onCurrentChange={setCur}
          onActivate={(r) => { if (r.id !== 'draft') onOpen?.(r) }}
          rowClassName={r=>(isCihWrongNoteChart(patient.chart)||isCensusDeceased(patient.chart)||isPostCovidSource(patient.chart))&&metadata[r.id??'']?.str_appt_status==='C'?'cih-source-encounter-cancelled':undefined}
          rowStatus={(r) => (future(r) ? 'alert' : 'normal')}
          rowTutorialId={(r) => `host.mois.row.encounter-${r.id}`}
          columns={encounterColumns.filter(column=>!historical2014||!['mode','loc'].includes(column.key)).map(originalColumn => {
            const column=historical2014?{...originalColumn,header:({provider:'Doctor',reason:'Note',issue:'Diag 1',services:'Fee 1'} as Record<string,string>)[originalColumn.key]??originalColumn.header}:originalColumn
            if(column.key==='as'&&(isCihWrongNoteChart(patient.chart)||isCensusDeceased(patient.chart)||isPostCovidSource(patient.chart)))return {...column,render:(row:EncounterListRow)=><PBDropDownDataWindow columns={[{key:'code',header:'Code',width:40},{key:'description',header:'Description',width:160}]} rows={apptStatusCodes} value={row.as??''} onSelect={entry=>setPendingApptStatus(previous=>({...previous,[row.id??'']:entry.code}))} w="100%" listW={200} tutorialId={`host.mois.field.cih-source-encounter-as-${row.id}`}/> }
            if (sourceProfile && ['date','hr','mn','code','mode','nbr','provider','reason','loc'].includes(column.key)) return { ...column, render: (row: EncounterListRow) => {
              if (row.id !== 'draft') return String(row[column.key as keyof EncounterListRow] ?? '')
              const value = String(newFields[column.key as keyof EncounterListRow] ?? '')
              const set = (next: string) => setNewFields(previous => ({ ...previous, [column.key]: next }))
              const anchor = `host.mois.field.cih-encounter-new-${column.key}`
              if (column.key === 'code') return <PBDropDownDataWindow columns={[{ key: 'code', header: 'Code', width: 45 }, { key: 'description', header: 'Description', width: 230 }]} rows={[...visitCodeRows, ...(isPnrSource(patient.chart)?[{code:'PV',description:'PV — captured Prenatal Registry code',mode:'',slots:''}]:[]), ...(cihProgrammeProfile(patient.chart)?.kind==='ngc'?[{code:'V',description:'Virtual — source Northern Gender Clinic',mode:'',slots:''}]:[]), ...(cihProgrammeProfile(patient.chart)?.kind==='icy-hazelton'?[{code:'O',description:'Outreach',mode:'',slots:''}]:[]), { code:'R', description:'Routine', mode:'', slots:'' }, { code:'SA', description:'Short Assessment', mode:'', slots:'' }]} value={value} onSelect={entry => set(entry.code)} w="100%" listW={330} tutorialId={anchor} />
              if (column.key === 'mode') return <PBSelect options={['','DE','TL','OC','CP','OCH','TM',...(colon251ComplementKind(patient.chart)==='postcall'?['V']:[]),...(cihProgrammeProfile(patient.chart)?.kind.startsWith('icy')?[...CIH_PROGRAMME_THIRD_PARTY_MODES,...CIH_PROGRAMME_CLIENT_INCLUDED_MODES]:cihProgrammeProfile(patient.chart)?.kind==='ngc'?['DIRECT ENCOUNTER WITH THIRD PARTY']:[])]} value={value} onChange={event => set(event.target.value)} w="100%" data-tutorial-id={anchor} />
              return <PBInput value={value} onChange={event => set(column.key==='reason'?cihCcmVisitReason(patient.chart,event.target.value):event.target.value)} onBlur={()=>{if(column.key!=='reason')return;if(isCollateralSource(patient.chart)&&value==='`COC'){set(COLLATERAL_SOURCE_REASON);return}const oatSnippet=isOatSource(patient.chart)?OAT_SNIPPETS[value as keyof typeof OAT_SNIPPETS]:undefined;if(oatSnippet!==undefined){set(oatSnippet);return}if((cihRcdSource.get()[patient.chart]?.role==='coordinator'||isCihStiSource(patient.chart))&&value==='`RCD20')set('RCD SERVICE EPISODE');else if(isCihStiSource(patient.chart)&&value==='`SRH')set('SEXUAL REPRODUCTIVE HEALTH')}} onKeyDown={event=>{if(event.key!=='Enter'||column.key!=='reason')return;const v=event.currentTarget.value;if(root40CcmKind(patient.chart)&&v in ROOT40_OLD_SNIPPETS){event.preventDefault();set(ROOT40_OLD_SNIPPETS[v as keyof typeof ROOT40_OLD_SNIPPETS]);return}if(isCollateralSource(patient.chart)&&v==='`COC'){event.preventDefault();set(COLLATERAL_SOURCE_REASON);return}const programmeSnippet=cihProgrammeSnippet(patient.chart,v);const oatSnippet=isOatSource(patient.chart)?OAT_SNIPPETS[v as keyof typeof OAT_SNIPPETS]:undefined;if(oatSnippet!==undefined){event.preventDefault();set(oatSnippet)}else if(programmeSnippet!==undefined){event.preventDefault();set(programmeSnippet)}else if((cihRcdSource.get()[patient.chart]?.role==='coordinator'||isCihStiSource(patient.chart))&&v==='`RCD20'){event.preventDefault();set('RCD SERVICE EPISODE')}else if(isCihStiSource(patient.chart)&&v==='`SRH'){event.preventDefault();set('SEXUAL REPRODUCTIVE HEALTH')}}} w="100%" data-tutorial-id={anchor} />
            } }
            return column.key === 'attach' ? { ...column, render: (row: EncounterListRow) => <span data-tutorial-id={`host.mois.row.cih-encounter-attachments-${row.id}`} onDoubleClick={event => { event.stopPropagation(); instrumentation?.report('activateRow', { row: `cih-encounter-attachments-${row.id}` }); update(values => ({ ...values, attachTarget: `encounter:${row.id}` })); openWindow('add-attachment', { target: `encounter:${row.id}` }) }} style={{ display:'block', cursor:'pointer' }}>{row.attach ?? '-'}</span> } : column
          })}
        />
        {fallsContextAt && <RowContextMenu at={fallsContextAt} items={[{ label: 'Create Task', onSelect: () => openWindow('create-task', { chart: patient.chart, patient: `${patient.last}, ${patient.first}`, linkedTo: `Encounter ${fallsContextId}` }) }]} onClose={() => setFallsContextAt(null)} reportDialog="record-option-list" />}
      </div>

      {/* The lower pane belongs to the current encounter, so it is remounted
          as the row moves — the way MOIS re-retrieves it. */}
      <div style={{ flex: '1 1 auto', minHeight: 0, display: 'flex', padding: '4px 3px 3px' }}>
        <PBTabs
          key={cur}
          tabs={captions}
          active={tab === 'Report' ? 'Report' : captions[1]}
          onChange={(next) => setTab(next.startsWith('Distribution') ? 'Distribution' : 'Report')}
          compact
          face
        >
          {tab === 'Report' && <EncounterReportPage key={current?.id} row={current} />}
          {tab === 'Distribution' && <EncounterDistributionPage rows={distribution} />}
        </PBTabs>
      </div>
    </>
  )
}

/**
 * A list the lower pane draws for the current encounter. Neither list is in
 * the field audit — both are read-only roll-ups — so the row carries them
 * only when a chart export has them to give.
 */
function readRowList<T>(row: EncounterListRow | undefined, key: 'report' | 'distribution'): T[] {
  if (!row || !(key in row)) return []
  return (row as { report?: T[]; distribution?: T[] })[key] ?? []
}

/* --- Encounter ▸ Report ---------------------------------------------------
   The times the visit was worked through, then the encounter's own record
   list: the Date / Description / Detail / Hyperlink grid MOIS uses wherever
   it rolls a chart up, under its Expand All / Collapse All pair.           */
/* The bands are the Encounter Summary tab's (Drive Mois 2026-09-20
   11.43.56 is this pane: ENCOUNTER NOTES [2] open, MEASURES [1] and WEB
   FORMS [2] shut, DOCUMENTS [2] open), drawn with that tab's band and row
   colours. A note row reads `Appt w/:<provider>`, then `Note:` and the note
   in Courier. INFERRED: a chart export's legacy encounter forms
   (form_header) keep an ENCOUNTER FORMS band after the four, since no
   capture shows an encounter that has one. */
function EncounterReportPage({ row }: { row?: EncounterListRow }) {
  const data = useChartExport()
  const record = row ? data?.encounter.find((r) => r.id_encounter === row.id) : undefined
  const documents = row ? (data?.document ?? []).filter((r) => r.id_encounter === row.id) : []
  const documentRow = (section: string, r: (typeof documents)[number]): EncounterReportRow => ({
    section,
    date: date(r.dtm_date ?? r.stp_date_create),
    description: `${r.str_doc_type ?? ''}${r.str_author ? ` [ ${r.str_author} ]` : ''}`,
    detail: r.str_note ?? '',
  })
  const rows: EncounterReportRow[] = row ? [
    ...(data?.encounter_note ?? []).filter(r => r.id_encounter === row.id).map((r): EncounterReportRow => ({
      section: 'ENCOUNTER NOTES',
      date: date(r.dtm_note_create),
      description: `Appt w/:${row.provider}`,
      note: (r.str_note ?? '').replace(/\r\n?/g, '\n'),
      detail: '',
    })),
    ...(data?.measure ?? []).filter(r => r.id_encounter === row.id).map(r => ({ section: 'MEASURES', date: date(r.dtm_collect_date), description: r.str_description ?? '', detail: [r.str_value, r.str_units].filter(Boolean).join(' ') })),
    ...documents.filter((r) => r.str_source === 'tdt_webform_definition' || r.str_doc_type === 'WEBFORM').map((r) => documentRow('WEB FORMS', r)),
    ...documents.map((r) => documentRow('DOCUMENTS', r)),
    ...(data?.form_header ?? []).filter(r => r.id_encounter === row.id).map(r => ({ section: 'ENCOUNTER FORMS', date: date(r.dtm_created), description: r.str_form_window ?? '', detail: '' })),
  ] : []
  const [collapsed, setCollapsed] = useState<Set<string>>(() => new Set(ENCOUNTER_SUMMARY_SHUT))
  /* nothing is current until a row is clicked (11.43.56 paints no salmon row) */
  const [cur, setCur] = useState(-1)
  const banded = rows.some((r) => r.section)

  return (
    <>
      {/* Arrived / In-Room / Seen / Discharge, each a date box and a time box
          — the same pair the Order window books an appointment with. The
          capture leaves all eight empty. They are the encounter's Times —
          tdt_encounter.dtm_<stamp> and num_<stamp>_hr / _min, as the
          Encounter Detail Window's Times column maps them (the Data
          Dictionary workbook's Matrix rows 393–400) — so a chart export
          fills them from the current row. */}
      <div
        className="pb-row"
        style={{
          padding: '4px 0 4px 6px',
          gap: 0,
          borderTop: '1px solid #646464',
          borderBottom: '1px solid #646464',
          flex: 'none',
        }}
      >
        <EncounterTime label="Arrived:" labelW={56} at={encounterStamp(record, 'arrived')} />
        <EncounterTime label="In-Room:" labelW={81} at={encounterStamp(record, 'inroom')} />
        <EncounterTime label="Seen:" labelW={78} at={encounterStamp(record, 'seen')} />
        <EncounterTime label="Discharge:" labelW={82} at={encounterStamp(record, 'discharge')} />
      </div>

      <div className="pb-row" style={{ padding: '3px 0 3px 8px', gap: 22, flex: 'none' }}>
        <button className="pb-link" onClick={() => setCollapsed(new Set())}>Expand All</button>
        <button
          className="pb-link"
          onClick={() => setCollapsed(new Set(rows.map((r) => r.section ?? '')))}
        >
          Collapse All
        </button>
      </div>

      <div className="pb-encounter-summary" style={{ flex: '1 1 auto', minHeight: 0, display: 'flex' }}>
        <style>{ENCOUNTER_SUMMARY_CSS}</style>
        <PBDataWindow
          head="grey"
          /* the captions sit 8px into their columns, which is what puts them
             at 492 / 563 / 910 / 1165 in the capture */
          style={{ ['--pb-dw-pad-x' as string]: '8px' }}
          gutter={false}
          rules={false}
          rows={rows}
          current={cur}
          onCurrentChange={setCur}
          groupBy={banded ? (r) => r.section ?? '' : undefined}
          groupLabel={(band, inBand) => `${band}${BAND_GAP}[${inBand.length}]`}
          groupAccent={() => SUMMARY_BAND_ACCENT}
          collapsed={collapsed}
          onCollapsedChange={setCollapsed}
          wrap
          rowFill={(r, i) => (r.section === 'ENCOUNTER NOTES' || i % 2 === 1 ? SUMMARY_ROW_ALT : '#fff')}
          rowClassName={(r) => (r.section === 'ENCOUNTER NOTES' ? 'pb-encounter-summary__multi' : undefined)}
          columns={[
            { key: 'date', header: 'Date', width: 70 },
            {
              key: 'description', header: 'Description', width: 348,
              render: (r) => (r.note === undefined ? r.description : (
                <>{r.description}<div className="pb-encounter-summary__note">{`Note:\n${r.note}`}</div></>
              )),
            },
            { key: 'detail', header: 'Detail', width: 255 },
            /* the caption is left in the column, the glyph centred in it —
               the width is Patient Summary's, since the capture's window
               clips this column rather than finishing it */
            /* the two glyphs every row carries (11.43.56); what they open
               from this pane is not captured, so the first is inert here */
            {
              key: 'link', header: 'Hyperlink', width: 109, headAlign: 'left',
              render: () => (
                <span className="pb-encounter-summary__glyphs">
                  <button type="button" className="pb-link pb-link--mois" aria-label="Go to record" title="Go to record" disabled />
                  <SummaryCheckGlyph />
                </span>
              ),
            },
            { key: '_pad', header: '' },
          ]}
          /* an encounter with nothing on it shows the grid's bare white body,
             not a message (encounter-current-screen.png) */
          empty=""
        />
      </div>
    </>
  )
}

/**
 * `Arrived: [date] [time]` — the label right-aligned in its own run, which is
 * what parks the four pairs of boxes at 65 / 265 / 462 / 663 across the pane.
 */
function EncounterTime({ label, labelW, at }: { label: string; labelW: number; at: { date: string; time: string } }) {
  return (
    <>
      <span style={{ width: labelW, textAlign: 'right', paddingRight: 8, flex: 'none' }}>{label}</span>
      <PBInput w={68} style={{ flex: 'none' }} defaultValue={at.date} />
      <PBInput w={48} align="center" defaultValue={at.time || ':'} style={{ marginLeft: 3, flex: 'none' }} />
    </>
  )
}

/* --- Encounter ▸ Distribution ---------------------------------------------
   Never captured with anything in it — the tab reads `Distribution (0)` in
   both shots — so the columns are the Order window's distribution list,
   which is the same widget in the same chart.                              */
function EncounterDistributionPage({ rows }: { rows: EncounterDistRow[] }) {
  return (
    <div style={{ flex: '1 1 auto', minHeight: 0, display: 'flex' }}>
      <PBDataWindow
        head="grey"
        gutter={false}
        zebra={false}
        rows={rows}
        columns={[
          { key: 'method', header: 'Method', width: 130, align: 'center' },
          { key: 'type', header: 'Recipient Type', width: 160, align: 'center' },
          { key: 'name', header: 'Name', width: 190, align: 'center' },
          { key: 'location', header: 'Location', align: 'center' },
          { key: 'status', header: 'Status', width: 130, align: 'center' },
        ]}
        empty="This encounter has not been distributed."
      />
    </div>
  )
}
