import {COVID2020_CAPTURED_LOOKUP_TERMS} from '../data/cih-covid70476114-contract'
import {isOlderCovid} from '../data/cih-covid2020-older-source'
import {isCheat265Dease} from '../data/cih-cheatsites265-final-source'
import {isProgramme251Lsw} from '../data/cih-programme251-vhf-service-source'
import {isProgramme251Hfc} from '../data/cih-programme251-source'
import {root40PassiveEventOnly,root40CcmKind,root40OldServiceChoices} from '../data/cih-root40-handoff-source'
import {isNhvcSopSource} from '../data/cih-nhvc-sop-source'
import {NHVC_MPOX_ISSUE} from '../data/cih-nhvc-sop-contract'
import {CihNhvcSopIssueLookup} from './CihNhvcSopIssueLookup'
import {isWellnessSource} from '../data/cih-wellness-source'
import {WELLNESS_SOURCE,WELLNESS_ISSUE} from '../data/cih-wellness-contract'
import {isPostCovidSource} from '../data/cih-postcovid-source'
import {POSTCOVID_ISSUE,POSTCOVID_SOURCE,POSTCOVID_ORDER} from '../data/cih-postcovid-contract'
import {isOatSource} from '../data/cih-oat-source'
import {cihProgrammeProfile} from '../data/cih-programme-source'
import {isCihCovidSource,CIH_COVID_SERVICE_ISSUES} from '../data/cih-covid-service'
import {isCihStiSource,CIH_STI_SERVICE_ISSUES} from '../data/cih-sti-services'
import {isCihCoreDataset} from '../data/cih-core-datasets'
import {CihCoreConditionLookup} from './CihCoreConditionLookup'
import { useState, type CSSProperties, type ReactNode } from 'react'
import { useChartExport } from '../data/chart-records'
import { cihOrders, useCihOrderSession } from '../data/cih-order-records'
import { useScreenReport } from '../host/screen-state'
import { CihServiceLookup, type CihServiceLookupKind } from './CihServiceLookup'
import { linkedOrderRows } from '../data/mois'
import { usePatient } from '../data/patient-context'
import {
  PBBand, PBButton, PBDataWindow, PBInput, PBLookup, PBPatientBannerBlue,
  PBSelect, PBTabs, PBTextArea, PBCheckbox,
} from '../pb'
import { ModalWindow } from './dialogKit'
import { UniversalSearchDialog } from './CodeLookupDialogs'
import { cihServiceIssues } from '../data/cihServiceCatalog'

/* ============================================================================
   Patient Service Event — the window Service(s) ▸ New… (after the episode
   picker) and Edit… open over the Encounter Detail Window.

   PROVENANCE: v02.31.23 TRAINING captures at the stage's 1:1 scale, the
   dialog at x 291–1221, y 68–722:
     encounter-service-event-editor.png     a new event: Service Episode
                                            editable, Service Phase greyed,
                                            no Change Linked Service Episode…
     encounter-service-event-populated.png  a saved event reopened: Service
                                            Episode greyed, Service Phase a
                                            live drop-down, Change Linked
                                            Service Episode… at the left
     encounter-service-health-populated.png a health issue and its Certainty
     encounter-linked-order-populated.png   Linked Orders (1) with Manage…
   and evidence/MATRIX-R0432-start-date … MATRIX-R0447-linked-orders. All x
   below are from the dialog's left edge; the banner and the episode box are
   inset 13px (304–1208), the tab page 14px (305–1209).
   ========================================================================= */

/** the encounter the event is filed on — the banner's lower band */
export type ServiceEventVisit = {
  date: string
  time: string
  visit: string
  attending: string
  location: string
  note: string
}

export type LinkedOrderRow = { date: string; by: string; to: string; desc: string; id?: string }

