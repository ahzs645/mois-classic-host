import type {Patient} from './patients'
export const E2E267_SOURCE='32279198',E2E267_CHART='900267',E2E267_ORDER='e2e267-provided-order',E2E267_DATE='2026.09.18'
export const E2E267_PATIENT:Patient={chart:E2E267_CHART,status:'A',first:'E2E SOURCE',middle:'',last:'TRAINING',dob:'1988.03.14',gender:'U',insuranceBy:'PP',insurance:'TRAINING-E2E-267',reminders:[]}
export const E2E267_FIXTURES:Record<string,{senderSubscribed:boolean;recipient:'cdx'|'same-mois'|'external'}>={
 'cih-e2e267-cdx':{senderSubscribed:true,recipient:'cdx'},
 'cih-e2e267-sender-unsubscribed':{senderSubscribed:false,recipient:'cdx'},
 'cih-e2e267-same-mois':{senderSubscribed:true,recipient:'same-mois'},
 'cih-e2e267-external-unsubscribed':{senderSubscribed:true,recipient:'external'},
}
/** Independently supplied training directory facts, never production subscription claims. */
export const E2E267_RECIPIENTS=[
 {key:'cdx',name:'TRAINING CDX RECEIVING TEAM',referenceId:'CDXTRAINING267',providerGroup:'TRAINING CDX GROUP',location:'TRAINING CDX LOCATION',subscribed:true,sameMois:false},
 {key:'same-mois',name:'TRAINING SAME MOIS TEAM',referenceId:'LOCAL-TRAINING267',providerGroup:'',location:'',subscribed:false,sameMois:true},
 {key:'external',name:'TRAINING EXTERNAL RECEIVER',referenceId:'EXT-TRAINING267',providerGroup:'',location:'',subscribed:false,sameMois:false},
] as const
/** This tuple exists in the native supplied chart Order, not only an episode list. */
export const E2E267_SERVICE={code:'MHSU10',description:'INTENSIVE CASE MANAGEMENT - COMMUNITY OUTREACH',provenance:'Native chart87288 Consultation Order; cihServiceCatalog70471976'}
export const E2E267_FILE='INBOUND-DOCUMENT-TRAINING.pdf'
export const E2E267_PATHS=['e2e267IdentityComplete','e2e267ActualCodedOrder','e2e267SavedDocument','e2e267SavedDocumentReopened','e2e267ActualAttachmentBound','e2e267LocalQueued','e2e267ExternalReceipt','e2e267CdxProviderFilter','e2e267CdxLocationFilter','e2e267RecipientReference','e2e267FallbackMethod','e2e267CodedMiscDocument','e2e267NoConsultationOrder'] as const

/** The FAQ supplies no production MISC code or body. These are fictional training facts only. */
export const E2E267_MISC_FIXTURE='cih-e2e267-supporting-misc'
export const E2E267_MISC={id:'e2e267-provided-misc-document',type:'MISC',template:'TRAINING — CODED MISC SUPPORTING DOCUMENT',codeSystem:'LOCAL-TRAINING-E2E',code:'SUPPORTING-DOCUMENT',productionCode:'',author:'TRAINING DOCUMENT AUTHOR'} as const
