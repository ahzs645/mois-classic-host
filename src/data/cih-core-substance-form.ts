import {useSessionState} from '../host/screen-windows'
export const CIH_CORE_SUBSTANCE_TITLE='MENTAL HEALTH & SUBSTANCE USE - SUBSTANCE USE HISTORY'
export type CihCoreSubstanceAnswers={noUse30Days?:'Yes'|'No';residentialTreatment?:'Yes'|'No';alcoholCurrent?:boolean;alcoholPrimary?:'Yes'|'No';alcoholLast30?:'Yes'|'No';alcoholDays?:string;alcoholAverage?:string}
export type CihCoreSubstanceForm={id:string;chart:string;encounter:string;unknownNotAsked:boolean;answers?:CihCoreSubstanceAnswers;signed:boolean;history:{action:'Save Form'|'Sign Form';reason?:string}[]}
export const useCihCoreSubstanceForms=(chart:string)=>useSessionState<CihCoreSubstanceForm[]>('cih-core-substance-history:'+chart,[])
