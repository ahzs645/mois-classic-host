import {usePatient} from '../data/patient-context'
import {usePatientEdits,usePatientSaved} from '../data/patient-edits'
import {useCarePlanRecords} from '../data/carePlanRecords'
import {useSchedulerStore} from '../data/schedulerStore'
import {mhkSource} from '../data/cih-mhk-source'
import {mhkScheduling} from '../data/cih-mhk-scheduling'
import {mhkFinite,mhkFiniteOutcomes} from '../data/cih-mhk-finite-source'
import {useScreenReport} from '../host/screen-state'
function Active({module,node}:{module:string;node:string}){
 const patient=usePatient()
 usePatientEdits(patient.chart);usePatientSaved(patient.chart);useCarePlanRecords(patient.chart);useSchedulerStore();mhkSource.use();mhkScheduling.use()
 useScreenReport(mhkFiniteOutcomes(patient.chart,module,node,patient.emailHome??''))
 return null
}
export function CihMhkFiniteReporter(props:{module:string;node:string}){const source=mhkFinite.use();return source.kind?<Active {...props}/>:null}
