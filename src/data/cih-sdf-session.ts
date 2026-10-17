import {useSessionState} from '../host/screen-windows'
import type {EncounterFormRow} from './encounterForms'
export type CihSdfSession={rows:(EncounterFormRow&{createdBy?:string;created?:string})[];values:Record<string,Record<string,unknown>>;states:Record<string,'DRAFT'|'SIGNED'>}
/** Actual SDF formData stays in the local document. Reports expose save/sign presence only. */
export const useCihSdfSession=(chart:string,encounter:string)=>useSessionState<CihSdfSession>(`cih-sdf:${chart}:${encounter}`,{rows:[],values:{},states:{}})
