import {isE2e267,e2e267DefaultMethod,e2e267Methods,e2e267Recipient,e2e267,e2e267CanQueue,e2e267MarkQueued,e2e267SavedDocument,e2e267FileBytes} from '../data/cih-e2e267-source'
import {CihE2e267DistributionTools} from './CihE2e267Tools'
import {isPostCovidSource,postCovidSavedLetter,queuePostCovidLetter,retainPostCovidLetter} from '../data/cih-postcovid-source'
import {isCihPowerChartCarePlanChart,useCihPowerChartCarePlanSource,cihPowerChartCanQueue,markCihPowerChartLocalQueued,CIH_PC_CAREPLAN_CODE,CIH_PC_CAREPLAN_CODE_SYSTEM} from '../data/cih-powerchart-careplan-source'
import {isAdmin110,admin110ActualLetter,printAdmin110Document} from '../data/cih-admin110-source'
import {PrintPreviewWindow} from './PrintPreviewWindow'
import {wdnySource,wdnySavedLines,saveWdnyLetter} from '../data/cih-wdny-source'
import {CihWdnySend} from './CihWdnyWindows'
import {isWdnyChart} from '../data/cih-wdny-source'
import {CihRncOrderLetter} from './CihRncOrderLetter'
import {cihRncDraft} from '../data/cih-rnc-letter-source'
import {isCihRncChart} from '../data/cih-rnc-letter-source'
import {CihOrderProviderLookup} from './cih-order-lookups'
import {useEncounterSession} from '../host/encounterArea'
import { useEffect, useState, type ReactNode } from 'react'
import { useChartExport } from '../data/chart-records'
import { cihOrderExport, saveCihOrder, useCihOrderSession } from '../data/cih-order-records'
import { addLetterDistribution } from '../data/chartSession'
import {
  DEFAULT_TEMPLATE, DESKTOP_PROVIDER, DOC_TYPE_OF, beginLetter, consultOrders, currentOrderId, letterBody, letterHeader, letterOrder, setLetterFlow, useLetterFlow,
} from '../data/letterFlow'
import {
  nowStamp, useAttachedLetters, useFaxLog, useOrderResponses, useSessionDocDistributions, useStandardReferralMode,
} from '../data/letterDocs'
import { ORDER_STATUS_ROWS } from '../data/orderVocab'
import { MOIS_TODAY } from '../data/patients'
import { LW } from '../data/letterWriter'
import { usePatient } from '../data/patient-context'
import { PBBand, PBButton, PBCheckbox, PBDataWindow, PBInput, PBLookup, PBMessageBox, PBRadio, PBSelect, PBTextArea, pbSlug } from '../pb'
import { useScreenReport } from '../host/screen-state'
import { registerAreaWindow, type AreaWindowProps } from './areaWindowRegistry'
import { registerConfirmCurrent } from '../host/confirmCurrent'
import { DialogButton, WorkspaceDialogFrame } from './WorkspaceDialogFrame'
import { DialogFooter } from './formKit'
import { PatientFieldRow, patientPhn } from './patientKit'

/* ============================================================================
   The windows around the Letter Writer that open by name.

     select-consultation-order  303589 `4ac477c4…` — Action ▸ Create Referral
                                Note's first window: the chart's
                                consultation orders, then Create New Order /
                                Open Selected Order / Cancel.
     order-detail               303589 `b767f85a…` — the modal Order Detail,
                                whose `Create Referral Note...` reaches the
                                template list.
     send-information-request   2961349 `b6c1e819…` / `dbab69f9…` — the Send
                                window Create Information Request opens:
                                Document Type, Author, Primary Recipient,
                                Send As, Report, Next... / Cancel.
     create-distribution        303589 `87ae0c73…`, 2961349 `24dd02c9…` —
                                Distribute... on the Letter Writer: the letter's
                                header, the Recipient Distribution grid with
                                a Method drop-down, the Report (Read Only)
                                pane, Distribute (F2) / Cancel.

   Added for 303589 / 2961349 / 2616562 (stream C3):
     - Select Consultation Order in Standard Mode (APP SETTING Referral Mode
       = S) goes straight to Order Detail on the Orders folder's current
       order (303589 `a6252ce4…`), and Order Detail then carries Standard
       Mode's footer — Paste Provider Address…, Spelling…, Save (F2),
       Save / Close, Cancel, Quick Print, Print, Paste Encounter Note — and
       its Appointment Booking group (`2301b448…`). Print opens the Referral
       Note selection window (screens/StandardReferralWindows.tsx).
     - Create Referral Note… on an Order that already has a letter opens the
       Attached Letters window (`e5cee8b0…`, screens/LetterResponseWindows.tsx).
     - Create Distribution: a letter written in the Letter Writer shows the
       PDF Preview pane with its Filesize and Print button (`4464d8df…`,
       2616562 `c6bfdd98…`); a plain-text report keeps Report (Read Only)
       (2961349 `d7d34094…`). Method FAX queues the letter to SRFax (the
       "Success: Fax Queued" box, 2616562 `c85ea0f7…`), and its Distribution
       row reads QUEUED. Distribute (F2) marks the attached letter (or the
       Information Request response) DISTRIBUTED.
   ========================================================================= */

