import {createStore} from './sessionStore'
import {maternity257LabSnapshot,seedMaternity257Lab,MATERNITY257_LAB_ORDER} from './cih-maternity257-lab'
import {workspaceStore} from './workspaceStore'
import {WITSET251_LAB_FIXTURE,WITSET251_FAX_DETAIL} from './cih-programme251-witset-lab-contract'
export const witset251Lab=createStore(false)
export function seedWitset251Lab(fixture:string){if(fixture!==WITSET251_LAB_FIXTURE)return;witset251Lab.set(true);seedMaternity257Lab('900251')}
export function witset251LabSnapshot(chart='900251'):Record<string,boolean>{if(chart!=='900251'||!witset251Lab.get())return{};const s=maternity257LabSnapshot(chart);return{...s,witset251LabFaxTaskSaved:s.witset251LabOriginalRetained===true&&s.witset251LabHeaderRead===true&&s.witset251LabCopiesSaved===true&&workspaceStore.get().tasks.some(row=>row.chart===chart&&row.linkedTo==='Order - record id: '+MATERNITY257_LAB_ORDER&&row.user==='VST 1 TCA 1 WIT'&&row.task==='FAX'&&row.detail===WITSET251_FAX_DETAIL)}}
