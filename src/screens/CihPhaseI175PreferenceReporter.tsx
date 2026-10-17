import {usePatient} from '../data/patient-context'
import {useCarePlanRecords} from '../data/carePlanRecords'
import {cihSavedReminderStore} from '../data/cih-saved-reminders'
import {phaseI175Preferences,phaseI175PreferenceOutcomes} from '../data/cih-phasei175-preferences'
import {useScreenReport} from '../host/screen-state'
export function CihPhaseI175PreferenceReporter(){const chart=usePatient().chart;useCarePlanRecords(chart);cihSavedReminderStore.use();phaseI175Preferences.use();useScreenReport(phaseI175PreferenceOutcomes(chart));return null}
