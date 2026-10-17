import {useState} from 'react'
import {usePatient} from '../data/patient-context'
import {useCihOrderSession} from '../data/cih-order-records'
import {useEncounterSession} from '../host/encounterArea'
import {useScreenReport} from '../host/screen-state'
import {beginLetter,setLetterFlow} from '../data/letterFlow'
import {PBButton,PBBand} from '../pb'
import {LetterWriterWindow} from './LetterWriterWindow'
import {overview615,isOverview615,overview615DocumentOrder,overview615Outcomes,retainOverview615Letter} from '../data/cih-overview615-source'
import * as C from '../data/cih-overview615-contract'
export function CihOverview615Reporter(){const patient=usePatient();useCihOrderSession();useEncounterSession();overview615.use();useScreenReport(overview615Outcomes(patient.chart));return null}
export function CihOverview615(){const patient=usePatient();overview615.use();useCihOrderSession();useEncounterSession();const [writer,setWriter]=useState(false),[error,setError]=useState('');if(!isOverview615(patient.chart))return null;const kind=overview615.get().kind as C.Overview615Kind,doc=kind==='cmois'?'consult':'referral';
const prepare=(reopen=false)=>{const order=overview615DocumentOrder(patient.chart);if(!order){setError('Save the supplied native request on its actual Encounter first.');return}const letter=reopen?overview615.get().letters.find(l=>l.orderId===order.id_order):undefined;if(reopen&&!letter){setError('No matching saved local document.');return}beginLetter(doc);setLetterFlow({template:C.OVERVIEW615_TEMPLATE[kind],orderId:order.id_order!,...(letter?{letterId:letter.id}:{}),recipient:C.OVERVIEW615_TEAM,author:C.OVERVIEW615_ACTOR});setError('');setWriter(true)};
return <div style={{padding:8}}><PBBand>Orders Overview Flowchart — local documentation</PBBand><p>Supplied fictional administrative context. Clinical assessment findings and approved letter body are unprovided.</p><PBButton command="overview615-document" onClick={()=>prepare()}>Create incomplete {doc}</PBButton><PBButton command="overview615-reopen" onClick={()=>prepare(true)}>Reopen saved local document</PBButton>{error&&<p role="alert">{error}</p>}{writer&&<LetterWriterWindow documentType={doc} encounterId="500001" sourceTextBlocksOnly suppressDefaultBody supplementalTextBlocks={[{source:'overview615-incomplete-scope',lines:[C.OVERVIEW615_SCOPE]}]} onSaved={letter=>retainOverview615Letter(patient.chart,letter)} onClose={()=>setWriter(false)}/>}</div>}
