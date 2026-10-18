import {isOlderCovid} from '../data/cih-covid2020-older-source'
import {nhvsuc132Directory,isNhvsuc132} from '../data/cih-nhvsuc132-source'
import {overview615Directory,isOverview615} from '../data/cih-overview615-source'
import {datedNhvcDefinition} from '../data/cih-nhvc-dated-contract'
import {cheat265ResidualDirectory,isCheat265Residual} from '../data/cih-cheatsites265-residual-source'
import {exposureCase} from '../data/cih-nhvc-exposure-source'
import {cheat265FinalDirectory,isCheat265Final} from '../data/cih-cheatsites265-final-source'
import {nhvc119Directory,isNhvc119} from '../data/cih-nhvc119-source'
import {isCheat265Referral,cheat265ReferralDirectory} from '../data/cih-cheatsites265-referral-source'
import {isCheat265Redirect,cheat265RedirectDirectory} from '../data/cih-cheatsites265-redirect-source'
import {isCheat265Urgent,cheat265UrgentDirectory} from '../data/cih-cheatsites265-urgent-source'
import {isCheat265Gat,cheat265GatDirectory} from '../data/cih-cheatsites265-gat-source'
import {isMhsu266,mhsu266Directory} from '../data/cih-mhsu266-source'
import {MHSU266_PROVIDER} from '../data/cih-mhsu266-contract'
import {cheat265Profile,cheat265Directory} from '../data/cih-cheatsites265-source'
import {isHarbourOrder} from '../data/cih-harbour-order-source'
import {HARBOUR_ORDER_LOCAL_QUEUE,HARBOUR_ORDER_COPY} from '../data/cih-harbour-order-contract'
import {HARBOUR_ORG} from '../data/cih-harbour-contract'
import {HFC251_SOURCE_ROLES} from '../data/cih-programme251-hfc-order-contract'
import {maternity257LabProfile} from '../data/cih-maternity257-lab'
import {maternity257Directory,isMaternity257} from '../data/cih-maternity257-source'
import {SUS251_ROLES} from '../data/cih-programme251-sus-contract'
import {programme251Directory,isProgramme251} from '../data/cih-programme251-source'
import {root40HandoffDirectory} from '../data/cih-root40-handoff-source'
import {isTopsSource} from '../data/cih-tops-source'
import {nhvcSopDirectory} from '../data/cih-nhvc-sop-source'
import {cprpDirectory} from '../data/cih-cprp-source'
import {isSourceBehaviour} from '../data/cih-source-behaviour'
import {SOURCE_REFERRAL_ASSIGNEE} from '../data/cih-source-behaviour-contract'
import {wellnessDirectory} from '../data/cih-wellness-source'
import {isPhaseIICompositions} from '../data/cih-phaseii-compositions'
import {DESKTOP_PROVIDER_DEFAULT} from '../data/session'
import {postCovidDirectory} from '../data/cih-postcovid-source'
import {nhvcAssessmentCase} from '../data/cih-nhvc-assessment-contract'
import {NHVC_ASSESSMENT_ORGANIZATION} from '../data/cih-nhvc-assessment-orders-contract'
import {isOatSource,OAT_DIRECTORY} from '../data/cih-oat-source'
import {cihProgrammeDirectory} from '../data/cih-programme-source'
import {nhvcGuideRoles} from '../data/cih-nhvc-guides'
import {usePatient} from '../data/patient-context'
import {cihRcdSource,RCD_COORDINATOR} from '../data/cih-rcd-source'
import { useState } from 'react'
import { addressBookEntries } from '../data/addressBook'
import { PBButton, PBCheckbox, PBDataWindow, PBInput, PBRadio, pbSlug } from '../pb'
import { useScreenReport } from '../host/screen-state'
import { ModalWindow } from './dialogKit'

