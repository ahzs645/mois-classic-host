import {isCheat265PgScan,fileCheat265PgScan,emptyCheat265PgScan} from '../data/cih-cheatsites265-pgscan-source'
import {CihCheatsites265PgScanRecord} from './CihCheatsites265PgScanRecord'
import {consistent269Enabled} from '../data/cih-consistent269-source'
import {clericalAttachSource} from '../data/cih-clerical-attachment-source'
import {CihClericalAttachFiles} from './CihClericalAttachFiles'
import {isKidneySource,scanKidneyProvidedPaper,fileKidneyReferral,emptyKidneyReferralFields,kidneySourcePapers} from '../data/cih-kidney-source'
import {CihKidneyAttachRecord} from './CihKidneySource'
import {intake157Enabled,intake157PaperFiles,intake157PlanOutcomes,saveIntake157Plan,undoIntake157Plan} from '../data/cih-intake157-plan'
import {cihCppSourceProfile} from '../data/cih-cpp-source'
import {censusScanEnabled,censusScanningOutcomes,saveCensusInbound,undoCensusInbound} from '../data/cih-census-scanning'
import {usePatient} from '../data/patient-context';
import {useOpenWindow} from './areaWindowRegistry';
import {cihTransportSource,cihTransportSnapshot} from '../data/cih-transport-source';
import {CihHistoricalOcrConfig} from './CihHistoricalOcrConfig'
import { useState, useRef } from 'react'
import {cihAvailableFileText,CIH_OCR_IMAGE,cihHistoricalOcrImage,cihHistoricalOcrOptions,CIH_OCR_FILE,CIH_OCR_RETAINED,cihHistoricalOcrAttachment} from '../data/cih-historical-ocr'
import { cihDocuments, useCihDocuments, cihScanDuplex, cihMerge, cihSplit, cihRotate, cihFileScan, cihUnfileScan } from '../data/cih-document-session'
import { cihFacilitySourceProfile,saveCihFacilityFax,cihSavedFacilityAdmissions } from '../data/cihFacilitySource'
import { CihFacilityCodeLookup } from './CihFacilityCodeLookup'
import { ModalWindow } from './dialogKit'
import { ATTACH_FILES, SCAN_FILES } from '../data/exchange'
import { useScreenReport } from '../host/screen-state'
import {
  PBBand, PBButton, PBCheckbox, PBCommandRow, PBInput, PBLookup, PBSelect, PBTabs, PBTextArea,
  PBViewHeader, pbSlug,
} from '../pb'
import { Lbl } from './ExchangeKit'
import { ControlledRxRecordBlock, useFileControlledRx } from './ControlledRxWindows'

/** 303227: the TYPE a controlled prescription's scanned copy is attached as */
const CONTROLLED_RX = 'Controlled Rx'
import type { ExchangeGo } from './ExchangeView'

/* ============================================================================
   Data Exchange ▸ Attachment Utilities — 303382, 303488 and 1826262.

   Scan Files takes files off a scanner into a folder and splits and merges
   them; Attach Files turns each file into a record on a chart. The file
   lists are the captures' own; the preview is a text rendering of the page
   the capture shows, since the stage has no PDF viewer.
   ========================================================================= */

/** The preview pane's toolbar, as drawn over both previews (af49f461). */
function PreviewToolbar({ zoom }: { zoom: string }) {
  return (
    <div className="pb-row" style={{ gap: 8, padding: '2px 6px', background: 'var(--pb-face)', borderBottom: '1px solid #b8b8b8', flex: 'none' }}>
      <span>✋</span><span>📷</span><span>⌖</span><span>🔍 Zoom In ▾</span><span>1:1</span><span>⤢</span><span>↔</span>
      <PBInput w={52} readOnly value={zoom} /><span>⊖ ──○── ⊕</span>
    </div>
  )
}

function Page({ lines, anchor, rotation = 0 }: { lines: string[]; anchor: string; rotation?: number }) {
  return (
    <div style={{ flex: '1 1 auto', minHeight: 0, overflow: 'auto', background: '#808080', padding: 8 }}>
      <pre data-tutorial-id={anchor} style={{ margin: 0, background: '#fff', padding: '28px 30px', minHeight: '100%', fontSize: 11, transform: rotation ? `rotate(${rotation}deg)` : undefined }}>
        {lines.join('\n')}
      </pre>
    </div>
  )
}

