import {covid2020SavedHeaderCodes} from '../data/cih-covid2020-captured-panel-catalog'
import {covid704,covid704Outcomes,captureCovid704Baseline,commitCovid704} from '../data/cih-covid704-template'
import {recovery563DraftReviews,recovery563PendingComplete} from '../data/cih-downtime563-recovery'
import {CihHistoricalHccPage1} from './CihHistoricalHccPage1'
import {HCC_HISTORICAL_CHART,HCC_HISTORICAL_PRESET,HCC_HISTORICAL_SELECTOR_ROWS} from '../data/cih-hcc-historical-contract'
import {FAMILY2020_PROVIDER} from '../data/cih-covid2020-family-contract'
import {isOlderCovid,requestOlderCovidConsult} from '../data/cih-covid2020-older-source'
import {covid2020TitleRecords,covid2020FiledForms,createCovid2020Title,COVID2020_TITLE} from '../data/cih-covid2020-nursing-source'
import {isFamily2020} from '../data/cih-covid2020-family-source'
import {CihCovid2020NursingForm} from './CihCovid2020NursingForm'
import {isNhvsuc132,beginNhvsuc132Referral,nhvsuc132F4} from '../data/cih-nhvsuc132-source'
import {isNhvc119,nhvc119Kind,beginNhvc119Referral} from '../data/cih-nhvc119-source'
import {publishPostpartumDocBuilder,isPostpartumCssrs} from '../data/cih-postpartum-documentation'
import {isProgramme251,programme251} from '../data/cih-programme251-source'
import {VAL251_LSW_FIXTURE} from '../data/cih-programme251-valemount-service-contract'
import {beginCheat265Referral,isCheat265Referral} from '../data/cih-cheatsites265-referral-source'
import {isMhsu266,beginMhsu266Referral,mhsu266DiagnosisCommit,validMhsu266Encounter} from '../data/cih-mhsu266-source'
import {CihPhaseIIConditionLookup} from './CihPhaseIIConditionLookup'
import {LEADERSHIP_GROUP_SECOND_AUTHOR} from '../data/cih-leadership-group-contract'
import {isCurrentMarCreation, validCurrentMarCreationEntry} from '../data/cih-current-mar-creation'
import { useCihMarSavedRecords } from '../data/cihMarSaved'
import {isPath251} from '../data/cih-programme251-path-source'
import {programme251VisitReason} from '../data/cih-programme251-source-snippets'
import {isMaternity257,maternity257Directory} from '../data/cih-maternity257-source'
import {isTb2017SideEffects,tb2017SideEffectEditable,tb2017SideEffectOutcomes} from '../data/cih-tb2017-side-effects'
import {billing252,isBilling252,billing252SavedFields,billing252Claim,billing252F4Template} from '../data/cih-billing252-source'
import {useUnsentClaims} from '../data/billingStore'
import {root40CcmComplementOutcomes} from '../data/cih-root40-ccm-complements'
import {CihRoot40SymptomTemplate} from './CihRoot40SymptomTemplate'
import {root40CcmKind,root40CcmOutcomes,root40HandoffDirectory,root40GivenClipboard,root40GivenF4} from '../data/cih-root40-handoff-source'
import {root40AdditionalOutcomes} from '../data/cih-root40-handoff-outcomes'
import {HISTORICAL_JO_CHART,HISTORICAL_JO_CASE} from '../data/cih-historical-jo-contract'
import {isNhvcSopSource,beginNhvcSopReferral,nhvcSopF4Template,nhvcSopFormOutcomes,nhvcSopOutcomes} from '../data/cih-nhvc-sop-source'
import {isTeladoc256} from '../data/cih-teladoc256-source'
import {beginBilling252Referral} from '../data/cih-billing252-source'
import {isSourceBehaviour,sourceBehaviour,sourceMandatoryMissing} from '../data/cih-source-behaviour'
import {SourceMissingRequiredPrompt} from './CihSourceBehaviour'
import {cihRows,useCihRows} from './cih-demographics-session'
import {wellnessF4Template} from '../data/cih-wellness-f4'
import {isCiiOoj} from '../data/cih-cii-ooj-source'
import {CihCiiOojAdminHandoff} from './CihCiiOojSource'
import {CihPostCovidGad7,type PostCovidGadAnswers} from './CihPostCovidGad7'
import {cihMeasureCodesFor} from './CihMeasureCodeLookup'
import {isPostCovidSource} from '../data/cih-postcovid-source'
import {phaseIIClipboard,phaseIICarePlanClipboard,phaseIICopyOutcomes} from '../data/cih-phaseii-clipboard'
import {nhvcAssessmentMeasuresOutcomes} from '../data/cih-nhvc-assessment-measures'
import {phaseIIGroupOutcomes,isPhaseIIGroupProfile} from '../data/cih-phaseii-groups'
import {tbRecommendationEnabled} from '../data/cih-tb-recommendation-followups'
import {mhsu2017FeeRows,mhsu2017FeeSelectable,mhsu2017FeeCommit,mhsu2017FeeSnapshot} from '../data/cih-mhsu-2017-fees'
import {mhsu2017EncounterSnapshot} from '../data/cih-mhsu-2017-captured-encounter'
import {isCihMhsu2017} from '../data/cih-mhsu-2017-source'
import {mhkScheduling,isMhkScheduling,mhkSchedulingSnapshot,commitMhkVisitReason} from '../data/cih-mhk-scheduling'
import {oatProvidedMeasureOutcomes} from '../data/cih-oat-provided-measures'
import {oatCompositionOutcomes} from '../data/cih-oat-compositions'
import { SNIPPET182_CHART, snippet182 } from '../data/cih-snippet182-source'
import {CihCcmInterviewFormSource} from './CihCcmInterviewFormSource'
import {cihCcmInterviewForms,cihCcmInterviewSnapshot,CIH_CCM_INTERVIEW_TITLE,createCihCcmInterviewForm} from '../data/cih-ccm-interview-form-source'
import {providedCowsTotal} from '../data/cih-oat-cows'
import {cihProgrammeSnippet,cihProgrammeProfile} from '../data/cih-programme-source'
import {isHarbourCoding,harbourCodingSavedFields} from '../data/cih-harbour-coding-source'
import {isHarbourWcb,isHarbourWcbForm,harbourWcbEmptyForm,harbourWcbFormRows,createHarbourWcbForm} from '../data/cih-harbour-wcb-source'
import {isHarbourClinical,commitHarbourClinicalMeasures} from '../data/cih-harbour-clinical-source'
import {CIH_TB_MEASURE_CODES,cihTbMeasureCommits,commitTbMeasures,tbMeasureOutcomes} from '../data/cih-tb-captured-measures'
import {CihMeasureCodeLookup} from './CihMeasureCodeLookup'
import {useWorkspaceStore} from '../data/workspaceStore'
import {cihCovidMeasureOutcomes} from '../data/cih-covid-measures'
import {cihCcmOutcomes,isCihCcmSource} from '../data/cih-ccm-source'
import {isCihHim} from '../data/cih-him-rcd'
import {useMedRows} from './medication-model'
import {useCihSourceDynamicForms} from '../data/cih-dynamic-form-session'
import {useCihStiCovidSource,cihStiCovidNextField,cihStiCovidOutcomes,isCovid2020SourceProfile} from '../data/cih-sti-covid-source'
import {CihMhsuErSource} from './CihMhsuErSource';
import {cihMseErRecords,CIH_MSE_ER_TITLE,createCihMseEr,mseErSnapshot} from '../data/cih-mhsu-er-source';
import {useCihAdditionalSourceFollowups,cihAdditionalSourceSnapshot,cihMhsuNextField} from '../data/cih-additional-source-followups';
import {cihCoreSubstanceCatalogRow} from './CihCoreSubstanceHistory'
import {CIH_CORE_SUBSTANCE_TITLE,useCihCoreSubstanceForms} from '../data/cih-core-substance-form'
import {coreDatasetKind} from '../data/cih-core-datasets'
import {cihCoreMeasurementOutcomes} from '../data/cih-core-datasets'
import {CihDocumentationRoleBand} from './CihDocumentationCensus'
import {censusStudent,censusActorName,CENSUS_STUDENT,CENSUS_PRECEPTOR,CENSUS_DATE,cihDocumentationCensus,commitCensusStudentNote,censusStudentOutcomes} from '../data/cih-documentation-census'
import {cihInjectionNoteSnapshot} from '../data/cih-injection-source'
import {cihBpmhNoteSnapshot} from '../data/cih-bpmh-source'
import {useCihNarrative2014,canEditNarrative2014,cihNarrative2014Outcomes} from '../data/cihNarrative2014'
import {RowContextMenu,contextPoint,type ContextMenuAt} from './RowContextMenu'
import {useCihWrongNotes,cihWrongNoteOutcomes,isCihWrongNoteChart,copyCihWrongNoteText} from '../data/cihWrongNotes'
import {cihMeasuresSourceSnapshot} from '../data/cih-measures-source'
import {nextEntryId} from '../data/measureEntry'
import {saveLocalMeasureRecord,localMeasureRecord} from '../data/cih-moved-measures'
import {cihFallsEncounterOutcomes} from '../data/cih-falls-services'
import {nhvcViolenceDraftSource,publishNhvcViolenceBuilder,nhvcViolenceDraftOutcomes} from '../data/cih-nhvc-violence-draft'
import {hccLocalSubmit,ownHccLocalSubmit,commitHccLocalSubmit} from '../data/cih-hcc-local-submit'
import {useCihSourceBuilderSession,cihSourceBuilderPreset,cihSourceBuilderForms,cihSourceBuilderSnapshot,cihSourceBuilderOutcomes} from '../data/cih-source-builder-session'
import {isMeasures70457124} from '../data/cih-measures-70457124-source'
import {sourceMeasurePanel} from '../data/cih-measures-70457124-contract'
import {sourceMoca247} from '../data/cih-source-moca247'
import {measureReportRecord} from '../data/cih-moved-measures'
import {CihSourceMeasurePanel247} from './CihSourceMeasurePanel247'
import {cihSourceMeasureSlots,cihSourceMeasureOutcomes} from '../data/cih-source-measure-panels'
import {useCihSdfSession} from '../data/cih-sdf-session'
import { inDeletionPractice, removePracticeForm } from '../data/encounterDeletion'
import { cihMergedForms } from '../data/cihMergedForms'
import {isPhaseI175Measures} from '../data/cih-phasei175-measures'
import {isPhaseI175Note,phaseI175MayEditNote,phaseI175Placeholder} from '../data/cih-phasei175-notes'
import {PHASEI175_MH_TEMPLATE} from '../data/cih-phasei175-note-contract'
import {CihFocusAreasPrompt,cihHasFocusAreas} from './CihFocusAreasPrompt'
import { useEffect, useMemo, useRef, useState, type ReactNode } from 'react'
import { cihSnippetExpansion } from '../data/cih-snippets'
import { useCihEncounterReasons } from '../data/cih-encounter-corrections'
import { CIH_VISIT_MODE_NAMES, elapsedEncounterMinutes, saveCihEncounterMetadata, useCihEncounterMetadata, withEncounterTime } from '../data/cihEncounterMetadata'
import { useChartRecords } from '../data/chart-records'
import type { MoisRecord } from '../data/charts'
import { date, encounterStamp } from '../data/charts/relations'
import {
  ENCOUNTER_SUMMARY_SHUT, selectFormRows,
  type EncounterFormRow, type FormListRow
} from '../data/encounterForms'
import { SUMMARY_SELECTED_ROW } from '../data/summary'
import {
  apptStatusCodes, providerSearchRows,
  serviceLocations,
  type ProviderSearchRow
} from '../data/encounterPickers'
import { measureCalculators, type MeasureTemplate } from '../data/measures'
import { NEW_WCB_FORM, wcbFormFromExport, withDefaultClaim, type WcbFormState } from '../data/wcbForm'
import { stageStamp } from '../data/clock'
import { VISIT_MODE_CONCEPTS } from '../data/clinicManagement'
import { MOIS_TODAY } from '../data/patients'
import { usePatient } from '../data/patient-context'
import { DESKTOP_USER, useEncounterSession, type SessionNote } from '../host/encounterArea'
import { openFrameNode } from '../host/frame-nav'
import { useScreenReport } from '../host/screen-state'
import type { HostShellProps } from '../host/types'
import {
  IconIdCard,
  PBBand, PBButton, PBCaption, PBCheckbox, PBDataWindow, PBDropDownDataWindow,
  PBInput, PBInstrumentationProvider, PBLookup, PBMenuBar,
  PBSelect, PBTabs, PBTextArea, PBWindow,
  pbSlug, usePBInstrumentation, type PBMenuBarEntry, type PBMenuItem,
} from '../pb'
import { AddAttachmentDialog } from './AddAttachmentDialog'
import { useOpenWindow } from './areaWindowRegistry'
import { startLetter } from './LetterFlow'
import { BloodPressureFormWindow } from './BloodPressureFormWindow'
import { Phq9FormWindow } from './Phq9FormWindow'
import { ServiceCodeLookupDialog, UniversalSearchDialog } from './CodeLookupDialogs'
import { EncounterBanner, MspAppointmentTimes, NewNoteConfirmation, encounterTitle } from './EncounterChrome'
import {
  MeasureCalculatorDialog, MeasureCalculatorsDialog, MeasureTemplateGridDialog,
  MeasureTemplateSelectionDialog, MeasurementDetailDialog, defaultMeasureTemplate,
  type MeasurementRow,
} from './MeasureDialogs'
import { PrintEncounterNoteDialog } from './PrintEncounterNoteDialog'
import { PrintNoteForPatientDialog } from './PrintNoteForPatientDialog'
import { CihNativeServicesPage } from './CihNativeServicesPage'
import { WcbFormWindow } from './WcbFormWindow'
import { ModalLayer } from './dialogKit'
import { useColumnFilters } from './listKit'
import { GRID_BOX, LookupBand, PickButtons, PickListWindow, SearchForRow } from './lookupKit'
import { usePrivateNoteBand, usePrivateNoteMask } from './PrivateNoteWindows'

/* ============================================================================
   The Encounter Detail Window (Ctrl+Z on an encounter, art. 301931).

   Its menu bar is the window's own, not the frame's, and is transcribed from
   the manual's captures of each menu:
     Save       — a command on the bar, F2 (301931 "Encounter Detail Toolbar")
     Chart Views — every chart folder with its hot key (`45a6e1c0…`)
     Action     — `fffcd6fe…` (the newer build: "Create Lab Requisition Order")
     Print      — one item, Selected Text (303092 `a4f8fc82…`); older builds
                  caption the whole menu "Print Selected Text"
     Utilities  — `84aeeadb…`: Health Maintenance, Spelling…, Create MSP Bill,
                  Calculators … (only on the Measurements tab), Paste Patient
                  Text, Flow Sheet Review
     Close      — a command on the bar, Esc
   The bar's anchors are namespaced `host.mois.encounter.menu.*` so a lesson
   can ring this window's Print rather than the frame's.

   The title, banner, MSP Appointment Time(s) strip, header form and tabs are
   checked against user captures 2026-09-25 #21, #22 and #33 (v02.31.23),
   three encounters of one chart: `[alias: …] NAME nn YEAR OLD s  chart no.:
   … -  encounter no.: …`; the banner and strip in screens/EncounterChrome;
   Date / time / Slots, Provider and Visit Code as greyed read-only boxes
   (Visit Code a plain box, not a drop-down), Ser. Loc. and Appt Status
   drop-downs, Visit Reason and Attending "…" editable; the Times column
   (Arrived / In-Room / Seen / Discharge, Duration of Care (minutes)); Health
   Issues · Services · Nbr. of · General Note; and the six tabs Progress
   Note(s) · Measurements · Service(s) · Detail / Coding · Encounter Summary
   · Encounter Forms.
   ========================================================================= */

const TABS = ['Progress Note(s)', 'Measurements', 'Service(s)', 'Detail / Coding', 'Encounter Summary', 'Encounter Forms']

/* The six tabs are one fixed width, 124px each, whichever is selected — the
   strip runs 276–1020 in every v02.31.23 TRAINING capture of the window
   (encounter-detail-progress.png, encounter-detail-measurements.png,
   encounter-detail-coding.png); the selected one is the usual 2px proud
   plate either side. The kit's fixed tab is 96px and grows with its caption,
   which made the strip shift as the bold caption moved, so the strip asks
   for PBTabs' `tabWidth`. */
const TAB_WIDTH = 124
const SCOPE = 'pb-encounter-detail'

/** Chart Views, `45a6e1c0…`: caption, hot key, and the tree node it opens. */
const CHART_VIEWS: [string, string | undefined, string][] = [
  ['Summary', 'Alt+H', 'summary'], ['Demographics', 'Alt+1', 'demographic'], ['Encounters', 'Alt+2', 'encounters'],
  ['Measures', 'Alt+3', 'measures'], ['Imaging', 'Alt+4', 'imaging'], ['Consults', 'Alt+5', 'consults'],
  ['Procedures', 'Alt+6', 'procedures'], ['Interventions', undefined, 'interventions'], ['Family History', 'Alt+7', 'famhx'],
  ['Reaction Risks', 'Alt+A', 'reaction'], ['Long Term Meds', 'Alt+C', 'ltm'], ['Medication Administration', undefined, 'mar'],
  ['Prescriptions', 'Alt+S', 'rx'], ['Social History / Risks', 'Alt+O', 'socialhx'], ['Documents', 'Alt+K', 'documents'],
  ['Health Issues', 'Alt+P', 'conditions'], ['Orders', 'Alt+F', 'orders'], ['Facility Admission', undefined, 'admissions'],
  ['Notifications', undefined, 'notifications'], ['Alerts', undefined, 'alerts'],
]

/* A window class in the PowerBuilder sense: one instance per encounter, so
   several can be open at once and each carries its own record. */
export type EncounterRecord = {
  id: string
  date?: string
  hr?: string
  mn?: string
  reason?: string
  loc?: string
  code?: string
  provider?: string
}

/* The Times column: caption and the stem of its tdt_encounter columns —
   dtm_<stem> the date, num_<stem>_hr / num_<stem>_min the time (the Data
   Dictionary workbook's Matrix rows 393–400; data/charts/relations.ts
   `encounterStamp` formats them). */
const ENCOUNTER_TIMES: [string, string][] = [
  ['Arrived:', 'arrived'], ['In-Room:', 'inroom'], ['Seen:', 'seen'], ['Discharge:', 'discharge'],
]

/* The Appt Status drop-down (Drive Mois 2026-09-20 11.39.17, at 2.28×): a
   155px list whose grey header stops at Description — Code 36, Description
   101 — with the cream list face running on past it; the seven codes A I S
   D N R C (data/daybook APPOINTMENT_STATUSES) on the usual 19px pitch. The
   Detail / Coding tab's Appt Status drops the same list. */
const APPT_STATUS_COLUMNS = [
  { key: 'code', header: 'Code', width: 36 },
  { key: 'description', header: 'Description', width: 101 },
  { key: '_', header: '' },
]
const APPT_STATUS_LIST_W = 155

/** The note band's pending note: New Note, or the first note of an empty encounter. */
type Pending = { text: string; author: string; complete: boolean | null }

/* a blank New Note is stamped Created when it appears, before it is saved
   (#21/#22: "Created: 2026.09.25 10:41 JALIL, AHMAD" under an empty New
   Note *of 0) */
