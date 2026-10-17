import {usePatient} from '../data/patient-context'
import {useAllergySession} from '../data/allergySession'
import {useCarePlanRecords} from '../data/carePlanRecords'
import {useWorkspaceStore} from '../data/workspaceStore'
import {phaseI175Aefi,phaseI175AefiOutcomes} from '../data/cih-phasei175-aefi'
import {PHASEI175_AEFI_CHART} from '../data/cih-phasei175-aefi-contract'
import {useScreenReport} from '../host/screen-state'
function ActiveSourceAefiReporter({chart}:{chart:string}){useAllergySession(chart);useCarePlanRecords(chart);useWorkspaceStore();useScreenReport(phaseI175AefiOutcomes(chart));return null}
export function CihPhaseI175AefiReporter(){const chart=usePatient().chart,source=phaseI175Aefi.use();return chart===PHASEI175_AEFI_CHART&&source.kind!==null?<ActiveSourceAefiReporter chart={chart}/>:null}
