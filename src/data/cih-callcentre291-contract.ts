import type{Patient}from'./patients'
export const CALL291_CHART='900291',CALL291_PROVIDER='PH COVID BURNS LAKE',CALL291_HIM='REGIONAL DATA ENTRY NHA',CALL291_LIST='COVID-19 VACCINATIONS',CALL291_DATE='2026.09.18';
export const CALL291_PERSON:Patient={chart:CALL291_CHART,status:'A',first:'CALL CENTRE WAIT',middle:'',last:'TRAINING',dob:'1988.03.14',gender:'F',insurance:'9999990291',insuranceBy:'BC',home:'2505550291',address:'1 TRAINING WAY',reminders:[]};
export const CALL291_KINDS=['create-inventory','create-clinic','create-contact','create-eligibility','voicemail','no-voicemail','three-attempts','phone-disconnected','phone-unavailable','remain','him-deceased','him-moved','him-notfound','him-mismatch','assisted','decline','cancel-readd','book','wrong-phone','callback','defer-date','missing-dose','positive-result','reported-death-remove','reported-moved-remove','legacy-him-deceased','legacy-him-moved','legacy-him-assisted','phone-incorrect-him','duplicate-chart-him','alias-employee','alias-msp','quick-wait','empi-taskset','second-unbranded-create','second-mod-create','second-pfi-create','second-unbranded-book','second-mod-book','second-pfi-book','shared-workspace','shared-ack','shared-complete']as const;
export type Call291Kind=typeof CALL291_KINDS[number];export const CALL291_FIXTURES=Object.fromEntries(CALL291_KINDS.map(k=>['cih-callcentre291-'+k,k]))as Record<string,Call291Kind>;
export const CALL291_SNIPPETS:Record<string,string>={'`COVID1':'C19 - VACCINATION','`COVID2':'C19 - DECLINED VACCINATION','`COVID3':'C19 - NO INVENTORY','`COVID25':'UNSUCCESSFUL AFTER 3 CONTACTS','`COVID26':'UNSUCCESSFUL - PHONE DISCONNECTED','`COVID27':'UNSUCCESSFUL - PHONE UNAVAILABLE','`COVID29':'PERSON DECEASED','`COVID31':'NOT FOUND IN HCIM - OFF WAITLIST -','`COVID32':'NO PHN MAT. MOIS/HCIM-OFF WTLST-','`COVID33':'PERSON MOJ','`COVID34':'PERSON MOVED TO AL/LTC FACILITY'};
export const CALL291_CREATE_REASONS:Record<string,string>={'create-inventory':'C19 - NO INVENTORY','create-clinic':'Provided eligible client; no clinic available.','create-contact':'Provided attempted contact; no successful contact.','create-eligibility':'Provided interested client; not currently eligible.'};
export const CALL291_LOGS=['CONTACT ATTEMPT 1 - NO VOICEMAIL; supplied unsuccessful contact.','CONTACT ATTEMPT 2 - NO VOICEMAIL; supplied unsuccessful contact.','CONTACT ATTEMPT 3 - NO VOICEMAIL; supplied unsuccessful contact.'];
export const CALL291_REMAIN='`COVID28 — supplied client is still considering vaccination and requests to remain on the original waitlist. Source expansion text is unprovided.';

export const CALL291_VARIANT_NOTES:Record<string,string>={'wrong-phone':'Unable to contact: supplied wrong phone number and no alternative number.','callback':'Provided callback time:2026.09.21 at10:00; client unavailable to speak.','defer-date':'Remain on Waitlist due to: supplied client postpones; requested vaccination date2026.10.01.','missing-dose':'Provided client report: first dose2026.08.15 at TRAINING CLINIC; first-dose MAR entry not found; no vaccine record entered.','positive-result':'Provided responsible clinician report: COVID positive result2026.08.31; supplied administrative deferral, no new clinical interpretation.','reported-death-remove':'Supplied TRAINING RELATIVE reported death; reported source retained. No chart vital-status edit.','reported-moved-remove':'Supplied TRAINING RELATIVE reported move to OUTSIDE TRAINING REGION; reported source retained. No death-status edit.'};

export const CALL291_PATHS=["call291Saved", "call291PeerRetained", "call291OwnRows", "call291Transfer", "call291ThreeActualLogs", "call291Booked", "call291WorkspaceSaved", "call291MessageAcknowledged", "call291MessageCompleted", "call291MessageRetained"]as const;

