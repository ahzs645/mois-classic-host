import {usePatient} from '../data/patient-context'
import {useEncounterSession} from '../host/encounterArea'
import {useScreenReport} from '../host/screen-state'
import {useDesktopProvider} from '../data/chart-basics-state'
import {collateralSourceOutcomes} from '../data/cih-collateral-source'
export function CihCollateralSourceReporter(){const chart=usePatient().chart;const area=useEncounterSession();const desktop=useDesktopProvider();useScreenReport(collateralSourceOutcomes(chart,area.session,desktop.provider));return null}
