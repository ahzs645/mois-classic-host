import {phaseIISummarySurfaces,closeCurrentCarePlanTearOff,phaseIITearOffOutcomes} from '../data/cih-phaseii-summary-surfaces'
import {usePatient} from '../data/patient-context'
import {useScreenReport} from '../host/screen-state'
import {PBButton} from '../pb'
import {ModalWindow} from './dialogKit'
import {registerAreaWindow,type AreaWindowProps} from './areaWindowRegistry'
function CihPhaseIICarePlanTearOff({close}:AreaWindowProps){const patient=usePatient(),s=phaseIISummarySurfaces.use();const finish=()=>{closeCurrentCarePlanTearOff(patient.chart);close()};useScreenReport(phaseIITearOffOutcomes(patient.chart));return <ModalWindow id="phaseii-careplan-tear-off" title="Care Plan" onClose={finish} windowStyle={{width:800,height:600}}><PBButton command="phaseii-tear-off-close" onClick={finish}>Close</PBButton><pre data-tutorial-id="host.mois.field.phaseii-tear-off-text" style={{flex:1,minHeight:0,overflow:'auto',margin:0,padding:8,whiteSpace:'pre-wrap'}}>{s.chart===patient.chart?s.text:''}</pre></ModalWindow>}
registerAreaWindow('phaseii-careplan-tear-off',CihPhaseIICarePlanTearOff)
