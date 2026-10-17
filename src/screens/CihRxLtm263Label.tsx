import {useState} from 'react'
import {usePatient} from '../data/patient-context'
import {saveRxLtm263Label,rxLtm263} from '../data/cih-rx-ltm263-source'
import {PBInput,PBSelect,PBButton,PBBand} from '../pb'
import {StageWindow} from './StageWindow'
import type {Med} from './medication-model'
export function CihRxLtm263Label({med,onClose}:{med:Med|undefined;onClose:()=>void}){const p=usePatient(),[printer,setPrinter]=useState(''),state=rxLtm263.use();return <StageWindow id="cih-rx-ltm263-label" title="Prescription Label" width={600} onClose={onClose} footer={<><PBButton command="rx263-label-print" disabled={!med||printer!=='Zebra Small Label ZD421'} onClick={()=>{if(med)saveRxLtm263Label(p.chart,med,printer)}}>Print</PBButton><PBButton command="rx263-label-close" onClick={onClose}>Close</PBButton></>}><PBBand>Prescription Label</PBBand><p>Supplied fictional record only. Local retained label preview; no physical printing or dispensing.</p><PBInput value={med?.med??''} readOnly/><PBSelect value={printer} onChange={e=>setPrinter(e.target.value)} data-tutorial-id="host.mois.field.rx263-label-printer" options={['','Zebra Small Label ZD421']}/>{state.label&&<iframe title="Retained fictional prescription label" srcDoc={state.label.html} style={{height:220,width:'100%',border:0}}/>}</StageWindow>}