/** what the window opens on: the episode, and the event when it is a saved one */
export type ServiceEventRecord = {
  start: string
  stop: string
  episode: string
  mrp: string
  memberOf: string
  stopReason: string
  phase: string
  event: string
  episodeCode?: string
  eventCode?: string
  note?: string
  stopNote?: string
  issues: { issue: string; certainty: string; code?: string;system?:string;sourcePageId?:string;sourceBodyLiteral?:string }[]
}

const BLANK: ServiceEventRecord = {
  start: '', stop: '', episode: '', mrp: '', memberOf: '', stopReason: '', phase: '', event: '', issues: [],
}

/* the two tabs are one width, 108px ("Service Event" 304–412, "Linked
   Orders (0)" 414–522: PBTabs' `tabWidth`); the banner's captions sit 4px
   in from its edge */
const TAB_WIDTH = 108
const SCOPE = 'pb-service-event'
const SCOPED_CSS = `
.${SCOPE} .pb-banner-blue__top, .${SCOPE} .pb-banner-blue__bottom { padding: 3px 4px 4px; min-height: 39px; }
.${SCOPE} .pb-banner-blue__cell { overflow: hidden; padding-right: 4px; }
.${SCOPE} .pb-tabs__page { border: 1px solid #a0a0a0; border-top: 0; margin: 0 0 0 1px; }
`

/** a control placed at the capture's x / y inside its box */
const at = (left: number, top: number, children: ReactNode, style?: CSSProperties) => (
  <div style={{ position: 'absolute', left, top, ...style }}>{children}</div>
)
const label = (text: string, style?: CSSProperties) => (
  <span style={{ display: 'block', lineHeight: '19px', whiteSpace: 'nowrap', ...style }}>{text}</span>
)

