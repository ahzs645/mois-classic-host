/** Exact dated source team captions; fictional clinician roles are explicitly supplied scenario data. */
export const CHEAT265_CHART='900265'
export const CHEAT265_ORDER='cheatsites265-original-referral'
export const CHEAT265_ASSIGN_FIXTURES={
 'cih-cheatsites265-daw-assignment':{team:'PCIPT 1 DAW',initial:'PCIPT INTAKE DAW',clinician:'TRAINING DAW CLINICIAN ROLE',site:'Dawson Creek'},
 'cih-cheatsites265-mcb-assignment':{team:'PCIPT 1 MCB',initial:'PCIPT 1 MCB',clinician:'TRAINING MCB CLINICIAN ROLE',site:'McBride'},
 'cih-cheatsites265-abi-assignment':{team:'ABI 1 NH',initial:'ABI 1 NH',clinician:'TRAINING ABI CLINICIAN ROLE',site:'ABI PRG'},
} as const
export const CHEAT265_ASSIGN_FIXTURE='cih-cheatsites265-daw-assignment'
export const CHEAT265_UNCODED_DESCRIPTION='SUPPLIED ADMINISTRATIVE REFERRAL — SITE ORDER CODE UNPROVIDED'
export const CHEAT265_ASSIGN_NOTE='The responsible fictional team lead expressly supplies the morning-review assignment to this fictional clinician role. Preserve the original team recipient and original referral identity. No clinical triage, urgency, service-code choice, eligibility or production membership grant is performed.'
export const CHEAT265_PATHS=['cheatsites265ActualTeamRecipientRetained','cheatsites265GivenClinicianAssignmentSaved','cheatsites265AssignmentHistoryRetained'] as const
