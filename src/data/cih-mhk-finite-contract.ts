/** Pure source-only allocation. No runtime/session/React imports. */
export const MHK_FINITE_CHART='900203'
export const MHK_FINITE_EMAIL='mhk203@example.invalid'
export const MHK_FINITE_FIXTURES={correct:'cih-mhk-finite-correct-demographics',retain:'cih-mhk-finite-retain-conflicts'} as const
export type MhkFiniteKind=keyof typeof MHK_FINITE_FIXTURES
export const MHK_FINITE_PATIENT={chart:MHK_FINITE_CHART,status:'A',first:'PATIENT',middle:'',last:'TRAINING',dob:'1980.01.01',gender:'F',bchn:'9999990203',insurance:'9999990203',insuranceBy:'BC',emailHome:'',reminders:[]} as const
export const MHK_FINITE_SOURCE={pageId:'84884111',pageVersion:'3',title:'Registration to mhk',sectionPath:['CIS Integrated Healthcare','myhealthkey(mhk) Personal Health Record'],labels:['mhk','phr','patient','portal','myhealthkey','patientportal','registration'],registrationAttachment:'84884164',wizardAttachment:'84884309',attachmentVersion:'1',edition:'MOIS2.25+ source guides'} as const
export const MHK_FINITE_PATHS={
 [MHK_FINITE_FIXTURES.correct]:{module:'chart',node:'mhk',view:'folder'},
 [MHK_FINITE_FIXTURES.retain]:{module:'scheduler',node:'p-daybook',view:'scheduler'},
} as const
export const MHK_FINITE_SNAPSHOT_PATHS=['host.screen.mhkFiniteMissingEmail','host.screen.mhkFiniteEmailSaved','host.screen.mhkFiniteEmailOnMain','host.screen.mhkFiniteEmailOnIdentity','host.screen.mhkFiniteIncompleteConsentSaved','host.screen.mhkFiniteOriginalSlotRetained','host.screen.mhkFiniteOverlapRetained','host.screen.mhkFiniteNoExternalDelivery'] as const