export function ServiceEventDialog({ onClose, visit, mode = 'edit', record, linkedOrders, onSave, native = false }: {
  onClose: () => void
  visit?: ServiceEventVisit
  /** `new`: filed from New… over a picked episode; `edit`: a saved event */
  mode?: 'new' | 'edit'
  record?: Partial<ServiceEventRecord>
  /** the orders linked to this event; the window opened on its own (Order
      ▸ Attachment) shows the populated capture's one */
  linkedOrders?: LinkedOrderRow[]
  native?: boolean
  onSave?: (record: ServiceEventRecord, orders: LinkedOrderRow[], duplicate?: boolean) => void
}) {
  const patient = usePatient()
  const [tab, setTab] = useState('Service Event')
  const [r,setRecord]=useState<ServiceEventRecord>({...BLANK,...record})
  const [orders,setOrders]=useState<LinkedOrderRow[]>(linkedOrders ?? (native ? [] : linkedOrderRows))
  const [lookup,setLookup]=useState<CihServiceLookupKind|null>(null)
  const [required,setRequired]=useState(false)
  const [manage,setManage]=useState(false)
  const [history,setHistory]=useState(false)
  const [issueCur,setIssueCur]=useState(0)
  const data=useChartExport(), orderSession=useCihOrderSession()
  const availableOrders=cihOrders(data,patient.chart,orderSession)
  const [chosen,setChosen]=useState<string[]>(orders.map(r=>r.id??''))
  const change=(patch:Partial<ServiceEventRecord>)=>{setRecord(v=>({...v,...patch}));setRequired(false)}
  const save=(duplicate=false)=>{if(isProgramme251Lsw(patient.chart)&&r.phase!=='Follow Up'){setRequired(true);return}if(isProgramme251Hfc(patient.chart)&&r.phase==='One Time'){setRequired(true);return}if(native&&((isWellnessSource(patient.chart)&&((r.phase==='One Time'&&(!r.stop||!r.stopReason))||!r.issues.some(i=>i.code===WELLNESS_ISSUE.code&&i.issue===WELLNESS_ISSUE.term&&i.certainty==='Confirmed'&&i.system==='SNOMED-CT')||!orders.some(o=>availableOrders.some(saved=>saved.id_order===o.id&&saved.id_chart===patient.chart&&saved.str_code==='MHSU01'))))||(isPostCovidSource(patient.chart)&&(!r.issues.length||r.issues.some(i=>i.code!==POSTCOVID_ISSUE.code||i.issue!==POSTCOVID_ISSUE.term||i.certainty!=='Confirmed'||i.system!=='SNOMED-CT')||!orders.some(order=>order.id===POSTCOVID_ORDER)))||(isOatSource(patient.chart)&&(['Initial','Discharge'].includes(r.phase)&&(!r.issues.length||r.issues.some(i=>i.issue!=='DRUG DEPENDENCE OTHER'||!['Confirmed','Tentative','Impression'].includes(i.certainty)))))||(isCihCovidSource(patient.chart)&&(!r.issues.length||r.issues.some(i=>i.code!=='840544004'||i.system!=='SNOMED-CT'||i.sourcePageId!=='70471875')))||(isCihStiSource(patient.chart)&&(!r.issues.length||r.issues.some(i=>!CIH_STI_SERVICE_ISSUES.some(t=>t.code===i.code)||i.certainty!=='Confirmed'||i.system!=='SNOMED-CT')))||!r.start||(!r.episodeCode&&!root40PassiveEventOnly(patient.chart,r))||!r.eventCode||!r.mrp||r.phase==='Discharge'&&(!r.stop||!r.stopReason))){setRequired(true);return} onSave?.(r,orders,duplicate); if(!duplicate)onClose()}
  useScreenReport(native ? { dialog:manage?'cih-service-orders':history?'cih-native-service-history':'service-event',cihNativeServiceRequired:required } : {})
  const isNew = mode === 'new'
  const ordersTab = `Linked Orders (${orders.length})`

  return (
    <ModalWindow
      id="service-event"
      title="Patient Service Event"
      onClose={onClose}
      layerClassName="pb-modal-layer"
      windowStyle={{ width: 930, height: 654 }}
    >
      <style>{SCOPED_CSS}</style>
      <div className={SCOPE} style={{ display: 'flex', flexDirection: 'column', flex: '1 1 auto', minHeight: 0, padding: '13px 12px 0' }}>
        {/* the lower band carries the encounter's own values: DATE, TIME,
            VISIT, ATTENDING (the encounter's provider), SERVICE LOCATION and
            APPOINTMENT NOTE (its visit reason) — 2026.08.10 / 14 : 00 / R /
            FAKERRY, FAKER / ACROPOLIS MANOR / TEST 3 in every capture */}
        <PBPatientBannerBlue
          top={[
            { label: 'CHART NO.', value: patient.chart, w: 85 },
            { label: 'PATIENT (F/M/L)', value: patient.full, w: 217 },
            { label: 'DATE OF BIRTH', value: <>{patient.dob}&nbsp;&nbsp;{patient.age}</>, w: 230 },
            { label: 'GENDER', value: patient.sex, w: 62 },
            { label: 'BC HEALTH NO.', value: patient.bchn, w: 140 },
            { label: 'PREFERRED PHONE NUMBER', value: <>{patient.phone}&nbsp;&nbsp;<span style={{ fontWeight: 400, fontSize: 11 }}>Home Phone</span></> },
          ]}
          bottom={[
            { label: 'DATE', value: visit?.date ?? '', w: 85 },
            { label: 'TIME', value: visit?.time ?? '', w: 51 },
            { label: 'VISIT', value: visit?.visit ?? '', w: 42 },
            { label: 'ATTENDING', value: visit?.attending ?? '', w: 115 },
            { label: 'SERVICE LOCATION', value: visit?.location ?? '', w: 246 },
            { label: 'APPOINTMENT NOTE', value: visit?.note ?? '' },
          ]}
        />

        {/* ---- Service Episode Detail: a ruled box, 304–1208 × 193–386 ---- */}
        <div style={{ border: '1px solid #a0a0a0', borderTop: 0, flex: 'none', display: 'flex', flexDirection: 'column' }}>
          <PBBand>Service Episode Detail</PBBand>
          <div style={{ position: 'relative', height: 173, background: '#fff' }}>
            {at(12, 7, label('Start Date:'))}
            {at(102, 7, <PBInput key={`s${r.start}`} w={84} align="center" value={r.start} data-tutorial-id="host.mois.field.cih-native-service-start" onChange={e=>change({start:e.target.value})} />)}

            {/* a new event takes its episode here; a saved one keeps it, and
                Change Linked Service Episode… is the way to move it */}
            {at(12, 32, label('Service Episode:', isNew ? undefined : { color: '#9a9a9a' }))}
            {at(102, 32, isNew
              ? <PBLookup w={346} value={r.episode} name="service-episode" readOnly onDots={()=>native&&setLookup('episode')} />
              : <PBInput w={330} disabled defaultValue={r.episode} />)}

            {at(12, 52, label('Service MRP:'))}
            {at(102, 52, <PBLookup w={346} value={r.mrp} name="service-mrp" readOnly onDots={()=>native&&setLookup('mrp')} />)}

            {/* the one caption set right, against its box */}
            {at(0, 72, label('As a Member Of:', { width: 95, textAlign: 'right' }))}
            {at(102, 72, <PBLookup w={302} value={r.memberOf} name="member-of" readOnly onDots={()=>native&&setLookup('memberOf')} />)}

            {at(12, 99, label('General Note'))}
            {at(102, 102, <PBTextArea w={347} style={{ height: 56 }} value={r.note??''} data-tutorial-id="host.mois.field.cih-native-service-note" onChange={e=>change({note:e.target.value})} />)}

            {at(469, 7, label('Stop Date:'))}
            {at(546, 7, <PBInput key={`e${r.stop}`} w={84} align="center" value={r.stop} data-tutorial-id="host.mois.field.cih-native-service-stop" onChange={e=>change({stop:e.target.value})} />)}
            {at(469, 32, label('Stop Reason:'))}
            {at(546, 32, <PBLookup w={346} value={r.stopReason} name="stop-reason" readOnly onDots={()=>native&&setLookup('stopReason')} />)}
            {at(469, 52, label('Stop Note:'))}
            {at(546, 53, <PBTextArea w={347} style={{ height: 38 }} value={r.stopNote??''} data-tutorial-id="host.mois.field.cih-native-service-stop-note" onChange={e=>change({stopNote:e.target.value})} />)}
          </div>
        </div>

        {/* ---- tabbed section: the strip at y 395, the page to 670 ---- */}
        <div style={{ flex: '1 1 auto', minHeight: 0, display: 'flex', padding: '8px 0 0' }}>
          <PBTabs
            tabs={['Service Event', ordersTab]}
            active={tab === 'Service Event' ? tab : ordersTab}
            onChange={(t) => setTab(t.startsWith('Linked') ? 'Linked Orders' : t)}
            tabWidth={TAB_WIDTH}
          >
            {tab === 'Service Event' ? (
              <div style={{ display: 'flex', flexDirection: 'column', minHeight: 0, flex: '1 1 auto', background: '#fff' }}>
                <PBBand>Current Service Event</PBBand>
                <div style={{ position: 'relative', height: 68, flex: 'none' }}>
                  {/* greyed on a new event, a live drop-down on a saved one */}
                  {at(12, 14, label('Service Phase:', isNew ? { color: '#9a9a9a' } : undefined))}
                  {at(102, 14, isNew
                    ? <PBInput w={110} disabled defaultValue={r.phase || 'One Time'} />
                    : <PBSelect options={isProgramme251Lsw(patient.chart)?['Follow Up']:isProgramme251Hfc(patient.chart)?['Initial','Follow Up','Discharge']:[...new Set([r.phase || 'One Time', ...(native?['Initial','Follow Up','Discharge','One Time']:['One Time','Initiation','Maintenance','Completion'])])]} value={r.phase || 'One Time'} data-tutorial-id="host.mois.field.cih-native-service-phase" onChange={e=>change({phase:e.target.value})} w={110} />)}
                  {at(12, 34, label('Service Event:'))}
                  {at(102, 34, <PBLookup w={363} value={r.event} name="service-event" readOnly onDots={()=>native&&setLookup('event')} />)}
                </div>

                <PBBand>Health Issues for Service Event</PBBand>
                <div className="pb-cmdrow" style={{ background: 'var(--pb-band-alt)' }}>
                  <PBButton bare className="pb-cmdrow__btn" style={{ width: 100 }} command="new-health-issue" onClick={()=>native&&setLookup('issue')}>New Health Issue</PBButton>
                  <PBButton bare className="pb-cmdrow__btn" style={{ width: 104 }} command="delete-health-issue" onClick={()=>change({issues:r.issues.filter((_,i)=>i!==issueCur)})}>Delete Health Issue</PBButton>
                </div>
                <div style={{ flex: '1 1 auto', minHeight: 0, display: 'flex' }}>
                  {/* Health Issue 326–818, its "…", Certainty 838–948; the
                      header stops there and an empty grid is white */}
                  <PBDataWindow
                    flush
                    columns={[
                      { key: 'issue', header: 'Health Issue', width: 492 },
                      { key: 'd', header: '', dots: true, width: 18 },
                      { key: 'certainty', header: 'Certainty', width: 110, render:(row)=>native?<PBSelect options={['','Confirmed','Tentative','Impression']} value={row.certainty} data-tutorial-id="host.mois.field.cih-native-service-certainty" w={108} onChange={e=>change({issues:r.issues.map(i=>i===row?{...i,certainty:e.target.value}:i)})}/>:row.certainty },
                    ]}
                    rowTutorialId={native&&patient.chart==='900171'&&isCihCovidSource(patient.chart)?row=>'host.mois.row.covid2020-service-issue-'+(row.system??'').toLowerCase().replace(/[^a-z0-9]+/g,'-')+'-'+(row.code??'').toLowerCase():undefined}
                    rows={r.issues}
                    current={issueCur} onCurrentChange={setIssueCur}
                    empty={false}
                  />
                </div>
              </div>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', minHeight: 0, flex: '1 1 auto', background: '#fff' }}>
                <div className="pb-cmdrow" style={{ background: 'var(--pb-band-alt)' }}>
                  <PBButton bare className="pb-cmdrow__btn" style={{ width: 77 }} command="manage-linked-orders" onClick={()=>{if(native){setChosen(orders.map(r=>r.id??''));setManage(true)}}}>Manage...</PBButton>
                </div>
                <div style={{ flex: '1 1 auto', minHeight: 0, display: 'flex' }}>
                  {/* Order Date 322–416, Ordered By 418–554, Order To 556–702,
                      Description 704–1082, the description a link */}
                  <PBDataWindow
                    flush
                    rows={orders}
                    columns={[
                      { key: 'date', header: 'Order Date', width: 96, align: 'center' },
                      { key: 'by', header: 'Ordered By', width: 138 },
                      { key: 'to', header: 'Order To', width: 148 },
                      {
                        key: 'desc', header: 'Description', width: 378,
                        render: (row) => <button className="pb-link">{row.desc}</button>,
                      },
                    ]}
                    empty={false}
                  />
                </div>
              </div>
            )}
          </PBTabs>
        </div>

        {/* Save / Cancel centred under the window (673–747, 764–838), View
            History… at the right (1107–1207); Change Linked Service
            Episode… (305–480) only on a saved event */}
        <div style={{ position: 'relative', height: 52, flex: 'none' }}>
          {!native && !isNew && at(2, 16, <PBButton style={{ width: 175 }}>Change <u>L</u>inked Service Episode...</PBButton>)}
          {at(370, 16, <PBButton style={{ width: 74 }} command="service-event-save" onClick={()=>save()}><u>S</u>ave</PBButton>)}
          {native && at(2,16,<PBButton style={{width:115}} command="cih-native-service-duplicate" onClick={()=>save(true)}>Save/Duplicate</PBButton>)}
          {at(461, 16, <PBButton style={{ width: 74 }} command="service-event-cancel" onClick={onClose}><u>C</u>ancel</PBButton>)}
          {at(804, 16, <PBButton style={{ width: 100 }} command="cih-native-service-history" onClick={()=>setHistory(true)}>View <u>H</u>istory...</PBButton>)}
        </div>
        {required&&<div role="alert" style={{color:'#900',padding:4}}>Start Date, coded Service Episode, Service MRP and coded Service Event are required. Discharge also requires Stop Date and Stop Reason.</div>}
      </div>
      {native&&lookup&&(lookup==='issue'&&root40CcmKind(patient.chart)?<UniversalSearchDialog referenceSets={['HEALTH CONCERNS','HEALTH CONCERNS (BC)']} checkedSets={[]} page={(root40OldServiceChoices(patient.chart,'issue')??[]).map(row=>({term:row.description,code:row.code,category:'',system:'SNOMED-CT',alternates:[]}))} onClose={()=>setLookup(null)} onPick={row=>{change({issues:[...r.issues,{code:row.code,issue:row.term,certainty:'',system:'SNOMED-CT',sourcePageId:'70456564'}]});setLookup(null)}}/>:lookup==='issue'&&isNhvcSopSource(patient.chart)&&patient.chart==='900236'?<CihNhvcSopIssueLookup onClose={()=>setLookup(null)} onPick={()=>{change({issues:[...r.issues,{code:'',issue:NHVC_MPOX_ISSUE.description,certainty:'',system:'',sourcePageId:'120324136'}]});setLookup(null)}}/>:lookup==='issue'&&isPostCovidSource(patient.chart)?<UniversalSearchDialog systems={['SNOMED-CT']} referenceSets={['HEALTH CONCERNS','HEALTH CONCERNS (BC)']} checkedSets={[]} more={false} page={[{term:POSTCOVID_ISSUE.term,category:'CLINICAL FINDING',code:POSTCOVID_ISSUE.code,system:'SNOMED-CT',alternates:[]}]} onClose={()=>setLookup(null)} onPick={row=>{change({issues:[...r.issues,{code:row.code,issue:row.term,certainty:'',system:'SNOMED-CT',sourcePageId:POSTCOVID_SOURCE}]});setLookup(null)}}/>:lookup==='issue'&&isCihCovidSource(patient.chart)?<UniversalSearchDialog systems={patient.chart==='900171'?['ICD-9','MSP-DIAGCODE','SNOMED-CT']:['SNOMED-CT']} checkedSystems={['SNOMED-CT']} referenceSets={['HEALTH CONCERNS','HEALTH CONCERNS (BC)']} checkedSets={['HEALTH CONCERNS','HEALTH CONCERNS (BC)']} sourceEdition={patient.chart==='900171'?'covid-2020':undefined} more={false} page={patient.chart==='900171'?COVID2020_CAPTURED_LOOKUP_TERMS:CIH_COVID_SERVICE_ISSUES} onClose={()=>setLookup(null)} onPick={row=>{change({issues:[...r.issues,{code:row.code,issue:row.term,certainty:'',system:patient.chart==='900171'?row.system:'SNOMED-CT',sourcePageId:'70471875',sourceBodyLiteral:patient.chart==='900171'&&row.code!=='840544004'?'':'84504404'}]});setLookup(null)}}/>:lookup==='issue'&&isCihStiSource(patient.chart)?<UniversalSearchDialog systems={['SNOMED-CT']} referenceSets={['HEALTH CONCERNS (BC)']} checkedSets={['HEALTH CONCERNS (BC)']} more={false} page={CIH_STI_SERVICE_ISSUES} onClose={()=>setLookup(null)} onPick={row=>{change({issues:[...r.issues,{code:row.code,issue:row.term,certainty:'',system:'SNOMED-CT',sourcePageId:'145883851'}]});setLookup(null)}}/>:lookup==='issue'&&isCihCoreDataset(patient.chart)?<CihCoreConditionLookup onClose={()=>setLookup(null)} onPick={row=>{change({issues:[...r.issues,{code:row.code,issue:row.description,certainty:'',system:row.system,sourcePageId:row.sourcePageId}]});setLookup(null)}}/>:lookup==='issue'&&['PH09','PH10'].includes(r.episodeCode??'') ? <UniversalSearchDialog systems={['SNOMED-CT']} referenceSets={['HEALTH CONCERNS','HEALTH CONCERNS (BC)']} checkedSets={[]} page={cihServiceIssues.filter(row=>['609402003','609400006','609401005'].includes(row.code)).map(row=>({term:row.description.replace(' CARIES RISK',''),category:'CLINICAL FINDING',code:row.code,system:'SNOMED-CT',alternates:[]}))} onClose={()=>setLookup(null)} onPick={row=>{change({issues:[...r.issues,{code:row.code,issue:row.term,certainty:''}]});setLookup(null)}}/> : <CihServiceLookup kind={lookup} onClose={()=>setLookup(null)} onSelect={row=>{if(lookup==='issue')change({issues:[...r.issues,{code:row.code,issue:row.description,certainty:'',...(isOlderCovid(patient.chart)?{system:'SNOMED-CT',sourcePageId:'70461914'}:isCheat265Dease(patient.chart)?{system:'SNOMED-CT',sourcePageId:'186024165'}:isWellnessSource(patient.chart)?{system:'SNOMED-CT',sourcePageId:WELLNESS_SOURCE}:cihProgrammeProfile(patient.chart)?.kind.startsWith('icy')?{system:'DSM-5-TR'}:{})}]});else if(lookup==='episode')change({episodeCode:row.code,episode:row.description});else if(lookup==='event')change({eventCode:row.code,event:row.description});else change({[lookup]:lookup==='stopReason'?row.description:row.code})}}/>)}
      {manage&&<ModalWindow id="cih-service-orders" title="Link Orders to Service Event" onClose={()=>setManage(false)} windowStyle={{width:820,height:420}}>
        <PBBand>Available Orders</PBBand><PBDataWindow rows={availableOrders} columns={[{key:'selected',header:'Link',width:50,render:row=><span data-tutorial-id={`host.mois.field.cih-service-order-${row.id_order}`}><PBCheckbox checked={chosen.includes(row.id_order??'')} onChange={checked=>setChosen(v=>checked?[...v,row.id_order??'']:v.filter(id=>id!==row.id_order))}/></span>},{key:'dtm_ord_date',header:'Order Date',width:100},{key:'str_order_by',header:'Ordered By',width:150},{key:'str_performed_by',header:'Order To',width:150},{key:'str_description',header:'Description'}]}/>
        <PBButton command="cih-service-orders-continue" onClick={()=>{setOrders(availableOrders.filter(o=>chosen.includes(o.id_order??'')).map(o=>({id:o.id_order,date:o.dtm_ord_date??o.dtm_start??'',by:o.str_order_by??'',to:o.str_performed_by??o.str_order_to??'',desc:o.str_order_desc??o.str_description??''})));setManage(false)}}>Continue</PBButton>
      </ModalWindow>}
      {history&&<ModalWindow id="cih-native-service-history" title="Service Event History" onClose={()=>setHistory(false)} windowStyle={{width:650,height:280}}><PBBand>Saved Service Event</PBBand><PBDataWindow rows={[{phase:r.phase,event:r.event,orders:String(orders.length)}]} columns={[{key:'phase',header:'Phase',width:120},{key:'event',header:'Service Event'},{key:'orders',header:'Linked Orders',width:110}]}/><PBButton command="cih-native-service-history-close" onClick={()=>setHistory(false)}>Close</PBButton></ModalWindow>}
    </ModalWindow>
  )
}
