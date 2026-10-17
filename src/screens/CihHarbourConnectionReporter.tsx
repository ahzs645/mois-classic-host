import {harbourConnection,harbourConnectionSnapshot} from '../data/cih-harbour-connection-source'
import {useCihRows} from './cih-demographics-session'
import {useScreenReport} from '../host/screen-state'
import {HARBOUR_CHART} from '../data/cih-harbour-contract'
export function CihHarbourConnectionReporter(){harbourConnection.use();useCihRows(HARBOUR_CHART,'connection',[]);useScreenReport(harbourConnectionSnapshot());return null}
