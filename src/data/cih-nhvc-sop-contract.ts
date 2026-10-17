import {FAMILY2020_CASES} from './cih-covid2020-family-contract'
import {DATED_NHVC_CASES} from './cih-nhvc-dated-contract'
/**Exact archived source contracts108496806/120324136. The two pages have no
 * current inventory attachments/images; source literals remain separate from
 * current native master adaptations and unknown clinical classifications. */
export const NHVC_SOP_CASES={
 '900235':{kind:'mhsu',pageId:'108496806',fixture:'cih-nhvc-mhsu-sop-source',first:'MHSU SOP',last:'TRAINING',dob:'1990.01.01',snippet:'`MHSU58',reason:'MHSU INTAKE',code:'R',mode:'TL',template:'NHVC MHSU ASSESSMENT SBAR',note:'Provided fictional administrative MHSU contact. All unassessed New Client and substance-use questions are explicitly unknown/not asked. No screening score, diagnosis, violence finding or clinical risk classification is supplied.'},
 '900236':{kind:'mpox',pageId:'120324136',fixture:'cih-nhvc-mpox-vaccine-source',first:'MPOX REQUEST',last:'TRAINING',dob:'1985.01.01',snippet:'`VC8',reason:'REQUEST FOR MONKEYPOX VACCINE',code:'N',mode:'TL',template:'',note:'Client called expressing interest in vaccination for Monkeypox. Message sent via MOIS to Communicable Disease (CD) team for follow up. The fictional client explicitly states they will be available for dosing in the next week. The source follow-up contact instructions were supplied as administrative information; no appointment, eligibility assessment or vaccination has occurred.'},
 '900274':{kind:'exposure-mpox',pageId:'108496979',fixture:'cih-nhvc-exposure-mpox',first:'MPOX EXPOSURE',last:'TRAINING',dob:'1990.01.01',snippet:'`VC9',reason:'COMMUNICABLE DISEASE ASSESSMENT',code:'R',mode:'TL',template:'Mpox Exposure and/or Symptoms',note:'INCOMPLETE — Provided fictional adult administrative documentation. A responsible fictional nurse expressly supplies PH07/ACT128 and V0189 Contact with or Exposure, a completed SELF/NHVC V018 request, and a local PCP consult preparation request. Assessment findings, exposure classification, treatment, clinical template body and real CD Hub/MHO contact are unprovided.'},
 '900275':{kind:'exposure-rabies',pageId:'108496982',fixture:'cih-nhvc-exposure-rabies',first:'RABIES EXPOSURE',last:'TRAINING',dob:'1990.01.01',snippet:'`VC9',reason:'COMMUNICABLE DISEASE ASSESSMENT',code:'R',mode:'TL',template:'NHVC Rabies/Bat SBAR Template',note:'INCOMPLETE — Provided fictional adult administrative documentation. A responsible fictional nurse expressly supplies PH07/ACT128 and V015 Rabies Contact or Exposure to, a completed SELF/NHVC PH07 request, and a local PCP consult preparation request. Clinical risk, need for prophylaxis, clinical template body and real CD Hub/MHO contact are unprovided.'},
 '900276':{kind:'exposure-ebola',pageId:'108496982',fixture:'cih-nhvc-exposure-ebola',first:'EBOLA EXPOSURE',last:'TRAINING',dob:'1990.01.01',snippet:'`VC9',reason:'COMMUNICABLE DISEASE ASSESSMENT',code:'R',mode:'TL',template:'NHVC Ebola SBAR Template',note:'INCOMPLETE — Provided fictional adult administrative documentation. A responsible fictional nurse expressly supplies PH07/ACT128 and V018 Communicable Diseases - Other, a completed SELF/NHVC PH07 request, and a local PCP consult preparation request. Clinical risk, clinical template body and real MHO call or high-importance external email are unprovided.'},
 ...DATED_NHVC_CASES,
 ...FAMILY2020_CASES,
} as const
export type NhvcSopChart=keyof typeof NHVC_SOP_CASES
export const nhvcSopCase=(chart:string)=>NHVC_SOP_CASES[chart as NhvcSopChart]
export const NHVC_SOP_PROVIDER='TRAINING TCN'
export const NHVC_SOP_RESOURCE='VC1NHA'
export const NHVC_SOP_LOCATION='URGENT VIRTUAL CLINIC NHA'
export const NHVC_SOP_COORDINATOR='NHVC 1 COORD 1 NHA'
export const NHVC_SOP_NURSE_TASK='NHVC 1 NURSE CAS 1'
export const NHVC_SOP_CD_HUB='REGIONAL CD HUB'
export const NHVC_SOP_GIVEN={date:'2026.09.18',hr:'10',mn:'00',slots:'4',room:'TC'} as const
/**Values are independently inspected in the actual current mhsu-new-client
 * builder2.1.5, not guessed clinical codes or historical2.29 equivalence. */
export const NHVC_MHSU_UNKNOWN_FIELDS={parentingStatus:'UNKNOWN / NOT ASKED',onLeave:'U',historyOfViolence:'U',historyOfSuicideAttempts:'U',suicideAttempt24Hrs:'U',currentSuicideIdeation:'U',pregnancyHistory:'UNKNOWN / NOT ASKED',criminalJusticeInvolvement:'UNKNOWN / NOT ASKED',victimOfViolenceOrAbuse:'U'} as const
export const NHVC_MPOX_EPISODE={code:'PH07',description:'COMMUNICABLE DISEASE CONTROL'} as const
export const NHVC_MPOX_EVENT={code:'ACT128',description:'SERVICES COORDINATION'} as const
export const NHVC_MPOX_ISSUE={code:'',description:'Prophylactic Vaccination/Inoculation - Need For',system:'',sourcePageId:'120324136'} as const
export const NHVC_MHSU_EPISODE={code:'MHSU01',description:'INTAKE/SCREENING/WALK-IN AND/OR BRIEF INTERVENTION'} as const
export const NHVC_SOP_STOP='SERVICE NO LONGER REQUIRED'
export const NHVC_SOP_COMPLETION_REASON='Provided fictional administrative request completed'
export const NHVC_SOP_COMPLETION_COMMENT='Provided local source workflow is recorded. No diagnosis, screening completion, external referral receipt or delivered care is inferred.'
