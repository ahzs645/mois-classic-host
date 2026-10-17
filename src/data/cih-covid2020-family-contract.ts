/**Retained Oct7/2020 Tier1 registration; source discontinued Nov20/2020.*/
export const FAMILY2020_CASES={
 '900272':{kind:'family2020-adult',pageId:'70461914',fixture:'cih-covid2020-family-source',first:'FAMILY ADULT',last:'TRAINING',dob:'1990.01.01',snippet:'',reason:'COVID ASSESSMENT — FAMILY',code:'R',mode:'TL',template:'',note:'Supplied fictional adult clerical family-call registration. No clinical assessment, testing eligibility or triage has been performed.',hour:'10',phone:'2505550272',phn:'DEMO-NOT-A-PHN-272'},
 '900273':{kind:'family2020-child',pageId:'70461914',fixture:'cih-covid2020-family-child-source',first:'FAMILY CHILD',last:'TRAINING',dob:'2016.01.01',snippet:'',reason:'COVID ASSESSMENT — FAMILY',code:'R',mode:'TL',template:'',note:'Supplied fictional child clerical family-call registration with independently supplied parent callback contact. No clinical assessment, testing eligibility, legal guardianship or consent is inferred.',hour:'11',phone:'2505550272',phn:'DEMO-NOT-A-PHN-273'},
} as const
export const FAMILY2020_PROVIDER='URGENT VIRTUAL CLINIC 1 NURSE 1 NHA'
export const FAMILY2020_RESOURCE='VC1NHA'
export const FAMILY2020_LOCATION='URGENT VIRTUAL CLINIC NHA'
export const FAMILY2020_PARENT={name:'FAMILY ADULT TRAINING',type:'Emergency Contact',relationship:'PARENT',home:'2505550272',notes:'Supplied parent callback contact for this family call only; no clinical consent, legal authority or disclosure permission inferred.'} as const
