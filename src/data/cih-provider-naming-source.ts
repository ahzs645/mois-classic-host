import type {ClinicRow} from './clinicManagement'
export const PROVIDER_NAMING_FIXTURE='cih-provider-naming-source'
export const PROVIDER_NAMING_CHART='900234'
export const PROVIDER_NAMING_SOURCE='24806890'
export const PROVIDER_NAMING_ARTIFACT='24806934'
export const PROVIDER_NAMING_PERSON={first:'TRAINING',middle:'A',last:'PROVIDER',display:'PROVIDER, TRAINING',signature:'TRAINING PROVIDER',userProfile:'TRAINING, CASEY'} as const
export const PROVIDER_NAMING_TEAM={first:'PCT3',middle:'SW',last:'PRINCE GEORGE',display:'PCT3 SW PRINCE GEORGE',signature:'PCT3 SW PRINCE GEORGE',userProfile:''} as const
export const isProviderNamingSource=(chart:string)=>chart===PROVIDER_NAMING_CHART
/** Compare fixed fictional/source premises only. Arbitrary entered identifiers
 * and provider/user details never appear in tutorial metadata or event logs. */
export function providerNamingOutcomes(chart:string,rows:ClinicRow[]):Record<string,boolean|number>{if(!isProviderNamingSource(chart))return{};const source=rows.filter(row=>row.cih_provider_source===PROVIDER_NAMING_ARTIFACT),person=source.find(row=>row.name===PROVIDER_NAMING_PERSON.display),team=source.find(row=>row.name===PROVIDER_NAMING_TEAM.display);const exact=(row:ClinicRow|undefined,given:typeof PROVIDER_NAMING_PERSON|typeof PROVIDER_NAMING_TEAM)=>!!row&&Object.entries(given).every(([key,value])=>row[key]===value)&&!row.pract&&!row.payee;const personExact=exact(person,PROVIDER_NAMING_PERSON)&&person?.syncDisplay===true&&person.syncSignature===true,teamExact=exact(team,PROVIDER_NAMING_TEAM)&&team?.syncDisplay===false&&team.syncSignature===false;return{sourceProviderNamingCount:source.length,sourceProviderPersonCreated:personExact,sourceProviderPersonApplied:personExact&&person?.cih_provider_applied==='Y',sourceProviderTeamCreated:teamExact,sourceProviderTeamApplied:teamExact&&team?.cih_provider_applied==='Y',sourceProviderNoLiveAccountChange:true}}
