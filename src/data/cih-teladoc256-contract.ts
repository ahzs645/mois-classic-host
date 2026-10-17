export const TELADOC256_EXCELLERIS='TRAINING CLINIC EXCELLERIS'
export const TELADOC256_CHART='900256',TELADOC256_SOURCE='292918181',TELADOC256_RESULT='teladoc256-given-result'
export const TELADOC256_ORG='TELADOC 1 NHA',TELADOC256_SITE='TRAINING CLINIC',TELADOC256_RESOURCE='TRAINING CLINIC ORG',TELADOC256_PROVIDER='TRAINING CLINIC TELADOC',TELADOC256_PCA='TRAINING CLINIC PCA'
export const TELADOC256_NOTE='Supplied completed fictional Teladoc nurse result follow-up documentation. Physician review and site clerical follow-up are expressly requested; no clinical result interpretation or recommendation is made here.'
export const TELADOC256_REPORT='SUPPLIED NEUTRAL REPORT — no test code, observation value, diagnosis or clinical interpretation is provided.'
export const TELADOC256_FIXTURES={'cih-teladoc256-accounts':'accounts','cih-teladoc256-result':'result','cih-teladoc256-clinic-consent':'clinic','cih-teladoc256-home-no-consent':'home','cih-teladoc256-lab-cc':'lab-cc'} as const
export type Teladoc256Kind=typeof TELADOC256_FIXTURES[keyof typeof TELADOC256_FIXTURES]
export const TELADOC256_PATHS=['teladoc256AccountIdentityRetained','teladoc256AccountDaybookWorkspaceSaved','teladoc256AccountRosterSaved','teladoc256SiteProviderNameRetained','teladoc256ManualDurationSaved','teladoc256ResultOriginalRetained','teladoc256ResultReassigned','teladoc256ResultTasksSaved','teladoc256FollowupNoteSaved','teladoc256InitialOrgBookingSaved','teladoc256ConfirmedSiteBookingSaved','teladoc256LabOriginalRetained','teladoc256LabHeaderRead','teladoc256LabCopiesSaved'] as const
