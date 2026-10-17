/** Archived17536522 / artifact17536523. Explicit fictional administrative case;
 * current native fee-master values are training inputs, not a historical schedule. */
export const HISTORICAL_DAYBOOK_FIXTURE='cih-historical-daybook-unbilled-source'
export const HISTORICAL_PREPARE_FIXTURE='cih-historical-prepare-sequence-source'
export const HISTORICAL_DAYBOOK_CHART='900255'
export const HISTORICAL_DAYBOOK_PROVIDER='BEARDWOOD, WALTER'
export const HISTORICAL_DAYBOOK_DATE='2026.09.18'
export const HISTORICAL_DAYBOOK_ENCOUNTERS=['500021','500022','500023'] as const
export const HISTORICAL_DAYBOOK_CASES=[{enc:'500021',hr:'09',mn:'00',fee:'00100',diag:'780',units:'1'},{enc:'500022',hr:'10',mn:'00',fee:'00100',diag:'780',units:'1'},{enc:'500023',hr:'11',mn:'00',fee:'00100',diag:'780',units:'1'}] as const
export const HISTORICAL_PREPARE_SEQUENCE='TRAINING-SEQUENCE-255-001'
export const HISTORICAL_PREPARE_REQUEST='Provided local Prepare Bills sequencing failure. Retain TRAINING-SEQUENCE-255-001 and the original Unsent claims for IT investigation. No claim was sent and no sequence was repaired.'
export const HISTORICAL_DAYBOOK_PATHS=['historicalDaybookOriginalClaimRetained','historicalDaybookUnbilledOnly','historicalDaybookExactlyThreeClaims','historicalDaybookGivenCodingRetained','historicalDaybookSavedDefaultLocation','historicalDaybookIndividualLocation','historicalDaybookOriginalEncountersRetained','historicalDaybookComplete','historicalPrepareAttempted','historicalPrepareSequenceRetained','historicalPrepareClaimsUnchanged','historicalPrepareRequestRetained','historicalPrepareSummaryRetained','historicalPrepareNoExternalTransmission']
