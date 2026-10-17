import type {Patient} from './patients'
export const CDX_SOURCE_CHART='900228'
export const CDX_SOURCE_RECORD='source-cdx-document-228'
export const CDX_SOURCE_PACKET='TRAINING-CDX-PACKET-228'
export const CDX_SOURCE_DATE='2026.09.18'
export const CDX_SOURCE_RECEIVED_DESCRIPTION='RECEIVED CDX TRAINING DOCUMENT'
export const CDX_SOURCE_NOTE='SUPPLIED NEUTRAL CDX ADMINISTRATIVE DOCUMENT'
export const CDX_SOURCE_PROVIDER_NOTE='PROVIDER REVIEWED SUPPLIED NEUTRAL CDX DOCUMENT'
export const CDX_SOURCE_AUTHOR='TRAINING CLINICIAN'
export const CDX_SOURCE_REPORT='FICTIONAL RECEIVED CDX REPORT\nDocument Date: 2026.09.18\nDocument Type: OTHER\nNote: '+CDX_SOURCE_NOTE+'\nAuthor: '+CDX_SOURCE_AUTHOR+'\nNo clinical finding, diagnostic code or production interface is supplied.'
export const CDX_SOURCE_PATIENT:Patient={chart:CDX_SOURCE_CHART,first:'TRAINING',middle:'',last:'ZZCDX',dob:'1990.03.14',gender:'F',status:'A',insuranceBy:'PP',insurance:'TRAINING-CDX-228',home:'2505550228'}
export const CDX_SOURCE_FIXTURES={'cih-cdx-quality-existing':'existing','cih-cdx-quality-potential':'potential','cih-cdx-quality-registration':'registration','cih-cdx-quality-outside':'outside'} as const
export type CdxSourceCase=typeof CDX_SOURCE_FIXTURES[keyof typeof CDX_SOURCE_FIXTURES]
