import type {Patient} from './patients'
export const POST563_FIXTURE='cih-downtime563-post-contact',POST563_PEER_FIXTURE='cih-downtime563-post-contact-peer',POST563_CHART='900326',POST563_PEER='900327',POST563_ENC='500001',POST563_OTHER_ENC='500002',POST563_DATE='2019.10.17'
export const POST563_ORDER='downtime563-post-original-request',POST563_OTHER_ORDER='downtime563-post-unrelated-request',POST563_ROLE='PCIPT 1 NURSE 1 MCB',POST563_STATUS='CONTACT ATTEMPTED'
export const POST563_NOTE='Provided administrative contact attempt documented during downtime. Original service request retained; no assessment or service completion is asserted.'
export const POST563_PATIENT:Patient={chart:POST563_CHART,status:'A',first:'POST DOWNTIME',middle:'',last:'TRAINING',dob:'1980.01.01',gender:'F',address:'1 TRAINING WAY',city:'PRINCE GEORGE',province:'BC',country:'Canada',home:'2505550326',provider:'TECHNICAL SUPPORT',reminders:[]}
export const POST563_PEER_PATIENT:Patient={...POST563_PATIENT,chart:POST563_PEER,first:'UNRELATED POST DOWNTIME',home:'2505550327'}
export const POST563_PATHS=['post563OriginalsRetained','post563TimesSaved','post563TimesReopened','post563NoServiceOrCharge','post563RequestAssigned','post563RequestStatusSaved','post563OfficeNoteSaved','post563RequestReopened','post563Ready','post563ExternalDelivered','post563ClinicalServiceCompleted']as const
