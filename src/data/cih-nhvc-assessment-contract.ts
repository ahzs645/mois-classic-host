/** Original archived02.29.15 bodies111707506/111707533. Names and missing-field
 * booking details are expressly provided fictional administrative case facts. */
export const NHVC_ASSESSMENT_CASES={
 '900211':{kind:'interrai',pageId:'111707506',fixture:'cih-nhvc-interrai-source',name:'INTERRAI SOURCE',snippet:'`LTC28',reason:'RAI (CA) COMMUNITY',event:'ACT130',eventName:'RAI CONTACT ASSESSMENT',note:'Supplied fictional completed administrative interRAI contact-assessment documentation. Interim resource information was provided as explicitly supplied by the responsible clinician. No assessment answers, algorithm scores, legal Momentum record or clinical urgency are inferred.'},
 '900212':{kind:'displaced',pageId:'111707533',fixture:'cih-nhvc-displaced-source',name:'DISPLACED SOURCE',snippet:'`DCSR',reason:'Discuss community supports/resources',event:'ACT63',eventName:'PSYCHOSOCIAL SUPPORT',note:'Supplied fictional completed administrative displaced-individual resource-navigation documentation. The responsible clinician supplies the health concern and any onward referral decision separately. No medication interview, reconciliation, diagnosis or immigration status is inferred.'},
} as const
export type NhvcAssessmentChart=keyof typeof NHVC_ASSESSMENT_CASES
export const nhvcAssessmentCase=(chart:string)=>NHVC_ASSESSMENT_CASES[chart as NhvcAssessmentChart]
export const NHVC_ASSESSMENT_PROVIDER='NHVC 1 NURSE 1 CAS NHA'
export const NHVC_ASSESSMENT_RESOURCE='VC1NHA'
export const NHVC_ASSESSMENT_LOCATION='URGENT VIRTUAL CLINIC NHA'
export const NHVC_ASSESSMENT_COORDINATOR='NHVC 1 COORD 1 NHA'
export const NHVC_ASSESSMENT_REFERRAL_TEMPLATE='NH VIRTUAL CLINIC REFERRAL LETTER – NHVC'
export const NHVC_ASSESSMENT_LOCAL_GIVEN={date:'2026.09.18',hr:'10',mn:'00',code:'R',mode:'TL',slots:'4',room:'TC'} as const
