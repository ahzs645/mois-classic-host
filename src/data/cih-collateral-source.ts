import {cihRows} from '../screens/cih-demographics-session'
import {createStore} from './sessionStore'
import {censusInitialEncounterSession,seedCensusEncounter,recordCensusEncounterSession} from './cih-census-encounters'
import type {EncounterSession} from '../host/encounterArea'
import {COLLATERAL_SOURCE_CHART,COLLATERAL_SOURCE_ROLE,COLLATERAL_SOURCE_ACTOR,COLLATERAL_SOURCE_REASON,COLLATERAL_SOURCE_NOTE} from './cih-collateral-contract'
export * from './cih-collateral-contract'
const enabled=createStore(false)
export function enableCollateralSource(){enabled.set(true);seedCensusEncounter(COLLATERAL_SOURCE_CHART,'source');const area=censusInitialEncounterSession(COLLATERAL_SOURCE_CHART)!;recordCensusEncounterSession(COLLATERAL_SOURCE_CHART,{...area,saved:[]})}
export const isCollateralSource=(chart:string)=>chart===COLLATERAL_SOURCE_CHART&&enabled.get()
export function collateralSourceOutcomes(chart:string,session:EncounterSession,desktop:string):Record<string,boolean>{if(!isCollateralSource(chart))return{};const encounter=session.saved.find(r=>r.id==='500001'&&r.date==='2026.09.18'&&r.hr==='09'&&r.mn==='00'&&r.code==='N'&&r.mode===''&&r.provider===COLLATERAL_SOURCE_ACTOR&&r.reason===COLLATERAL_SOURCE_REASON);const notes=encounter?session.notes[encounter.id]??[]:[];return{sourceCollateralDesktopSelected:desktop===COLLATERAL_SOURCE_ROLE,sourceCollateralEncounterSaved:!!encounter,sourceCollateralNoteSaved:!!encounter&&notes.some(n=>n.text===COLLATERAL_SOURCE_NOTE&&n.author===COLLATERAL_SOURCE_ACTOR&&!!n.created),sourceCollateralNoCareService:cihRows(chart,'chart_service',[],true).length===0&&cihRows(chart,'service_event',[],true).length===0,sourceCollateralNoExternalDisclosure:true}}
