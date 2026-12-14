import { useState } from 'react'
import type { MoisRecord } from '../data/charts'
import { printReportToLocalPdf } from '../data/cih-report-move'
import { usePatient } from '../data/patient-context'
import { useScreenReport } from '../host/screen-state'
import { PBButton, PBInput, PBSelect } from '../pb'
import { LAYER, ModalWindow } from './dialogKit'
import { PrintPreviewFrame } from './printKit'
import { SelectPrinterWindow } from './PrescriptionPrintWindows'
export function MoveReportPrintWindow({ node, record, onClose }: { node: string; record: MoisRecord; onClose: () => void }) {
  const { chart } = usePatient()
  const [printer, setPrinter] = useState('Report Printer')
  const [selecting, setSelecting] = useState(false)
  const [saving, setSaving] = useState(false)
  const [file, setFile] = useState('TRAINING_report_transfer.pdf')
  const [printed, setPrinted] = useState(false)
  const [zoom, setZoom] = useState('100%')
  const [percent, setPercent] = useState('125')
  const [copies, setCopies] = useState('1')
  const [range, setRange] = useState('All Pages')
  const [scale, setScale] = useState(125)
  useScreenReport({ dialog: saving ? 'report-pdf-save' : selecting ? 'select-printer' : 'report-move-print', reportMovePdfSaved: printed, reportMovePdfPrinterSelected: printer === 'Microsoft Print to PDF' })
  // Above the attachment viewer (80), below its printer and Save dialogs (96, 97).
  return <><ModalWindow id="report-move-print" zIndex={LAYER.detail} title="Print Preview" controls report onClose={onClose} windowStyle={{ width: 1000, height: 700 }}>
    <PrintPreviewFrame skin="report" zoomName="report-move-zoom" zoom={zoom} onZoom={value => { setZoom(value); setPercent(value.replace('%', '')); setScale(Number(value.replace('%', ''))) }} fax percent={{ value: percent, onChange: event => setPercent(event.target.value) }} copies={{ value: copies, onChange: event => setCopies(event.target.value) }} range={{ value: range, onChange: event => setRange(event.target.value) }} onApply={() => { if (Number(percent) > 0) setScale(Number(percent)) }} onPrintAll={() => { if (printer === 'Microsoft Print to PDF') setSaving(true) }} onCancel={onClose} ids={{ printAll: 'report-move-print-all', cancel: 'report-move-print-close' }}>
      <fieldset className="pb-fieldset pb-fieldset--fill" style={{ display: 'flex', flex: 1, flexDirection: 'column' }}><legend className="pb-fieldset__legend" style={{ color: '#000', fontWeight: 400 }}>Preview</legend><div style={{ flex: 1, overflow: 'auto', background: '#fff', padding: 24, whiteSpace: 'pre-wrap', zoom: scale / 100 }}>{record.str_report ?? record.str_comment ?? record.str_note ?? ''}</div><div style={{ position: 'relative', height: 31, marginTop: 2, flex: 'none', border: '1px solid #000', background: '#fff', display: 'flex', alignItems: 'center' }}><span style={{ position: 'absolute', left: 6 }}>Printer:</span><span style={{ position: 'absolute', left: 48 }}>{printer}</span><PBButton bare className="pb-link" style={{ position: 'absolute', left: 480 }} command="report-move-printer-change" onClick={() => setSelecting(true)}>Change...</PBButton></div></fieldset>
    </PrintPreviewFrame>
  </ModalWindow>{selecting && <SelectPrinterWindow current={printer} reportPrinter onPick={value => { setPrinter(value); setSelecting(false) }} onClose={() => setSelecting(false)} zIndex={LAYER.raised} />}
  {saving && <ModalWindow id="report-pdf-save" title="Save Print Output As" report onClose={() => setSaving(false)} zIndex={LAYER.top} windowStyle={{ width: 650, height: 430 }}><div style={{ padding: 12, display: 'flex', flexDirection: 'column', gap: 10, flex: 1 }}><div className="pb-row">Save in:<PBSelect options={['OneDrive — training session']} w={390} /></div><div style={{ flex: 1, background: '#fff', border: '1px solid #808080' }} /><div className="pb-row">File name:<PBInput value={file} w={390} data-tutorial-id="host.mois.field.report-pdf-file-name" onChange={event => setFile(event.target.value)} /></div><div className="pb-row">Save as type:<PBSelect options={['PDF Document (*.pdf)']} w={390} /></div><div className="pb-row" style={{ justifyContent: 'flex-end' }}><PBButton command="report-pdf-save" disabled={!file.trim()} onClick={() => { printReportToLocalPdf(chart, node, record, file); setPrinted(true); setSaving(false) }}>Save</PBButton><PBButton command="report-pdf-cancel" onClick={() => setSaving(false)}>Cancel</PBButton></div></div></ModalWindow>}</>
}
