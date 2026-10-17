import {topsSource,topsSnapshot} from '../data/cih-tops-source'
import {useScreenReport} from '../host/screen-state'
import {useCihEncounterMetadata} from '../data/cihEncounterMetadata'
import {useDesktopProvider} from '../data/chart-basics-state'
import {useCihOrderSession} from '../data/cih-order-records'
import {useCihRows} from './cih-demographics-session'
import {useEncounterSession} from '../host/encounterArea'
export function CihTopsReporter(){topsSource.use();useCihEncounterMetadata();useCihOrderSession();useCihRows('900239','chart_service',[]);useCihRows('900239','service_event',[]);useEncounterSession();const desktop=useDesktopProvider();useScreenReport({...topsSnapshot(),...(topsSource.get().kind?{topsDesktopSelected:desktop.provider==='TOPS PRG'}:{})});return null}