const dot = (v?: string) => (v ?? '').split(' ')[0]!.replace(/\//g, '.')

/** The yellow two-line patient block Order Detail and Letter Setup share. */
function useCihChartOrders() {
  const data = useChartExport(); const patient = usePatient(); const session = useCihOrderSession()
  return cihOrderExport(data, patient.chart, session)
}

function PatientBlock() {
  const p = usePatient()
  return (
    <div style={{ background: '#ffffc0', padding: '2px 10px', borderBottom: '1px solid #9a9a9a', flex: 'none' }}>
      <PatientFieldRow fields={[
        { label: 'FIRST:', value: p.first, w: 150 }, { label: 'MIDDLE:', value: p.middle, w: 130 },
        { label: 'LAST:', value: p.last, w: 170 }, { label: 'DoB:', value: p.dob, w: 90 }, { value: p.sex },
      ]} />
      <PatientFieldRow fields={[
        { label: 'PHN:', value: patientPhn(p), w: 160 }, { label: 'Home:', value: p.home, w: 120 },
        { label: 'Work:', value: p.work, w: 120 },
        { node: <><span style={{ textDecoration: 'underline' }}>Cell:</span>&nbsp;<b>{p.cell}</b></> },
      ]} />
    </div>
  )
}

/* --- Select Consultation Order ------------------------------------------ */
function SelectConsultationOrderWindow({ close, open }: AreaWindowProps) {
  const data = useCihChartOrders()
  const rows = consultOrders(data).map((r) => ({
    id: r.id_order ?? '', date: dot(r.dtm_ord_date), type: r.str_order_type ?? '',
    to: r.str_performed_by ?? '', code: r.str_code ?? '', description: r.str_description ?? r.str_code_term ?? '',
  }))
  const flow = useLetterFlow()
  const [cur, setCur] = useState(() => Math.max(0, rows.findIndex((r) => r.id === letterOrder(data, flow.orderId)?.id_order)))
  const go = (orderId: string | null) => {
    setLetterFlow({ orderId, recipient: '' })
    close()
    open('order-detail', { orderId })
  }
  /* Standard Mode has no order picker: Create Referral Note opens Order
     Detail on the order the Orders folder is on (303589 `a6252ce4…`) */
  const standard = useStandardReferralMode()
  useEffect(() => {
    if (standard) go(currentOrderId() ?? rows[0]?.id ?? null)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [standard])
  return (
    <WorkspaceDialogFrame id="select-consultation-order" title="Select Consultation Order" width={682} height={500} onClose={close} controls={false}>
      <div style={{ flex: '1 1 auto', minHeight: 0, display: 'flex', flexDirection: 'column', margin: 12, border: '1px solid #646464' }}>
        <PBBand>Order list</PBBand>
        <PBDataWindow
          rows={rows}
          current={cur}
          onCurrentChange={setCur}
          onActivate={(r) => go(r.id)}
          rowTutorialId={(r) => `host.mois.row.consultation-order-${pbSlug(r.date)}-${pbSlug(r.description)}`}
          columns={[
            { key: 'date', header: 'Date', width: 68 },
            { key: 'type', header: 'Order Type', width: 104 },
            { key: 'to', header: 'Referred To', width: 124 },
            { key: 'code', header: 'Code', width: 56 },
            { key: 'description', header: 'Description' },
          ]}
          empty="No consultation orders on file."
        />
      </div>
      <DialogFooter gap={10} padding="0 0 12px">
        <DialogButton id="create-new-order" width={168} onClick={() => go(null)}>Create New Order</DialogButton>
        <DialogButton id="open-selected-order" width={168} isDefault onClick={() => rows[cur] && go(rows[cur]!.id)}>Open Selected Order</DialogButton>
        <DialogButton id="consultation-order-cancel" width={168} onClick={close}>Cancel</DialogButton>
      </DialogFooter>
    </WorkspaceDialogFrame>
  )
}

/* --- Order Detail ---------------------------------------------------------
   Modal: you cannot go back to another MOIS window until it is complete.
   The Referral Text box is the Order's Record Report / Comment — the blue
   field the Letter Writer reads back into. */
const ORDER_STATUSES = ORDER_STATUS_ROWS.map((s) => s.status)
/* The Status drop-down is Order Management's (2961349 `2d067ff2…`, one table
   in data/orderVocab.ts), keyed by the HL7 codes the Order window's ST column
   shows. Two more codes were decoded here, for exports that write the older
   spellings: RA for results available (HL7 A) and CT for completed (CM).
   In the bundled chart export (chart-87288, 28 orders) CT occurs once, on
   order 522660, which has no Order Type and so never reaches this window;
   RA does not occur at all. That export's consultation orders also carry SP
   (4) and RO (2), which neither table decodes, so they open on IN PROCESS
   like any other unknown code. */
const STATUS_ALIASES: Record<string, string> = { RA: 'A', CT: 'CM' }
const STATUS_WORD: Record<string, string> = Object.fromEntries([
  ...ORDER_STATUS_ROWS.map((s) => [s.code, s.status]),
  ...Object.entries(STATUS_ALIASES).map(([alias, code]) => [alias, ORDER_STATUS_ROWS.find((s) => s.code === code)!.status]),
])

function OrderDetailWindow({ args, close, open }: AreaWindowProps) {
  const data = useCihChartOrders()
  const p = usePatient()
  const orderId = typeof args.orderId === 'string' ? args.orderId : null
  const order = orderId ? consultOrders(data).find((r) => r.id_order === orderId) : undefined
  const [text, setText] = useState(order?.str_note ?? '')
  const standard = useStandardReferralMode()
  const [letters] = useAttachedLetters()
  const attached = letters.filter((l) => l.chart === p.chart && l.orderId === order?.id_order)
  const rnc=isCihRncChart(p.chart),area=useEncounterSession()
  const [rncValues,setRncValues]=useState<Record<string,string>>({description:order?.str_description??'',recipient:order?.str_performed_by??'',date:dot(order?.dtm_ord_date)||MOIS_TODAY,status:order?.str_status??'IP'})
  const [rncRecipient,setRncRecipient]=useState(false),[rncRequired,setRncRequired]=useState(false)
  const rncOrderId=order?.id_order??`cih-rnc-order-${p.chart}`
  const [bookedBy, setBookedBy] = useState('')
  const [saved, setSaved] = useState(false)
  const save = () => {
    if(rnc){if(!rncValues.description?.trim()||!rncValues.recipient?.trim()||!area.session.saved.some(e=>e.id===area.activeEncounter)){setRncRequired(true);return false}saveCihOrder(p.chart,{...(order??{}),id_order:rncOrderId,id_chart:p.chart,id_encounter:area.activeEncounter!,dtm_ord_date:rncValues.date!.replaceAll('.','/'),str_order_type:'CONSULTATION',str_order_by:DESKTOP_PROVIDER,str_status:rncValues.status??'IP',str_description:rncValues.description!,str_performed_by:rncValues.recipient!,str_note:text,str_code:rncValues.description==='SEXUALLY TRANSMITTED INFECTIOUS DISEASE'?'8088009':'',str_code_system:rncValues.description==='SEXUALLY TRANSMITTED INFECTIOUS DISEASE'?'SNOMED-CT':'',cih_source_page:'153356708'});setSaved(true);setRncRequired(false);return true}
    saveCihOrder(p.chart, { ...(order ?? {}), id_order: order?.id_order ?? 'cih-referral-order', dtm_ord_date: order?.dtm_ord_date ?? MOIS_TODAY.replace(/\./g,'/'), str_order_type: 'CONSULTATION', str_order_by: order?.str_order_by ?? DESKTOP_PROVIDER, str_status: order?.str_status ?? 'IP', str_note: text }); setSaved(true)
  }
  useScreenReport({ referralMode: standard ? 'standard' : 'new', attachedLetters: attached.length, referralTextSaved: saved && !!text.trim() })
  const field = (label: string, value: string, w: number, dots = false) => (
    <>
      <span className="pb-form__label" style={{ textAlign: 'right' }}>{label}</span>
      {rnc&&['Description:','Referred To:','Order Date:'].includes(label)?(label==='Referred To:'?<PBLookup name='cih-rnc-order-recipient' w={w} value={rncValues.recipient??''} readOnly onDots={()=>setRncRecipient(true)}/>:<PBInput w={w} data-tutorial-id={'host.mois.field.cih-rnc-order-'+(label==='Description:'?'description':'date')} value={rncValues[label==='Description:'?'description':'date']??''} onChange={event=>setRncValues(all=>({...all,[label==='Description:'?'description':'date']:event.target.value}))}/>):dots ? <PBLookup w={w} defaultValue={value} /> : <PBInput w={w} defaultValue={value} />}
    </>
  )
  return (
    <WorkspaceDialogFrame id="order-detail" title="Order Detail" width={763} height={708} onClose={close} controls={false}>
      <div style={{ margin: '8px 10px 0', border: '1px solid #646464', display: 'flex', flexDirection: 'column', flex: '1 1 auto', minHeight: 0 }}>
        <PBBand>Order Information</PBBand>
        <PatientBlock />
        <fieldset style={{ margin: '6px 8px 0', border: '1px solid #c8c8c8', padding: '2px 8px 6px' }}>
          <legend>Order Information</legend>
          <div style={{ display: 'grid', gridTemplateColumns: '90px 200px 90px 1fr', rowGap: 3, columnGap: 6, alignItems: 'center' }}>
            {field('Order Date:', dot(order?.dtm_ord_date) || MOIS_TODAY, 82)}
            {field('Code:', order?.str_code ?? '', 110, true)}
            {field('Order By:', order?.str_order_by ?? DESKTOP_PROVIDER, 180, true)}
            {field('Description:', order?.str_description ?? '', 280)}
            {field('Order Type:', 'CONSULTATION', 110)}
            <span className="pb-form__label" style={{ textAlign: 'right' }}>Status:</span>
            <span className="pb-row" style={{ gap: 6 }}>
              <PBSelect w={130} options={ORDER_STATUSES} value={rnc?STATUS_WORD[rncValues.status??'IP']:undefined} onChange={rnc?event=>setRncValues(all=>({...all,status:ORDER_STATUS_ROWS.find(row=>row.status===event.target.value)?.code??'IP'})):undefined} data-tutorial-id={rnc?'host.mois.field.cih-rnc-order-status':undefined} defaultValue={rnc?undefined:STATUS_WORD[order?.str_status ?? 'IP'] ?? 'IN PROCESS'} />
              <span className="pb-form__label">Priority:</span><PBInput w={70} defaultValue={order?.str_priority_code ?? 'ROUTINE'} />
            </span>
          </div>
        </fieldset>
        <fieldset style={{ margin: '4px 8px 0', border: '1px solid #c8c8c8', padding: '2px 8px 6px' }}>
          <legend>Detail Information</legend>
          <div style={{ display: 'grid', gridTemplateColumns: '90px 280px 80px 1fr', rowGap: 3, columnGap: 6, alignItems: 'center' }}>
            {field('Referred To:', order?.str_performed_by ?? '', 270, true)}
            {field('Facility:', '', 180)}
            {field('Copies To:', order?.str_copy_to ?? '', 270, true)}
            {field('Facility Ref.:', '', 180)}
            {field('Transcribed:', '', 270)}
            {field('Facility Loc.:', '', 180)}
            <span className="pb-form__label" style={{ textAlign: 'right' }}>Payor:</span><PBSelect w={110} options={['']} />
          </div>
        </fieldset>
        {standard && (
          /* 303589 `2301b448…`: Appointment Booking beside Detail Information */
          <fieldset data-tutorial-id="host.mois.group.appointment-booking" style={{ margin: '4px 8px 0', border: '1px solid #c8c8c8', padding: '2px 8px 6px' }}>
            <legend>Appointment Booking</legend>
            <div className="pb-row" style={{ gap: 12 }}>
              <span className="pb-form__label">Responsibility:</span>
              <PBRadio name="order-booking" label="OFFICE" checked={bookedBy === 'OFFICE'} onChange={() => setBookedBy('OFFICE')} tutorialId="host.mois.field.booking-office" />
              <PBRadio name="order-booking" label="PATIENT" checked={bookedBy === 'PATIENT'} onChange={() => setBookedBy('PATIENT')} tutorialId="host.mois.field.booking-patient" />
              <span className="pb-form__label" style={{ marginLeft: 16 }}>Date / Time:</span><PBInput w={82} /><PBInput w={40} defaultValue=":" />
              <span className="pb-form__label" style={{ marginLeft: 16 }}>Notify:</span><PBCheckbox label="Patient Notified" />
            </div>
          </fieldset>
        )}
        <fieldset style={{ margin: '4px 8px 6px', border: '1px solid #c8c8c8', padding: '2px 6px 6px', flex: '1 1 auto', display: 'flex', minHeight: 0 }}>
          <legend>Referral Text</legend>
          <PBTextArea
            value={text}
            onChange={(e) => setText(e.target.value)}
            data-tutorial-id="host.mois.field.referral-text"
            style={{ flex: '1 1 auto', width: '100%', background: LW.populator, fontFamily: '"Lucida Console", monospace', resize: 'none' }}
          />
        </fieldset>
        <div className="pb-row" style={{ padding: '0 10px 4px', gap: 0, flex: 'none' }}>
          <span style={{ width: 90 }}>Source:</span><span style={{ width: 110 }}>SYSTEM</span>
          <span style={{ width: 80 }}>Sent Date:</span><span>{dot(order?.dtm_ord_date)}</span>
          <span className="pb-row__spacer" /><span className="pb-link" style={{ color: LW.link }}>UNSIGNED</span>
        </div>
      </div>
      {rncRecipient&&<CihOrderProviderLookup sourceProfile='rnc' onClose={()=>setRncRecipient(false)} onPick={name=>{setRncValues(all=>({...all,recipient:name}));setRncRecipient(false)}}/>}{rncRequired&&<div role='alert'>Enter the supplied Description and recipient, and select this chart’s saved Encounter before creating the local referral draft.</div>}
      <div className="pb-row" style={{ gap: 6, padding: '8px 10px 10px', flex: 'none' }}>
        {standard && (
          /* 303589 `2301b448…`: Paste Provider Address... pastes the Referred
             To provider's address into Referral Text */
          <DialogButton id="order-detail-paste-provider-address" width={126} onClick={() => setText((t) => `${order?.str_performed_by ?? 'Dr. ' + DESKTOP_PROVIDER}\n1100 - 6th AVENUE\nPRINCE GEORGE, BC  V2L 3M6\n\n${t}`)}>
            Paste Provider Address...
          </DialogButton>
        )}
        <DialogButton id="order-detail-spelling" width={78}>Spelling...</DialogButton>
        <span className="pb-row__spacer" />
        <DialogButton id="order-detail-save" width={78} onClick={save}>Save (F2)</DialogButton>
        <DialogButton id="order-detail-save-close" width={78} onClick={() => {save();close()}}>Save / Close</DialogButton>
        <DialogButton id="order-detail-cancel" width={78} onClick={close}>Cancel</DialogButton>
        <span style={{ width: standard ? 12 : 40 }} />
        {standard ? (
          <>
            <DialogButton id="order-detail-quick-print" width={78}>Quick Print</DialogButton>
            <DialogButton id="order-detail-print" width={78} isDefault onClick={() => { close(); open('referral-note-report', { orderId: order?.id_order ?? null, text }) }}>Print</DialogButton>
            <DialogButton id="order-detail-paste-encounter-note" width={122}
              onClick={() => {
                const note = [...(data?.encounter_note ?? [])].sort((a, b) => String(b.stp_date_create ?? '').localeCompare(String(a.stp_date_create ?? '')))[0]
                if (note?.str_note) setText((t) => `${t}${t ? '\n\n' : ''}${note.str_note}`)
              }}>
              Paste Encounter Note
            </DialogButton>
          </>
        ) : (
          <>
            <DialogButton
              id="create-referral-note"
              width={122}
              isDefault
              onClick={() => {
                /* an Order with a letter already on it asks what to do with it
                   first: Attached Letters (303589 `e5cee8b0…`) */
                if (attached.length && order?.id_order) {
                  close()
                  open('attached-letters', { orderId: order.id_order })
                  return
                }
                /* Create Referral Note... starts a referral: whatever the last
                   letter was (a consult, a sent one), its type, template, Letter
                   Setup counts and Distributed flag do not carry into this one */
                if(rnc&&!save())return
                beginLetter('referral')
                setLetterFlow({ orderId: rnc?rncOrderId:order?.id_order ?? null })
                close()
                open('select-letter-template')
              }}
            >
              Create Referral Note...
            </DialogButton>
            <DialogButton id="order-detail-quick-print" width={78}>Quick Print</DialogButton>
          </>
        )}
      </div>
    </WorkspaceDialogFrame>
  )
}

/* --- Send ------------------------------------------------------------------
   One window, 2961349 `b6c1e819…` / `dbab69f9…`: the strip of Text and
   Labels / Paste Care Plan, the band naming what is sent, the patient row,
   Document Type, Author, Primary Recipient and ENC# EMPTY, Send As (Use a
   Letter Template with its template, Use Plain Text Report), the Report and
   Next... / Cancel. Two ids open it: `send-information-request` (Create
   Information Request, below) and `send-document` (a response, a
   notification, a Documents record — LetterResponseWindows.tsx), which
   differ in the Document Type cell, the Report pane and what Paste Care
   Plan does. Their anchors differ by prefix and are kept:
   `host.mois.field.{prefix}-author|-recipient`, `host.mois.group.{prefix}-as`,
   the radios' `{prefix}-as` group and `{prefix}-template` lookup, and the
   commands `{prefix}-next|-cancel` and `{tools}text-and-labels|paste-care-plan`
   (Information Request: prefix `send`, no tool prefix; Send Document:
   `send-document`, tools `send-`). */
export function SendWindow({
  id, anchorPrefix, toolPrefix = '', onPasteCarePlan, band, docType, author, setAuthor, recipient, setRecipient,
  useTemplate, templateRadio, template, setTemplate, onTemplate, onPlain, radioAnchors, report, onNext, onClose, after, onAuthorLookup, onRecipientLookup, onTemplateLookup,
}: {
  /** the window's anchor slug — `host.mois.dialog.{id}` */
  id: string
  /** `send` / `send-document` */
  anchorPrefix: string
  /** before the two strip buttons' command ids */
  toolPrefix?: string
  onPasteCarePlan?: () => void
  onAuthorLookup?:()=>void
  onRecipientLookup?:()=>void
  onTemplateLookup?:()=>void
  /** the band over the patient row */
  band: ReactNode
  /** the Document Type cell */
  docType: ReactNode
  author: string
  setAuthor: (v: string) => void
  recipient: string
  setRecipient: (v: string) => void
  /** Use a Letter Template is the choice (and its template field shows) */
  useTemplate: boolean
  /** false: in its place, what shows when the type has no template */
  templateRadio: true | ReactNode
  template: string
  setTemplate: (v: string) => void
  onTemplate: () => void
  onPlain: () => void
  /** anchor the radios `host.mois.field.{prefix}-as-template|plain` */
  radioAnchors?: boolean
  /** the Report pane */
  report: ReactNode
  onNext: () => void
  onClose: () => void
  /** a window raised over this one (Paste Care Plan's Report Letterhead) */
  after?: ReactNode
}) {
  const p = usePatient()
  const radioId = (which: string) => (radioAnchors ? `host.mois.field.${anchorPrefix}-as-${which}` : undefined)
  return (
    <WorkspaceDialogFrame id={id} title="Send" width={940} height={690} onClose={onClose}>
      <div className="pb-row" style={{ gap: 0, padding: '2px 4px', background: LW.band, borderBottom: '1px solid #646464', flex: 'none' }}>
        <DialogButton id={`${toolPrefix}text-and-labels`} width={112}>Text and Labels</DialogButton>
        <DialogButton id={`${toolPrefix}paste-care-plan`} width={112} onClick={onPasteCarePlan}>Paste Care Plan</DialogButton>
      </div>
      <div style={{ margin: '12px 16px 0', border: '1px solid #646464', display: 'flex', flexDirection: 'column', flex: '1 1 auto', minHeight: 0 }}>
        <PBBand>{band}</PBBand>
        <PatientFieldRow style={{ gap: 0, padding: '3px 12px', borderBottom: '1px solid #9a9a9a', background: '#fff' }} fields={[
          { label: 'FIRST:', value: p.first, w: 160 }, { label: 'MIDDLE:', value: p.middle, w: 150 },
          { label: 'LAST:', value: p.last, w: 180 }, { label: 'DoB:', value: p.dob, w: 110 }, { label: 'SEX:', value: p.sex },
        ]} />
        <div style={{ display: 'grid', gridTemplateColumns: '118px 1fr 110px', rowGap: 4, padding: '8px 12px', alignItems: 'center', borderBottom: '1px solid #9a9a9a' }}>
          <span className="pb-form__label">Document Type:</span>
          {docType}
          <span />
          <span className="pb-form__label">Author:</span>
          <span data-tutorial-id={`host.mois.field.${anchorPrefix}-author`}><PBLookup w={580} value={author} onChange={setAuthor} name={`${anchorPrefix}-author`} onDots={onAuthorLookup} /></span><span />
          <span className="pb-form__label">Primary Recipient:</span>
          <span data-tutorial-id={`host.mois.field.${anchorPrefix}-recipient`}><PBLookup w={580} value={recipient} onChange={setRecipient} name={`${anchorPrefix}-recipient`} onDots={onRecipientLookup} /></span>
          <span className="pb-link" style={{ color: LW.link, textDecoration: 'underline' }}>ENC# EMPTY</span>
        </div>
        <div data-tutorial-id={`host.mois.group.${anchorPrefix}-as`} style={{ display: 'grid', gridTemplateColumns: '118px auto 1fr', rowGap: 4, padding: '6px 12px', alignItems: 'center', borderBottom: '1px solid #9a9a9a' }}>
          <span className="pb-form__label">Send As:</span>
          {templateRadio === true
            ? <PBRadio name={`${anchorPrefix}-as`} label="Use a Letter Template" checked={useTemplate} onChange={onTemplate} tutorialId={radioId('template')} />
            : templateRadio}
          <span style={{ paddingLeft: 12 }}>{useTemplate && <PBLookup w={340} value={template} onChange={setTemplate} name={`${anchorPrefix}-template`} onDots={onTemplateLookup} />}</span>
          <span />
          <PBRadio name={`${anchorPrefix}-as`} label="Use Plain Text Report" checked={!useTemplate} onChange={onPlain} tutorialId={radioId('plain')} />
          <span />
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: '118px 1fr', padding: '8px 12px', flex: '1 1 auto', minHeight: 0 }}>
          <span className="pb-form__label">Report:</span>
          {report}
        </div>
      </div>
      <DialogFooter gap={14} padding="12px 0">
        <DialogButton id={`${anchorPrefix}-next`} width={93} isDefault onClick={onNext}>Next...</DialogButton>
        <DialogButton id={`${anchorPrefix}-cancel`} width={93} onClick={onClose}>Cancel</DialogButton>
      </DialogFooter>
      {after}
    </WorkspaceDialogFrame>
  )
}