/* --- Scan Files — 303382 image af49f461 (v02.21.15) ------------------------
   Start Scan / Refresh / Close Window; Folder with Browse… and the Run OCR
   After Scanning Finishes tick; Split / Merge / Delete over a Select /
   Order / Filename list; Show my files and the document count; a Preview
   pane with Rotate Pages… and Print. Merge joins the ticked files in the
   order they were ticked (the Order column counts up from 1). */
export function ScanFilesView() {
  const kidneyPatient=usePatient()
  const documents = useCihDocuments()
  const [mine, setMine] = useState(false)
  const files = documents.files.filter(f => !f.attached && (!mine || f.owner === 'TRAINING')).map(f=>f.name)
  const setFiles = (fn: (names: string[]) => string[]) => {const keep=fn(files);const removed=files.filter(name=>!keep.includes(name));cihDocuments.set(s=>({...s,files:s.files.filter(f=>!removed.includes(f.name))}))}
  const [dialog, setDialog] = useState<'scanner' | 'paperstream' | 'rotate' | null>(null)
  const [scanType, setScanType] = useState('004: BWSS Single')
  const [direction, setDirection] = useState('Clockwise 90 degrees')
  const [order, setOrder] = useState<string[]>([])
  const [cur, setCur] = useState(SCAN_FILES.current)
  const [ocr, setOcr] = useState(true)
  useScreenReport({ rows: files.length, selected: order.length, dialog: dialog ? `cih-${dialog}` : null, scanRuns: documents.scans, scanMerges: documents.merges, scanSplits: documents.splits, scanRotations: documents.rotations, scanDuplex: scanType.includes('BWDUP'), scanMyFiles: mine })

  const tick = (f: string) => setOrder((o) => (o.includes(f) ? o.filter((x) => x !== f) : [...o, f]))
  const merge = () => { cihMerge(order);setOrder([]) }
  const split = () => { cihSplit(order);setOrder([]) }
  const start = () => setDialog('scanner')

  return (
    <>
      <PBViewHeader title="Scan Files" />
      <PBCommandRow commands={[
        { label: 'Start Scan', onClick: start },
        { label: 'Refresh' },
        { label: 'Close Window' },
      ]} />
      <div className="pb-row" data-tutorial-id="host.mois.group.scan-folder" style={{ gap: 8, padding: '6px 8px', background: 'var(--pb-face)', flex: 'none' }}>
        <Lbl w={60}>Folder:</Lbl>
        <PBSelect w={420} options={[SCAN_FILES.folder]} />
        <PBButton command="browse">Browse...</PBButton>
        <span style={{ width: 30 }} />
        <PBCheckbox label="Run OCR After Scanning Finishes" checked={ocr} onChange={setOcr} tutorialId="host.mois.field.run-ocr-after-scanning-finishes" />
      </div>
      <div style={{ flex: '1 1 auto', minHeight: 0, display: 'flex', gap: 3, padding: '0 3px 3px' }}>
        <div style={{ width: 300, flex: 'none', display: 'flex', flexDirection: 'column' }}>
          <div className="pb-row" data-tutorial-id="host.mois.group.split-merge" style={{ gap: 0, padding: '2px 0 2px 54px', background: 'var(--pb-face)' }}>
            <PBButton style={{ width: 82 }} command="split" onClick={split}>Split</PBButton>
            <PBButton style={{ width: 82 }} command="merge" onClick={merge}>Merge</PBButton>
            <PBButton style={{ width: 82 }} command="delete" onClick={() => setFiles((all) => all.filter((f) => !order.includes(f)))}>Delete</PBButton>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: '50px 44px 1fr', background: '#c8dcfa', padding: '1px 0', textAlign: 'center' }}>
            <span>Select</span><span>Order</span><span>Filename</span>
          </div>
          <div data-tutorial-id="host.mois.group.scan-list" style={{ flex: '1 1 auto', minHeight: 0, overflow: 'auto', background: '#fff' }}>
            {files.map((f, i) => (
              <div
                key={f}
                onMouseDown={() => setCur(i)}
                style={{ display: 'grid', gridTemplateColumns: '50px 44px 1fr', alignItems: 'center', height: 24, borderBottom: '1px solid #e0e0e0', background: i === cur ? '#3875d7' : undefined, color: i === cur ? '#fff' : undefined }}
              >
                <span style={{ textAlign: 'center' }}>
                  <PBCheckbox checked={order.includes(f)} onChange={() => tick(f)} tutorialId={`host.mois.cell.scan-${pbSlug(f)}`} />
                </span>
                <span style={{ textAlign: 'center' }}>{order.includes(f) ? order.indexOf(f) + 1 : ''}</span>
                <span style={{ paddingLeft: 6 }}>{f}</span>
              </div>
            ))}
          </div>
          <div style={{ padding: '4px 4px 0', background: 'var(--pb-face)' }}>
            <PBCheckbox label="Show my files" checked={mine} onChange={value=>{setMine(value);setCur(0)}} tutorialId="host.mois.field.show-my-files" />
            <div>{files.length} Documents</div>
          </div>
        </div>
        <div style={{ flex: '1 1 auto', minWidth: 0, display: 'flex', flexDirection: 'column', border: '1px solid #888' }}>
          <div className="pb-band">
            <span>Preview</span><span className="pb-band__spacer" />
            <PBButton command="rotate-pages" onClick={() => setDialog('rotate')}>Rotate Pages...</PBButton>
            <PBButton style={{ width: 90 }}>Print</PBButton>
          </div>
          <PreviewToolbar zoom="66%" />
          <Page lines={SCAN_FILES.preview} rotation={documents.files.find(f=>f.name===files[cur])?.rotation ?? 0} anchor="host.mois.field.scan-preview" />
        </div>
      </div>
      {dialog && <ModalWindow id={`cih-${dialog}`} title={dialog === 'scanner' ? 'New Document from Scan Direct' : dialog === 'paperstream' ? 'PaperStream IP (TWAIN) - fi-7160 #4' : 'Rotate Pages'} onClose={() => setDialog(null)} zIndex={98} windowStyle={{ width: dialog==='scanner'?504:dialog==='paperstream'?558:450, height: dialog==='scanner'?346:dialog==='paperstream'?222:250 }}>
        {dialog === 'scanner' ? <>
          <div style={{padding:'8px 12px 3px'}}>Select Scanner for Get Image(s):</div>
          <div style={{flex:1,margin:'0 12px',background:'#fff',border:'1px solid #999'}}>
            {['PaperStream IP fi-7160 #4','WIA-fi-7160 #4'].map((name,i)=><div key={name} style={{padding:'4px 10px',display:'flex',gap:8,background:i===0?'#e8e8e8':'#fff',borderBottom:i===0?'1px solid #999':undefined}}><svg aria-hidden="true" width="32" height="32" viewBox="0 0 32 32"><path d="M2 19 L15 12 L30 20 L17 29 Z" fill="#d8e2e8" stroke="#7893a7"/><path d="M3 5 L13 2 L27 16 L16 20 Z" fill="#4ca3d5" stroke="#387baf"/><path d="M7 20 L17 25 L26 21" fill="none" stroke="#fff" strokeWidth="3"/></svg><span><b>{name}</b><div>Manufacturer: FUJITSU;</div><div>Type: TWAIN;</div></span></div>)}
          </div>
          <div className="pb-row" style={{padding:'8px 12px',gap:12}}><PBButton command="cih-scanner-refresh">Refresh</PBButton><span className="pb-row__spacer"/><PBButton command="cih-scanner-scan" onClick={()=>setDialog('paperstream')}>Scan...</PBButton><PBButton command="cih-scan-cancel" onClick={()=>setDialog(null)}>Cancel</PBButton></div>
        </> : dialog==='paperstream' ? <>
          <div style={{flex:1,background:'#c8c8c8',padding:6,display:'flex',flexDirection:'column',gap:25}}>
            <PBSelect w={240} value={scanType} onChange={e=>setScanType(e.target.value)} options={['000: Current Setting','001: Color Driver','002: BWSS Batch','003: BWDUP Batch','004: BWSS Single','005: BWDUP Single']} data-tutorial-id="host.mois.field.cih-scan-format" />
            <div className="pb-row"><span style={{width:130}}>Scan profile:</span><PBInput w={180} readOnly value={scanType.includes('BWDUP')?'Black and White Duplex':'Black and White Single Sided'} /></div>
          </div>
          <div className="pb-row" style={{padding:6,gap:6,background:'#c8c8c8'}}><PBButton command="cih-paperstream-scan" style={{width:126,height:38}} onClick={()=>{if(isKidneySource(kidneyPatient.chart))scanKidneyProvidedPaper(kidneyPatient.chart);else cihScanDuplex(scanType.includes('BWDUP'));setDialog(null)}}>Scan</PBButton><PBButton style={{width:126,height:38}}>Assisted Scan</PBButton><PBButton command="cih-scan-cancel" style={{width:126,height:38}} onClick={()=>setDialog(null)}>Close</PBButton><PBButton style={{width:126,height:38}} onClick={()=>setScanType('004: BWSS Single')}>Reset</PBButton></div>
        </> : <div style={{padding:18,display:'flex',flexDirection:'column',gap:14}}>
          <PBSelect value={direction} onChange={e=>setDirection(e.target.value)} options={['Clockwise 90 degrees','Counterclockwise 90 degrees','180 degrees']} data-tutorial-id="host.mois.field.cih-rotate-direction" />
          <PBButton command="cih-rotate-ok" onClick={()=>{cihRotate(files[cur]??'',direction==='180 degrees'?180:direction.startsWith('Counter')?-90:90);setDialog(null)}}>Ok</PBButton>
          <PBButton command="cih-scan-cancel" onClick={()=>setDialog(null)}>Cancel</PBButton>
        </div>}
      </ModalWindow>}
    </>
  )
}

