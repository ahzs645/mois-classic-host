import {usePatient} from '../data/patient-context'
import {useAllergySession} from '../data/allergySession'
import {phaseI175Reactions,phaseI175ReactionOutcomes} from '../data/cih-phasei175-reactions'
import {useScreenReport} from '../host/screen-state'
export function CihPhaseI175ReactionReporter(){const chart=usePatient().chart;useAllergySession(chart);phaseI175Reactions.use();useScreenReport(phaseI175ReactionOutcomes(chart));return null}