/* --- Send (New Information Request) ------------------------------------- */
const TEMPLATE_TEXT = 'To Whom It May Concern,\n\n This is an information request. Please respond.\n\nSincerely yours,'

function SendInformationRequestWindow(props:AreaWindowProps){const p=usePatient();return isWdnyChart(p.chart)?<CihWdnySend close={props.close} open={props.open}/>:<GenericSendInformationRequestWindow {...props}/>}
function GenericSendInformationRequestWindow({ close, open }: AreaWindowProps) {
  const data = useCihChartOrders()
  /* the recipient the address book returns for this chart's CDX clinic */
  const cdx = consultOrders(data).find((r) => r.str_recipient_id_system === 'CDXCLINICID')
  const [author, setAuthor] = useState(DESKTOP_PROVIDER)
  const [recipient, setRecipient] = useState(cdx?.str_performed_by ?? '')
  const [sendAs, setSendAs] = useState<'template' | 'plain'>('template')
  /* the template named beside Use a Letter Template is the one the Letter
     Writer opens on, so a changed choice has to travel with the letter */
  const [template, setTemplate] = useState(DEFAULT_TEMPLATE['information-request'])
  return (
    <SendWindow
      id="send-information-request"
      anchorPrefix="send"
      band="Send New Information Request"
      docType={<span><b style={{ border: '1px solid #9a9a9a', padding: '1px 8px', background: 'var(--pb-face)' }}>INFORMATION REQUEST</b></span>}
      author={author} setAuthor={setAuthor} recipient={recipient} setRecipient={setRecipient}
      useTemplate={sendAs === 'template'} templateRadio template={template} setTemplate={setTemplate}
      onTemplate={() => setSendAs('template')} onPlain={() => setSendAs('plain')}
      report={(
        <div style={{ border: '1px solid #9a9a9a', background: sendAs === 'template' ? '#d8d8d8' : '#fff', overflow: 'auto', padding: sendAs === 'template' ? 14 : 6 }}>
          {sendAs === 'template' ? (
            <div style={{ background: '#fff', padding: '14px 18px', minHeight: '100%' }}>
              <div style={{ background: LW.yellow, display: 'inline-block', fontSize: 18 }}>[Author Letterhead 1]</div>
              {[2, 3, 4, 5].map((n) => <div key={n}><span style={{ background: LW.yellow, color: '#8a8a3a' }}>[Author Letterhead {n}]</span></div>)}
              <div style={{ marginTop: 18 }}><b>Name: </b><span style={{ background: LW.yellow }}>[Patient Full Name]</span>   <b>Gender: </b><span style={{ background: LW.yellow }}>[Patient Gender]</span></div>
            </div>
          ) : (
            <div style={{ fontFamily: '"Lucida Console", monospace', whiteSpace: 'pre-wrap' }}>{TEMPLATE_TEXT}</div>
          )}
        </div>
      )}
      onNext={() => {
        setLetterFlow({ doc: 'information-request', author, recipient, template: sendAs === 'template' ? template : '' })
        close()
        /* a letter template goes on to the Letter Writer; a plain-text
           report straight to Create Distribution */
        open(sendAs === 'template' ? 'letter-writer' : 'create-distribution', { doc: 'information-request' })
      }}
      onClose={close}
    />
  )
}

