import {useEffect} from 'react'
import {PharmacokineticsAllergiesWindow,DrugInteractionWindow} from './PrescriptionPrintWindows'
import {usePatient} from '../data/patient-context'
import {recordRenewal2016Window,RENEWAL2016_NO_CLINICAL_RESULTS} from '../data/cih-renewal2016-source'
export function CihRenewal2016PkWindow({onClose}:{onClose:()=>void}){const chart=usePatient().chart;useEffect(()=>recordRenewal2016Window(chart,'pk'),[chart]);return <PharmacokineticsAllergiesWindow onClose={onClose}/>}
/** Optional source-only notice is added to the existing native result window at integration. */
export function CihRenewal2016InteractionWindow({onPrint,onClose}:{onPrint:(trustedClick:boolean)=>void;onClose:()=>void}){const chart=usePatient().chart;useEffect(()=>recordRenewal2016Window(chart,'interaction'),[chart]);return <DrugInteractionWindow found={[]} unavailableReason={RENEWAL2016_NO_CLINICAL_RESULTS} onPrint={onPrint} onClose={onClose}/>}
