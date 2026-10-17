import { useSessionState } from '../host/screen-windows'
/** Source70454056: retain the existing visit reason with a visible second-note prefix. */
export const useCihEncounterReasons=(chart:string)=>useSessionState<Record<string,string>>(`cih-encounter-reasons:${chart}`,{})