/* --- Create Distribution ------------------------------------------------- */
/** The PDF the Letter Writer made, as the Preview pane shows it: the letter's
    page at print scale (303589 `4464d8df…`). */
function DistributionPreview({ lines }: { lines: string[] }) {
  return (
    <div style={{ flex: '1 1 auto', minHeight: 0, display: 'flex', flexDirection: 'column' }}>
      {/* the viewer's mini toolbar: hand · snapshot · select ▾ || Zoom In ▾ ·
          1:1 · Fit Page · Fit Width · 100% ▾ · − slider + */}
      <div className="pb-row" style={{ gap: 6, padding: '1px 6px', background: 'linear-gradient(#fbfbfb, #eeeeee)', borderBottom: '1px solid #dadada', flex: 'none', fontSize: 11 }}>
        <span>✋</span><span>📷</span><span>⌖▾</span><span style={{ width: 10 }} /><span>🔍 Zoom In ▾</span><span>1:1</span><span>⤢</span><span>↔</span>
        <span className="pb-field" style={{ width: 44, padding: '0 4px' }}>100%</span><span>▾</span><span>⊖ ── ⊕</span>
      </div>
      <div data-tutorial-id="host.mois.field.distribution-preview" style={{ flex: '1 1 auto', minHeight: 0, overflow: 'auto', background: '#808080', padding: 8 }}>
        <div style={{ width: 612, margin: '0 auto', background: '#fff', padding: '40px 60px', fontFamily: 'Arial, Helvetica, sans-serif', fontSize: 13, minHeight: 700 }}>
          {lines.map((l, i) => <div key={i} style={{ minHeight: '1.3em', fontSize: i === 0 ? 20 : undefined }}>{l}</div>)}
        </div>
      </div>
      <div className="pb-row" style={{ padding: '0 6px', flex: 'none', borderTop: '1px solid #c8c8c8' }}>8.50 x 11.00 in</div>
    </div>
  )
}