/* --- Attach Files — 303488 image bf17b446, 303382 image 2315eccf ------------
   Attach, Unattach, Delete File, Refresh, Open Chart, Link to Order, Print,
   Tear Off, Close Window. A Files band (the folder in a drop-down with an
   ellipsis — the How-To's "Select Folder"), the file list with Show my
   files, Preview and OCR Text tabs, and the Record band: CHART NUM, TYPE,
   Clear After Attaching, with History and Distribute beside it. Attach
   files the current file and drops it greyed to the bottom of the list;
   Unattach lifts it back. */
export function AttachFilesView(props:{go:ExchangeGo}){const source=clericalAttachSource.use();return source.enabled?<CihClericalAttachFiles/>:<LegacyAttachFilesView {...props}/>}
function LegacyAttachFilesView({ go }: { go: ExchangeGo }) {
  const transportPatient=usePatient(),openTransport=useOpenWindow(),transport=cihTransportSource.use();useScreenReport(cihTransportSnapshot(transportPatient.chart));
  const facilityProfile=cihFacilitySourceProfile.use()
  useScreenReport(censusScanningOutcomes(transportPatient.chart));useScreenReport(intake157PlanOutcomes(transportPatient))
  const [facilityRecord,setFacilityRecord]=useState({admitted:'',discharged:'',facility:'',desc:'',code:'',by:'',attending:'',report:''})
  const [facilityLookup,setFacilityLookup]=useState(false)
  const facilityField=(key:keyof typeof facilityRecord)=> <PBInput w="100%" value={facilityRecord[key]} onChange={event=>setFacilityRecord(record=>({...record,[key]:event.target.value}))} data-tutorial-id={`host.mois.field.cih-fax-${key}`}/>
  const documents = useCihDocuments()
  const [cur,setCur] = useState(0)
  const [mine,setMine] = useState(false)
  const files = documents.files.filter(f=>!mine || f.owner==='TRAINING')
  const [pgScanRecord,setPgScanRecord]=useState(emptyCheat265PgScan)
  const [kidneyRecord,setKidneyRecord]=useState(emptyKidneyReferralFields)
  const [note,setNote] = useState('')
  const [documentType,setDocumentType] = useState('')
  const [distribution,setDistribution] = useState('')
  const remove = () => cihDocuments.set(s=>({...s,files:s.files.filter(f=>f.name!==files[cur]?.name)}))
  const [tab, setTab] = useState('Preview')
  const [type, setType] = useState('')
  const [chart, setChart] = useState('')
  const [clear, setClear] = useState(false)
  const current = files[cur]
  const ocrBox=useRef<HTMLDivElement>(null)
  const [ocrEdits,setOcrEdits]=useState<Record<string,string>>({})
  const [rawText,setRawText]=useState(false)
  const [report,setReport]=useState('')
  const config=cihHistoricalOcrOptions.use()
  const [ocrConfig,setOcrConfig]=useState(false)
  const [ocrRuns,setOcrRuns]=useState(0)
  const [trimmed,setTrimmed]=useState(false)
  const availableText=cihAvailableFileText(current?.name??'')
  const ocrText=ocrEdits[current?.name??'']??availableText??''
  const setOcrText=(text:string)=>{if(current)setOcrEdits(values=>({...values,[current.name]:text}))}
  const keepSelected=()=>{const box=ocrBox.current?.querySelector('textarea');if(box&&box.selectionEnd>box.selectionStart){setOcrText(box.value.slice(box.selectionStart,box.selectionEnd));setTrimmed(true)}}
  useScreenReport({
    cihFacilityFaxSaved: documents.records.some(record=>record.type==='Facility Admission'&&cihSavedFacilityAdmissions(record.chart).some(admission=>admission.clip===record.file&&(!!admission.code||admission.desc==='ADMISSION FOR LONG-TERM CARE')&&!!admission.admitted&&!!admission.facility)),
    cihOcrConfigExplicitPage:config.applied&&config.range==='Pages:'&&config.pages==='1',cihOcrConfigApplied:config.applied,cihOcrConfigMedium:config.applied&&config.selectedCount===1,cihOcrConfigCancelled:config.cancelled,
    cihOcrAvailable:current?.name===CIH_OCR_FILE&&!!availableText,
    cihOcrRun:ocrRuns>0,
    cihOcrTrimmed:trimmed&&ocrText===CIH_OCR_RETAINED,
    cihOcrRaw:rawText,
    cihOcrCopied:report===CIH_OCR_RETAINED,
    cihOcrFiled:documents.records.some(record=>record.file===CIH_OCR_FILE&&record.report===CIH_OCR_RETAINED&&record.chart==='900149'),
    attached: files.filter((f) => f.attached).length,
    rows: files.length, scanAttachments: documents.records.length, scanDescriptionSaved: documents.records.some(r=>!!r.note.trim()), scanRecordType: type.toLowerCase(), scanChartReady: !!chart.trim(), scanMetadataReady: !!chart.trim() && !!type && !!note.trim(), scanDistributionSaved: documents.records.some(r=>!!r.distribute),
  })

  /* TYPE Controlled Rx (303227 `3fd33f9d…`): the prescription and folio the
     Attach files against (screens/ControlledRxWindows.tsx) */
  const [cppPending, setCppPending] = useState<Parameters<ReturnType<typeof useFileControlledRx>>[0]>(null)
  const fileCpp = useFileControlledRx()
  const cppSource=cihCppSourceProfile.use()
  useScreenReport({cihCppAttachmentBound:cppSource.enabled&&documents.records.some(r=>r.chart==='900153'&&r.type===CONTROLLED_RX&&r.file==='CPP-COPY-TRAINING.pdf'&&!!r.controlledPrescriptionId&&r.folio==='TRAINING CPP FOLIO 1'&&r.signingMethod==='Digital Signature')})
  const attach = () => {
    if(isCheat265PgScan(transportPatient.chart)){if(!current||!fileCheat265PgScan(transportPatient.chart,chart,current.name,type,pgScanRecord,distribution,report))return;if(clear){setType('');setChart('');setPgScanRecord(emptyCheat265PgScan());setCur(0)}return}
    if(isKidneySource(transportPatient.chart)){
      if(!current||chart!==transportPatient.chart||!fileKidneyReferral(chart,current.name,type,kidneyRecord))return
      if(clear){cihDocuments.set(state=>({...state,files:state.files.filter(file=>file.name!==current.name)}));setType('');setChart('');setKidneyRecord(emptyKidneyReferralFields());setCur(0)}
      return
    }
    if (!current || current.attached || !chart.trim() || !type || (type !== CONTROLLED_RX && !(facilityProfile&&type==='Facility Admission') && !note.trim())) return
    if(intake157Enabled(transportPatient.chart)){saveIntake157Plan(transportPatient,chart,type,note,current.name,documentType,distribution);return}
    if(censusScanEnabled(transportPatient.chart)&&type==='Document'&&current.name==='INBOUND-DOCUMENT-TRAINING.pdf'){if(!['IMMS UPLOAD','BENEFITS FORMS',...(consistent269Enabled(transportPatient.chart)?['MEDS']:[])].includes(documentType))return;saveCensusInbound(chart,type,note,current.name,documentType);return}
    if(facilityProfile&&type==='Facility Admission'){
      if((!facilityRecord.code&&facilityRecord.desc!=='ADMISSION FOR LONG-TERM CARE')||!facilityRecord.admitted||!facilityRecord.facility||!facilityRecord.report)return
      saveCihFacilityFax(chart,{...facilityRecord,diag:'',copies:'',file:current.name})
    }
    if(cppSource.enabled&&type===CONTROLLED_RX&&(!cppPending||!cppPending.attachment.folio.trim()||chart!=='900153'||current.name!=='CPP-COPY-TRAINING.pdf'))return
    if (type === CONTROLLED_RX) fileCpp(cppPending,current.name)
    cihFileScan({file:current.name,chart,type,note,distribute:distribution,documentType,report,...(cppSource.enabled&&type===CONTROLLED_RX&&cppPending?{controlledPrescriptionId:cppPending.med.id,folio:cppPending.attachment.folio,signingMethod:cppPending.attachment.method}:{})})
    if (clear) { setType(''); setChart('') }
  }
  const unattach = () => {
    if (!current?.attached) return
    if(intake157Enabled(transportPatient.chart)){undoIntake157Plan(transportPatient.chart,current.name);setCur(0);return}
    if(censusScanEnabled(transportPatient.chart)&&current.name==='INBOUND-DOCUMENT-TRAINING.pdf'){undoCensusInbound(chart,current.name);setCur(0);return}
    cihUnfileScan(current.name)
    setCur(0)
  }

  return (
    <>
      <PBViewHeader title="Attach Files" />
      <PBCommandRow commands={ATTACH_FILES.commands.map((label) => ({
        label,
        onClick: label === 'Attach' ? attach
          : label === 'Unattach' ? unattach
          /* 303488: removes the file from the list "AND will permanently
             delete it from the folder on your computer" */
          : label === 'Delete File' ? () => remove()
          : label === 'Refresh' ? () => { cihDocuments.set(s=>({...s,files:s.files.filter(f=>!f.attached)}));setCur(0) }
          : label === 'Open Chart' ? () => go.node('summary')
          : label === 'Link to Order' ? () => go.open('order-linking-service')
          : undefined,
      }))} />
      <div style={{ flex: '1 1 auto', minHeight: 0, display: 'flex', gap: 3, padding: '0 3px', position: 'relative' }}>
        <div style={{ width: 198, flex: 'none', display: 'flex', flexDirection: 'column' }}>
          <PBBand>Files</PBBand>
          <div className="pb-row" data-tutorial-id="host.mois.group.files-folder" style={{ gap: 2, padding: 3, background: 'var(--pb-face)' }}>
            <PBSelect w={164} options={[transportPatient.chart==='900166'&&transport.mapping?.attachFolder?transport.mapping.attachFolder:ATTACH_FILES.folder]} />
            <PBButton size="sm" command="select-folder" onClick={()=>{if(transportPatient.chart==='900166')openTransport('cih-source-folder',{browse:true})}}>…</PBButton>
          </div>
          <div data-tutorial-id="host.mois.group.attach-list" style={{ flex: '1 1 auto', minHeight: 0, overflow: 'auto', background: '#fff' }}>
            {files.map((f, i) => (
              <div key={f.name} onMouseDown={() => {setCur(i);const saved=[...documents.records].reverse().find(r=>r.file===f.name);if(saved){setChart(saved.chart);setType(saved.type);setNote(saved.note);setDistribution(saved.distribute);setDocumentType(saved.documentType??'');setReport(saved.report??'')}}}
                data-tutorial-id={`host.mois.row.file-${pbSlug(f.name)}`}
                style={{ display: 'grid', gridTemplateColumns: '28px 1fr', alignItems: 'center', height: 18, borderBottom: '1px solid #e0e0e0',
                  background: i === cur ? '#3875d7' : undefined, color: i === cur ? '#fff' : f.attached ? '#a0a0a0' : undefined }}>
                <span style={{ textAlign: 'center' }}><PBCheckbox checked={false} /></span>
                <span>{f.name}</span>
              </div>
            ))}
          </div>
          <div style={{ padding: 3, background: 'var(--pb-face)' }}><PBCheckbox label="Show my files" checked={mine} onChange={setMine} tutorialId="host.mois.field.cih-attach-my-files" /></div>
        </div>
        <div style={{ flex: '1 1 auto', minWidth: 0, display: 'flex', flexDirection: 'column' }}>
          <PBTabs tabs={['Preview', 'OCR Text']} active={tab} onChange={setTab} compact>
            {tab === 'Preview' ? (
              <div style={{ display: 'flex', flexDirection: 'column', flex: '1 1 auto', minHeight: 0 }}>
                <PreviewToolbar zoom="71%" />
                {isKidneySource(transportPatient.chart)&&current?.name&&kidneySourcePapers[current.name]?<iframe title="Provided fictional kidney referral PDF" src={kidneySourcePapers[current.name].url} style={{flex:1,border:0}}/>:intake157Enabled(transportPatient.chart)&&current?.name&&intake157PaperFiles[current.name]?<iframe title="Provided fictional Home Support Service Plan" src={intake157PaperFiles[current.name].url} style={{flex:1,border:0}}/>:current?.name===CIH_OCR_FILE?<iframe title="Provided neutral administrative PDF" src={cihHistoricalOcrAttachment.url} style={{flex:1,border:0}}/>:current?.name===CIH_OCR_IMAGE?<div style={{flex:1,overflow:'auto',background:'#808080'}}><img src={cihHistoricalOcrImage} alt="Provided neutral administrative image" style={{width:595,maxWidth:'100%'}}/></div>:<Page lines={facilityProfile&&current?.name==='FACILITY-ADMISSION-TRAINING.pdf'?['FICTIONAL RECEIVED FACILITY NOTIFICATION','TRAINING CLIENT — Chart87288','Admitted:2026.09.18','Facility:TRAINING LODGE','Supplied placement and authorized clinician recipients confirmed.','Training report only; no source questionnaire or real client document.']:ATTACH_FILES.preview} anchor="host.mois.field.attach-preview" />}
              </div>
            ) : (
              /* 303382 "OCR Text Tab Options": Run OCR, Keep Only Selected,
                 Copy to Record ("copies all of the text in the OCR Text tab
                 into the report field of the selected record") and Disable
                 Text Formatting. No capture shows the tab itself, so the
                 four sit in one row here. */
              <div ref={ocrBox} style={{ display: 'flex', flexDirection: 'column', flex: '1 1 auto', minHeight: 0, padding: 4, gap: 4 }}>
                <div className="pb-row" style={{ gap: 6 }}>
                  <PBButton command="run-ocr" onClick={()=>{if(availableText!==undefined){setOcrText(availableText);setOcrRuns(n=>n+1);setTrimmed(false)}else if(current?.name===CIH_OCR_IMAGE)setOcrConfig(true)}}>Run OCR</PBButton>
                  <PBButton command="keep-only-selected" onClick={keepSelected}>Keep Only Selected</PBButton>
                  <PBButton command="copy-to-record" onClick={()=>{if(type&&chart.trim())setReport(ocrText)}}>Copy to Record</PBButton>
                  <PBCheckbox label="Disable Text Formatting" checked={rawText} onChange={setRawText} tutorialId="host.mois.field.disable-text-formatting"/>
                </div>
                <small>Text is already available in this document.</small>
                <PBTextArea data-tutorial-id="host.mois.field.ocr-text" value={rawText?ocrText.replace(/\r\n/g,'\n'):ocrText} onChange={event=>setOcrText(event.target.value)} style={{ flex: '1 1 auto', resize: 'none', fontFamily: 'var(--pb-font-mono)' }} />
              </div>
            )}
          </PBTabs>
        </div>
      </div>

      {/* --- the Record band -------------------------------------------- */}
      <div style={{ flex: 'none', height: 214, display: 'flex', gap: 3, padding: 3 }}>
        <div className="pb-groupbox" data-tutorial-id="host.mois.group.record" style={{ flex: '1 1 auto', minWidth: 0, display: 'flex', flexDirection: 'column' }}>
          <PBBand right={<PBCheckbox label="Clear After Attaching" checked={clear} onChange={setClear} tutorialId="host.mois.field.clear-after-attaching" />}>Record</PBBand>
          <div style={{ background: 'linear-gradient(#1e86c8, #0b5fa0)', color: '#fff', padding: '4px 8px', display: 'grid', gridTemplateColumns: '80px 110px 1fr 40px 110px', gap: '3px 6px', alignItems: 'center' }}>
            <span>CHART NUM:</span>
            <PBLookup w={104} value={chart} onChange={setChart} fieldId="host.mois.field.cih-attach-chart" />
            <span />
            <span>PHN:</span><span />
            <span>TYPE:</span>
            <PBSelect w={104} options={[...ATTACH_FILES.types, CONTROLLED_RX]} value={type} onChange={(e) => setType(e.target.value)} data-tutorial-id="host.mois.field.record-type" />
            <span />
            <span>DOB:</span><span />
          </div>
          {isCheat265PgScan(transportPatient.chart)&&type==='Order'?<CihCheatsites265PgScanRecord value={pgScanRecord} onChange={setPgScanRecord} report={report} onReport={setReport}/>:isKidneySource(transportPatient.chart)&&type==='Order'?<CihKidneyAttachRecord value={kidneyRecord} onChange={setKidneyRecord}/>:type === CONTROLLED_RX ? <ControlledRxRecordBlock onReady={setCppPending} /> : facilityProfile&&type==='Facility Admission' ? (
            <div style={{display:'grid',gridTemplateColumns:'90px 110px 75px 1fr 70px 1fr',gap:3,padding:'4px 8px',flex:1}}>
              <Lbl>Discharged Date:</Lbl>{facilityField('discharged')}<Lbl>Facility:</Lbl><div style={{gridColumn:'span 3'}}>{facilityField('facility')}</div>
              <Lbl>Description:</Lbl><div style={{gridColumn:'span 5'}}><PBLookup name="cih-fax-description" value={facilityRecord.desc} readOnly onDots={()=>setFacilityLookup(true)} fieldId="host.mois.field.cih-fax-desc"/></div><Lbl>Date:</Lbl>{facilityField('admitted')}
              <Lbl>Admitted By:</Lbl>{facilityField('by')}<Lbl>Attending:</Lbl>{facilityField('attending')}
              <Lbl>Report:</Lbl><PBTextArea value={facilityRecord.report} onChange={event=>setFacilityRecord(record=>({...record,report:event.target.value}))} data-tutorial-id="host.mois.field.cih-fax-report" style={{gridColumn:'span 5',resize:'none'}}/>
            </div>
          ) : type ? (
            <div style={{ display: 'grid', gridTemplateColumns: '90px 1fr', gap: 3, padding: '4px 8px', flex: '1 1 auto' }}>
              <Lbl>Date:</Lbl><PBInput w={90} />
              <Lbl>{type === 'Document' ? 'Document Type:' : 'Description:'}</Lbl>{type === 'Document' ? <PBSelect w={300} value={documentType} options={['','MEDS','BENEFITS FORMS','IMMS UPLOAD','CONSENT']} onChange={e=>setDocumentType(e.target.value)} data-tutorial-id="host.mois.field.cih-attach-document-type" /> : <PBInput w={300} />}
              <Lbl>Note:</Lbl><PBInput w={300} value={note} onChange={e=>setNote(e.target.value)} data-tutorial-id="host.mois.field.cih-attach-note" />
              <Lbl>Report:</Lbl><PBTextArea rows={3} value={report} onChange={event=>setReport(event.target.value)} data-tutorial-id="host.mois.field.report" style={{ resize: 'none' }} />
            </div>
          ) : <div style={{ flex: '1 1 auto' }} />}
        </div>
        <div style={{ width: 220, flex: 'none', display: 'flex', flexDirection: 'column', gap: 3 }}>
          <div className="pb-groupbox" style={{ flex: '1 1 auto' }}>
            <PBBand>{type ? 'History (+/- 15 days from discharged)' : 'History Not Applicable'}</PBBand>
          </div>
          <div className="pb-groupbox" data-tutorial-id="host.mois.group.distribute" style={{ height: 90, flex: 'none' }}>
            <PBBand right={<><PBButton size="sm">New</PBButton><PBButton size="sm">Delete</PBButton></>}>Distribute</PBBand>
            <div style={{ background: '#c8dcfa', padding: '1px 16px' }}>User Name</div>
            <PBInput w="100%" value={distribution} onChange={e=>setDistribution(e.target.value)} data-tutorial-id="host.mois.field.cih-attach-distribute" />
          </div>
        </div>
      </div>

      {ocrConfig&&<CihHistoricalOcrConfig onClose={()=>setOcrConfig(false)} pageCount={current?.pages??1}/>}
      {facilityLookup&&<CihFacilityCodeLookup close={()=>setFacilityLookup(false)} select={term=>setFacilityRecord(record=>({...record,desc:term.description,code:term.code}))}/>}
    </>
  )
}
