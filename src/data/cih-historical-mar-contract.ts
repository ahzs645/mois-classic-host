export const HISTORICAL_MAR_COMPLEMENT_FIXTURES={
 'cih-historical-mar-own-creator-source':'creator',
 'cih-historical-mar-foreign-creator-source':'foreign',
 'cih-historical-mar-duplicate-source':'duplicate',
 'cih-historical-mar-ended-preference-source':'ended-preference',
 'cih-historical-mar-invalid-source':'invalid',
} as const
export type HistoricalMarComplementKind=typeof HISTORICAL_MAR_COMPLEMENT_FIXTURES[keyof typeof HISTORICAL_MAR_COMPLEMENT_FIXTURES]

export const HISTORICAL_MAR_COMPLEMENT_PATHS=['cihHistoricalMarOwnCreatorCorrected','cihHistoricalMarOwnCreatorDeleted','cihHistoricalMarForeignRetained','cihHistoricalMarAuditCount','cihHistoricalMarHistoryDuplicateSaved','cihHistoricalMarEndedPreferenceNewMar','cihHistoricalMarRetainedPreference','cihHistoricalMarInvalidZeroSaved','cihHistoricalMarCommittedCount','cihHistoricalMarDetailOwned','cihHistoricalMarCreatorVisible','cihHistoricalMarModifiedVisible','cihHistoricalMarPreferenceSummaryCount'] as const