function CreateDistributionWindow({ close,open }: AreaWindowProps) {
  const p = usePatient()
  const sourceE2e=isE2e267(p.chart)
  const pcSource=useCihPowerChartCarePlanSource(),pcCare=isCihPowerChartCarePlanChart(p.chart)
  const data = useCihChartOrders()
  const flow = useLetterFlow()
  const [e2eLetters]=useAttachedLetters()
  const e2eDocument=sourceE2e?e2e267SavedDocument(p,flow.letterId,e2eLetters):undefined
  const genericHeader=letterHeader(flow.doc,data,flow)
  const baseHeader=e2eDocument?.kind==='standalone-misc'?{...genericHeader,title:e2eDocument.template,date:e2eDocument.date,left:genericHeader.left.map(field=>field.label==='Primary Recipient:'?{...field,value:e2eDocument.recipient??''}:field.label==='Author:'?{...field,value:e2eDocument.author}:field),right:genericHeader.right.map(field=>field.label==='Type:'?{...field,value:e2eDocument.type}:field.label==='Code:'?{...field,value:e2eDocument.codeSystem+': '+e2eDocument.code}:field),loinc:e2eDocument.codeSystem??'',loincName:e2eDocument.code??''}:genericHeader
  const header=pcCare&&flow.doc==='care-plan'?{...baseHeader,right:baseHeader.right.map(field=>field.label==='Diagnosis:'?{...field,value:pcSource.savedDiagnosis}:field.label==='Note:'?{label:'Code:',value:pcSource.savedDiagnosis==='ALEXIA'?CIH_PC_CAREPLAN_CODE_SYSTEM+': '+CIH_PC_CAREPLAN_CODE:''}:field.label==='Type:'?{...field,value:pcSource.documentType}:field)}:baseHeader
  const order = flow.doc === 'referral' || flow.doc === 'consult' ? letterOrder(data, flow.orderId) : undefined
  const primary = header.left.find((f) => f.label === 'Primary Recipient:')?.value ?? ''
  /* CDX when the recipient is a CDX clinic, else Mail (303589: "If you are
     not registered for CDX or your recipients are not registered for CDX,
     the Distribution method will say 'Mail'") */
  const cdx = order?.str_recipient_id_system === 'CDXCLINICID' || flow.doc === 'information-request' || !!flow.responseTo || flow.doc === 'notification'
  const copies = (header.right.find((f) => f.label === 'Copies To:')?.value ?? '').split(';').map((s) => s.trim()).filter(Boolean)
  const [rows, setRows] = useState(() => [
    { method: sourceE2e?e2e267DefaultMethod():pcCare?'CDX':isWdnyChart(p.chart)?'PRINT':cdx ? 'CDX' : 'MAIL', type: 'PRIMARY RECIPIENT', name: primary, id: sourceE2e?e2e267Recipient().referenceId:order?.str_recipient_id ? `${order.str_recipient_id_system}: ${order.str_recipient_id}` : '', location: '', fax: '' },
    ...copies.map((name) => ({ method: 'MAIL', type: 'SECONDARY RECIPIENT', name, id: '', location: '', fax: '' })),
  ])
  const [cur, setCur] = useState(0)
  const [letters, setLetters] = useAttachedLetters()
  const [, setResponses] = useOrderResponses()
  const [, queueFax] = useFaxLog()
  const [, addDocDistribution] = useSessionDocDistributions()
  const [wdnyPrintOpen,setWdnyPrintOpen]=useState(false)
  const [adminPrintOpen,setAdminPrintOpen]=useState(false)
  const adminDocument=isAdmin110(p.chart)?admin110ActualLetter(p.chart,letters.find(l=>l.id===flow.letterId)):undefined
  const [queued, setQueued] = useState(false)
  const [printed, setPrinted] = useState(false)
  // CIH18290456: Northern Health referral/consult FAX means Print and manual fax.
  const manualFax = (flow.doc === 'referral' || flow.doc === 'consult') && rows.some(r => r.method === 'FAX')
  /* a letter written in the Letter Writer is a PDF with a Preview pane; a
     plain-text report is shown as text (2961349 `d7d34094…`) */
  const plain = flow.template === '' && (flow.doc === 'information-request' || !!flow.plainText || flow.doc !== 'referral' && flow.doc !== 'consult' && flow.doc !== 'care-plan')
  const postCovid=isPostCovidSource(p.chart),postCovidLetter=postCovidSavedLetter(p.chart,flow.letterId,letters)
  const letterLines = adminDocument?(adminDocument.sourceTextBlocks??[]).flatMap(b=>b.lines):postCovid?(postCovidLetter?.sourceTextBlocks??[]).flatMap(block=>block.lines):pcCare?pcSource.snapshotText.split('\n'):isWdnyChart(p.chart)?wdnySavedLines():letterBody(flow.doc, p, header).map((l) => l.runs.map((r) => r.s).join(''))
  const filesize = `${(38 + letterLines.length * 1.3).toFixed(1)} Kb`
  const right = header.right
  useScreenReport({ distributionMethods: rows.map((r) => pbSlug(r.method)).join(','), distributionPreview: !plain, distributionPrinted: printed, distributionManualFax: manualFax })

  const distribute = () => {
    if (manualFax) return
    if(sourceE2e){if(rows.length!==1||!e2e267CanQueue(p,flow.letterId,letters,rows[0]!.method,rows[0]!.name))return;const actual=e2e267SavedDocument(p,flow.letterId,letters)!;const queuedRows=[{method:rows[0]!.method,type:'PRIMARY RECIPIENT',name:rows[0]!.name,status:'LOCAL QUEUED'}];addLetterDistribution(p.chart,{orderId:actual.orderId,doc:flow.doc,date:actual.date,title:actual.template,rows:queuedRows});addDocDistribution({chart:p.chart,documentId:actual.id,date:nowStamp(),title:actual.template,rows:queuedRows});setLetters(all=>all.map(letter=>letter.id===actual.id&&letter.chart===p.chart?{...letter,status:'DISTRIBUTED'}:letter));e2e267MarkQueued(actual.id);finish();return}
    if(postCovid){if(rows.length!==1||rows[0]!.name!==postCovidLetter?.recipient||!queuePostCovidLetter(p.chart,flow.letterId,letters,rows[0]!.method))return;addLetterDistribution(p.chart,{orderId:postCovidLetter!.orderId,doc:flow.doc,date:postCovidLetter!.date,title:postCovidLetter!.template,rows:[{method:'CDX',type:'PRIMARY RECIPIENT',name:postCovidLetter!.recipient??'',status:'LOCAL QUEUED'}]});const record={...postCovidLetter!,status:'DISTRIBUTED' as const};setLetters(all=>[record,...all.filter(letter=>letter.id!==record.id)]);retainPostCovidLetter(record);finish();return}
    if(pcCare){if(!cihPowerChartCanQueue(p,letters,header.right.find(field=>field.label==='Type:')?.value??'',{author:header.left.find(field=>field.label==='Author:')?.value??'',recipient:primary})||rows.length!==1||rows[0].method!=='CDX'||rows[0].name!=='NH PowerChart')return;addLetterDistribution(p.chart,{orderId:null,doc:flow.doc,date:header.date,title:header.title,rows:[{method:'CDX',type:'PRIMARY RECIPIENT',name:'NH PowerChart',status:'LOCAL QUEUED'}]});const was=letters.find(letter=>letter.id===pcSource.documentId&&letter.chart===p.chart);if(was)setLetters(all=>[{...was,status:'DISTRIBUTED'},...all.filter(letter=>letter.id!==was.id)]);markCihPowerChartLocalQueued(p.chart);finish();return}
    if(isWdnyChart(p.chart)&&(!flow.letterId||!letters.some(letter=>letter.id===flow.letterId&&letter.chart===p.chart)||rows.some(row=>row.method!=='PRINT')||!wdnySource.get().printedLocal))return
    const faxing = rows.filter((r) => r.method === 'FAX')
    const stamp = nowStamp()
    const title = flow.correctionOf ? `${header.title} (CORRECTED)` : header.title
    addLetterDistribution(p.chart, {
      orderId: order?.id_order ?? flow.responseTo ?? null, doc: flow.doc, date: header.date, title,
      rows: rows.map((r) => ({ method: r.method, type: r.type, name: r.name, status: r.method === 'CDX' ? 'SUCCESS' : r.method === 'FAX' ? 'QUEUED' : '' })),
    })
    faxing.forEach((r) => queueFax({ date: stamp, chart: p.chart, title, recipient: r.name, fax: r.fax, status: 'QUEUED', from: 'letter' }))
    if (flow.documentId) addDocDistribution({ chart: p.chart, documentId: flow.documentId, date: stamp, title, rows: rows.map((r) => ({ method: r.method, type: r.type, name: r.name, status: r.method === 'CDX' ? 'SUCCESS' : r.method === 'FAX' ? 'QUEUED' : '' })) })
    /* the letter this was: DISTRIBUTED now (data/letterDocs.ts) */
    if (flow.responseTo) {
      const id = flow.letterId ?? `response-${flow.responseTo}-${Date.now()}`
      setResponses((all) => [
        { id, chart: p.chart, orderId: flow.responseTo!, date: MOIS_TODAY, author: flow.author, type: DOC_TYPE_OF[flow.doc], note: header.title, status: 'DISTRIBUTED', recipient: primary, correctionOf: flow.correctionOf ?? undefined },
        ...all.filter((r) => r.id !== id),
      ])
    } else if (order?.id_order) {
      const id = flow.letterId ?? `letter-${order.id_order}-${Date.now()}`
      const was = letters.find((l) => l.id === id)
      setLetters((all) => [
        {
          ...(isCihRncChart(p.chart)?was:{}),id, chart: p.chart, orderId: order.id_order!, date: was?.date ?? MOIS_TODAY, author: flow.author, doc: flow.doc, type: DOC_TYPE_OF[flow.doc],
          note: order.str_description ?? '', status: 'DISTRIBUTED', template: flow.template, correctionOf: flow.correctionOf ?? undefined,
        },
        ...all.filter((l) => l.id !== id),
      ])
    }
    if(isWdnyChart(p.chart)){const was=letters.find(letter=>letter.id===flow.letterId&&letter.chart===p.chart);if(was){const record={...was,status:'DISTRIBUTED' as const};setLetters(all=>[record,...all.filter(letter=>letter.id!==record.id)]);saveWdnyLetter(record);wdnySource.set(source=>({...source,distributedLocal:true}))}}
    if (faxing.length) { setQueued(true); return }
    finish()
  }
  const finish = () => {
    setLetterFlow({ distributed: true })
    close()
  }

  return (
    <WorkspaceDialogFrame id="create-distribution" title="Create Distribution" width={1000} height={700} onClose={close} zIndex={96}>
      <div style={{ margin: '8px 10px 0', border: '1px solid #646464', display: 'flex', flexDirection: 'column', flex: '1 1 auto', minHeight: 0, background: '#fff' }}>
        <PBBand>{header.title}</PBBand>
        <PatientFieldRow style={{ gap: 0, padding: '3px 8px', borderBottom: '1px solid #9a9a9a' }} fields={[
          { label: 'FIRST:', value: p.first, w: 180 }, { label: 'MIDDLE:', value: p.middle, w: 150 },
          { label: 'LAST:', value: p.last, w: 180 }, { label: 'DoB:', value: p.dob, w: 110 }, { label: 'SEX:', value: p.sex },
        ]} />
        <div style={{ background: `linear-gradient(to bottom, ${LW.headerTop}, ${LW.headerBottom})`, padding: '6px 12px', display: 'grid', gridTemplateColumns: '140px 300px 150px 1fr', rowGap: 4 }}>
          {[0, 1, 2, 3].map((i) => (
            <span key={i} style={{ display: 'contents' }}>
              <b>{header.left[i]!.label}</b><span>{header.left[i]!.value}</span>
              <b style={{ textAlign: 'right', paddingRight: 4 }}>{right[i]!.label}</b><span>{right[i]!.value}</span>
            </span>
          ))}
        </div>
        <div className="pb-row" style={{ gap: 0, padding: '2px 12px', borderTop: `1px solid ${LW.ruleSoft}` }}>
          <span style={{ width: 90 }}>Source:</span><span style={{ width: 130 }}>SYSTEM</span>
          <span style={{ width: 50 }}>Date:</span><span style={{ width: 110 }}>{header.date}</span>
          <span data-tutorial-id={e2eDocument?.kind==='standalone-misc'?'host.mois.field.e2e267-template-coding':undefined}>{header.loinc} {header.loincName}</span><span className="pb-row__spacer" /><b>{flow.distributed ? 'SIGNED' : 'UNSIGNED'}</b>
        </div>
        {postCovid&&<p style={{margin:6}}>Actual saved programme draft and supplied external PCP. CDX is a local training queue with no delivery receipt. For FAX or INTERNAL, Cancel and create PLEASE FAX LETTER for the source ADMIN role; unknown fax/provider identifiers remain blank.</p>}
        {pcCare&&<p style={{margin:6}}>Archived source local queue only: the exact saved Shared Care Plan and six identifiers must match. External receipt/banner update is unverified.</p>}
        {sourceE2e&&<CihE2e267DistributionTools patient={p} letters={letters} letterId={flow.letterId} onRecipient={(name,reference,method)=>setRows([{method,type:'PRIMARY RECIPIENT',name,id:reference,location:'',fax:''}])}/>}
        <PBBand>Recipient Distribution</PBBand>
        <div style={{ height: 110, flex: 'none', display: 'flex' }} data-tutorial-id="host.mois.group.recipient-distribution">
          <PBDataWindow
            rows={rows}
            current={cur}
            onCurrentChange={setCur}
            rowTutorialId={(_r, i) => `host.mois.row.distribution-${i}`}
            columns={[
              {
                key: 'method', header: 'Method', width: 130,
                render: (r, i) => (
                  <PBSelect w={120} options={sourceE2e?e2e267Methods(e2e267.get().senderSubscribed,e2e267Recipient()):['CDX', 'FAX', 'MAIL', 'PRINT', 'INTERNAL']} value={r.method}
                    data-tutorial-id={i === 0 ? 'host.mois.field.distribution-method' : `host.mois.field.distribution-method-${i}`}
                    onChange={(e) => setRows((v) => v.map((x, j) => (j === i ? { ...x, method: e.target.value, fax: e.target.value === 'FAX' ? x.fax || (postCovid?'':'250-565-7470') : x.fax } : x)))} />
                ),
              },
              { key: 'type', header: 'Recipient Type', width: 170 },
              { key: 'name', header: 'Recipient Name', width: 250 },
              {
                key: 'id', header: 'Recipient ID', width: 250,
                /* a FAX row carries the number SRFax dials (2616562) */
                render: (r) => (r.method === 'FAX' ? `FAX: ${r.fax}` : r.id),
              },
              { key: 'location', header: 'Recipient Location' },
            ]}
          />
        </div>
        {e2eDocument?.kind==='standalone-misc'?<div data-tutorial-id="host.mois.field.e2e267-supporting-document" style={{padding:12,flex:1,background:'#fff'}}>Provided neutral PDF: INBOUND-DOCUMENT-TRAINING.pdf ({e2e267FileBytes('INBOUND-DOCUMENT-TRAINING.pdf')?.byteLength??0} actual bytes). Production template code: unknown (not supplied). No clinical template body was supplied. The displayed LOCAL-TRAINING-E2E code is fictional and is stored on this same native Document.</div>:plain ? (
          <>
            <PBBand>Report (Read Only)</PBBand>
            <div style={{ flex: '1 1 auto', minHeight: 0, overflow: 'auto', padding: '8px 10px', fontFamily: '"Lucida Console", monospace', whiteSpace: 'pre-wrap' }}>
              {flow.plainText || (flow.doc === 'information-request' ? TEMPLATE_TEXT
                : `${header.title}\n\n${p.last}, ${p.first}   DOB: ${p.dob}\n\nDear Dr. ${primary},\n\n<ENTER REPORT HERE>\n\nSincerely,\n\n${header.left[1]!.value}`)}
            </div>
          </>
        ) : (
          <>
            <div className="pb-band">
              <span>Preview</span><span className="pb-band__spacer" />
              <b style={{ color: '#0000ff', marginRight: 10 }} data-tutorial-id="host.mois.field.filesize">Filesize: {filesize}</b>
              <PBButton size="sm" style={{ width: 80 }} command="distribution-print" onClick={() => {if(adminDocument)setAdminPrintOpen(true);else if(isWdnyChart(p.chart))setWdnyPrintOpen(true);else setPrinted(true)}}>Print</PBButton>
            </div>
            {isCihRncChart(p.chart)&&flow.template==='RN(C) ORDER FORM'?<div style={{flex:1,overflow:'auto',background:'#fff',padding:24}}><CihRncOrderLetter readOnly recordBlocks={cihRncDraft(p.chart,flow.orderId??'').blocks}/></div>:<DistributionPreview lines={letterLines} />}
          </>
        )}
      </div>
      <DialogFooter gap={6} padding="10px 0">
        <DialogButton
          id="distribute-f2"
          disabled={manualFax||sourceE2e&&(rows.length!==1||!e2e267CanQueue(p,flow.letterId,letters,rows[0]!.method,rows[0]!.name))||postCovid&&(!postCovidLetter||rows.length!==1||rows[0]!.method!=='CDX')||pcCare&&!cihPowerChartCanQueue(p,letters,header.right.find(field=>field.label==='Type:')?.value??'',{author:header.left.find(field=>field.label==='Author:')?.value??'',recipient:primary})}
          width={92}
          isDefault
          /* sends at once: the lessons grade "the writer has closed" right
             after the press. The "CDX Messaging — Initializing…" splash of
             2961349 `d7d34094…` is not drawn for that reason. */
          onClick={distribute}
        >
          Distribute (F2)
        </DialogButton>
        <DialogButton id="distribution-cancel" width={78} onClick={()=>{if(postCovid&&postCovidLetter)open('cih-postcovid-letter-writer');else close()}}>Cancel</DialogButton>
      </DialogFooter>
      {adminPrintOpen&&adminDocument&&<PrintPreviewWindow args={{title:adminDocument.template,pages:[['Chart '+p.chart,'Document '+adminDocument.id,...letterLines].join('\n')],bare:true}} zIndex={104} onPrinted={range=>{if(printAdmin110Document(p.chart,adminDocument,range))setPrinted(true)}} close={()=>setAdminPrintOpen(false)} open={()=>false}/>}
      {wdnyPrintOpen&&<PrintPreviewWindow args={{title:'WDNY Information Request — local training print',pages:[wdnySavedLines().join('\n')],bare:true}} zIndex={104} onPrinted={()=>{setPrinted(true);wdnySource.set(source=>({...source,printedLocal:true}))}} close={()=>setWdnyPrintOpen(false)} open={()=>false}/>}
      {queued && (
        /* 2616562 `c85ea0f7…` */
        <PBMessageBox title="Success: Fax Queued" icon="info" buttons={[{ label: 'OK', value: 'ok', default: true, command: 'fax-queued-ok' }]} onClose={() => { setQueued(false); finish() }}>
          Successfully queued file to SRFax.<br />Please check your SRFax account for the faxing status.
        </PBMessageBox>
      )}
    </WorkspaceDialogFrame>
  )
}

/* CONFIRM-CURRENT: all four windows are laid out from help-site images of
   older builds (303589, 2961349, 2616562); none is in a capture of the
   current build. */
registerConfirmCurrent([
  { target: { anchor: 'host.mois.dialog.select-consultation-order' }, source: 'help-site art. 303589 img 4ac477c4cebf, older build' },
  { target: { anchor: 'host.mois.dialog.order-detail' }, source: 'help-site art. 303589 imgs b767f85a7927, 2301b4485330, older builds', check: 'Standard Mode footer, Appointment Booking' },
  { target: { anchor: 'host.mois.dialog.send-information-request' }, source: 'help-site art. 2961349 imgs b6c1e819e42a, dbab69f943a6, older builds' },
  { target: { anchor: 'host.mois.dialog.create-distribution' }, source: 'help-site art. 303589 imgs 87ae0c732a13, 4464d8dfddf7; 2961349 img 24dd02c9c347, older builds', check: 'Preview pane toolbar' },
])

registerAreaWindow('select-consultation-order', SelectConsultationOrderWindow)
registerAreaWindow('order-detail', OrderDetailWindow)
registerAreaWindow('send-information-request', SendInformationRequestWindow)
registerAreaWindow('create-distribution', CreateDistributionWindow)
