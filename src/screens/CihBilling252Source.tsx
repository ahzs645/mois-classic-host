import {billing252,billing252Outcomes,billing252ReferralOutcomes} from '../data/cih-billing252-source'
import {useCihOrderSession} from '../data/cih-order-records'
import {useUnsentClaims} from '../data/billingStore'
import {useCihEncounterMetadata} from '../data/cihEncounterMetadata'
import {usePatient} from '../data/patient-context'
import {useScreenReport} from '../host/screen-state'
export function CihBilling252Reporter(){const patient=usePatient();billing252.use();useCihOrderSession();useCihEncounterMetadata();const claims=useUnsentClaims([patient]);useScreenReport({...billing252Outcomes(patient,claims.rows),...billing252ReferralOutcomes(patient.chart)});return null}