const stamp = () => `${stageStamp()}  ${DESKTOP_USER}`

/** a dialog the window has open over it; its id is what the tutorial snapshot reports */
type EncounterDialog =
  | { id: 'new-note-prompt' }
  | { id: 'cih-focus-areas' }
  | { id: 'print-note-for-patient'; text: string }
  /* the note band's Print Note (screens/PrintEncounterNoteDialog) */
  | { id: 'print-encounter-note' }
  | { id: 'add-attachment' }
  | null

export function EncounterWindow({ encounter, onClose, loadEncounterForms, encounterFormSlot }: {
  encounter?: EncounterRecord
  onClose: () => void
  encounterFormSlot?: HostShellProps['encounterFormSlot']
  loadEncounterForms?: () => Promise<FormListRow[]>
}) {
  const patient = usePatient()
  useWorkspaceStore() // Source task saves update the actual encounter reporter.
  useScreenReport({...root40CcmComplementOutcomes(patient.chart),...root40CcmOutcomes(patient.chart),...root40AdditionalOutcomes(patient.chart),...nhvcSopOutcomes(patient.chart),...oatCompositionOutcomes(patient.chart),...oatProvidedMeasureOutcomes(patient.chart),...nhvcAssessmentMeasuresOutcomes(patient.chart)})
  useCihStiCovidSource()
  useScreenReport(cihCcmOutcomes(patient.chart))
  phaseIIClipboard.use()
  useScreenReport({...cihStiCovidOutcomes(patient.chart),...phaseIICopyOutcomes(patient.chart)})
  useCihAdditionalSourceFollowups()
  const census=cihDocumentationCensus.use()
  const narrativeProfile=useCihNarrative2014(),historical2014=narrativeProfile?.chart===patient.chart
  const area = useEncounterSession()
  const [tab, setTab] = useState('Progress Note(s)')
  const enc: EncounterRecord = encounter ?? { id: patient.encounter ?? 'NO ENCOUNTER' }
  const exportedRecord = useChartRecords('encounter').find(r => r.id_encounter === enc.id)
  const administrations = useCihMarSavedRecords()[patient.chart] ?? []
  useScreenReport({
    cihAdministrationOnEncounter: administrations.some(event =>
      event.record?.id_chart === patient.chart && event.record.id_encounter === enc.id
      && (isCurrentMarCreation(patient.chart)
        ? validCurrentMarCreationEntry(patient.chart, event)
        : event.record.cih_source === '160269568' && event.status === 'ADMINISTERED')),
  })
  const metadata = useCihEncounterMetadata()[patient.chart]?.[enc.id]
  // A service, measurement or earlier edit may already have saved a header.
  // Count only successful header commits from this open encounter window.
  const [headerCommits, setHeaderCommits] = useState(0)
  const [encounterFields, setEncounterFields] = useState<MoisRecord>(() => ({ ...exportedRecord, ...metadata }))
  const [rawTimes, setRawTimes] = useState<Record<string, string>>(() => Object.fromEntries(ENCOUNTER_TIMES.map(([, stem]) => [stem, encounterStamp({ ...exportedRecord, ...metadata }, stem).time || ':'])))
  const record = { ...exportedRecord, ...encounterFields }
  const changeEncounter = (key: string, value: string) => setEncounterFields(previous => ({ ...previous, [key]: value }))
  const duration = elapsedEncounterMinutes(record)
  const [savedReasons,setSavedReasons]=useCihEncounterReasons(patient.chart)
  const [visitReason,setVisitReason]=useState(savedReasons[enc.id]??enc.reason??'')
  const [sourceMissing,setSourceMissing]=useState<string[]>([])
  const [snippetExpanded,setSnippetExpanded]=useState(false)
  const time = enc.hr && enc.mn ? `${enc.hr} : ${enc.mn}` : ''

  /* the four coded-link rows and the attending provider, each of which is
     filled either by typing or by the picker its "…" opens */
  const [issues, setIssues] = useState([1, 2, 3, 4].map(i => record?.[`str_diag_code_${i}`] ?? ''))
  const [services, setServices] = useState([1, 2, 3, 4].map(i => record?.[`str_fee_code_${i}`] ?? ''))
  useCihRows(patient.chart,'service_event',useChartRecords('service_event'))
  const covidHeader=isCovid2020SourceProfile(patient.chart)
  const covidHeaderCodes=covid2020SavedHeaderCodes(patient.chart,enc.id,cihRows(patient.chart,'service_event',[],true))
  const billingClaims=useUnsentClaims([patient])
  const billingSource=isBilling252(patient.chart)
  const billingState=billing252.use()
  const createSourceBill=()=>{const claim=billing252Claim(patient,enc.id,billingClaims.rows);if(claim)billingClaims.add([claim])}
  const [attending, setAttending] = useState(record?.str_attending ?? '')
  const [picking, setPicking] = useState<
    { kind: 'issue' | 'service'; row: number } | { kind: 'attending' } | null
  >(null)

  /* ---- the progress notes -------------------------------------------------
     The chart's own notes until the window first changes one; after that the
     session's copy, so a saved note survives the window being closed. */
  const exported = useChartRecords('encounter_note')
  const exportedNotes = useMemo<SessionNote[]>(() => exported
    .filter((r) => r.id_encounter === enc.id)
    .sort((a, b) => String(a.dtm_note_create ?? a.stp_date_create ?? '').localeCompare(String(b.dtm_note_create ?? b.stp_date_create ?? '')))
    .map((r, i) => ({
      key: r.id_encounter_note ?? `x${i}`,
      /* Author is tdt_encounter_note.id_author (MATRIX-R0420); the export
         names it in str_author, or — on a note written through the web
         forms API, which sets only the ids — in the computed cmp_author */
      author: r.str_author || r.cmp_author || '',
      text: r.str_note ?? '',
      complete: r.str_complete === 'Y',
      createdBy: r.stp_user_create || r.cmp_creator || '',
      created: [r.stp_date_create?.replace(/\//g, '.'), r.stp_user_create].filter(Boolean).join('  '),
      modified: [r.stp_date_modify?.replace(/\//g, '.'), r.stp_user_modify].filter(Boolean).join('  '),
      exported: true,
      lockedByAuthor: r.str_lock_by_author === 'Y',
      isPrivate: r.isprivate === 'Y',
    })), [exported, enc.id])
  const storedNotes = area.session.notes[enc.id] ?? exportedNotes
  const [phaseI175DraftEdits,setPhaseI175DraftEdits]=useState<Record<string,SessionNote>>({})
  const notes=isPhaseI175Note(patient.chart)?storedNotes.map(note=>phaseI175DraftEdits[note.key]??note):storedNotes
  const setNotes = (next: SessionNote[]) => {area.update((s) => ({ ...s, notes: { ...s.notes, [enc.id]: next } }));if(isPhaseI175Note(patient.chart))setPhaseI175DraftEdits({})}
  const [noteIndex, setNoteIndex] = useState(() => Math.max(0, notes.length - 1))
  /* an encounter with no note opens on a blank one, the band reading New Note */
  const [pending, setPending] = useState<Pending | null>(() => (notes.length ? null : { text: '', author: '', complete: null }))
  const [pendingCreated, setPendingCreated] = useState(()=>censusStudent(patient.chart)?CENSUS_DATE+'  '+CENSUS_STUDENT:stamp())
  const noteBox = useRef<HTMLTextAreaElement | null>(null)

  const [dialog, setDialog] = useState<EncounterDialog>(null)

  const deletionTarget = area.session.deletionPractice?.encounter === enc.id
  const [deniedNote, setDeniedNote] = useState<string | null>(null)
  const [deleteError, setDeleteError] = useState('')
  const showing = pending ? null : notes[Math.min(noteIndex, notes.length - 1)]
  /* private notes print and summarise as their private line (3799734,
     screens/PrivateNoteWindows.tsx) */
  const maskPrivate = usePrivateNoteMask(enc.id)
  /* only the creator or the author may change a note (the Encounter Note User
     Lock, on by default); the chart's other users' notes open read-only.
     A note its author completed is locked outright — "MOIS will also mark
     your progress note as Complete … If you do not want to lock the
     Progress Note, simply deselect the Complete checkbox" (301931); the
     export records that lock as str_lock_by_author = Y with the day in
     dtm_lock_by_author, on exactly its completed, authored notes. */
  const editable = (n: SessionNote) => inDeletionPractice() ? deletionTarget && !n.exported && !n.lockedByAuthor : isPhaseI175Note(patient.chart)?phaseI175MayEditNote(patient.chart,n):isTb2017SideEffects(patient.chart)?tb2017SideEffectEditable(patient.chart,n)===true:censusStudent(patient.chart)?census.actor==='student'&&n.createdBy===CENSUS_STUDENT:historical2014?canEditNarrative2014(n):!n.lockedByAuthor && (!n.exported || n.createdBy === DESKTOP_USER || n.author === DESKTOP_USER)
  useScreenReport(pending?recovery563DraftReviews(patient.chart,enc.id,pending.text,pending.complete):{})
  const noteStatus = pending ? (pending.text.trim() ? 'draft' : 'empty')
    : showing ? (showing.complete ? 'complete' : 'incomplete') : 'none'

  /* what the tutorial snapshot reads back as host.screen.* */
  useScreenReport({
    ...(historical2014 ? {
      cihNarrative2014DeleteDenied: !!showing && showing.key === deniedNote
        && showing.key === narrativeProfile?.original?.key && !editable(showing),
    } : {}),
    tbRecommendationEncounterOpen:tbRecommendationEnabled(patient.chart)&&enc.id==='500001',...mhkSchedulingSnapshot(),mhkReasonWindowOpen:isMhkScheduling()&&patient.chart==='900203'&&enc.id==='500001'&&mhkScheduling.get().kind==='reason',...cihAdditionalSourceSnapshot(patient.chart,area.session.measureRows,notes),...mhsu2017EncounterSnapshot(patient.chart,area.session.measureRows,notes),...mhsu2017FeeSnapshot(patient.chart,enc.id),...phaseIIGroupOutcomes(),...censusStudentOutcomes(),...cihInjectionNoteSnapshot(patient.chart,notes,savedReasons[enc.id]),...cihBpmhNoteSnapshot(patient.chart,notes),...cihNarrative2014Outcomes(patient.chart,enc.id,showing??undefined),...cihWrongNoteOutcomes(),...tb2017SideEffectOutcomes(patient.chart,showing??undefined),
    ...cihFallsEncounterOutcomes(patient.chart,area.session.saved),encounter: enc.id, notes: notes.length, noteStatus, snippetExpanded, snippetTextAppended:snippetExpanded&&visitReason.startsWith('Prince George')&&visitReason.length>'Prince George'.length,
    /* The visible note counter, without its text or author. It distinguishes
       walking back to an existing note from merely opening the note tab. */
    noteIndex: pending ? 0 : notes.length ? Math.min(noteIndex, notes.length - 1) + 1 : 0,
    ...(deletionTarget ? { deletionNoteClear: !!showing && showing.text.length === 0 && editable(showing) } : {}),
    completeNotes: notes.filter((note) => note.complete).length,
    cihFocusAreasSaved:notes.some(note=>note.complete&&cihHasFocusAreas(note.text)),
    visitReasonSecondNoteSaved:!!savedReasons[enc.id]?.startsWith('SEE 2ND NOTE:'),
    lockedOriginalNoteUnchanged:exportedNotes.some(note=>note.lockedByAuthor)&&exportedNotes.filter(note=>note.lockedByAuthor).every(original=>notes.find(note=>note.key===original.key)?.text===original.text),
    secondNoteSaved:notes.length>exportedNotes.length&&notes.some(note=>!note.exported),
    reviews: area.session.reviews[enc.id]?.length ?? 0,
    cihEncounterMetadataSaved: !!metadata,
    encounterHeaderCommits: metadata?.id_encounter === enc.id ? headerCommits : 0,
    // Preserve the difference between the initial automatic choice and an
    // explicit decision to leave the draft incomplete.
    pendingNoteComplete: pending?.complete ?? null,
    ...(patient.chart === SNIPPET182_CHART ? {
      snippet182SelectedCode: snippet182.get().selectedCode,
      snippet182CodeReady: snippet182.get().selectedCode !== ''
        && visitReason.toLowerCase() === '`' + snippet182.get().selectedCode.toLowerCase(),
    } : {}),
    // Read the committed header of this encounter, not the pending dropdown.
    ...(cihProgrammeProfile(patient.chart)?.kind === 'ngc' ? {
      cihNgcSavedAppointmentStatus: metadata?.str_appt_status ?? '',
    } : {}),
    cihEncounterTimesSaved: !!metadata && elapsedEncounterMinutes(metadata) !== '' && metadata.num_duration_of_care === elapsedEncounterMinutes(metadata),
    cihEncounterDraftDurationMinutes: duration === '' ? null : Number(duration),
    cihEncounterDurationMinutes: metadata?.num_duration_of_care ? Number(metadata.num_duration_of_care) : null,
    cihEncounterModeSaved: !!metadata?.str_visit_mode,
    cihEncounterLocationSaved: !!metadata?.str_service_location,
  })
  useScreenReport(dialog ? { dialog: dialog.id } : {})

  /* the open window is the active encounter (301931 "Active Encounter"):
     what a review done in the chart behind it reports onto */
  useEffect(() => {
    area.update((s) => ({ ...s, open: [...s.open.filter((id) => id !== enc.id), enc.id] }))
    return () => area.update((s) => ({ ...s, open: s.open.filter((id) => id !== enc.id) }))
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [enc.id])

  /* Use the frame's navigation route: the Patient Chart tree may not be
     mounted while an encounter is open over another module's workspace. */
  const chartView = (node: string) => {
    openFrameNode(node)
  }

  /* Save (F2): "MOIS will save anything done in the Encounter Detail Window.
     MOIS will also mark your progress note as Complete, by entering your name
     … beside 'Created By'. … If you do not want to lock the Progress Note,
     simply deselect the Complete checkbox and click 'Save'." */
  const save = () => {
    if(!validMhsu266Encounter(patient.chart,enc.id,issues,services,record))return
    commitTbMeasures(patient.chart,area.session)
    commitCovid704(patient.chart,enc.id,area.session)
    commitHarbourClinicalMeasures(patient.chart,area.session)
    if(isMhkScheduling()&&patient.chart==='900203'&&enc.id==='500001'&&mhkScheduling.get().kind==='reason')commitMhkVisitReason(mhkScheduling.get().providedKey,visitReason)
    setSavedReasons(reasons=>({...reasons,[enc.id]:visitReason}))
    saveCihEncounterMetadata(patient.chart, enc.id, { ...record, ...harbourCodingSavedFields(patient.chart,issues,services), ...(billingSource?billing252SavedFields(issues,services,record):{}), ...mhsu2017FeeCommit(patient.chart,services), ...mhsu266DiagnosisCommit(patient.chart,issues), ...(cihProgrammeProfile(patient.chart)?.kind==='ngc'?Object.fromEntries(issues.flatMap((value,i)=>[[`str_diag_code_${i+1}`,value],...(value==='30285'?[[`str_diag_code_${i+1}_source`,'ICD-9']]:[])])):{}), str_appt_note: visitReason, ...(isMaternity257(patient.chart)||isTeladoc256(patient.chart)?{num_duration_of_care:record.num_duration_of_care??''}:duration !== '' ? { num_duration_of_care: duration } : {}) })
    setHeaderCommits(n => n + 1)
    if (pending) {
      if (!pending.text.trim()) return
      const stampNow = historical2014?stamp():`${MOIS_TODAY}  ${DESKTOP_USER}`
      const note: SessionNote = {
        key: censusStudent(patient.chart)?'census-student-note-'+(notes.length+1):`s${Date.now()}`,
        author: pending.author || DESKTOP_USER,
        text: pending.text,
        complete: recovery563PendingComplete(patient.chart,enc.id,pending.text,pending.complete),
        createdBy: censusStudent(patient.chart)?censusActorName():DESKTOP_USER,
        created: stampNow,
      }
      if(!commitCensusStudentNote(patient.chart,enc.id,note))return
      setNotes([...notes, note])
      setNoteIndex(notes.length)
      setPending(null)
      return
    }
    /* an existing note of one's own: Save stamps it again */
    if (showing && editable(showing)) {
      if(!commitCensusStudentNote(patient.chart,enc.id,showing))return
      setNotes(notes.map((n) => (n.key === showing.key ? { ...n, modified: historical2014?stamp():`${MOIS_TODAY}  ${DESKTOP_USER}` } : n)))
    }
  }

  /* New Note asks every time, even over a blank New Note (#22), unless
     "Always create new note" was ticked */
  const createNote = () => {
    /* a note typed but not yet saved is kept as the note before it */
    if (pending?.text.trim()) {
      setNotes([...notes, { key: `s${Date.now()}`, author: pending.author || DESKTOP_USER, text: pending.text, complete: false, createdBy: DESKTOP_USER, created: `${MOIS_TODAY}  ${DESKTOP_USER}` }])
    }
    if (!pending || pending.text.trim()) setPendingCreated(stamp())
    setPending({ text: '', author: '', complete: null })
    setTab('Progress Note(s)')
  }
  const newNote = () => {
    if (area.session.alwaysNewNote) createNote()
    else setDialog({ id: 'new-note-prompt' })
  }

  /* Print ▸ Selected Text: the highlight in the note box, or in whichever
     free-text field of this window has one */
  const printSelected = () => {
    const box = noteBox.current
    const active = typeof document !== 'undefined' ? document.activeElement : null
    const field = active instanceof HTMLTextAreaElement || active instanceof HTMLInputElement ? active : box
    const text = field && field.selectionStart != null && field.selectionEnd != null
      ? field.value.slice(field.selectionStart, field.selectionEnd)
      : ''
    setDialog({ id: 'print-note-for-patient', text })
  }

  const openWindow = useOpenWindow()
  const sourceClose=()=>{if(!isSourceBehaviour(patient.chart)){onClose();return}const events=cihRows(patient.chart,'service_event',[],true).filter(row=>(row.id_encounter??row.id_object)===enc.id);const missing=sourceMandatoryMissing(patient.chart,{...record,num_duration_of_care:duration},events.length);if(missing.length){sourceBehaviour.set(state=>({...state,closePrompt:missing}));setSourceMissing(missing);return}onClose()}
  const letter = (doc: string) => {if(doc==='consult'&&requestOlderCovidConsult(patient.chart,enc.id)){openFrameNode('summary');onClose();return}if(doc==='referral'&&beginNhvsuc132Referral(patient.chart,enc.id)){openFrameNode('orders');onClose();return}if(doc==='consult'&&nhvc119Kind(patient.chart)==='consult'&&enc.id==='500001'){openWindow('cih-nhvc119-template');return}if(doc==='referral'&&beginNhvc119Referral(patient.chart,enc.id)){openFrameNode('orders');onClose();return}if(doc==='referral'&&beginCheat265Referral(patient.chart,enc.id)){openFrameNode('orders');onClose();return}if(doc==='referral'&&beginMhsu266Referral(patient.chart,enc.id)){openFrameNode('orders');return}if(doc==='consult'&&isPath251(patient.chart)){openWindow('programme251-path-encounter-choice');return}if(doc==='referral'&&beginBilling252Referral(patient.chart,enc.id)){openFrameNode('orders');onClose();return}if(doc==='referral'&&beginNhvcSopReferral(patient.chart,enc.id)){openFrameNode('orders');onClose();return}if(doc==='referral'&&isSourceBehaviour(patient.chart)&&sourceBehaviour.get().kind==='referral'){sourceBehaviour.set(state=>({...state,referralEncounter:enc.id}));openFrameNode('orders');onClose();return}if(doc==='consult'&&patient.chart==='900225'){openWindow('cih-cii-pcp-template');return}if(doc==='consult'&&isPostCovidSource(patient.chart)){openWindow('cih-postcovid-letter-template');return}startLetter(doc, () => { openWindow('select-letter-template') }, openWindow)}
  const menu: PBMenuBarEntry[] = [
    { label: 'Save', onSelect: save },
    { label: 'Chart Views', menu: [
      ...CHART_VIEWS.map(([label, key, node]) => ({ label, key, onSelect: () => chartView(node) })),
      { sep: true },
      { label: 'Unsent', key: 'Alt+9' },
    ] },
    { label: 'Action', menu: [
      /* the frame's letter flow, the way Action on a chart folder starts it
         (screens/LetterFlow.tsx): the type rides with the letter */
      { label: 'Create Referral Note', key: 'Ctrl+R', onSelect: () => letter('referral') },
      { label: 'Create Consult Note', key: 'Ctrl+Shift+R', onSelect: () => letter('consult') },
      /* "MOIS automatically creates an Order record with the Order Type listed
         as the option you've chosen. MOIS then opens the attachment window,
         allowing you to choose the appropriate form." (301931, 303062) */
      ...['Lab', 'Image', 'Procedure', 'Misc.'].map((kind) => ({
        label: `Create ${kind} Requisition Order`,
        onSelect: () => setDialog({ id: 'add-attachment' }),
      })),
      { label: 'Create Information Request', onSelect: () => letter('information-request') },
      { label: 'Administer a Medication', ...(isCurrentMarCreation(patient.chart)?{onSelect:()=>{if(!area.session.saved.some(row=>row.id===enc.id))return;area.update(session=>({...session,activeEnc:enc.id}));openWindow('cih-current-mar-from-encounter',{kind:'administer'})}}:patient.chart==='900174'?{onSelect:()=>openWindow('cih-oat-administer-medication')}:{} ) },
      { label: 'Administer an Immunization',...(isCurrentMarCreation(patient.chart)?{onSelect:()=>{if(!area.session.saved.some(row=>row.id===enc.id))return;area.update(session=>({...session,activeEnc:enc.id}));openWindow('cih-current-mar-from-encounter',{kind:'immunization'})}}:{}) },
      { label: 'Distribute Care Plan' },
      { label: 'Print Label', key: 'Ctrl+L' },
      { sep: true },
      { label: 'Create Recall' },
      { label: 'Show Recall List' },
      { sep: true },
      { label: 'Default Service Code 1', key: 'F11' },
      { label: 'Default Service Code 2', key: 'F12' },
      { sep: true },
      { label: 'Create Task', key: 'Ctrl+K',onSelect:()=>openWindow('create-task',{chart:patient.chart,patient:`${patient.last}, ${patient.first}`,linkedTo:`Encounter - record id: ${enc.id}`}) },
      { label: 'Create Message', key: 'Ctrl+M',onSelect:()=>openWindow('create-message',{chart:patient.chart,patient:`${patient.last}, ${patient.first}`,linkedTo:'Encounter',recordId:`Encounter - record id: ${enc.id}`}) },
      { label: 'Attachments', onSelect: () => setDialog({ id: 'add-attachment' }) },
      { label: 'Prompt', key: 'F4',onSelect:()=>{if(pending||showing&&editable(showing))setDialog({id:'cih-focus-areas'})} },
    ] },
    { label: historical2014?'Print Selected Text':'Print', menu: [{ label: 'Selected Text', onSelect: printSelected }] },
    { label: 'Utilities', menu: [
      { label: 'Health Maintenance', key: 'Ctrl+H', onSelect: () => { area.open('health-maintenance-review') } },
      { label: 'Spelling...', key: 'Ctrl+F7' },
      { label: 'Create MSP Bill', key: 'Ctrl+B',onSelect:billingSource?createSourceBill:undefined },
      /* greyed off the Measurements tab, the way `84aeeadb…` shows it */
      {
        label: 'Calculators ...',
        disabled: tab !== 'Measurements',
        menu: measureCalculators.map((c): PBMenuItem => ({ label: c, onSelect: () => setCalculator(c) })),
      },
      { label: 'Paste Patient Text' },
      { label: 'Flow Sheet Review', onSelect: () => { area.open('flow-sheet-review') } },
    ] },
    { label: 'Close', onSelect: sourceClose },
  ]

  /* the Calculators … fly-out opens the calculator over the Measurements tab */
  const [calculator, setCalculator] = useState<string | null>(null)

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'F2') { e.preventDefault(); save() }
    else if(e.ctrlKey&&e.key.toLowerCase()==='b'&&billingSource){e.preventDefault();createSourceBill()}
    else if (e.key === 'Escape' && !dialog) { e.preventDefault(); sourceClose() }
    else if(e.ctrlKey&&e.shiftKey&&e.key.toLowerCase()==='r'&&isPath251(patient.chart)){e.preventDefault();e.stopPropagation();letter('consult')}
    else if(e.ctrlKey&&!e.shiftKey&&e.key.toLowerCase()==='r'&&isNhvc119(patient.chart)){e.preventDefault();e.stopPropagation();letter('referral')}
    else if(e.ctrlKey&&!e.shiftKey&&e.key.toLowerCase()==='r'&&isCheat265Referral(patient.chart)){e.preventDefault();e.stopPropagation();letter('referral')}
    else if(e.ctrlKey&&!e.shiftKey&&e.key.toLowerCase()==='r'&&isMhsu266(patient.chart)){e.preventDefault();e.stopPropagation();letter('referral')}
    else if(e.ctrlKey&&!e.shiftKey&&e.key.toLowerCase()==='r'&&isSourceBehaviour(patient.chart)&&sourceBehaviour.get().kind==='referral'){e.preventDefault();letter('referral')}
    else if (e.ctrlKey && e.shiftKey && (e.key === 'N' || e.key === 'n')) { e.preventDefault(); printSelected() }
  }

  return (
    <PBWindow
      /* the MDI child a lesson rings when it is talking about the open
         encounter rather than the chart behind it */
      tutorialId="host.mois.window.encounter"
      child
      icon={<IconIdCard />}
      title={encounterTitle(patient)}
      sub={<>chart no.: {patient.chart} -&nbsp;&nbsp;&nbsp;encounter no.: {enc.id}</>}
      onClose={sourceClose}
      /* 800 wide in the manual's captures (d11b4456…, a02db6dd…); the live
         v02.31.23 TRAINING window measures 824 at the stage's 1:1 scale
         (encounter-detail-header.png, x 276–1100), so the chart folder behind
         still stays in view beside it */
      style={{ width: 824, height: 770, maxWidth: '100%', maxHeight: '100%' }}
    >
      <div className={SCOPE} style={{ display: 'contents' }} onKeyDown={onKeyDown}>
        <EncounterMenuBar items={menu} />
        {billingSource&&billingState.error&&<div role='alert'>{billingState.error}</div>}

        <EncounterBanner patient={patient} sourceEdition={historical2014?'narrative2014':undefined}/>
        {/* Source70457124 screenshot133136824 (2023) has no later MSP time strip. */}
        {!historical2014&&!isMeasures70457124(patient.chart)&&<MspAppointmentTimes />}

        {/* ---- the dense encounter header form ------------------------------
            Four visual columns: identity, times, coded links, general note.
            Every row is on a 19px pitch (Date 163 … Attending 277, Arrived
            182 … Duration of Care 258) and the columns sit at the x the
            TRAINING capture paints them, measured from the window's left
            edge: Arrived 316 / its time 378–418, Health Issues 445–524,
            Services 533–612, Nbr. of 618–654, General Note 659–814
            (encounter-detail-header.png; evidence/MATRIX-R0383-date,
            MATRIX-R0401-duration-of-care). */}
        <div style={{ display: 'flex', alignItems: 'flex-start', padding: '4px 6px 6px', gap: 0, flex: 'none' }}>
          {/* column 1 — identity */}
          <div className="pb-form" style={{ padding: 0, gridTemplateColumns: 'auto 1fr', width: 250, flex: 'none', ['--pb-row-gap' as string]: '0px' }}>
            <span className="pb-form__label">Date:</span>
            <div className="pb-row">
              <PBInput key={enc.id + 'd'} w={62} align="center" readOnly defaultValue={enc.date ?? ''} />
              <PBInput key={enc.id + 't'} w={42} align="center" readOnly defaultValue={time || '0 : 00'} />
              <span style={{ marginLeft: 12 }}>Slots:</span>
              <PBInput w={25} align="center" readOnly defaultValue={record?.num_time_slots ?? ''} />
            </div>

            <span className="pb-form__label">Provider:</span>
            <PBInput w={182} readOnly defaultValue={record?.lkp_provider ?? enc.provider ?? ''} />

            <span className="pb-form__label">Ser. Loc.:</span>
            <PBDropDownDataWindow
              key={enc.id + 'l'}
              columns={[{ key: 'name', header: 'Service Location' }]}
              rows={serviceLocations}
              value={record.str_service_location ?? enc.loc ?? ''}
              onSelect={row => changeEncounter('str_service_location', row.name)}
              listW={330}
              tutorialId="host.mois.lookup.service-location"
            />

            <span className="pb-form__label">Visit Code:</span>
            {/* a greyed box in v02.31.23 (#21, #33), not the drop-down the
                older manual captures show */}
            <PBInput w={62} readOnly defaultValue={record?.str_visit_code ?? enc.code ?? ''} data-tutorial-id="host.mois.field.visit-code" />

            <span className="pb-form__label">{historical2014?'Appt. Note:':'Visit Reason:'}</span>
            <PBInput key={enc.id + 'r'} value={visitReason} data-tutorial-id="host.mois.field.cih-visit-reason" onChange={e=>setVisitReason(e.target.value)} onKeyDown={e=>{if(e.key==='Tab'||e.key==='Enter'){const expanded=(isCiiOoj(patient.chart)&&e.currentTarget.value==='`C37'?'CASE OOJ':undefined)??programme251VisitReason(patient.chart,e.currentTarget.value)??cihProgrammeSnippet(patient.chart,e.currentTarget.value)??cihSnippetExpansion(e.currentTarget.value,patient.chart);if(expanded!==undefined){e.preventDefault();e.stopPropagation();setVisitReason(expanded);setSnippetExpanded(true)}}}} />

            {isMhkScheduling()&&patient.chart==='900203'&&enc.id==='500001'&&mhkScheduling.get().kind==='reason'&&<><span className="pb-form__label">Patient Stated Visit Reason:</span><PBInput value={mhkScheduling.get().patientStated} readOnly data-tutorial-id="host.mois.field.mhk-patient-stated-reason" /></>}
            <span className="pb-form__label">Appt Status:</span>
            <PBDropDownDataWindow
              columns={APPT_STATUS_COLUMNS}
              rows={apptStatusCodes}
              value={record?.str_appt_status ?? ''}
              onSelect={row => changeEncounter('str_appt_status', row.code)}
              display="code"
              /* 350–405 in encounter-detail-header.png */
              w={56}
              listW={APPT_STATUS_LIST_W}
              tutorialId={patient.chart==='900239'?'host.mois.field.tops-appt-status':historical2014?'host.mois.field.cih-narrative-appt-status':patient.chart==='900174'?'host.mois.field.cih-oat-appt-status':'host.mois.lookup.appt-status'}
            />

            {!historical2014&&<><span className="pb-form__label">Attending:</span>
            <PBLookup
              name="attending"
              value={attending}
              onChange={setAttending}
              onDots={() => setPicking({ kind: 'attending' })}
            /></>}
          </div>

          {/* column 2 — times: a 58px date box and a 40px time box per row,
              the caption over the labels rather than the boxes */}
          <div style={{ width: 162, flex: 'none' }}>
            <div style={{ height: 19, lineHeight: '19px', paddingLeft: 41 }}><PBCaption>Times</PBCaption></div>
            {/* the four labels flush left at 263, not right against the box */}
            {/* each row is the stamp's date box and its hour : minute box,
                tdt_encounter.dtm_<stamp> and num_<stamp>_hr / _min (the
                Data Dictionary workbook's Matrix rows 393–400, Times ▸
                Arrived … Discharge ▸ Date / Time) */}
            {ENCOUNTER_TIMES.map(([l, stem]) => {
              const at = encounterStamp(record, stem)
              return (
                <div className="pb-row" key={l} style={{ height: 19, gap: 4, justifyContent: 'flex-end' }}>
                  <span style={{ width: 49, flex: 'none' }}>{l}</span>
                  <PBInput key={`${enc.id}${stem}d`} w={58} value={at.date} onChange={event => changeEncounter(`dtm_${stem}`, event.target.value)} data-tutorial-id={`host.mois.field.${stem}-date`} />
                  <PBInput key={`${enc.id}${stem}t`} w={40} align="center" value={rawTimes[stem] || ':'} onChange={event => { const time = event.target.value; setRawTimes(previous => ({ ...previous, [stem]: time })); setEncounterFields(previous => withEncounterTime({ ...exportedRecord, ...previous }, stem, time)) }} data-tutorial-id={`host.mois.field.${stem}-time`} />
                </div>
              )
            })}
            {!historical2014&&<div className="pb-row" style={{ height: 19, gap: 4, justifyContent: 'flex-end' }}>
              {/* `(minutes)` after the box, as the v02.31 capture paints it:
                  the box lines up under Arrived's date box (592–650) */}
              <span>Duration of Care:</span><PBInput w={58} value={isMaternity257(patient.chart)?(record.num_duration_of_care??''):(patient.chart==='900174'||isTeladoc256(patient.chart))?(record.num_duration_of_care||duration||''):(duration || record.num_duration_of_care || '')} readOnly={patient.chart!=='900174'&&!isMaternity257(patient.chart)&&!isTeladoc256(patient.chart)} onChange={patient.chart==='900174'||isMaternity257(patient.chart)||isTeladoc256(patient.chart)?event=>changeEncounter('num_duration_of_care',event.target.value):undefined} data-tutorial-id="host.mois.field.cih-encounter-duration" /><span style={{ width: 40, overflow: 'visible' }}>(minutes)</span>
            </div>}
          </div>

          {/* column 3 — coded links */}
          <div style={{ flex: 'none', paddingLeft: 27 }}>
            <div className="pb-row" style={{ height: 19, gap: 0 }}>
              <span style={{ width: 88 }}><PBCaption>{historical2014?'Diagnoses':'Health Issues'}</PBCaption></span>
              <span style={{ width: 80 }}><PBCaption>{historical2014||isCihMhsu2017(patient.chart)?'Fees':'Services'}</PBCaption></span>
              <span style={{ whiteSpace: 'nowrap' }}><PBCaption>{historical2014?'Service / Group':'Nbr. of'}</PBCaption></span>
            </div>
            {/* each pair is a lookup: Health Issues opens the Universal Search
                Window, Services the Master Service Code List */}
            {[0, 1, 2, 3].map((i) => (
              <div className="pb-row" key={i} style={{ height: 19, gap: 0 }}>
                <PBLookup
                  w={79}
                  name={`health-issue-${i + 1}`}
                  readOnly={covidHeader}
                  disabled={covidHeader}
                  fieldId={covidHeader?`host.mois.field.covid2020-encounter-health-issue-${i+1}`:billingSource?`host.mois.field.billing252-health-issue-${i+1}`:isHarbourCoding(patient.chart)?`host.mois.field.harbour-coding-issue-${i+1}`:cihProgrammeProfile(patient.chart)?.kind==='ngc'?`host.mois.field.cih-programme-encounter-issue-${i+1}`:undefined}
                  value={covidHeader?(covidHeaderCodes.issues[i]??''):(issues[i] ?? '')}
                  onChange={(v) => setIssues((r) => r.map((x, j) => (j === i ? v : x)))}
                  onDots={() => setPicking({ kind: 'issue', row: i })}
                />
                <span style={{ width: 9, flex: 'none' }} />
                <PBLookup
                  w={79}
                  name={`service-${i + 1}`}
                  readOnly={covidHeader}
                  disabled={covidHeader}
                  fieldId={covidHeader?`host.mois.field.covid2020-encounter-service-${i+1}`:billingSource?`host.mois.field.billing252-service-${i+1}`:isHarbourCoding(patient.chart)?`host.mois.field.harbour-coding-service-${i+1}`:undefined}
                  value={covidHeader?(covidHeaderCodes.services[i]??''):(services[i] ?? '')}
                  onChange={(v) => setServices((r) => r.map((x, j) => (j === i ? v : x)))}
                  onDots={() => setPicking({ kind: 'service', row: i })}
                />
                <span style={{ width: 6, flex: 'none' }} />
                {/* Nbr. Of n is tdt_encounter.num_no_service_n, shown with
                    its .00 (workbook rows 413–416); an unbilled row is "-" */}
                <PBInput key={`${enc.id}n${i}`} w={36} align="center" {...(billingSource?{value:record?.[`num_no_service_${i+1}`]??'',onChange:(event:React.ChangeEvent<HTMLInputElement>)=>changeEncounter(`num_no_service_${i+1}`,event.target.value), 'data-tutorial-id':`host.mois.field.billing252-units-${i+1}`}:{defaultValue:record?.[`num_no_service_${i+1}`]||'-'})} />
              </div>
            ))}
          </div>

          {/* column 4 — general note, 155 × 70 beside Nbr. of */}
          <div style={{ flex: '1 1 auto', minWidth: 0, paddingLeft: 5 }}>
            <div style={{ height: 19, lineHeight: '19px', paddingLeft: 3 }}><PBCaption>General Note</PBCaption></div>
            {/* tdt_encounter.str_office_note (MATRIX-R0417-general-note) */}
            <PBTextArea key={`${enc.id}g`} rows={4} w="100%" style={{ height: 70, marginTop: 3 }} {...(isNhvsuc132(patient.chart)?{value:record.str_office_note??'',onChange:(event:React.ChangeEvent<HTMLTextAreaElement>)=>changeEncounter('str_office_note',event.target.value),'data-tutorial-id':'host.mois.field.nhvsuc132-general-note'}:{defaultValue:record?.str_office_note??''})} />
          </div>
        </div>

        {/* ---- tabbed detail ---- */}
        <div className="pb-encounter-detail__tabs" style={{ flex: '1 1 auto', minHeight: 0, display: 'flex', padding: '0 3px 3px' }}>
          <PBTabs tabs={historical2014?TABS.filter(value=>value!=='Service(s)'):TABS} active={tab} onChange={setTab} tabWidth={TAB_WIDTH}>
            {tab === 'Progress Note(s)' && deleteError && (
              <div role="alert" style={{ color: '#8b0000', padding: '3px 6px' }}>{deleteError}</div>
            )}
            {tab === 'Progress Note(s)' && (
              <ProgressNotePage
                onPrompt={()=>setDialog({id:'cih-focus-areas'})}
                notes={notes}
                index={Math.min(noteIndex, Math.max(0, notes.length - 1))}
                onIndex={(i) => { setDeleteError(''); setPending(null); setNoteIndex(i) }}
                pending={pending}
                pendingCreated={pendingCreated}
                onPending={setPending}
                onNote={(n) => {if (deleteError) setDeleteError('');if(isPhaseI175Note(patient.chart)){if(editable(n))setPhaseI175DraftEdits(values=>({...values,[n.key]:n}));return}if(censusStudent(patient.chart)){const original=cihDocumentationCensus.get().notes.find(x=>x.key===n.key)?.original;if(!editable(n)||original&&!n.text.startsWith(original))return}if((isPhaseI175Note(patient.chart)||isCihWrongNoteChart(patient.chart)||historical2014||isTb2017SideEffects(patient.chart))&&!editable(n))return;setNotes(notes.map((x) => (x.key === n.key ? n : x)))}}
                editable={editable}
                onNewNote={newNote}
                onPrintNote={() => setDialog({ id: 'print-encounter-note' })}
                encounter={enc}
                onDelete={() => {
                  if(isCihWrongNoteChart(patient.chart)||censusStudent(patient.chart))return
                  if (inDeletionPractice()) {
                    if (!deletionTarget) return setDeleteError('Only the 15:15 duplicate is part of this exercise.')
                    if (showing && showing !== notes[notes.length - 1]) return setDeleteError('Start with the last note. Use the right arrow beside the note counter.')
                    if (showing?.text.length) return setDeleteError('Clear the whole note, including spaces and line breaks, before choosing Delete Note.')
                    setDeleteError('')
                  }
                  if (pending) { if (notes.length) setPending(null); else setPending({ text: '', author: '', complete: null }); return }
                  if (historical2014 && showing && !editable(showing)) {
                    setDeniedNote(showing.key)
                    setDeleteError('This completed note is locked. The original was retained.')
                    return
                  }
                  if (!showing || !editable(showing)) return
                  const rest = notes.filter((n) => n.key !== showing.key)
                  setNotes(rest)
                  setNoteIndex(Math.max(0, rest.length - 1))
                  if (!rest.length) setPending({ text: '', author: '', complete: null })
                }}
                boxRef={noteBox}
              />
            )}
            {tab === 'Measurements' && (
              <MeasurementsPage
                encounter={enc.id}
                encounterDate={enc.date ?? ''}
                calculator={calculator}
                onCalculator={setCalculator}
              />
            )}
            {tab === 'Service(s)' && (
              <CihNativeServicesPage
                encounter={enc.id}
                visit={{
                  date: enc.date ?? '', time,
                  visit: record?.str_visit_code ?? enc.code ?? '',
                  /* the banner's ATTENDING is the encounter's provider */
                  attending: record?.lkp_provider ?? enc.provider ?? record?.str_attending ?? '',
                  location: record?.str_service_location ?? enc.loc ?? '',
                  note: record?.str_appt_note ?? enc.reason ?? '',
                }}
              />
            )}
            {tab === 'Detail / Coding' && (
              <CodingPage
                record={billingSource?{...record,...billing252SavedFields(issues,services,record)}:record}
                onChange={(key,value)=>{changeEncounter(key,value);if(billingSource){const issue=key.match(/^str_diag_code_([1-4])$/),service=key.match(/^str_fee_code_([1-4])$/);if(issue)setIssues(rows=>rows.map((old,i)=>i===Number(issue[1])-1?value:old));if(service)setServices(rows=>rows.map((old,i)=>i===Number(service[1])-1?value:old))}}}
                /* Docu. Status follows the notes: C once one is complete */
                docuStatus={area.session.notes[enc.id] ? (notes.some((n) => n.complete) ? 'C' : 'I') : undefined}
              />
            )}
            {tab === 'Encounter Summary' && (
              <EncounterSummaryPage
                encounter={enc.id}
                encounterDate={enc.date ?? ''}
                provider={record?.lkp_provider ?? enc.provider ?? ''}
                notes={maskPrivate(notes)}
                onOpenNote={(i) => { setPending(null); setNoteIndex(i); setTab('Progress Note(s)') }}
                onOpenTab={setTab}
              />
            )}
            <div style={{ display: tab === 'Encounter Forms' ? 'flex' : 'none', flexDirection: 'column', flex: '1 1 auto', minHeight: 0 }}>
              <EncounterFormsPage encounterId={enc.id} encounterDate={enc.date ?? ''} notes={notes} attendingFallback={record?.str_attending ?? ''} loadEncounterForms={loadEncounterForms} encounterFormSlot={encounterFormSlot} />
            </div>
          </PBTabs>
        </div>
      </div>

      {picking?.kind === 'issue' && (isMhsu266(patient.chart)?<CihPhaseIIConditionLookup onPick={()=>{setIssues(rows=>rows.map((value,index)=>index===picking.row?'50B':value));setPicking(null)}} onClose={()=>setPicking(null)}/>:<UniversalSearchDialog
          onPick={(r) => {
            setIssues((rows) => rows.map((x, j) => (j === picking.row ? r.term : x)))
            setPicking(null)
          }}
          onClose={() => setPicking(null)}
        />
      )}
      {picking?.kind === 'service' && (
        <ServiceCodeLookupDialog
          sourceRows={mhsu2017FeeRows(patient.chart)}
          canPick={r=>!isCihMhsu2017(patient.chart)||mhsu2017FeeSelectable(r.code)}
          onPick={(r) => {
            setServices((rows) => rows.map((x, j) => (j === picking.row ? r.code : x)))
            setPicking(null)
          }}
          onClose={() => setPicking(null)}
        />
      )}
      {picking?.kind === 'attending' && (
        <ProviderSearchDialog
          onPick={(r) => { setAttending(r.name); setPicking(null) }}
          onClose={() => setPicking(null)}
        />
      )}

      {/* New Note: "press Yes when prompted to create another progress note"
          (art. 2646482); the prompt itself is user capture 2026-09-25 #22 */}
      {!!sourceMissing.length&&<SourceMissingRequiredPrompt fields={sourceMissing} onAnswer={value=>{sourceBehaviour.set(state=>({...state,closeDecision:value}));setSourceMissing([]);if(value==='no')onClose()}}/>}
      {dialog?.id==='cih-focus-areas'&&<CihFocusAreasPrompt sourceTemplate={isPhaseI175Note(patient.chart)?PHASEI175_MH_TEMPLATE:undefined} onClose={()=>setDialog(null)} onSelect={text=>{if(pending)setPending({...pending,...(isOlderCovid(patient.chart)||isCihMhsu2017(patient.chart)||nhvsuc132F4(patient.chart)?.text===text||billing252F4Template(patient.chart)?.text===text||root40GivenF4(patient.chart)?.text===text||nhvcSopF4Template(patient.chart)?.text===text||wellnessF4Template(patient.chart)?.text===text?{complete:false}:{}),text:[pending.text,text].filter(Boolean).join('\n')});else if(showing&&editable(showing))setNotes(notes.map(note=>note.key===showing.key?{...note,text:[note.text,text].filter(Boolean).join('\n')}:note))}}/>}
      {dialog?.id === 'new-note-prompt' && (
        <NewNoteConfirmation
          onAnswer={(yes, always) => {
            setDialog(null)
            if (!yes) return
            if (always) area.update((s) => ({ ...s, alwaysNewNote: true }))
            createNote()
          }}
        />
      )}
      {dialog?.id === 'print-note-for-patient' && (
        <PrintNoteForPatientDialog
          text={dialog.text}
          onOk={({ attach }) => {
            if (attach) area.update((s) => ({ ...s, attachments: { ...s.attachments, [`documents:${enc.id}`]: (s.attachments[`documents:${enc.id}`] ?? 0) + 1 } }))
            setDialog(null)
          }}
          onClose={() => setDialog(null)}
        />
      )}
      {dialog?.id === 'print-encounter-note' && (
        <PrintEncounterNoteDialog
          encounter={{ id: enc.id, date: enc.date ?? '', reason: enc.reason ?? record?.str_appt_note ?? '', provider: record?.lkp_provider ?? enc.provider ?? record?.str_attending ?? '' }}
          notes={maskPrivate(notes)}
          current={showing ?? null}
          onOk={({ title, pages }) => { setDialog(null); openWindow('print-preview', { title, pages, bare: true }) }}
          onClose={() => setDialog(null)}
        />
      )}
      <CihCiiOojAdminHandoff encounter={enc.id}/>
      {dialog?.id === 'add-attachment' && (
        <AddAttachmentDialog
          target={`encounter:${enc.id}`}
          onOk={() => setDialog(null)}
          onClose={() => setDialog(null)}
        />
      )}
    </PBWindow>
  )
}

/* The window's menu bar under its own anchor namespace. The frame's bar and
   this one both have a Print, an Action and a Utilities; without the prefix
   a lesson could only ever ring the frame's. Clicks are reported to the frame
   as `host.mois.encounterMenu`. */
function EncounterMenuBar({ items }: { items: PBMenuBarEntry[] }) {
  const outer = usePBInstrumentation()
  return (
    <PBInstrumentationProvider
      namespace="host.mois.encounter"
      onAction={(action, payload) => { if (action === 'host.mois.encounter.menu') outer?.report('encounterMenu', payload) }}
    >
      <PBMenuBar items={items} />
    </PBInstrumentationProvider>
  )
}

/* ============================================================================
   Encounter Forms — the forms filed against this encounter.

   `New Form` opens the Select Form picker; picking one and pressing
   `Create Form` files it here. MOIS lists a completed web form under the
   ASSESSMENT type rather than the ATTACHMENT type it is registered as.
   ========================================================================= */

/* The export stores a form's type and window by id; MOIS prints their names
   (301931 `268ad625…`: "ENCOUNTER FORMS / ASTHMA / DR. DEREK SHEPHERD").
   Only the ids chart 87288 carries are named here. Form type 1001 is the
   one its WCB REPORT form is filed under, and the current build lists WCB
   REPORT as INSURANCE FORMS on this tab (user capture 2026-09-25 #33,
   v02.31.23: ENCOUNTER FORMS / DIABETES, then INSURANCE FORMS / WCB REPORT);
   data/charts/to-rows.ts `encforms` names it the same way. */
const FORM_TYPES: Record<string, string> = { '1001': 'INSURANCE FORMS' }
const FORM_WINDOWS: Record<string, string> = { WP_FORM_HEADER_WCB: 'WCB REPORT' }

/* The built-in forms the Select Form list carries beside the registered
   ones. 303118 `1800dc96…` (and the older 303852 `b838ba20…`) list WCB
   Report under INSURANCE FORMS, and the form it creates is filed under that
   type on the Encounter Forms tab. */
const WCB_REPORT = 'WCB REPORT'
const BUILT_IN_FORMS: FormListRow[] = [{ type: 'INSURANCE FORMS', name: WCB_REPORT, version: '' }]

/** a filed form, with who made it and when — the WCB Form's `Create by` / `Date` */
type FiledForm = EncounterFormRow & { createdBy?: string; created?: string }

function EncounterFormsPage({ encounterId, encounterDate, notes, attendingFallback, loadEncounterForms, encounterFormSlot }: {
  encounterId: string
  encounterDate: string
  /** the encounter's progress notes — what Assign Progress Note offers */
  notes: SessionNote[]
  /** the encounter's attending, for a form whose author is the export's -1 */
  attendingFallback: string
  loadEncounterForms?: () => Promise<FormListRow[]>
  encounterFormSlot?: HostShellProps['encounterFormSlot']
}) {
  const patient = usePatient()
  const openAreaWindow=useOpenWindow()
  const [archivedPrenatal]=useCihSourceDynamicForms(patient.chart,'archived-prenatal')
  const archivedPrenatalKey=archivedPrenatal.map(f=>f.id+':'+f.encounterId+':'+f.date).join('|')
  const [coreSubstanceForms]=useCihCoreSubstanceForms(patient.chart)
  const ciiRecords=cihCcmInterviewForms.use();const [ciiOpened,setCiiOpened]=useState<FiledForm|null>(null);useScreenReport(cihCcmInterviewSnapshot(patient.chart));
  const mseRecords=cihMseErRecords.use();
  const [mseOpened,setMseOpened]=useState<FiledForm|null>(null);
  covid2020TitleRecords.use();const [covid2020Opened,setCovid2020Opened]=useState<FiledForm|null>(null);
  useScreenReport(mseErSnapshot(patient.chart));
  const merged=cihMergedForms.use()
  const area = useEncounterSession()
  const forms = useChartRecords('form_header').filter(r => r.id_encounter === encounterId)
  const wcbRecords = useChartRecords('form_wcb')
  const [sdfSession,setSdfSession]=useCihSdfSession(usePatient().chart,encounterId)
  const [sourceBuilder,setSourceBuilder]=useCihSourceBuilderSession(patient.chart,encounterId)
  useEffect(()=>{publishPostpartumDocBuilder(patient.chart,encounterId,sourceBuilder)},[patient.chart,encounterId,sourceBuilder])
  nhvcViolenceDraftSource.use()
  useEffect(()=>{publishNhvcViolenceBuilder(patient.chart,encounterId,sourceBuilder)},[patient.chart,encounterId,sourceBuilder])
  useScreenReport(nhvcViolenceDraftOutcomes(patient.chart))
  useScreenReport({...cihSourceBuilderOutcomes(patient.chart,sourceBuilder,encounterId),...nhvcSopFormOutcomes(patient.chart,encounterId,sourceBuilder,coreSubstanceForms)})
  const practice = area.session.deletionPractice
  const duplicate = practice?.encounter === encounterId
  const [localRows, setRows] = useState<FiledForm[]>(() => [...covid2020FiledForms(patient.chart,encounterId),...harbourWcbFormRows(patient.chart,encounterId),...(merged.enabled&&merged.chart===patient.chart&&merged.encounter===encounterId?[{type:'ENCOUNTER FORMS',name:'HTN',attending:'TRAINING CLINICIAN',presetKey:'cih-merged-htn',formId:'cih-merged-htn-1'}]:[]),...ciiRecords.filter(r=>r.chart===patient.chart&&r.encounter===encounterId).map(r=>({type:'ENCOUNTER FORMS',name:CIH_CCM_INTERVIEW_TITLE,attending:attendingFallback,formId:r.id})),...mseRecords.filter(r=>r.chart===patient.chart&&r.encounter===encounterId).map(r=>({type:'ENCOUNTER FORMS',name:CIH_MSE_ER_TITLE,attending:attendingFallback,formId:r.id})),...sdfSession.rows,...sourceBuilder.rows,...coreSubstanceForms.filter(form=>form.encounter===encounterId).map(form=>({type:'ENCOUNTER FORMS',name:CIH_CORE_SUBSTANCE_TITLE,attending:attendingFallback,formId:form.id})),...forms.map(r => ({
    type: FORM_TYPES[r.id_form_type ?? ''] ?? r.id_form_type ?? '',
    name: FORM_WINDOWS[r.str_form_window ?? ''] ?? r.str_form_window ?? '',
    attending: r.id_author && r.id_author !== '-1' ? r.id_author : attendingFallback,
    formId: r.id_form_header,
    createdBy: r.stp_user_create ?? '',
    created: date(r.dtm_created),
  }))])
  useEffect(()=>{if(patient.chart!=='900160')return;setRows(current=>[...current.filter(r=>r.presetKey!=='source-archived-prenatal'),...archivedPrenatal.filter(f=>f.encounterId===encounterId).map(f=>({type:'ENCOUNTER FORMS',name:'PRENATAL ASSESSMENT',attending:f.createdBy??'',presetKey:'source-archived-prenatal',formId:f.id}))])},[patient.chart,encounterId,archivedPrenatalKey])
  const rows: FiledForm[] = duplicate ? practice.forms : localRows
  const [opened, setOpened] = useState<FiledForm | null>(null)
  const savedForm = opened?.formId && opened.presetKey === 'mhsu-new-client'
    && sourceBuilder.states[opened.formId] === 'DRAFT' ? sourceBuilder.values[opened.formId] : undefined
  useScreenReport(patient.chart === '900162' ? {
    cihWebformHeaderSaved: savedForm?.createdBy === 'TRAINING CLINICIAN'
      && typeof savedForm.dateCreated === 'string' && savedForm.dateCreated.replaceAll('.', '-') === '2026-09-18',
  } : {})
  useEffect(()=>{if(!hccLocalSubmit.get().enabled)return;ownHccLocalSubmit(patient.chart,opened?.presetKey==='homecare-admission'?opened.formId??'':'',encounterId);return()=>{if(hccLocalSubmit.get().formId===opened?.formId)ownHccLocalSubmit(patient.chart,'','')}},[patient.chart,encounterId,opened?.formId,opened?.presetKey])
  /* the WCB Form open over the window */
  const [wcb, setWcb] = useState<FiledForm | null>(null)
  const formData = useRef<Record<string, Record<string, unknown>>>(structuredClone({...sdfSession.values,...sourceBuilder.values}))
  const sdfCode=(value:unknown):string=>typeof value==='string'?value:value&&typeof value==='object'&&'code' in value&&typeof value.code==='string'?value.code:''
  const savedSdfValues=rows.filter(row=>row.presetKey==='dental-screen'&&!!sdfSession.states[row.formId??'']).map(row=>sdfSession.values[row.formId??'']??{})
  useScreenReport({cihSdfSaved:savedSdfValues.length>0,cihSdfSigned:rows.some(row=>row.presetKey==='dental-screen'&&sdfSession.states[row.formId??'']==='SIGNED'),cihSdfConsentRecorded:savedSdfValues.some(value=>sdfCode(value.consentSDF)==='Y'),cihSdfTreatmentRecorded:savedSdfValues.some(value=>sdfCode(value.SDFTreatment)==='SDF1'),cihSdfCommentPresent:savedSdfValues.some(value=>typeof value.SDFGeneralComments==='string'&&value.SDFGeneralComments.trim().length>0)})
  const [cur, setCur] = useState(0)
  const [picking, setPicking] = useState(false)
  useScreenReport(picking ? { dialog: 'select-form' } : opened?.presetKey && encounterFormSlot ? { dialog: 'webform' } : {})

  /* what the WCB Form opens on: this session's save, else the chart's saved
     form, else a new form with the chart's Default claim pulled in */
  useScreenReport(wcb ? {
    cihWcbReportStored: !!wcb.formId && !!area.session.wcbForms[wcb.formId],
  } : {})
  const wcbInitial = (row: FiledForm): WcbFormState => {
    const id = row.formId ?? ''
    const savedForm = area.session.wcbForms[id]
    if (savedForm) return savedForm
    const record = wcbRecords.find((r) => r.id_form_header === id)
    return record ? wcbFormFromExport(record) : isHarbourWcb(patient.chart)&&isHarbourWcbForm(row.name)?harbourWcbEmptyForm(patient.wcbClaims??[],row.name):withDefaultClaim({ ...NEW_WCB_FORM }, patient.wcbClaims)
  }
  const open = (row: FiledForm) => {
    if(isFamily2020(patient.chart)&&row.name===COVID2020_TITLE&&row.formId&&covid2020TitleRecords.get().some(r=>r.id===row.formId&&r.chart===patient.chart&&r.encounter===encounterId)){setCovid2020Opened(row);return}
    if(patient.chart==='900160'&&row.presetKey==='source-archived-prenatal'&&archivedPrenatal.some(f=>f.id===row.formId&&f.encounterId===encounterId)){openAreaWindow('cih-archived-prenatal-form',{formId:row.formId});return}
    if(patient.chart==='900207'&&row.name===CIH_CCM_INTERVIEW_TITLE&&row.formId&&ciiRecords.some(r=>r.id===row.formId&&r.encounter===encounterId)){setCiiOpened(row);return}
    if(patient.chart==='900163'&&row.name===CIH_MSE_ER_TITLE&&row.formId){setMseOpened(row);return}
    if((coreDatasetKind(patient.chart)==='mhsu'||(patient.chart==='900235'&&isNhvcSopSource(patient.chart))||cihProgrammeProfile(patient.chart)?.kind.startsWith('icy'))&&row.name===CIH_CORE_SUBSTANCE_TITLE){openAreaWindow('cih-core-substance-history',{formId:row.formId,encounter:encounterId});return}
    if(row.presetKey==='cih-merged-htn'){cihMergedForms.set(state=>({...state,opened:true}));openAreaWindow('cih-merged-encounter-form');return}
    if (row.presetKey) { if(cihSourceBuilderPreset(patient.chart,row.presetKey)&&row.formId)formData.current[row.formId]=structuredClone(sourceBuilder.values[row.formId]??{});if(row.presetKey==='dental-screen'&&row.formId)formData.current[row.formId]=structuredClone(sdfSession.values[row.formId]??{});setOpened(row) }
    else if (row.name === WCB_REPORT||(isHarbourWcb(patient.chart)&&isHarbourWcbForm(row.name))) setWcb(row)
  }
  return (
    <>
      <div className="pb-cmdrow" style={{ padding: 2 }}>
        <PBButton
          bare
          className="pb-cmdrow__btn"
          command="new-form"
          disabled={inDeletionPractice()}
          onClick={() => setPicking(true)}
        >
          New Form
        </PBButton>
        <PBButton
          bare
          className="pb-cmdrow__btn"
          command="delete-form"
          disabled={inDeletionPractice() && (!duplicate || !rows[cur] || notes.length > 0)}
          onClick={() => {
            if (duplicate) {
              area.update(s => removePracticeForm(s, cur))
              setCur(0)
              return
            }
            const target=rows[cur];if(target?.presetKey===HCC_HISTORICAL_PRESET&&target.formId){const id=target.formId;setSourceBuilder(all=>({...all,rows:all.rows.filter(row=>row.formId!==id),values:Object.fromEntries(Object.entries(all.values).filter(([key])=>key!==id)),states:Object.fromEntries(Object.entries(all.states).filter(([key])=>key!==id))}))}if(isFamily2020(patient.chart)&&target?.name===COVID2020_TITLE&&target.formId)covid2020TitleRecords.set(all=>all.filter(r=>!(r.id===target.formId&&r.chart===patient.chart&&r.encounter===encounterId)));if(patient.chart==='900207'&&target?.name===CIH_CCM_INTERVIEW_TITLE&&target.formId)cihCcmInterviewForms.set(all=>all.filter(record=>!(record.id===target.formId&&record.chart===patient.chart&&record.encounter===encounterId)));setRows((r)=>r.filter((_,i)=>i!==cur))}}
        >
          Delete Form
        </PBButton>
      </div>
      <div style={{ flex: '1 1 auto', minHeight: 0, display: 'flex' }}>
        <PBDataWindow
          flush
          /* Form Type 199 · Form Name 239 · Attending 170, each with its
             white separator: Drive Mois 2026-09-20 11.37.26 at 2.28× and user
             capture 2026-09-25 #33 at 1.10× measure the same three (the
             header band stops at Attending; the run past it is white) */
          columns={[
            { key: 'type', header: 'Form Type', width: 199, headAlign: 'center' },
            { key: 'name', header: 'Form Name', width: 239, headAlign: 'center' },
            { key: 'attending', header: 'Attending', width: 170, headAlign: 'center' },
          ]}
          rows={rows}
          current={cur}
          onCurrentChange={setCur}
          onActivate={(row) => open(row)}
          rowTutorialId={(r) => r.presetKey==='source-archived-prenatal'?`host.mois.row.form-${r.formId}`:`host.mois.row.form-${pbSlug(String(r.name))}`}
          empty=""
        />
      </div>
      {covid2020Opened?.formId&&<CihCovid2020NursingForm id={covid2020Opened.formId} onClose={()=>setCovid2020Opened(null)}/>}
      {opened?.presetKey===HCC_HISTORICAL_PRESET && opened.formId && patient.chart===HCC_HISTORICAL_CHART && (
        <EncounterWebformWindow width={986} height={793} onClose={()=>setOpened(null)}>
          <CihHistoricalHccPage1 key={opened.formId} formId={opened.formId} encounter={encounterId} initial={sourceBuilder.values[opened.formId]??{}} onClose={()=>setOpened(null)} onSave={draft=>setSourceBuilder(all=>({...all,rows:[...all.rows.filter(row=>row.formId!==opened.formId),opened],values:{...all.values,[opened.formId!]:{...draft}},states:{...all.states,[opened.formId!]:'DRAFT'}}))}/>
        </EncounterWebformWindow>
      )}
      {opened?.presetKey && opened.presetKey!==HCC_HISTORICAL_PRESET && opened.formId && encounterFormSlot && (
        <EncounterWebformWindow onClose={() => setOpened(null)}>
          {encounterFormSlot({
            presetKey: opened.presetKey, encounterId, formId: opened.formId,
            initialData: formData.current[opened.formId],
            onFormDataChange: (data) => { formData.current[opened.formId!] = data },
            onObservationSubmit:hccLocalSubmit.get().enabled&&opened.presetKey==='homecare-admission'?submitted=>{commitHccLocalSubmit(patient.chart,encounterId,opened.formId!,submitted)}:undefined,
            recordState:opened.presetKey==='dental-screen'?(sdfSession.states[opened.formId]??'DRAFT'):cihSourceBuilderPreset(patient.chart,opened.presetKey)?(sourceBuilder.states[opened.formId]??'DRAFT'):undefined,
            onRecordStateChange:(state)=>{if(cihSourceBuilderPreset(patient.chart,opened.presetKey)){const committed=cihSourceBuilderSnapshot(opened.presetKey!,formData.current[opened.formId!]??{});setSourceBuilder(all=>({...all,rows:[...all.rows.filter(row=>row.formId!==opened.formId),opened],values:{...all.values,[opened.formId!]:committed},states:{...all.states,[opened.formId!]:state}}))}if(opened.presetKey==='dental-screen'){const committed=structuredClone(formData.current[opened.formId!]??{});setSdfSession(all=>({...all,rows:[...all.rows.filter(row=>row.formId!==opened.formId),opened],values:{...all.values,[opened.formId!]:committed},states:{...all.states,[opened.formId!]:state}}))}},
            onClose: () => setOpened(null),
          })}
        </EncounterWebformWindow>
      )}
      {ciiOpened?.formId&&<CihCcmInterviewFormSource id={ciiOpened.formId} encounter={encounterId} onClose={()=>setCiiOpened(null)}/>}
      {mseOpened?.formId&&<CihMhsuErSource id={mseOpened.formId} encounter={encounterId} onClose={()=>setMseOpened(null)}/>}
      {wcb && (
        <WcbFormWindow
          sourceTitle={isHarbourWcb(patient.chart)&&isHarbourWcbForm(wcb.name)?wcb.name+' — known-header draft':undefined}
          encounterId={encounterId}
          encounterDate={encounterDate}
          attending={attendingFallback}
          createdBy={wcb.createdBy ?? ''}
          created={wcb.created ?? ''}
          initial={wcbInitial(wcb)}
          notes={notes}
          onSave={(form) => area.update((s) => ({ ...s, wcbForms: { ...s.wcbForms, [wcb.formId ?? '']: form } }))}
          onClose={() => setWcb(null)}
        />
      )}
      {picking && (
        <SelectFormDialog
          loadEncounterForms={loadEncounterForms}
          builtIn={[...BUILT_IN_FORMS,...(isHarbourWcb(patient.chart)?[{type:'INSURANCE FORMS',name:'Form 8',version:'Source273057318; known header only'},{type:'INSURANCE FORMS',name:'Form 11',version:'Source273057318; known header only'}]:[]),...(patient.chart==='900160'?[{type:'ENCOUNTER FORMS',name:'PRENATAL ASSESSMENT',version:'',presetKey:'source-archived-prenatal'}]:[]),...cihSourceBuilderForms(patient.chart),...((coreDatasetKind(patient.chart)==='mhsu'||(patient.chart==='900235'&&isNhvcSopSource(patient.chart))||cihProgrammeProfile(patient.chart)?.kind.startsWith('icy'))?[cihCoreSubstanceCatalogRow]:[])]}
          onCreate={(f) => {
            if(isFamily2020(patient.chart)&&f.name===COVID2020_TITLE){const saved=createCovid2020Title(patient.chart,encounterId);if(saved){const row:FiledForm={type:'ENCOUNTER FORMS',name:saved.name,attending:saved.author,formId:saved.id};setRows(all=>[...all,row]);setCur(rows.length);setPicking(false);setCovid2020Opened(row)}return}
            if(isHarbourWcb(patient.chart)&&isHarbourWcbForm(f.name)){const row=createHarbourWcbForm(patient.chart,encounterId,f.name,attendingFallback,DESKTOP_USER,MOIS_TODAY);if(row){setRows(rows=>[...rows,row]);setCur(rows.length);setPicking(false);setWcb(row)}return}
            if(patient.chart==='900160'&&f.presetKey==='source-archived-prenatal'){setPicking(false);openAreaWindow('cih-archived-prenatal-form');return}
            if(patient.chart==='900207'&&f.name===CIH_CCM_INTERVIEW_TITLE){const saved=createCihCcmInterviewForm(patient.chart,encounterId);if(saved){const row:FiledForm={type:'ENCOUNTER FORMS',name:f.name,attending:attendingFallback,formId:saved.id,createdBy:saved.createdBy,created:saved.created};setRows(r=>[...r,row]);setCur(rows.length);setPicking(false);setCiiOpened(row)}return}
            if(patient.chart==='900163'&&f.name===CIH_MSE_ER_TITLE){const saved=createCihMseEr(patient.chart,encounterId);if(saved){const row:FiledForm={type:'ENCOUNTER FORMS',name:f.name,attending:attendingFallback,formId:saved.id,createdBy:DESKTOP_USER,created:MOIS_TODAY};setRows(r=>[...r,row]);setCur(rows.length);setPicking(false);setMseOpened(row)}return}
            /* an ATTACHMENT web form is filed under the clinical type MOIS
               assigns it (ASSESSMENT); every other type keeps its own — a
               built-in form (INSURANCE FORMS for the WCB Report, `1800dc96…`)
               and an encounter form alike: Create Form on ENCOUNTER FORMS /
               DIABETES leaves an "ENCOUNTER FORMS / DIABETES" row (Mois
               references/patient-chart.md "Diabetes Encounter Template";
               301931 `268ad625…` ENCOUNTER FORMS / ASTHMA / its attending) */
            const attachment = f.type === 'ATTACHMENT'
            const row: FiledForm = {
              type: attachment ? 'ASSESSMENT' : f.type, name: f.name, attending: attachment ? '' : attendingFallback,
              presetKey: cihSourceBuilderForms(patient.chart).find(row=>row.name===f.name)?.presetKey??f.presetKey, formId: crypto.randomUUID(), createdBy: DESKTOP_USER, created: MOIS_TODAY,
            }
            setRows((r) => [...r, row])
            setCur(rows.length)
            setPicking(false)
            open(row)
          }}
          onClose={() => setPicking(false)}
        />
      )}
    </>
  )
}

/** The `Select Form` picker: a filterable list of every registered form. */
/** MOIS hosts the modern webform renderer in a separate File / View window. */
export function EncounterWebformWindow({ children, onClose, title = 'MOIS', width=1020, height=830 }: { children: ReactNode; onClose: () => void; title?: string; width?:number; height?:number }) {
  const webformPatient=usePatient()
  const sourceInstrumentation=usePBInstrumentation()
  const sourceCssrs=isPostpartumCssrs(webformPatient.chart)
  const closeWebform=()=>{if(sourceCssrs)sourceInstrumentation?.report('command',{command:'postpartum-cssrs-close'});onClose()}
  useEffect(()=>{if(!sourceCssrs)return;const window=document.querySelector('[data-tutorial-id="host.mois.window.webform"]');const caption=window?.querySelector<HTMLElement>(':scope > .pb-titlebar .pb-titlebar__btn--close');if(!caption)return;caption.dataset.tutorialId='host.mois.command.postpartum-cssrs-close';return()=>{delete caption.dataset.tutorialId}},[sourceCssrs])
  const [maximized, setMaximized] = useState(false)
  const toggleMaximized = () => setMaximized((value) => !value)
  return (
    <ModalLayer zIndex={91} style={{ position: 'fixed', padding: maximized ? 0 : 8 }}>
      <PBWindow title={title} child onClose={closeWebform} onMinimize={onClose}
        tutorialId="host.mois.window.webform"
        maximized={maximized} onMaximize={toggleMaximized}
        style={{ width: maximized ? '100%' : `min(${width}px, 100%)`, height: maximized ? '100%' : `min(${height}px, 100%)` }}>
        <PBMenuBar items={[
          { label: 'File', menu: [...(webformPatient.chart==='900162'?[{label:'Refresh',onSelect:()=>window.dispatchEvent(new CustomEvent('cih:webform-refresh',{detail:{chart:webformPatient.chart}}))}]:[]),{ label: 'Close', onSelect: onClose }] },
          { label: 'View', menu: [{ label: maximized ? 'Restore Down' : 'Maximize', onSelect: toggleMaximized }] },
        ]} />
        <div style={{ flex: 1, minHeight: 0, display: 'flex', flexDirection: 'column', background: '#fff' }}>
          {children}
        </div>
      </PBWindow>
    </ModalLayer>
  )
}

/* Select Form at its real size. Drive Mois 2026-09-20 11.37.45 is a 2.28×
   capture — its glyphs stand exactly as tall as the 11.37.26 window's, which
   is 2.28× — not the 2× the dialog was first measured at, so it is 645 ×
   612, not 735 × 698: a 30px title bar; the Form List frame 10px down and
   12 in either side, 520 tall; its band 24, the filter row 24 (boxes 17
   tall), the blue header 18 and the rows on an 18px pitch; gutter 16, Form
   Type 220, Version 41, the scroll bar 16; Create Form / Cancel 94 × 22,
   10 apart, 14 under the frame with 15 of face below. The kit's
   `.pb-select-form*` rules (pb/layout.css) carry the 2× numbers, so this
   window overrides them here. */
const SELECT_FORM_CSS = `
.pb-select-form .pb-select-form__list { --pb-dw-gutter-width: 16px; --pb-dw-row-h: 18px; margin: 10px 12px 0; }
.pb-select-form .pb-select-form__list > .pb-band { min-height: 24px; padding: 2px 6px; }
.pb-select-form .pb-select-form__list .pb-dw__table > thead > tr:not(.pb-dw__filters) > th { top: 24px; height: 18px; }
.pb-select-form .pb-select-form__list .pb-dw__table > thead > tr.pb-dw__filters > th { height: 24px; padding: 3px 0; }
.pb-select-form .pb-select-form__list .pb-dw__filters .pb-field { height: 17px; }
/* "Version" fits its 41px column only with the DataWindow's 1px inset; and a
   name keeps its own spacing ("CGI  SCALE" has two) */
.pb-select-form .pb-select-form__list .pb-dw__table > thead > tr:not(.pb-dw__filters) > th:last-child { padding: 0 1px; text-overflow: clip; }
.pb-select-form .pb-select-form__list .pb-dw__table > tbody > tr > td { white-space: pre; }
.pb-select-form .pb-select-form__actions { gap: 10px; padding: 14px 0 15px; }
.pb-select-form .pb-select-form__actions .pb-btn { height: 22px; }
`

export function SelectFormDialog({ onCreate, onClose, loadEncounterForms, builtIn = [] }: {
  onCreate: (form: FormListRow) => void
  onClose: () => void
  loadEncounterForms?: () => Promise<FormListRow[]>
  /** the window-backed forms listed after the registered ones */
  builtIn?: FormListRow[]
}) {
  const [cur, setCur] = useState(0)
  const [forms, setForms] = useState(loadEncounterForms ? [] : selectFormRows)
  const [loading, setLoading] = useState(Boolean(loadEncounterForms))
  const [error, setError] = useState<string | null>(null)
  useEffect(() => {
    if (!loadEncounterForms) return
    let active = true
    loadEncounterForms().then((rows) => {
      if (active) { setForms(rows); setLoading(false); setCur(0) }
    }).catch(() => {
      if (active) { setError('Could not load the MOIS forms. Close this window and try again.'); setLoading(false) }
    })
    return () => { active = false }
  }, [loadEncounterForms])
  const sourceChart=usePatient().chart
  // Source-edition forms must remain available when Main supplies its current form library.
  const sourceRows:FormListRow[]=[...(isFamily2020(sourceChart)?[{type:'ENCOUNTER FORMS',name:COVID2020_TITLE,version:'Known title only; Oct7/2020 incomplete draft'}]:[]),...cihSourceBuilderForms(sourceChart),...(sourceChart==='900163'?selectFormRows.filter(row=>row.name===CIH_MSE_ER_TITLE):[]),...(sourceChart==='900207'?[{type:'ENCOUNTER FORMS',name:CIH_CCM_INTERVIEW_TITLE,version:''}]:[]),...(sourceChart==='900160'?[{type:'ENCOUNTER FORMS',name:'PRENATAL ASSESSMENT',version:'',presetKey:'source-archived-prenatal'}]:[])]
  const sourcePresets=new Set(sourceRows.map(row=>row.presetKey)),sourceNames=new Set(sourceRows.map(row=>row.name))
  const formRows=sourceChart===HCC_HISTORICAL_CHART?HCC_HISTORICAL_SELECTOR_ROWS:sourceRows.length?[...forms.filter(row=>!sourcePresets.has(row.presetKey??'')&&!sourceNames.has(row.name)),...(loading?[]:builtIn.filter(row=>!sourceNames.has(row.name))),...sourceRows]:[...forms,...(loading?[]:builtIn)]
  // Source rows are available synchronously, but the library is prepended
  // later. Exposing a partial list let a selection silently move to row zero.
  const { shown, filterRow } = useColumnFilters(loading ? [] : formRows, [
    { key: 'type', anchor: 'form-type' },
    { key: 'name', anchor: 'form-name' },
    { key: 'version' },
  ], { match: 'lower', onChange: () => setCur(0) })
  return (
    <ModalLayer zIndex={90} style={{ position: 'fixed', padding: 8 }}>
      <PBWindow
        child
        controls={false}
        tutorialId="host.mois.dialog.select-form"
        className="pb-select-form"
        title="Select Form"
        onClose={onClose}
        style={{ width: 'min(645px, 100%)', height: 'min(612px, 100%)' }}
      >
        <style>{SELECT_FORM_CSS}</style>
        <div className="pb-select-form__list">
          <PBBand>Form List</PBBand>
          {error && <div role="alert" style={{ padding: 8 }}>{error}</div>}
          <PBDataWindow
            flush
            columns={[
              { key: 'type', header: 'Form Type', width: 220, headAlign: 'center' },
              { key: 'name', header: 'Form Name', headAlign: 'center' },
              { key: 'version', header: 'Version', width: 41, headAlign: 'center' },
            ]}
            filters={filterRow}
            rows={shown}
            empty={loading ? 'Loading MOIS forms…' : 'No matching forms'}
            current={cur}
            onCurrentChange={setCur}
            rowTutorialId={(r) => `host.mois.row.select-form-${pbSlug(String(r.name))}`}
          />
        </div>
        <div className="pb-row pb-select-form__actions">
          <PBButton
            style={{ width: 94, minWidth: 0 }}
            command="create-form"
            disabled={loading || !shown[cur] || sourceChart===HCC_HISTORICAL_CHART&&shown[cur]?.presetKey!==HCC_HISTORICAL_PRESET}
            onClick={() => shown[cur] && (sourceChart!==HCC_HISTORICAL_CHART||shown[cur]?.presetKey===HCC_HISTORICAL_PRESET) && onCreate(shown[cur]!)}
          >
            Create Form
          </PBButton>
          <PBButton style={{ width: 94, minWidth: 0 }} onClick={onClose}>Cancel</PBButton>
        </div>
      </PBWindow>
    </ModalLayer>
  )
}


/* ============================================================================
   Encounter Summary — the visit rolled up as a banded DataWindow.

   Drive Mois 2026-09-20 11.37.31 (v02.31.23, encounter 10067296, captured
   at 2.28×): `Expand All` / `Collapse All` links on a face-coloured strip,
   a grey header band of bold Date · Description · Detail · Hyperlink over a
   true-black rule, then a white-to-#cbdefb band per record type, captioned
   `WEB FORMS  [2]` with its expander box, and the band's rows: Date ·
   Description · Detail and two Hyperlink glyphs. 11.43.56 / 11.44.08 (the
   same DataWindow in the Encounters folder's Report pane, same encounter)
   add the ENCOUNTER NOTES and MEASURES bands, which bands open collapsed,
   and the salmon current row (#f2c6b8, Patient Summary's). This replaces
   the grey fixed-pitch text report the older build painted (301931
   `a02db6dd…`, 303116 `92edff12…`).

   Geometry off 11.37.31, measured from the tab page's inner left edge: the
   links at 8 and 78; captions at 9 / 80 / 426 / 681, so the columns are
   Date 71, Description 346, Detail 255, Hyperlink 109 with the text 8px in;
   the link strip and header 21px each, bands and rows 20. The two glyphs sit
   20px into Hyperlink, 16px each, 5px apart.

   Rows (data/encounterForms ENCOUNTER_SUMMARY_BANDS):
     ENCOUNTER NOTES — the visit's date, `Appt w/:<provider>` and under it
       `Note:` and the note in Courier (11.43.56). The rows are #e8e8e8 both,
       where every other band alternates white / #e8e8e8 by row number.
     MEASURES — the collection date (11.44.08 prints the blank 2026.09.16
       measure of chart 3924, captured-3924.ts, with nothing else).
       INFERRED: a named measure prints its test name and value + units.
     WEB FORMS / DOCUMENTS — `<doc type>` with `[ <author> ]` when the
       document names one, and the document's note (11.37.31, 11.44.08). A
       web-form document is listed under both bands, as the captures show.
   ========================================================================= */
const REVIEWED: Record<string, string> = {
  conditions: 'HEALTH ISSUES', reaction: 'REACTION RISKS', ltm: 'LONG TERM MEDICATIONS',
}

type SummaryLine = {
  band: string
  date: string
  description: ReactNode
  detail: string
  /** what the "go to record" glyph opens */
  open?: () => void
}

/* the band caption's run before `[n]`, 14.5px in 11.37.31 */
export const BAND_GAP = '   '
/* 11.37.31: the band gradient lands on #cbdefb, the rows alternate on #e8e8e8 */
export const SUMMARY_BAND_ACCENT = '#cbdefb'
export const SUMMARY_ROW_ALT = '#e8e8e8'
export const ENCOUNTER_SUMMARY_CSS = `
.pb-encounter-summary__links {
  flex: none; display: flex; align-items: center; height: 21px; padding-left: 8px; gap: 22px;
  background: var(--pb-face); border-bottom: 1px solid #8e8e8e;
}
.pb-encounter-summary .pb-dw--head-grey .pb-dw__table > thead > tr > th { height: 21px; }
.pb-encounter-summary__links .pb-link { color: #1106fe; text-decoration: underline; }
.pb-encounter-summary__glyphs { display: inline-flex; align-items: center; gap: 5px; padding-left: 12px; vertical-align: middle; }
.pb-encounter-summary__note { font-family: "Courier New", monospace; white-space: pre-wrap; }
/* a note row is three lines on a 13px pitch, its date and glyphs set at the
   top (11.43.56: two note rows 41px each) */
.pb-encounter-summary .pb-dw__table > tbody > tr.pb-encounter-summary__multi > td {
  vertical-align: top; line-height: 13px; padding-top: 2px; padding-bottom: 0;
}
`

/** the summary's second glyph: a clipboard with a red tick (11.37.31). What
    it does is not captured, so it is drawn and does nothing. */
export const SummaryCheckGlyph = () => (
  <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true">
    <rect x="2.5" y="2.5" width="11" height="12.5" rx="1" fill="#eef4fb" stroke="#7f9cc4" />
    <rect x="5" y="1" width="6" height="3.5" rx=".8" fill="#e9cf7a" stroke="#8a7432" strokeWidth=".8" />
    <path d="M4.6 9.2 L7.2 12 L13.6 4.4" fill="none" stroke="#e01d1d" strokeWidth="1.9" strokeLinejoin="round" />
  </svg>
)

export function EncounterSummaryPage({ encounter, encounterDate, provider, notes, onOpenNote, onOpenTab }: {
  encounter: string
  encounterDate: string
  /** the encounter's provider — a note row reads `Appt w/:<provider>` */
  provider: string
  notes: SessionNote[]
  /** the "go to record" glyph on a note row (INFERRED: it opens that note) */
  onOpenNote?: (index: number) => void
  /** … on a measure or a web form row (INFERRED: that row's own tab) */
  onOpenTab?: (tab: string) => void
}) {
  const area = useEncounterSession()
  const instrumentation = usePBInstrumentation()
  const measures = useEncounterMeasures(encounter, encounterDate)
  const himChart=usePatient().chart,himRx=useMedRows('rx').filter(rx=>isCihHim(himChart)&&rx.encounter===encounter&&!rx.voided)
  const documents = useChartRecords('document').filter((r) => r.id_encounter === encounter)
  const reviews = area.session.reviews[encounter] ?? []
  const [collapsed, setCollapsed] = useState<Set<string>>(() => new Set(ENCOUNTER_SUMMARY_SHUT))
  /* nothing is current until a row is clicked (11.37.31 paints no salmon row) */
  const [cur, setCur] = useState(-1)

  const documentLine = (band: string, r: MoisRecord): SummaryLine => ({
    band,
    date: date(r.dtm_date ?? r.stp_date_create),
    description: `${r.str_doc_type ?? ''}${r.str_author ? ` [ ${r.str_author} ]` : ''}`,
    detail: r.str_note ?? '',
    open: band === 'WEB FORMS' ? () => onOpenTab?.('Encounter Forms') : () => { openFrameNode('documents', r.id_document) },
  })
  const lines: SummaryLine[] = [
    ...notes.map((n, i): SummaryLine => ({
      band: 'ENCOUNTER NOTES',
      date: encounterDate,
      description: <>
        {`Appt w/:${provider}`}
        {/* the export breaks its header lines with a bare CR, which a browser does not break on */}
        <div className="pb-encounter-summary__note">{`Note:\n${n.text.replace(/\r\n?/g, '\n')}`}</div>
      </>,
      detail: '',
      open: () => onOpenNote?.(i),
    })),
    ...himRx.map((rx):SummaryLine=>({band:'PRESCRIPTIONS',date:rx.order,description:rx.med,detail:rx.comment,open:()=>openFrameNode('rx',rx.id)})),
    ...measures.map((m): SummaryLine => ({
      band: 'MEASURES',
      date: m.collected ?? encounterDate,
      description: m.name,
      detail: [m.value, m.units].filter(Boolean).join(' '),
      open: () => onOpenTab?.('Measurements'),
    })),
    /* a web form files a document whose source is the web form definition */
    ...documents.filter((r) => r.str_source === 'tdt_webform_definition' || r.str_doc_type === 'WEBFORM').map((r) => documentLine('WEB FORMS', r)),
    ...documents.map((r) => documentLine('DOCUMENTS', r)),
    /* INFERRED: the older build's REVIEW DATE / REVIEW BY / REVIEWED <folder>
       report (303116 `92edff12…`) as bands of this grid; no current-build
       capture shows a review on the summary */
    ...Object.entries(REVIEWED).flatMap(([folder, noun]) => reviews
      .filter((r) => r.folder === folder)
      .map((r): SummaryLine => ({ band: `REVIEWED ${noun}`, date: r.date.replace(/-/g, '.'), description: r.by, detail: r.note }))),
  ]
  const bands = [...new Set(lines.map((l) => l.band))]
  const anchor = (band: string) => (band === 'ENCOUNTER NOTES' ? 'host.mois.group.summary-progress-note'
    : band === 'MEASURES' ? 'host.mois.group.summary-measurements'
    : band.startsWith('REVIEWED ') ? `host.mois.group.summary-reviewed-${pbSlug(band.slice('REVIEWED '.length))}`
    : `host.mois.group.summary-${pbSlug(band)}`)
  const link = (label: string, id: string, onClick: () => void) => (
    <button type="button" className="pb-link" data-tutorial-id={`host.mois.command.${id}`} onClick={() => {
      instrumentation?.report('command', { command: id })
      onClick()
    }}>{label}</button>
  )

  return (
    <div className="pb-encounter-summary" data-tutorial-id="host.mois.field.encounter-summary"
      style={{ flex: '1 1 auto', minHeight: 0, display: 'flex', flexDirection: 'column', background: '#fff' }}>
      <style>{ENCOUNTER_SUMMARY_CSS}</style>
      <div className="pb-encounter-summary__links">
        {link('Expand All', 'summary-expand-all', () => setCollapsed(new Set()))}
        {link('Collapse All', 'summary-collapse-all', () => setCollapsed(new Set(bands)))}
      </div>
      <div style={{ flex: '1 1 auto', minHeight: 0, display: 'flex' }}>
        <PBDataWindow<SummaryLine>
          flush
          wrap
          head="grey"
          gutter={false}
          rules={false}
          style={{ ['--pb-dw-pad-x' as string]: '8px', ['--pb-dw-select' as string]: SUMMARY_SELECTED_ROW }}
          rows={lines}
          current={cur}
          onCurrentChange={setCur}
          groupBy={(r) => r.band}
          groupLabel={(band, rows) => `${band}${BAND_GAP}[${rows.length}]`}
          groupAccent={() => SUMMARY_BAND_ACCENT}
          groupTutorialId={anchor}
          collapsed={collapsed}
          onCollapsedChange={setCollapsed}
          rowFill={(r, i) => (r.band === 'ENCOUNTER NOTES' || i % 2 === 1 ? SUMMARY_ROW_ALT : '#fff')}
          rowClassName={(r) => (r.band === 'ENCOUNTER NOTES' ? 'pb-encounter-summary__multi' : undefined)}
          rowTutorialId={(r, i) => `host.mois.row.summary-${pbSlug(r.band)}-${i - lines.findIndex((l) => l.band === r.band) + 1}`}
          columns={[
            { key: 'date', header: 'Date', width: 71 },
            { key: 'description', header: 'Description', width: 346 },
            { key: 'detail', header: 'Detail', width: 255 },
            {
              key: 'link', header: 'Hyperlink', width: 109,
              render: (r) => (
                <span className="pb-encounter-summary__glyphs">
                  <button type="button" className="pb-link pb-link--mois" aria-label="Go to record" title="Go to record"
                    disabled={!r.open} onClick={() => r.open?.()} />
                  <SummaryCheckGlyph />
                </span>
              ),
            },
            { key: '_pad', header: '' },
          ]}
          /* an encounter with nothing on it is the grid's bare white body */
          empty=""
        />
      </div>
    </div>
  )
}

/* ============================================================================
   Progress Note(s).

   The band caption reads `Note n of m` over a saved note and `New Note` over
   one that has not been saved yet; the counter at the right of the Author
   row reads `nof m`, or `*of m` for the new one (d11b4456…, fffcd6fe…, and
   the v02.31 reference capture). The arrows either side walk the notes.
   ========================================================================= */
function ProgressNotePage({
  notes, index, onIndex, pending, pendingCreated, onPending, onNote, editable, onNewNote, onPrintNote, onDelete, boxRef, encounter,onPrompt,
}: {
  /** the encounter the notes belong to — for a note's private status */
  encounter: EncounterRecord
  notes: SessionNote[]
  index: number
  onIndex: (i: number) => void
  pending: Pending | null
  /** the Created stamp a blank New Note shows before it is saved */
  pendingCreated: string
  onPending: (p: Pending | null) => void
  onNote: (n: SessionNote) => void
  editable: (n: SessionNote) => boolean
  onNewNote: () => void
  /** Print Note: the Print Encounter Note window */
  onPrintNote: () => void
  onPrompt:()=>void
  onDelete: () => void
  boxRef: React.MutableRefObject<HTMLTextAreaElement | null>
}) {
  const instrumentation = usePBInstrumentation()
  const patient=usePatient(),wrong=useCihWrongNotes(),sourceNote=isCihWrongNoteChart(patient.chart),narrative=useCihNarrative2014()
  const phaseIIClip=phaseIICarePlanClipboard(patient.chart)
  const [noteContext,setNoteContext]=useState<ContextMenuAt>(null)
  const note = pending ? null : notes[index]
  /* Private Progress Notes (3799734): the band's Make Private / View Access /
     Break Glass button, the yellow band, and the line a reader without
     access sees in place of the note */
  const priv = usePrivateNoteBand(encounter, note)
  const locked = note ? !editable(note) || !!priv.hidden : false
  const author = pending ? pending.author : note?.author ?? ''
  const complete = pending ? pending.complete ?? false : note?.complete ?? false
  const root40Clip=root40GivenClipboard(patient.chart)
  const authors = [...new Set(['',...(isFamily2020(patient.chart)?[FAMILY2020_PROVIDER]:[]),...(isPhaseIIGroupProfile(patient.chart)?[LEADERSHIP_GROUP_SECOND_AUTHOR]:[]),...maternity257Directory(patient.chart).map(r=>r.name),...root40HandoffDirectory(patient.chart),...(patient.chart===HISTORICAL_JO_CHART?[HISTORICAL_JO_CASE.firstProvider,HISTORICAL_JO_CASE.secondProvider]:[]), ...(isNhvcSopSource(patient.chart)?['TRAINING TCN']:[]), ...(patient.chart==='900174'?['TRAINING NURSE','TRAINING PHYSICIAN']:[]), ...(censusStudent(patient.chart)?[CENSUS_STUDENT,CENSUS_PRECEPTOR]:[]), DESKTOP_USER, ...providerSearchRows.map((p) => p.name), author])]
  const caption = pending ? 'New Note' : `Note ${index + 1} of ${notes.length}${locked&&(sourceNote||narrative?.chart===patient.chart)?' [Read-Only]':''}`
  const counter = pending ? `*of ${notes.length}` : `${index + 1}of ${notes.length}`
  return (
    <>
      <CihDocumentationRoleBand/>
      <div style={priv.private ? { ['--pb-band' as string]: '#fbf59f' } : undefined} data-tutorial-id={priv.private ? 'host.mois.group.private-note-band' : undefined}>
      {/* the band's buttons are Task Bar buttons, 77px each and butted
          together at the band's right end (encounter-detail-progress.png:
          Print Note 861–938, New Note 938–1015, Delete Note 1015–1092) */}
      <PBBand right={<span className="pb-row" style={{ gap: 0 }}>
        {priv.button && (
          <PBButton bare className="pb-cmdrow__btn" style={{ width: 'auto', minWidth: 77 }} command={priv.button.id}
            onClick={() => priv.button!.onClick()}>
            {priv.button.label}
          </PBButton>
        )}
        <PBButton
          bare
          className="pb-cmdrow__btn"
          style={{ width: 77 }}
          command="print-note"
          onClick={() => onPrintNote()}
        >
          Print Note
        </PBButton>
        <PBButton bare className="pb-cmdrow__btn" style={{ width: 77 }} command="new-note" onClick={onNewNote}>New Note</PBButton>
        <PBButton bare className="pb-cmdrow__btn" style={{ width: 77 }} command="delete-note" onClick={onDelete}>Delete Note</PBButton>
      </span>}>
        <span data-tutorial-id="host.mois.field.note-caption">{caption}</span>
        {priv.private && <span style={{ marginLeft: 60, fontWeight: 400, color: '#9a9a9a' }}>This is a private note.</span>}
      </PBBand>
      </div>
      <div className="pb-row" style={{ padding: '3px 6px' }}>
        <span>Author:</span>
        <PBSelect
          w={158}
          options={authors}
          value={author}
          disabled={locked}
          data-tutorial-id="host.mois.field.note-author"
          onChange={(e) => (pending ? onPending({ ...pending, author: e.target.value }) : note && onNote({ ...note, author: e.target.value }))}
        />
        <span style={{ width: 8 }} />
        <PBCheckbox
          label="Complete"
          checked={complete}
          disabled={locked}
          tutorialId="host.mois.check.note-complete"
          onChange={(v) => (pending ? onPending({ ...pending, complete: v }) : note && onNote({ ...note, complete: v }))}
        />
        <span style={{ width: 8 }} />
        <span>Created By: {note?.complete ? note.createdBy : ''}</span>
        <span className="pb-row__spacer" />
        {/* the arrows are never greyed: at either end, or over a New Note
            *of 0, they stay live and a press goes nowhere
            (encounter-detail-progress.png) */}
        <PBButton size="sm" command="previous-note" style={{ minWidth: 20 }} onClick={() => {
          if (pending ? notes.length : index > 0) onIndex(pending ? notes.length - 1 : index - 1)
        }}>&lsaquo;</PBButton>
        <span style={{ width: 46, textAlign: 'center' }} data-tutorial-id="host.mois.field.note-counter">{counter}</span>
        <PBButton size="sm" command="next-note" style={{ minWidth: 20 }} onClick={() => {
          if (pending == null && index < notes.length - 1) onIndex(index + 1)
        }}>&rsaquo;</PBButton>
      </div>
      <div
        ref={(el) => { boxRef.current = el?.querySelector('textarea') ?? null }}
        style={{ flex: '1 1 auto', minHeight: 0, padding: '0 6px 4px', display: 'flex',position:'relative' }}
      >
        <PBTextArea
          value={pending ? pending.text : priv.hidden ?? note?.text ?? ''}
          readOnly={locked}
          onContextMenu={sourceNote||!!phaseIIClip||!!root40Clip?event=>{setNoteContext(contextPoint(event));if(event.nativeEvent.isTrusted)instrumentation?.report('rightClickField',{field:'progress-note'})}:undefined}
          data-tutorial-id="host.mois.field.progress-note"
          onKeyDown={event=>{if(!locked&&['F7','F8'].includes(event.key)){const box=event.currentTarget,next=phaseI175Placeholder(patient.chart,box.value,box.selectionStart,box.selectionEnd,event.key);if(next){event.preventDefault();box.setSelectionRange(next.start,next.end);instrumentation?.report('key',{field:'progress-note',key:event.key});return}}if(event.key==='F8'&&!locked){const box=event.currentTarget;const next=cihStiCovidNextField(patient.chart,box.value,box.selectionStart,box.selectionEnd)??cihMhsuNextField(patient.chart,box.value,box.selectionStart,box.selectionEnd);if(next){event.preventDefault();box.setSelectionRange(next.start,next.end);instrumentation?.report('key',{field:'progress-note',key:'F8'})}}if(event.key==='F4'&&!locked){event.preventDefault();onPrompt();instrumentation?.report('key',{field:'progress-note',key:'F4'})}}}
          /* a highlight is what Print ▸ Selected Text prints; the frame hears
             that one was made, never what it says */
          onSelect={(e) => {
            const box = e.currentTarget
            if (box.selectionEnd > box.selectionStart) instrumentation?.report('selectText', { field: 'progress-note' })
          }}
          onChange={(e) => (pending ? onPending({ ...pending, text: e.target.value }) : note && onNote({ ...note, text: e.target.value }))}
          style={{ flex: '1 1 auto', height: '100%', fontFamily: '"Courier New", monospace', ...(isCovid2020SourceProfile(patient.chart)?{fontSize:'13px',lineHeight:'13px'}:{}) }}
        />
        {!!root40Clip&&!sourceNote&&<RowContextMenu at={noteContext} onClose={()=>setNoteContext(null)} reportDialog="cih-note-context" items={[{label:'Paste',disabled:locked,onSelect:()=>{const box=boxRef.current;if(!box||locked)return;const text=box.value.slice(0,box.selectionStart)+root40Clip+box.value.slice(box.selectionEnd);if(pending)onPending({...pending,text});else if(note)onNote({...note,text})}}]}/>}
        {!!phaseIIClip&&!sourceNote&&<RowContextMenu at={noteContext} onClose={()=>setNoteContext(null)} reportDialog="cih-note-context" items={[{label:'Paste',disabled:locked||!phaseIIClip,onSelect:()=>{const box=boxRef.current;if(!box||locked||!phaseIIClip)return;const text=box.value.slice(0,box.selectionStart)+phaseIIClip+box.value.slice(box.selectionEnd);if(pending)onPending({...pending,text});else if(note)onNote({...note,text})}}]}/>}
        {sourceNote&&<RowContextMenu at={noteContext} onClose={()=>setNoteContext(null)} reportDialog="cih-note-context" items={[{label:'Copy',onSelect:()=>{const box=boxRef.current;if(box)copyCihWrongNoteText(box.value.slice(box.selectionStart,box.selectionEnd))}},{label:'Paste',disabled:locked||!wrong?.clipboard,onSelect:()=>{const box=boxRef.current;if(!box||locked||!wrong?.clipboard)return;const text=box.value.slice(0,box.selectionStart)+wrong.clipboard+box.value.slice(box.selectionEnd);if(pending)onPending({...pending,text});else if(note)onNote({...note,text})}}]}/> }
      </div>
      <div className="pb-row" style={{ padding: '2px 6px 4px', borderTop: '1px solid #d6d6d6', gap: 0 }}>
        <span>Created: {pending ? pendingCreated : note?.created ?? ''}</span>
        <span style={{ width: 90 }} />
        <span>Last Modified: {note?.modified ?? ''}</span>
      </div>
    </>
  )
}

/* ============================================================================
   Measurements — the measures recorded at this encounter.

   The chart's measures that carry this encounter, the ones the Encounter
   Link Service tied to it this session, and the ones filed from this tab.
   Anything filed here lands in the Measures folder too ("Values added in the
   Measurements tab will automatically be added to the Measures folder",
   301931).

   Columns per 303066 `4f6a3da3…`: Code, the code's "…", Test Name, Value, a
   narrow unnamed marker column (a dash, or the "…" that opens a measure's
   dynamic form), Flag, Units.
   ========================================================================= */
type MeasurementCommand = 'detail' | 'template' | 'other-template' | 'calculators' | 'bp-form' | 'phq9-form'

/** Folder-shaped rows (Measures' own keys) → the encounter grid's. */
function useEncounterMeasures(encounter: string, encounterDate: string): MeasurementRow[] {
  const area = useEncounterSession()
  const chart=usePatient().chart
  const measures = useChartRecords('measure')
  const links = area.session.measureLinks ?? {}
  const own = measures
    .filter((r) => r.id_encounter === encounter || links[r.id_measure ?? ''] === encounter)
    .map((r): MeasurementRow => ({
      code: r.str_code ?? '', name: r.str_description ?? '', value: r.str_value ?? '', flag: r.str_abnormal || '-',
      units: r.str_units ?? '', collected: date(r.dtm_collect_date), by: r.str_collect_by, report: r.str_report,
      lower: r.str_normal_lower, upper: r.str_normal_high, id: r.id_measure, collectorNote:r.str_collector_note,source:r.str_interface,
    }))
  const filed = (area.session.measureRows ?? [])
    .filter((r) => r.encounter === encounter&&(!r.chart||r.chart===chart))
    .map((r): MeasurementRow => ({ code: r.code ?? '', name: r.test ?? '', value: r.value ?? '', flag: r.flag ?? '-', units: r.units ?? '', collected: r.collected || encounterDate, fresh: true, marker: r.marker,id:r.id,collectorNote:r.collectorNote,providedCowsRatings:r.providedCowsRatings }))
  return [...own, ...filed]
}

function MeasurementsPage({ encounter, encounterDate, calculator, onCalculator }: {
  encounter: string
  encounterDate: string
  /** the calculator open over the tab (Calculator, or Utilities ▸ Calculators …) */
  calculator: string | null
  onCalculator: (c: string | null) => void
}) {
  const area = useEncounterSession()
  const measurePatient=usePatient()
  const mocaOpen=useOpenWindow();sourceMoca247.use()
  const tbSource=measurePatient.chart==='900173',postCovidMeasure=isPostCovidSource(measurePatient.chart),harbourMeasure=isHarbourClinical(measurePatient.chart),inlineSource=tbSource||postCovidMeasure||harbourMeasure
  const [gadOpen,setGadOpen]=useState(false)
  const savedPostCovidForm=(code:string)=>area.session.measureRows.find(row=>row.chart===measurePatient.chart&&row.encounter===encounter&&row.id===editing?.id&&row.code===code)
  const readAnswers=<T,>(value:string|undefined):T|undefined=>{try{return value?JSON.parse(value) as T:undefined}catch{return undefined}}
  cihTbMeasureCommits.use();useWorkspaceStore();covid704.use();useScreenReport(covid704Outcomes(measurePatient.chart,area.session))
  const [tbLookup,setTbLookup]=useState(false)
  useScreenReport(tbMeasureOutcomes(measurePatient.chart,area.session.measureRows))
  const exportedMeasureRecords=useChartRecords('measure')
  useScreenReport({...root40AdditionalOutcomes(measurePatient.chart),...cihCovidMeasureOutcomes(measurePatient.chart,area.session.measureRows),...cihCoreMeasurementOutcomes(measurePatient.chart,area.session.measureRows),...cihSourceMeasureOutcomes(measurePatient.chart,area.session.measureRows),...cihMeasuresSourceSnapshot(measurePatient.chart,area.session.measureRows)})
  useScreenReport(measurePatient.chart==='900174'?{cihOatCowsMeasureSaved:area.session.measureRows.some(row=>{if(row.chart!==measurePatient.chart||row.encounter!==encounter||row.code!=='84710')return false;try{const total=providedCowsTotal(JSON.parse(row.providedCowsRatings??'{}'));return total!==null&&row.value===String(total)}catch{return false}})}:{})
  const instrumentation = usePBInstrumentation()
  const rows = useEncounterMeasures(encounter, encounterDate)
  // The grid emits the row's identifier on double-click. Reopening a specific
  // saved measurement must identify the record even when its code is repeated.
  // The ABI pair, HoNOS Youth and COWS exercises all use the saved ID.
  const byRecord = (row: MeasurementRow) => !!row.id
    && (row.code === '39984' || row.code === '83612' || row.code === '84710')
  const measureCodeAnchor = (row: MeasurementRow) =>
    `host.mois.row.measure-${pbSlug(String(row.code || row.name || 'new'))}`
  const measureRecordAnchor = (row: MeasurementRow) => row.id ? `host.mois.row.measure-id-${row.id}` : undefined
  const [cur, setCur] = useState(0)
  const [open, setOpen] = useState<MeasurementCommand | null>(null)
  /* Other Template picks a template first, then opens its grid */
  const [template, setTemplate] = useState<MeasureTemplate | null>(null)
  /* which row Measurement Detail is over: a new blank one, or the current */
  const [editing, setEditing] = useState<MeasurementRow | null>(null)
  const dialog = calculator ? 'measure-calculator'
    : open === 'detail' ? 'measurement-detail'
    : open === 'template' ? 'measure-template'
    : open === 'other-template' ? 'measure-template-selection'
    : open === 'calculators' ? 'measure-calculators'
    : open === 'bp-form' ? 'blood-pressure-form'
    : open === 'phq9-form' ? 'phq9-form' : undefined
  useScreenReport(dialog ? { dialog, measurements: rows.length } : { measurements: rows.length })
  useScreenReport({
    ...(harbourMeasure ? {
      harbourMeasureCode: rows[cur]?.code ?? '',
      harbourMeasureFlag: rows[cur]?.flag ?? '',
      harbourMeasureUnits: rows[cur]?.units ?? '',
    } : {}),
    cihEncounterTrainingPressureSaved: area.session.measureRows.some(row =>
      row.chart === measurePatient.chart && row.encounter === encounter
      && row.code === '1950' && row.value === '128/84'),
  })

  /* filing writes the Measures folder's row; this grid reads it back */
  const file = (added: MeasurementRow[]) => {
    if (!added.length) return
    area.update((s) => ({
      ...s,
      measureRows: [...added.map((r) => ({
        id:r.id??nextEntryId(measurePatient.chart),chart:measurePatient.chart,collected: isCihCcmSource(measurePatient.chart)?r.collected||encounterDate||MOIS_TODAY:encounterDate || MOIS_TODAY, by: DESKTOP_USER, code: r.code, test: r.name, value: r.value,collectorNote:r.collectorNote??'',providedCowsRatings:r.providedCowsRatings??'',
        flag: r.flag || '-', units: r.units, status: tbSource?'F':'', clip: '-', encounter,
        /* a PHQ-9 saved from its form carries the form's report and `.*.` (303102) */
        ...(r.report ? { report: r.report } : {}), ...(r.marker ? { marker: r.marker } : {}),
      })), ...(root40CcmKind(measurePatient.chart)?s.measureRows.filter(row=>!added.some(addedRow=>!!addedRow.id&&addedRow.id===row.id&&row.chart===measurePatient.chart&&row.encounter===encounter)):s.measureRows)],
    }))
    setCur(rows.length + added.length - 1)
  }

  /* 77px Task Bar buttons, Other Template 87 (encounter-detail-measurements
     .png: New Record 280–357 … Other Template 665–752) */
  const command = (label: string, onClick: () => void, width = 77) => (
    <button
      className="pb-cmdrow__btn"
      style={{ width }}
      /* namespaced: the chart's own Encounters screen is still behind this
         window and carries a `New Record` of its own */
      data-tutorial-id={`host.mois.command.measure-${pbSlug(label)}`}
      onClick={() => {
        instrumentation?.report('command', { command: `measure-${pbSlug(label)}` })
        onClick()
      }}
    >
      {label}
    </button>
  )


  const patchTb=(row:MeasurementRow,patch:Partial<MeasurementRow>)=>{if(!inlineSource||!row.id)return;area.update(state=>({...state,measureRows:state.measureRows.map(saved=>saved.id===row.id&&saved.chart===measurePatient.chart&&saved.encounter===encounter?{...saved,...('code' in patch?{code:patch.code??''}:{}),...('name' in patch?{test:patch.name??''}:{}),...('value' in patch?{value:patch.value??''}:{}),...('units' in patch?{units:patch.units??''}:{}),...('flag' in patch?{flag:patch.flag||'-'}:{})}:saved)}))}
  const current = rows[cur]
  /* the grid's current values by code, which is what a template retrieves */
  const recorded = Object.fromEntries(rows.map((r) => [r.code, { value: r.value, flag: r.flag === '-' ? '' : r.flag }]))

  return (
    <>
      <div className="pb-cmdrow" style={{ padding: 2 }}>
        {command('New Record', () => {if(inlineSource){file([{code:'',name:'',value:'',flag:'',units:'',fresh:true}]);setCur(0);return} setEditing({ code: '', name: '', value: '', flag: '', units: '', fresh: true }); setOpen('detail') })}
        {command('Delete Record', () => {
          if (!current?.fresh) return
          area.update((s) => {
            const at = s.measureRows.findIndex((r) => r.encounter === encounter && r.code === current.code && r.value === current.value)
            return at < 0 ? s : { ...s, measureRows: s.measureRows.filter((_, i) => i !== at) }
          })
        })}
        {/* every value the chart has for the current row's code, plotted */}
        {command('Graph', () => { if (current) area.open('measurement-graph', { code: current.code }) })}
        {command('Calculator', () => setOpen('calculators'))}
        {command('Template', () => { setTemplate(null); setOpen('template') })}
        {command('Other Template', () => setOpen('other-template'), 87)}
      </div>
      <div style={{ flex: '1 1 auto', minHeight: 0, display: 'flex' }}>
        <PBDataWindow
          flush
          rows={rows}
          current={cur}
          onCurrentChange={setCur}
          onActivate={(r) => { setEditing(r); setOpen('detail') }}
          rowTutorialId={row => byRecord(row) ? measureRecordAnchor(row)! : measureCodeAnchor(row)}
          /* an encounter with no measurements is the grid's white body, no
             "No rows retrieved." (encounter-detail-measurements.png) */
          empty={false}
          /* every column has its painted width, so the header band stops at
             Units (x 996) the way the capture's does: Code 56, "…" 16,
             Test Name 354, Value 130, the marker 16, Flag 60, Units 68
             (encounter-detail-measurements.png; evidence/MATRIX-R0425-code
             … MATRIX-R0429-units) */
          columns={[
            { key: 'code', header: 'Code', width: 56, align: 'center',render:(row,i)=>inlineSource&&i===cur?<PBInput w="100%" value={row.code} data-tutorial-id="host.mois.field.tb-measure-code" onChange={event=>{const code=(postCovidMeasure||harbourMeasure?cihMeasureCodesFor(measurePatient.chart):CIH_TB_MEASURE_CODES).find(c=>c.code===event.target.value||c.quick===event.target.value.toUpperCase());patchTb(row,code?{code:code.code,name:code.name,units:code.units}:{code:event.target.value,name:'',units:''})}}/>:<span data-tutorial-id={byRecord(row) ? measureCodeAnchor(row) : measureRecordAnchor(row)}>{row.code}</span> },
            { key: 'd', header: '', dots: true, width: 16,...(inlineSource?{render:(row:MeasurementRow,i:number)=> <PBButton bare command={i===cur?'tb-measure-code-lookup':'tb-measure-code-lookup-'+(row.id??i)} onClick={()=>{setCur(i);setTbLookup(true)}}>...</PBButton>}: {}) },
            { key: 'name', header: 'Test Name', width: 354 },
            { key: 'value', header: 'Value', width: 130, align: 'center',...(inlineSource?{render:(row:MeasurementRow,i:number)=>i===cur?<PBInput w="100%" value={row.value} data-tutorial-id="host.mois.field.tb-measure-value" onChange={event=>patchTb(row,{value:event.target.value})}/>:row.value}:{}) },
            {
              key: 'm',
              header: '',
              width: 16,
              align: 'center',
              /* a blood pressure's value has a form behind it: F4 in Value, or
                 this "…" (303104; 302837 `17afb92b…`) */
              render: (r) => (isMeasures70457124(measurePatient.chart)&&r.code==='890'&&r.id?<button className='pb-link' style={{color:'#000',textDecoration:'none',background:'#d4d0c8',border:'1px solid #808080',width:'100%',height:16,padding:0,lineHeight:'12px'}} data-tutorial-id={'host.mois.command.source-moca-value-form-'+r.id} onClick={()=>{const saved=area.session.measureRows.find(row=>row.id===r.id&&row.chart===measurePatient.chart&&row.encounter===encounter);if(!localMeasureRecord(measurePatient.chart,r.id!)&&saved)saveLocalMeasureRecord(measurePatient.chart,measureReportRecord(measurePatient.chart,saved));if(localMeasureRecord(measurePatient.chart,r.id!)?.str_code!=='890')return;instrumentation?.report('command',{command:'source-moca-value-form-'+r.id});mocaOpen('cih-source-moca247',{measure:r.id!})}}>{sourceMoca247.get()[r.id]?'.*.':'…'}</button>:postCovidMeasure&&r.code==='40032'?<button className="pb-link" data-tutorial-id="host.mois.command.measure-form-40032" onClick={()=>{instrumentation?.report('command',{command:'measure-form-40032'});setEditing(r);setGadOpen(true)}}>{r.marker==='.*.'?'.*.':'…'}</button>:r.code === '43894'
                /* PHQ-9 TOTAL SCORE: the PATIENT HEALTH QUESTIONNAIRE (303102) */
                ? <button className="pb-link" data-tutorial-id="host.mois.command.measure-form-43894" onClick={() => { instrumentation?.report('command', { command: 'measure-form-43894' }); setEditing(r); setOpen('phq9-form') }}>{r.marker === '.*.' ? '.*.' : '…'}</button>
                : r.code === '1950' || r.code === 'BP'
                ? <button className="pb-link" data-tutorial-id={`host.mois.command.measure-form-${pbSlug(r.code)}`} onClick={() => { instrumentation?.report('command', { command: `measure-form-${pbSlug(r.code)}` }); setEditing(r); setOpen('bp-form') }}>…</button>
                : '-'),
            },
            { key: 'flag', header: 'Flag', width: 60, align: 'center',...(inlineSource?{render:(row:MeasurementRow,i:number)=>i===cur?<PBInput w="100%" value={row.flag} data-tutorial-id="host.mois.field.tb-measure-flag" onChange={event=>patchTb(row,{flag:event.target.value})}/>:row.flag}:isMeasures70457124(measurePatient.chart)?{render:(row:MeasurementRow)=>row.code==='890'&&row.flag==='-'?'':row.flag}:{}) },
            /* "mg/kg; ppm" starts at the column's left edge
               (encounter-measurement-populated.png) */
            { key: 'units', header: 'Units', width: 68,...(inlineSource?{render:(row:MeasurementRow,i:number)=>i===cur?<PBInput w="100%" value={row.units} data-tutorial-id="host.mois.field.tb-measure-units" onChange={event=>patchTb(row,{units:event.target.value})}/>:row.units}:{}) },
          ]}
        />
      </div>

      {tbLookup&&current&&<CihMeasureCodeLookup onClose={()=>setTbLookup(false)} onPick={code=>{patchTb(current,{code:code.code,name:code.name,units:code.units??''});setTbLookup(false)}}/>}
      {open === 'detail' && editing && (
        <MeasurementDetailDialog
          row={editing}
          encounter={encounter}
          onOk={(row) => {
            if (editing.fresh && !editing.code && !editing.value) file([{ ...row, fresh: true }])
            else if(editing.fresh)area.update(state=>({...state,measureRows:state.measureRows.map(saved=>saved.id===row.id?{...saved,code:row.code,test:row.name,value:row.value,units:row.units,flag:row.flag,collectorNote:row.collectorNote??'',providedCowsRatings:row.providedCowsRatings??'',...(isCihCcmSource(measurePatient.chart)?{collected:row.collected??saved.collected}:{})}:saved)}))
            else {const original=area.session.measureRows.find(saved=>saved.id===row.id);if(original)area.update(state=>({...state,measureRows:state.measureRows.map(saved=>saved.id===row.id?{...saved,code:row.code,test:row.name,value:row.value,collectorNote:row.collectorNote??'',providedCowsRatings:row.providedCowsRatings??'',...(isCihCcmSource(measurePatient.chart)?{collected:row.collected??saved.collected}:{})}:saved)}));else if(row.id)saveLocalMeasureRecord(measurePatient.chart,{...exportedMeasureRecords.find(record=>record.id_measure===row.id),...localMeasureRecord(measurePatient.chart,row.id),id_measure:row.id,id_encounter:encounter,str_code:row.code,str_description:row.name,str_value:row.value,str_units:row.units,str_abnormal:row.flag,str_collector_note:row.collectorNote??'',cih_cows_answers:row.providedCowsRatings??'',dtm_collect_date:row.collected})}
            setOpen(null)
            setEditing(null)
          }}
          onClose={() => { setOpen(null); setEditing(null) }}
        />
      )}
      {gadOpen&&postCovidMeasure&&editing&&<CihPostCovidGad7 initial={readAnswers<PostCovidGadAnswers>(savedPostCovidForm('40032')?.cih_postcovid_gad7)} modified={savedPostCovidForm('40032')?.cih_postcovid_form_modified} onClose={()=>{setGadOpen(false);setEditing(null)}} onSave={result=>{const id=editing?.id;if(!id)return;area.update(session=>({...session,measureRows:session.measureRows.map(row=>row.id===id&&row.chart===measurePatient.chart&&row.encounter===encounter?{...row,value:result.total,report:result.report,marker:'.*.',cih_postcovid_gad7:JSON.stringify(result.answers),cih_postcovid_form_modified:result.modified}:row)}))}}/>}
      {open === 'phq9-form' && (
        <Phq9FormWindow
          initial={postCovidMeasure?readAnswers<import('../data/measureEntry').Phq9Answers>(savedPostCovidForm('43894')?.cih_postcovid_phq9):undefined}
          modified={postCovidMeasure?savedPostCovidForm('43894')?.cih_postcovid_form_modified:undefined}
          onSave={(r) => {
            if(postCovidMeasure&&editing?.id){area.update(session=>({...session,measureRows:session.measureRows.map(row=>row.id===editing.id&&row.chart===measurePatient.chart&&row.encounter===encounter?{...row,value:r.total,flag:r.flag,report:r.report,marker:'.*.',cih_postcovid_phq9:JSON.stringify(r.answers),cih_postcovid_form_modified:r.modified}:row)}));return}
            if (editing?.fresh && !editing.value) {
              file([{ code: '43894', name: 'PHQ-9 TOTAL SCORE', value: r.total, flag: r.flag, units: '', report: r.report, marker: '.*.', fresh: true }])
              /* a second Save Form updates the form, it does not file again */
              setEditing({ ...editing, value: r.total })
            }
          }}
          onClose={() => { setOpen(null); setEditing(null) }}
        />
      )}
      {open === 'bp-form' && (
        <BloodPressureFormWindow
          initial={editing?.value.includes('/') ? { systolic: editing.value.split('/')[0], diastolic: editing.value.split('/')[1] } : undefined}
          onSave={(reading) => {
            const value = `${reading.systolic}/${reading.diastolic}`
            if (editing?.fresh && !editing.value) {
              file([{ code: '1950', name: 'BLOOD PRESSURE (SYSTOLIC/DIASTOLIC)', value, flag: '-', units: 'mm Hg', fresh: true }])
            }
          }}
          onClose={() => { setOpen(null); setEditing(null) }}
        />
      )}
      {open === 'template' && (root40CcmKind(measurePatient.chart)&&template?.name==='PH COVID Daily Monitoring Form'?<CihRoot40SymptomTemplate encounter={encounter} initial={Object.fromEntries(rows.filter(row=>row.collectorNote?.startsWith('Source70472831 Case/Contact Wordv5 literal field;')).map(row=>[row.name,row.value]))} onSave={file} onClose={()=>setOpen(null)}/> : isMeasures70457124(measurePatient.chart)&&sourceMeasurePanel(template?.name??'') ? <CihSourceMeasurePanel247 panel={sourceMeasurePanel(template!.name)!} encounter={encounter} date={encounterDate} onClose={()=>setOpen(null)}/> :
        <MeasureTemplateGridDialog
          title={template?.name ?? defaultMeasureTemplate.name}
          /* ENCOUNTER WINDOW is the one template whose measure list was
             captured. Another one opens its grid empty rather than showing
             the encounter measures under someone else's name. */
          slots={!template || template.name === defaultMeasureTemplate.name
            ? defaultMeasureTemplate.slots
            : cihSourceMeasureSlots(measurePatient.chart,template.name)}
          /* "If the template is entered from the Encounter Detail Window, the
             measurements will pull from records associated to the Encounter"
             (303070) */
          initial={recorded}
          onSave={(added) => { file(added.filter((r) => recorded[r.code]?.value !== r.value)); setOpen(null) }}
          onClose={() => setOpen(null)}
        />
      )}
      {open === 'other-template' && (
        <MeasureTemplateSelectionDialog
          onOpen={(t) => { captureCovid704Baseline(measurePatient.chart,encounter,t.name,area.session);setTemplate(t); setOpen('template') }}
          onClose={() => setOpen(null)}
        />
      )}
      {open === 'calculators' && !calculator && (
        <MeasureCalculatorsDialog
          onOpen={(c) => { onCalculator(c); setOpen(null) }}
          onClose={() => setOpen(null)}
        />
      )}
      {calculator && (
        <MeasureCalculatorDialog
          calculator={calculator}
          sourceMeasurements={isPhaseI175Measures(measurePatient.chart)?rows:undefined}
          onSave={(row) => { file([row]); onCalculator(null) }}
          onClose={() => onCalculator(null)}
        />
      )}
    </>
  )
}

/* ============================================================================
   Service(s) — the service events recorded against this encounter.

   `New…` picks the episode the event belongs to first — MOIS will not file a
   service event outside one of the patient's episodes — and then opens the
   Patient Service Event window over it (reference/
   encounter-service-event-populated.png, v02.31). `Edit…` opens the same
   window over the selected event.
   ========================================================================= */
/* ============================================================================
   MOIS - Search Window — the `Attending` ellipsis.

   Every provider and provider group on file. A group's Members column lists
   the providers it stands for, which is how a lesson can tell the two apart.
   ========================================================================= */
function ProviderSearchDialog({ onPick, onClose }: {
  onPick: (row: ProviderSearchRow) => void
  onClose: () => void
}) {
  const [search, setSearch] = useState('')
  const [cur, setCur] = useState(0)
  const rows = providerSearchRows.filter((r) => (
    r.name.toUpperCase().includes(search.trim().toUpperCase())
  ))
  const row = rows[Math.min(cur, rows.length - 1)]
  return (
    <PickListWindow<ProviderSearchRow>
      window={{
        id: 'provider-search',
        title: 'MOIS - Search Window',
        onClose,
        zIndex: 95,
        windowStyle: { width: 'min(880px, 100%)', height: 'min(600px, 100%)' },
      }}
      band={<LookupBand>Provider List</LookupBand>}
      search={(
        <SearchForRow
          style={{ gap: 4, padding: '3px 4px', flex: 'none' }}
          input={<PBLookup w="100%" value={search} onChange={setSearch} name="provider-search" />}
        />
      )}
      gridBox={{ ...GRID_BOX, padding: '0 4px' }}
      grid={{
        columns: [
          { key: 'name', header: 'Name', width: 210 },
          { key: 'role', header: 'Role', width: 150 },
          { key: 'type', header: 'Type', width: 96 },
          { key: 'members', header: 'Members' },
          { key: 'status', header: 'Status', width: 56, align: 'center' },
        ],
        rows,
        current: Math.min(cur, Math.max(0, rows.length - 1)),
        onCurrentChange: setCur,
        onActivate: (r) => onPick(r),
        rowTutorialId: (r) => `host.mois.row.provider-${pbSlug(String(r.name))}`,
        empty: 'No provider matches.',
      }}
      footer={(
        <PickButtons
          className="pb-row"
          style={{ justifyContent: 'center', gap: 14, padding: '8px 0 10px', flex: 'none' }}
          size={{ minWidth: 108 }}
          buttons={[
            { label: 'Select', command: 'select-provider', disabled: !row, onClick: () => row && onPick(row) },
            { label: 'Cancel', onClick: onClose },
          ]}
        />
      )}
    />
  )
}

/* ============================================================================
   Detail / Coding.

   Placed where the v02.31.23 TRAINING capture paints it, x and y from the
   tab page's top-left (encounter-detail-coding.png; evidence/MATRIX-R0448-
   resource … MATRIX-R0474-general-note): captions at 6 and their boxes at
   95 on a 19px pitch; the right-hand captions set right against their boxes
   at 368; a hairline under Payor, under the two Visit Reason rows, and
   under the Coding header and each of its three rows, all 547 long; and the
   coding matrix on a 91px pitch — Procedure two codes, Health Issue five,
   Service four. Resource is a greyed read-only box (the resource the
   encounter was booked on).

   Visit Mode prints the name behind its stored SNOMED CT concept —
   data/clinicManagement `VISIT_MODE_CONCEPTS` (301931 `a9bd769a…`).
   ========================================================================= */
const CODE_SLOTS: [string, number][] = [
  ['Procedure:', 2],
  ['Health Issue:', 5],
  ['Service:', 4],
]
/* each matrix row's tdt_encounter column stem: Code n is `<stem>_n` (the
   workbook's Matrix rows 463–473: str_proc_code_1–2, str_diag_code_1–5,
   str_fee_code_1–4) */
const CODE_COLUMN: Record<string, string> = {
  'Procedure:': 'str_proc_code', 'Health Issue:': 'str_diag_code', 'Service:': 'str_fee_code',
}
const CODE_X = (i: number) => 95 + 91 * i

/** `2026/09/16 12:01:33` + user → `2026.09.16  12:01  USER`, the way the
    page's foot prints a record stamp (11.37.36) */
const recordStamp = (when?: string, who?: string) => {
  if (!when) return ''
  const [day, time = ''] = when.split(' ')
  return [date(day), time.slice(0, 5), who ?? ''].filter(Boolean).join('  ')
}

function CodingPage({ record, docuStatus, onChange }: { record?: MoisRecord; docuStatus?: string; onChange?: (key: string, value: string) => void }) {
  const patient=usePatient()
  const billingSource=isBilling252(patient.chart)
  const mode = record?.str_visit_mode ? VISIT_MODE_CONCEPTS[record.str_visit_mode]?.name ?? CIH_VISIT_MODE_NAMES[record.str_visit_mode] ?? record.str_visit_mode : ''
  const location = record?.str_service_location ?? ''
  /** a control whose vertical centre is `y` */
  const at = (x: number, y: number, node: ReactNode, style?: React.CSSProperties) => (
    <div style={{ position: 'absolute', left: x, top: Math.round(y - 9.5), height: 19, display: 'flex', alignItems: 'center', ...style }}>{node}</div>
  )
  const right = (y: number, text: string) => at(0, y, <span>{text}</span>, { width: 362, justifyContent: 'flex-end' })
  const rule = (y: number) => <div style={{ position: 'absolute', left: 0, top: y, width: 547, height: 1, background: '#c9c9c9' }} />
  const caption = { fontWeight: 700, color: 'var(--pb-text-head)' }
  return (
    <div style={{ position: 'relative', flex: '1 1 auto', minHeight: 420, background: 'var(--pb-face)' }}>
      {at(6, 18.5, <span>Resource:</span>)}
      {at(95, 18.5, <PBInput w={182} readOnly defaultValue={record?.str_resource ?? ''} />)}
      {at(6, 37.5, <span>Room:</span>)}
      {at(95, 37.5, <PBInput w={58} {...(billingSource?{value:record?.str_room_number??'',onChange:(event:React.ChangeEvent<HTMLInputElement>)=>onChange?.('str_room_number',event.target.value),'data-tutorial-id':'host.mois.field.billing252-room'}:{defaultValue:record?.str_room_number??''})} />)}
      {at(6, 56.5, <span>Docu. Status:</span>)}
      {at(95, 56.5, <><PBInput key={docuStatus ?? 'x'} w={25} align="center" defaultValue={docuStatus ?? record?.str_status_docu ?? ''} data-tutorial-id="host.mois.field.docu-status" /><span style={{ marginLeft: 8 }}>(C = Complete)</span></>)}
      {at(6, 75.5, <span>Billing Status:</span>)}
      {at(95, 75.5, <><PBInput w={25} align="center" defaultValue={record?.str_status_bill ?? ''} /><span style={{ marginLeft: 8 }}>(B = Billed)</span></>)}
      {at(6, 94.5, <span>Payor:</span>)}
      {at(95, 94.5, <PBSelect options={[...new Set(['', record?.str_payor ?? '', 'MSP', 'ICBC', 'WCB',...(billingSource?['Patient']:[])])]} {...(billingSource?{value:record?.str_payor??'',onChange:(event:React.ChangeEvent<HTMLSelectElement>)=>onChange?.('str_payor',event.target.value),'data-tutorial-id':'host.mois.field.billing252-payor'}:{defaultValue:record?.str_payor??''})} w={88} />)}

      {right(18.5, 'Appt Status:')}
      {/* tdt_encounter.str_appt_status (MATRIX-R0449), the header's own
          code list */}
      {at(368, 18.5, <PBDropDownDataWindow
        columns={APPT_STATUS_COLUMNS}
        rows={apptStatusCodes}
        tutorialId={cihProgrammeProfile(patient.chart)?.kind==='ngc'?'host.mois.field.cih-programme-appt-status':undefined}
        value={record?.str_appt_status ?? ''}
        onSelect={row => onChange?.('str_appt_status', row.code)}
        display="code"
        w={56}
        listW={APPT_STATUS_LIST_W}
      />)}
      {right(37.5, 'Service Location:')}
      {at(368, 37.5, <PBSelect options={[...new Set(['', location, 'HOME', 'CLINIC', ...serviceLocations.map(row => row.name),...(isProgramme251(patient.chart)&&programme251.get().fixture===VAL251_LSW_FIXTURE?['Valemount']:[])])]} value={location} onChange={event => onChange?.('str_service_location', event.target.value)} data-tutorial-id="host.mois.field.cih-coding-location" w={171} />)}
      {right(56.5, 'Visit Mode:')}
      {at(368, 56.5, <PBSelect options={[...new Set(['', mode, 'DIRECT ENCOUNTER WITH CLIENT ALONE', 'TELEPHONE WITH CLIENT ALONE', 'TELEPHONE WITH CLIENT AND THIRD PARTY', 'ONLINE CALL WITH CLIENT ALONE', 'ONLINE CALL WITH CLIENT AND THIRD PARTY', 'CLIENT PORTAL WITH CLIENT ALONE', 'ONLINE CHAT WITH CLIENT ALONE', 'ONLINE CHAT WITH CLIENT AND THIRD PARTY', 'TELEMEDICINE WITH CLIENT ALONE'])]} value={mode} onChange={event => onChange?.('str_visit_mode', event.target.value)} data-tutorial-id="host.mois.field.cih-coding-mode" w={362} />)}
      {right(75.5, 'Priority:')}
      {/* str_priority (MATRIX-R0455), str_encompassing_encounter (R0457) */}
      {at(368, 75.5, <PBSelect options={[...new Set(['', record?.str_priority ?? '', 'ROUTINE', 'URGENT'])]} defaultValue={record?.str_priority ?? ''} w={171} />)}
      {right(94.5, 'Encounter Ref.:')}
      {at(368, 94.5, <PBInput w={171} defaultValue={record?.str_encompassing_encounter ?? ''} />)}

      {rule(106)}
      {/* two Visit Reason rows, each a code lookup and its own text box */}
      {at(6, 117.5, <span>Visit Reason:</span>)}
      {/* Code 1 / Code 2 are tdt_encounter.str_rfe_code_1 / _2, the reason-
          for-encounter codes (SNOMED in str_rfe_code_n_source); Description 1
          is str_appt_note (the workbook's Matrix rows 458–461). The second
          text box is blank under a filled first one in encounter-detail-
          coding.png, so the visit reason is not repeated there. */}
      {at(95, 117.5, <PBLookup w={79} defaultValue={record?.str_rfe_code_1 ?? ''} fieldId="host.mois.field.rfe-code-1" />)}
      {at(186, 117.5, <PBInput w={323} defaultValue={record?.str_appt_note ?? ''} />)}
      {at(95, 138, <PBLookup w={79} defaultValue={record?.str_rfe_code_2 ?? ''} />)}
      {at(186, 138, <PBInput w={323} />)}
      {rule(151)}

      {/* the coding matrix, its captions in the header navy */}
      {at(6, 163, <span style={caption}>Coding:</span>)}
      {[0, 1, 2, 3, 4].map((i) => at(CODE_X(i), 163, <span style={caption}>Code {i + 1}</span>, { width: 79, justifyContent: 'center' }))}
      {rule(175)}
      {CODE_SLOTS.map(([label, n], row) => {
        const y = 184 + row * 20
        return (
          <div key={label}>
            {at(6, y, <span>{label}</span>)}
            {Array.from({ length: n }, (_, i) => <div key={i}>{at(CODE_X(i), y, <PBLookup w={79} {...(billingSource?{value:record?.[`${CODE_COLUMN[label]}_${i+1}`]??'',onChange:(value:string)=>onChange?.(`${CODE_COLUMN[label]}_${i+1}`,value),fieldId:`host.mois.field.billing252-${CODE_COLUMN[label]}-${i+1}`}:{defaultValue:record?.[`${CODE_COLUMN[label]}_${i+1}`]??''})} />)}</div>)}
            {rule(y + 11)}
          </div>
        )
      })}

      {at(6, 251, <span>General Note:</span>)}
      <div style={{ position: 'absolute', left: 95, top: 244 }}>
        {/* the header's General Note again: str_office_note (MATRIX-R0474) */}
        <PBTextArea w={443} style={{ height: 106 }} defaultValue={record?.str_office_note ?? ''} />
      </div>

      {/* The record stamp at the foot of the page (Drive Mois 2026-09-20
          11.37.36, at 2.28×): a light rule the page's full width 52px above
          its bottom edge, then `Created:` and `Last Modified:` 41 and 25px
          above it, the captions at 6 and the stamps at 95 —
          `2026.09.16  12:01  <user>`, tdt_encounter's stp_date_create /
          stp_user_create and stp_date_modify / stp_user_modify. */}
      <div style={{ position: 'absolute', left: 0, right: 0, bottom: 51, height: 1, background: '#cdcdcd' }} />
      {[['Created:', record?.stp_date_create, record?.stp_user_create, 41], ['Last Modified:', record?.stp_date_modify, record?.stp_user_modify, 25]].map(([label, when, who, up]) => (
        <div key={label as string} style={{ position: 'absolute', left: 0, right: 0, bottom: (up as number) - 8, height: 16, display: 'flex', alignItems: 'center' }}>
          <span style={{ position: 'absolute', left: 6 }}>{label}</span>
          <span style={{ position: 'absolute', left: 95, whiteSpace: 'pre' }} data-tutorial-id={`host.mois.field.encounter-${pbSlug(String(label))}`}>{recordStamp(when as string | undefined, who as string | undefined)}</span>
        </div>
      ))}
    </div>
  )
}
