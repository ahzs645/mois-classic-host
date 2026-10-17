import {billing252Review,billing252ReviewOutcomes} from '../data/cih-billing252-review-source'
import {useSentClaims,useUnsentClaims} from '../data/billingStore'
import {UNSENT_CLAIM_KEY,type ClaimForm} from '../data/claims'
import {usePatientRoster} from '../data/patient-context'
import {useSessionState} from '../host/screen-windows'
import {useScreenReport} from '../host/screen-state'
export function CihBilling252ReviewReporter(){billing252Review.use();const sent=useSentClaims(),unsent=useUnsentClaims(usePatientRoster()),[current]=useSessionState<ClaimForm|null>(UNSENT_CLAIM_KEY,null);useScreenReport(billing252ReviewOutcomes(sent.rows,unsent.rows,current));return null}
