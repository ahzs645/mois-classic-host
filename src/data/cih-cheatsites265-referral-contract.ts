export const CHEAT265_REFERRAL_FIXTURES={
 'cih-cheatsites265-flk-internal-referral':{site:'Fraser Lake',team:'PCIPT 1 FLK',assigned:'PCIPT 1 FLK',kind:'internal'},
 'cih-cheatsites265-gim-internal-referral':{site:'Prince George GIM Clinic',team:'GIM 1 PRG',assigned:'GIM 1 PRG',kind:'internal'},
 'cih-cheatsites265-flk-clinician-referral':{site:'Fraser Lake',team:'PCIPT 1 FLK',assigned:'TRAINING FLK CLINICIAN ROLE',kind:'internal'},
 'cih-cheatsites265-flk-external-referral':{site:'Fraser Lake',team:'TRAINING EXTERNAL REFERRAL PROVIDER',assigned:'',kind:'external'},
} as const
export const CHEAT265_REFERRAL_PROVIDER='TRAINING REFERRING PHYSICIAN'
export const CHEAT265_REFERRAL_CHOICES=[{code:'MHSU01',description:'Intake/Screening/Walk-in and/or Brief Intervention'},{code:'HCC15',description:'Clinical Social Work'},{code:'HCC07',description:'Home Care Nursing'},{code:'HCC05',description:'Community Rehabilitation (Occupational Therapy)'},{code:'HCC61',description:'Community Rehabilitation (Physiotherapy)'},{code:'HCC55',description:'Clinical Nutrition'}] as const
export const CHEAT265_REFERRAL_NOTE='INCOMPLETE — The responsible fictional physician expressly supplies this administrative referral to the given team/role and the HCC55 Clinical Nutrition request. This does not make a clinical referral recommendation or eligibility decision. Approved INTERNAL/EXTERNAL referral letter bodies, assessment findings, clinical advice, signature, production provider identifiers and external delivery remain unprovided.'
export const CHEAT265_REFERRAL_PATHS=['cheatsites265EncounterReferralOrderSaved','cheatsites265InternalLetterSavedUndistributed','cheatsites265ExternalTemplateDraftSaved','cheatsites265ReferralSameEncounterRetained'] as const
