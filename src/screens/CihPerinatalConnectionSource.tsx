import {usePatient} from '../data/patient-context'
import {useScreenReport} from '../host/screen-state'
import {useCihRows} from './cih-demographics-session'
import {perinatalConnectionSource,perinatalConnectionSnapshot} from '../data/cih-perinatal-connection-source'
export function CihPerinatalConnectionReporter(){const chart=usePatient().chart;perinatalConnectionSource.use();useCihRows(chart,'connection',[]);useScreenReport(perinatalConnectionSnapshot(chart));return null}