/** CIH66034104 image2020-1-28_14-6-29: legacy Universal Provider lookup. */
const TYPES = ['Internal Provider List', 'Internal Organization List', 'Internal Organization Role List', 'External Provider List']
export function CihOrderProviderLookup({ onPick, onClose, sourceProfile, initialSource }: { onPick: (name: string) => void; onClose: () => void; initialSource?:string;sourceProfile?:'publichealth'|'cch'|'falls'|'workflow'|'medication'|'tb'|'rnc'|'covid'|'postcovid' }) {
  const patient=usePatient(),rcd=cihRcdSource.use()[patient.chart]
  const [search, setSearch] = useState('')
  const [query, setQuery] = useState('')
  const [types, setTypes] = useState(isPhaseIICompositions(patient.chart)?[initialSource==='EXT'?TYPES[3]!:TYPES[0]!]:TYPES)
  const [status, setStatus] = useState('Active')
  const [cur, setCur] = useState(0)
  const trainingPublicHealth=sourceProfile==='publichealth'?['CD COORDINATOR 1 NH','PH PRINCE GEORGE',...(rcd?.role==='coordinator'?[RCD_COORDINATOR]:[])].map(name=>({name,list:name===RCD_COORDINATOR?TYPES[0]!:TYPES[2]!,active:true,city:'',phone:'',fax:'',practNo:'',specialty:''})):[]
  const trainingCch=sourceProfile==='cch'?['TRAINING CLINICIAN','TRAINING CCH TEAM'].map(name=>({name,list:name==='TRAINING CLINICIAN'?TYPES[0]!:TYPES[2]!,active:true,city:'',phone:'',fax:'',practNo:'',specialty:''})):[]
  const trainingFalls=sourceProfile==='falls'?['SELF','NORTHERN HEALTH VIRTUAL CLINIC 1 NHA','TRAINING FAMILY PROVIDER'].map(name=>({name,list:name==='SELF'?TYPES[3]!:TYPES[2]!,active:true,city:'',phone:'',fax:'',practNo:'',specialty:''})):[]
  const trainingWorkflow=sourceProfile==='workflow'?['SELF','TRAINING CLINICIAN','PCIPT 1 MCB','PCIPT 1 NURSE 1 MCB'].map(name=>({name,list:name==='SELF'?TYPES[3]!:name==='PCIPT 1 MCB'?TYPES[1]!:name==='PCIPT 1 NURSE 1 MCB'?TYPES[2]!:TYPES[0]!,active:true,city:'',phone:'',fax:'',practNo:'',specialty:''})):[]
  const trainingMedication=sourceProfile==='medication'?['TRAINING CLINICIAN','TRAINING BPMH TEAM'].map(name=>({name,list:name==='TRAINING CLINICIAN'?TYPES[0]!:TYPES[2]!,active:true,city:'',phone:'',fax:'',practNo:'',specialty:''})):[]
  const trainingTb=sourceProfile==='tb'?['TRAINING CLINICIAN','TRAINING FAMILY PROVIDER'].map(name=>({name,list:TYPES[3]!,active:true,city:'',phone:'',fax:'',practNo:'',specialty:''})):[]
  const trainingRnc=(sourceProfile==='rnc'||sourceProfile==='covid')?['TRAINING RN(C) ORDERER','TRAINING RECEIVING NURSE','TRAINING TESTING ROLE'].map(name=>({name,list:TYPES[2]!,active:true,city:'',phone:'',fax:'',practNo:'',specialty:''})):[]
  const trainingNhvc=[...nhvsuc132Directory(patient.chart),...overview615Directory(patient.chart),...nhvcGuideRoles(patient.chart),...(patient.chart==='900197'?['TRAINING PCIPT TEAM','TRAINING PCP']:[])].map(name=>({name,list:TYPES[2]!,active:true,city:'',phone:'',fax:'',practNo:'',specialty:''}))
  const assessmentRows=nhvcAssessmentCase(patient.chart)?['TRAINING PCIPT TEAM','TRAINING PCP',NHVC_ASSESSMENT_ORGANIZATION].map(name=>({name,list:name==='TRAINING PCP'?TYPES[3]!:name===NHVC_ASSESSMENT_ORGANIZATION?TYPES[1]!:TYPES[2]!,active:true,city:'',phone:'',fax:'',practNo:'',specialty:''})):[]
  const programmeRows=cihProgrammeDirectory(patient.chart).map(r=>({name:r.name,list:r.kind==='organization'||r.kind==='clinic'?TYPES[1]!:r.kind==='role'?TYPES[2]!:TYPES[0]!,active:true,city:'',phone:'',fax:'',practNo:'',specialty:''}))
  const oatRows=isOatSource(patient.chart)?OAT_DIRECTORY.map(r=>({name:r.name,list:r.kind==='organization'?TYPES[1]!:r.kind==='role'?TYPES[2]!:TYPES[0]!,active:true,city:'',phone:'',fax:'',practNo:'',specialty:''})):[]
  const wellnessRows=wellnessDirectory(patient.chart).map(r=>({name:r.name,list:r.kind==='role'?TYPES[2]!:TYPES[3]!,active:true,city:'',phone:'',fax:'',practNo:'',specialty:''}))
  const postCovidRows=postCovidDirectory(patient.chart).map(r=>({name:r.name,list:r.kind==='organization'?TYPES[1]!:r.kind==='role'?TYPES[2]!:TYPES[3]!,active:true,city:'',phone:'',fax:'',practNo:'',specialty:''}))
  const phaseIIRows=isPhaseIICompositions(patient.chart)?[{name:DESKTOP_PROVIDER_DEFAULT,list:TYPES[0]!,active:true,city:'',phone:'',fax:'',practNo:'',specialty:''}]:[]
  const source240Rows=isSourceBehaviour(patient.chart)?[{name:SOURCE_REFERRAL_ASSIGNEE,list:TYPES[2]!,active:true,city:'',phone:'',fax:'',practNo:'',specialty:''}]:[]
  const cprpRows=cprpDirectory(patient.chart).map(r=>({name:r.name,list:r.kind==='role'?TYPES[2]!:TYPES[3]!,active:true,city:'',phone:'',fax:'',practNo:'',specialty:''}))
  const sopRows=nhvcSopDirectory(patient.chart).map(r=>({name:r.name,list:(exposureCase(patient.chart)||datedNhvcDefinition(patient.chart))&&(r.name==='SELF'||r.name==='TRAINING PCP')?TYPES[3]!:TYPES[2]!,active:true,city:'',phone:'',fax:'',practNo:'',specialty:''}));
  const lab=maternity257LabProfile(patient.chart)
  const harbourRows=isHarbourOrder(patient.chart)?[HARBOUR_ORG,HARBOUR_ORDER_LOCAL_QUEUE,HARBOUR_ORDER_COPY].map(name=>({name,list:name===HARBOUR_ORG?TYPES[1]!:name===HARBOUR_ORDER_COPY?TYPES[3]!:TYPES[2]!,active:true,city:'',phone:'',fax:'',practNo:'',specialty:''})):[]
  const olderRows=isOlderCovid(patient.chart)?['TRAINING PROVIDED FAMILY PCP','No Primary Care Provider'].map(name=>({name,list:TYPES[3]!,active:true,city:'',phone:'',fax:'',practNo:'',specialty:''})):[]
  const rows = [...olderRows,...cheat265ResidualDirectory(patient.chart).map(r=>({name:r.name,list:r.kind==='role'?TYPES[2]!:r.kind==='organization'?TYPES[1]!:TYPES[0]!,active:true,city:'',phone:'',fax:'',practNo:'',specialty:''})),...cheat265FinalDirectory(patient.chart).map(name=>({name,list:name==='ACT 1 PRG'?TYPES[1]!:TYPES[0]!,active:true,city:'',phone:'',fax:'',practNo:'',specialty:''})),...nhvc119Directory(patient.chart).map(name=>({name,list:name==='NHVC'||name==='NHVC 1 COORD 1 NHA'?TYPES[2]!:TYPES[1]!,active:true,city:'',phone:'',fax:'',practNo:'',specialty:''})),...cheat265ReferralDirectory(patient.chart).map(r=>({name:r.name,list:r.kind==='provider'?TYPES[0]!:r.kind==='external'?TYPES[3]!:r.kind==='role'?TYPES[2]!:TYPES[1]!,active:true,city:'',phone:'',fax:'',practNo:'',specialty:''})),...(isMhsu266(patient.chart)?[MHSU266_PROVIDER,...mhsu266Directory(patient.chart)].map(name=>({name,list:name===MHSU266_PROVIDER?TYPES[0]!:TYPES[2]!,active:true,city:'',phone:'',fax:'',practNo:'',specialty:''})):[]),...cheat265RedirectDirectory(patient.chart).map(r=>({name:r.name,list:r.kind==='role'?TYPES[2]!:TYPES[1]!,active:true,city:'',phone:'',fax:'',practNo:'',specialty:''})),...cheat265UrgentDirectory(patient.chart).map(r=>({name:r.name,list:r.kind==='role'?TYPES[2]!:TYPES[1]!,active:true,city:'',phone:'',fax:'',practNo:'',specialty:''})),...cheat265GatDirectory(patient.chart).map(r=>({name:r.name,list:TYPES[1]!,active:true,city:'',phone:'',fax:'',practNo:'',specialty:''})),...cheat265Directory(patient.chart).map(r=>({name:r.name,list:r.kind==='role'?TYPES[2]!:TYPES[1]!,active:true,city:'',phone:'',fax:'',practNo:'',specialty:''})),...harbourRows,...(['teladoc','witset'].includes(lab?.key??'')&&lab?[{name:lab.recipient,list:TYPES[1]!,active:true,city:'',phone:'',fax:'',practNo:'',specialty:''}]:[]),...maternity257Directory(patient.chart).map(r=>({name:r.name,list:r.kind==='organization'?TYPES[1]!:r.kind==='role'?TYPES[2]!:TYPES[0]!,active:true,city:'',phone:'',fax:'',practNo:'',specialty:''})),...programme251Directory(patient.chart).map(name=>({name,list:SUS251_ROLES.some(role=>role===name)||HFC251_SOURCE_ROLES.some(role=>role===name)||/LSW|TCA/.test(name)||name==='PC NURSE 1 VMT'||name==='PCIPT 1 MHSUC 1 VHF'||/^HFC NURSE /.test(name)?TYPES[2]!:name==='SELF'||name==='TRAINING CLINICIAN'||(name==='TRAINING NORTH MD'&&programme251Directory(patient.chart).includes(name))?TYPES[0]!:TYPES[1]!,active:true,city:'',phone:'',fax:'',practNo:'',specialty:''})),...root40HandoffDirectory(patient.chart).map(name=>({name,list:TYPES[2]!,active:true,city:'',phone:'',fax:'',practNo:'',specialty:''})),...(isTopsSource(patient.chart)?['TOPS PRG','PCIPT 1 PRG'].map(name=>({name,list:TYPES[1]!,active:true,city:'',phone:'',fax:'',practNo:'',specialty:''})):[]),...sopRows,...cprpRows,...source240Rows,...wellnessRows,...phaseIIRows,...postCovidRows,...assessmentRows,...oatRows,...programmeRows,...trainingNhvc,...trainingRnc,...trainingTb,...trainingMedication,...trainingWorkflow,...trainingPublicHealth,...trainingCch,...trainingFalls,...addressBookEntries].filter((r,i,all)=>(!isCheat265Residual(patient.chart)&&!isCheat265Final(patient.chart)&&!isNhvc119(patient.chart)&&!isCheat265Referral(patient.chart)&&!isCheat265Redirect(patient.chart)&&!isCheat265Urgent(patient.chart)&&!isCheat265Gat(patient.chart)&&!cheat265Profile(patient.chart)&&!isMhsu266(patient.chart)&&!isHarbourOrder(patient.chart)&&!isMaternity257(patient.chart)&&!isProgramme251(patient.chart)&&!isTopsSource(patient.chart)&&!root40HandoffDirectory(patient.chart).length&&!exposureCase(patient.chart)&&!datedNhvcDefinition(patient.chart)&&!isOlderCovid(patient.chart)&&!isNhvsuc132(patient.chart)&&!isOverview615(patient.chart))||all.findIndex(other=>other.name===r.name)===i).filter(r => r.name.toLowerCase().includes(query.toLowerCase()) && types.includes(r.list) && (status === 'Either' || r.active === (status === 'Active'))).map(r => ({ name: r.name, reference: r.practNo ?? '', type: r.list === TYPES[2] ? 'ORGROLE' : r.list === TYPES[1] ? 'ORGANIZATION' : 'PROVIDER', city: r.city, specialty: r.specialty ?? '', phone: r.phone, fax: r.fax, source: r.list.startsWith('External') ? 'EXTERNAL' : 'INTERNAL', active: r.active ? 'Y' : 'N' }))
  useScreenReport({ dialog: 'cih-order-provider-lookup', orderLookupRows: rows.length,...(isPhaseIICompositions(patient.chart)?{cihPhaseIIOrderLookupExternal:types.length===1&&types[0]===TYPES[3],cihPhaseIIOrderLookupInternal:types.length===1&&types[0]===TYPES[0]}:{}) })
  return <ModalWindow id="cih-order-provider-lookup" title="MOIS - Universal Search Window" onClose={onClose} zIndex={99} windowStyle={{ width: 'min(980px, 100%)', height: 'min(660px, 100%)' }}>
    <div className="pb-row" style={{ padding: 12, gap: 3, alignItems: 'stretch', height: 185, flex: 'none' }}>
      <div style={{ width: 370, border: '1px solid #999', background: '#fff' }}>
        <div className="pb-band" style={{background:'#c8dcfa',fontWeight:400}}><span>Select from Type(s)</span><PBButton bare style={{border:0,background:'transparent',color:'#0000ff',textDecoration:'underline',padding:'0 8px'}} command="cih-order-types-all" onClick={() => setTypes(TYPES)}>All</PBButton><PBButton bare style={{border:0,background:'transparent',color:'#0000ff',textDecoration:'underline',padding:'0 8px'}} command="cih-order-types-clear" onClick={() => setTypes([])}>Clear</PBButton></div>
        {TYPES.map(t => <div key={t} style={{ padding: '3px 6px', borderBottom: '1px dotted #bbb' }}><PBCheckbox label={t} checked={types.includes(t)} onChange={on => setTypes(a => on ? [...a,t] : a.filter(x => x !== t))} tutorialId={`host.mois.field.cih-order-type-${pbSlug(t)}`} /></div>)}
      </div>
      <div style={{ flex: 1, border: '1px solid #999', background: '#fff' }}><div className="pb-band" style={{background:'#c8dcfa',fontWeight:400}}>Parameters</div>
        <div className="pb-row" style={{ background: '#91c94e', padding: 3 }}><span style={{ width: 74 }}>Search For</span><PBInput w="100%" value={search} onChange={e => setSearch(e.target.value)} data-tutorial-id="host.mois.field.cih-order-provider-search" /></div>
        <div className="pb-row" style={{ padding: 4 }}><span>Reference #</span><PBInput w={180} /></div>
        <div className="pb-row" style={{ padding: 4, gap: 18 }}><span>Status</span>{['Active','Inactive','Either'].map(s => <PBRadio key={s} name="cih-order-provider-status" label={s} checked={status===s} onChange={() => setStatus(s)} />)}</div>
        <PBButton command="cih-order-provider-search" style={{ margin: '8px 36px', width: 84 }} onClick={() => { setQuery(search);setCur(0) }}>Search</PBButton>
      </div>
    </div>
    <div style={{ flex: 1, minHeight: 0, display: 'flex', padding: '0 12px' }}><PBDataWindow rows={rows} current={cur} onCurrentChange={setCur} onActivate={r => onPick(r.name)} rowTutorialId={r => `host.mois.row.cih-order-provider-${pbSlug(r.name)}`} columns={[{ key:'name',header:'Name',width:210 },{ key:'reference',header:'Reference ID',width:86 },{ key:'type',header:'Type',width:90 },{key:'city',header:'City',width:106},{key:'specialty',header:'Specialty',width:116},{key:'phone',header:'Phone',width:94},{key:'fax',header:'Fax',width:94},{key:'source',header:'Source',width:70},{key:'active',header:'Active',width:46}]} /></div>
    <div className="pb-row" style={{ padding: 12 }}><span>Rows: {rows.length}</span><span className="pb-row__spacer"/><PBButton command="cih-order-provider-ok" disabled={!rows[cur]} onClick={() => rows[cur] && onPick(rows[cur]!.name)}>Ok</PBButton><PBButton command="cih-order-provider-cancel" onClick={onClose}>Cancel</PBButton><span className="pb-row__spacer"/></div>
  </ModalWindow>
}
