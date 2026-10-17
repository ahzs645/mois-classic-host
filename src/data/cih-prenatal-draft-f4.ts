import prenatal from './cih-prenatal-draft-f4.json'
import postpartum from './cih-postpartum-draft-f4.json'
import {createStore} from './sessionStore'
import {censusInitialEncounterSession} from './cih-census-encounters'
export type PerinatalDraftKind='prenatal'|'postpartum'|'newborn'
export const PERINATAL_DRAFT_CHARTS={prenatal:'900185',postpartum:'900205',newborn:'900206'} as const
export const prenatalDraftProfile=createStore(()=>({chart:'',kind:'prenatal' as PerinatalDraftKind,enabled:false}))
/** Source-specific fixture only; never changes another source's F4 dictionary. */
export function enablePrenatalDraftF4(chart:string,kind:PerinatalDraftKind='prenatal'){if(chart!==PERINATAL_DRAFT_CHARTS[kind])return false;prenatalDraftProfile.set({chart,kind,enabled:true});return true}
export function prenatalDraftF4Template(chart:string){const p=prenatalDraftProfile.get();if(!p.enabled||p.chart!==chart||chart!==PERINATAL_DRAFT_CHARTS[p.kind])return null;return p.kind==='prenatal'?prenatal:{...postpartum[p.kind],metadata:postpartum.metadata}}
export function prenatalDraftF4Outcomes(chart:string){const draft=prenatalDraftF4Template(chart),session=censusInitialEncounterSession(chart);const same=!!session?.saved.some(row=>row.id==='500001'&&row.date==='2026.09.18'),notes=session?.notes['500001']??[];const saved=!!draft&&notes.some(row=>row.text===draft.text&&row.complete===false&&row.author==='TECHNICAL SUPPORT'&&row.createdBy==='TECHNICAL SUPPORT'&&row.created.startsWith('2026.09.18'));
return {cihPrenatalDraftF4Saved:!!draft&&same&&saved,cihPrenatalDraftF4Incomplete:!!draft&&same&&saved&&!notes.some(row=>row.complete),cihPrenatalDraftF4Source:draft?.metadata.pageId??'',cihPrenatalDraftF4Status:draft?.metadata.documentMetadata['Page Status']??''}}