export const CALL291_LEGACY_HIM='COVID HIM DATA ENTRY NHA';
export const CALL291_OLDER_HIM={
 'legacy-him-deceased':{provider:CALL291_LEGACY_HIM,list:'HIM - COVID DEMOGRAPHICS',note:'PERSON DECEASED - INFO GIVEN BY - TRAINING MOTHER',image:'81004963',snippet:'`COVID4',edition:'Earlier indexed January08 capture'},
 'legacy-him-moved':{provider:CALL291_LEGACY_HIM,list:'HIM - COVID DEMOGRAPHICS',note:'PERSON MOJ - INFO GIVEN BY - PERSON THEMSELVES. HAVE MOVED TO ONTARIO',image:'81004964',snippet:'`COVID5',edition:'Earlier indexed January08 capture'},
 'legacy-him-assisted':{provider:CALL291_LEGACY_HIM,list:'HIM - COVID OTHER',note:'MOVED TO ASSISTED LIVING SUPPLIED TRAINING LODGE',image:'81004965',snippet:'',edition:'Earlier indexed January08 capture'},
 'phone-incorrect-him':{provider:CALL291_HIM,list:'HIM - COVID DEMOGRAPHICS',note:'PHONE INCORRECT - OFF WAITLIST - PH COVID BURNS LAKE',image:'81005334',snippet:'`COVID30',edition:'Indexed January19 video81005900'},
 'duplicate-chart-him':{provider:CALL291_HIM,list:'HIM - COVID DEMOGRAPHICS',note:'DUPLICATE CHART 900291 900293',image:'',snippet:'`COVID39',edition:'Indexed later outgoing HIM video81005368'},
}as const;
export type Call291OlderHimKind=keyof typeof CALL291_OLDER_HIM;

export const CALL291_ALIAS_CODES=[{code:'EMPLOYEEID',desc:'EMPLOYEE ID'},{code:'MSPID',desc:'PROVIDER ID'}]as const;

export const CALL291_QUICK={first:'WAIT QUICK',last:'ZZCALLCENTRE',dob:'1988.03.14',gender:'F',insuranceBy:'BC',insurance:'9999990292',address:'3 TRAINING WAY',home:'2505550292',emailHome:'wait-quick@example.test'}as const;

export const CALL291_EMPI_TASK='C19 - VACCINATIONS - EMPI DOES NOT MATCH';
export const CALL291_EMPI_GROUP='C19 VACCINATIONS';
export const CALL291_EMPI_DETAIL="While making a C19 appointment, when comparing the EMPI and taking note of the person's contact info on the phone, they do not match. Below is the information provided by the person:\n\nPerson's legal name - TRAINING REPORTED NAME\nPerson's gender - MALE";

/** Source Name columns are clipped. Neutral internal keys are not asserted MOIS dictionary codes. */
export const CALL291_SECOND_LISTS={
 unbranded:{value:'local-source-unbranded-second-dose',label:'2ND DOSE COVID-19 VACCINA…',reason:'2ND DOSE - C19 - VACCINATION',video:'81006781',edition:'January25 unbranded; exact full Appt.Note visible at63seconds'},
 mod:{value:'local-source-moderna-second-dose',label:'2ND DOSE MODERNA C19 VA…',reason:'2ND DOSE - MOD C19 - VACCINATION',video:'81007352',edition:'February02 distinct Moderna list'},
 pfi:{value:'local-source-pfizer-second-dose',label:'2ND DOSE PFIZER C19 VACCIN…',reason:'2ND DOSE - PFI C19 - VACCINATION',video:'81007352',edition:'February02 distinct Pfizer list'},
}as const;
export const CALL291_SECOND_KINDS={
 'second-unbranded-create':{...CALL291_SECOND_LISTS.unbranded,mode:'create'},'second-mod-create':{...CALL291_SECOND_LISTS.mod,mode:'create'},'second-pfi-create':{...CALL291_SECOND_LISTS.pfi,mode:'create'},
 'second-unbranded-book':{...CALL291_SECOND_LISTS.unbranded,mode:'book'},'second-mod-book':{...CALL291_SECOND_LISTS.mod,mode:'book'},'second-pfi-book':{...CALL291_SECOND_LISTS.pfi,mode:'book'},
}as const;
export type Call291SecondKind=keyof typeof CALL291_SECOND_KINDS;

export const CALL291_SECOND_CREATE_NOTE='SUPPLIED SECOND-DOSE WAITLIST REQUEST — independent provided administrative decision.';

/** Separate indexed January12 screenshots81005171/72/73/74/81. No real external action. */
export const CALL291_INBOX_ROLE='CALL CENTRE AGENTS';
export const CALL291_INBOX_KEY='call291-him-message';
export const CALL291_INBOX_SUBJECT='C19 - VACCINATIONS - PHONE NUMBER INCORRECT';
export const CALL291_INBOX_DETAIL='Updated EMPI and Community MOIS Chart\n\nWhile attempting to make a C19 vaccination appointment, the numbers provided in EMPI are coming up as:\n\nIncorrect -\nOut of service -\nBelongs To Waitlist - PH FT NELSON\n\nSupplied fictional HIM report. This local exercise does not query or change EMPI, make a call or claim a new external action.';
