import {useEffect} from 'react'
import {harbourCoding,captureHarbourCodingClaims,harbourCodingSnapshot} from '../data/cih-harbour-coding-source'
import {useCihEncounterMetadata} from '../data/cihEncounterMetadata'
import {useCihHealthIssueState} from '../data/cih-health-issues'
import {useEncounterSession} from '../host/encounterArea'
import {useUnsentClaims} from '../data/billingStore'
import {usePatientRoster} from '../data/patient-context'
import {useScreenReport} from '../host/screen-state'
export function CihHarbourCodingReporter(){const source=harbourCoding.use();useCihEncounterMetadata();useCihHealthIssueState();const {session}=useEncounterSession(),roster=usePatientRoster(),{rows}=useUnsentClaims(roster);useEffect(()=>captureHarbourCodingClaims(rows),[rows,source.enabled]);useScreenReport(harbourCodingSnapshot(rows,session));return null}
