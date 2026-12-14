/** Original252707751 Quick Entry and257851651 actual Code lookup; dated local tuples only. */
export const PATH251_PAPER_FIXTURES={'cih-programme-path-risk-preference-paper-source':'risk','cih-programme-path-agreement-preference-paper-source':'agreement'} as const
export type Path251PaperKind=typeof PATH251_PAPER_FIXTURES[keyof typeof PATH251_PAPER_FIXTURES]
export const PATH251_PAPER_FILES={risk:'FICTIONAL-PATH-HOME-RISK-NOT-COMPLETED.pdf',agreement:'FICTIONAL-PATH-SERVICE-AGREEMENT-NOT-SIGNED.pdf'} as const
export const PATH251_PREFERENCE_TERMS=[
  {
    "code": "01012",
    "description": "BUPRENORPHINE/NALOXONE TREATMENT AGREEMENT AND CONSENT"
  },
  {
    "code": "01014",
    "description": "CARE FACILITY ADMISSION CONSENT"
  },
  {
    "code": "01006",
    "description": "CONSENT FOR ASSESSMENT & PARTICIPATION IN TREATMENT"
  },
  {
    "code": "01008",
    "description": "CONSENT FOR PHOTOGRAPHY, AUDIOVISUAL RECORDING AND INTERVIEW"
  },
  {
    "code": "01013",
    "description": "CONSENT FOR USE OF EMAIL"
  },
  {
    "code": "01100",
    "description": "CONSENT FOR VIRTUAL CARE"
  },
  {
    "code": "01005",
    "description": "DENTAL FLUORIDE VARNISH"
  },
  {
    "code": "01110",
    "description": "ELECTRONIC COMMUNICATION CONSENT"
  },
  {
    "code": "01002",
    "description": "HOME RISK ASSESSMENT"
  },
  {
    "code": "01009",
    "description": "HOME SUPPORT CLIENT SERVICE AGREEMENT"
  },
  {
    "code": "01010",
    "description": "MONEY MONITORING AGREEMENT"
  },
  {
    "code": "00001",
    "description": "NH - AI SCRIBE(HEIDI AI)"
  },
  {
    "code": "01011",
    "description": "OAT METHADONE MAINTENANCE TREATMENT PROGRAM"
  },
  {
    "code": "01201",
    "description": "REMOTE PATIENT MONITORING"
  },
  {
    "code": "01001",
    "description": "TELEPHONE RISK ASSESSMENT"
  },
  {
    "code": "01007",
    "description": "TRANSPORTATION RISK ASSESSMENT"
  },
  {
    "code": "01003",
    "description": "VIOLENCE RISK ASSESSMENT"
  },
  {
    "code": "01000",
    "description": "AUTOMATED CALL SERVICE"
  },
  {
    "code": "01004",
    "description": "INCOME VERIFICATION"
  },
  {
    "code": "04000",
    "description": "MYHEALTHKEY - BASIC"
  },
  {
    "code": "01200",
    "description": "TEXT MESSAGE NOTIFICATIONS"
  },
  {
    "code": "05000",
    "description": "VIRTUAL CARE"
  }
] as const
export const PATH251_PAPER_DETAILS={risk:'Fictional authorised clinician supplies an already documented MEDIUM Home Risk Assessment classification. This is transcription of supplied metadata only; no questionnaire, assessment answers, risk calculation or safety recommendation is supplied.',agreement:'The fictional authorised team supplies already documented client permission metadata for the Home Support Client Service Agreement. No capacity assessment, signed original agreement or legal consent certification is provided in this attachment exercise.'} as const
export const PATH251_PAPER_PATHS=['programme251PathPreferenceMetadataSaved','programme251PathPreferencePaperLinked','programme251PathPreferenceSupportingPaperSaved'] as const
