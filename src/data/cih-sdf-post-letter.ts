import {useSessionState} from '../host/screen-windows'
export const CIH_SDF_POST_TEMPLATE='PHP DENTAL-SDF POST TREATMENT LETTER'
export type CihSdfPostLetter={id?:string;target:string|null;dirty:boolean;fields:Record<string,string>}
export const cihBlankSdfPostLetter=(target:string|null):CihSdfPostLetter=>({target,dirty:true,fields:{}})
export const useCihSdfPostLetter=(chart:string)=>useSessionState<CihSdfPostLetter>(`cih-sdf-post-letter-draft:${chart}`,cihBlankSdfPostLetter(null))
export const useCihSdfPostLetters=(chart:string)=>useSessionState<CihSdfPostLetter[]>(`cih-sdf-post-letters:${chart}`,[])
