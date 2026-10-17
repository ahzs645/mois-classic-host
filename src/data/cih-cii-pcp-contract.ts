/** Original81012015 current captures83263611–17. These source-era captions
 * and administrative choices do not supply current public-health advice. */
export const CII_PCP_CHART='900225'
export const CII_PCP_FIXTURE='cih-cii-pcp-notification-source'
export const CII_PCP_TEMPLATE='C19 CCM NOTIFICATION PCP'
export const CII_PCP_TASK='SEND PCP NOTIFICATION'
export const CII_PCP_TEAM='CD UNIT CLERICAL'
export const CII_PCP_CONTACT_STATES=[
 'Contacted this person',
 'Contacted this person, but the end of isolation date has not yet been determined. Public health staff will follow up with the client to confirm the date.',
 'Not successfully contacted this person after 3 attempted calls over 3 days, and will no longer attempt to make contact',
] as const
export const CII_PCP_GIVEN={name:'PCP NOTIFICATION TRAINING',dob:'1988.03.14',phn:'9700000225',phone:'2025550125',address:'1 TRAINING WAY',city:'TRAINING CITY',recipient:'TRAINING FAMILY PROVIDER',recipientCity:'TRAINING NORTH CITY',date:'2026.09.18',endIsolation:'Date Unknown'} as const
/** Local lookup keys only; no production provider or clinical codes. The
 * two same-name cities make the captured city verification meaningful. */
export const CII_PCP_RECIPIENTS=[
 {key:'provided-external-south',name:CII_PCP_GIVEN.recipient,city:'TRAINING SOUTH CITY',source:'EXTERNAL',referenceId:''},
 {key:'provided-external-north',name:CII_PCP_GIVEN.recipient,city:CII_PCP_GIVEN.recipientCity,source:'EXTERNAL',referenceId:''},
 {key:'provided-internal-name',name:CII_PCP_GIVEN.recipient,city:CII_PCP_GIVEN.recipientCity,source:'INTERNAL',referenceId:''},
] as const
export const CII_PCP_SOURCE_TYPES=['Internal Provider List','Internal Organization List','Internal Organization Role List','External Provider List','CDX Provider Group List','CDX Location List'] as const
export const CII_PCP_CAPTURED_PARAGRAPH='This notification is in addition to notification you received through regular process, and is not intended to replace that notice. At your clinical judgement and discretion, please complete clinical health monitoring and clinical management for this patient. If you have any questions, please call UHNBC Switchboard (250-565-2000) – Press 7 and ask for the Medical Health Officer on call.'
export const CII_PCP_GIVEN_NOTE='Supplied fictional administrative CII encounter documentation. The fictional clinician requests the archived PCP template as a retained local draft, supplies a positive result and the exact exercise contact-state, and supplies Date Unknown for the end of isolation. No interview, clinical interpretation, isolation duration, advice or real delivery is inferred.'
