import type {ClinicRow} from './clinicManagement'
export const SOURCE_RESOURCE_CODE='TER 1 CHC 1'
export const SOURCE_RESOURCE_DESCRIPTION='TERRACE TEAM 1 CHILD HEALTH CLINIC 1 — TRAINING'
export const SOURCE_RESOURCE_DETAIL='Fictional resource naming rehearsal. Existing HMC references are training-only; no real Terrace facility identifiers are asserted.'
/** Only fixed source/supplied training facts are compared. No entered text or
 * arbitrary resource identifier is exposed in snapshots. */
export function resourceNamingOutcomes(rows:ClinicRow[]):Record<string,boolean|number>{const matches=rows.filter(row=>row.code===SOURCE_RESOURCE_CODE),row=matches[0];const exact=matches.length===1&&row?.desc===SOURCE_RESOURCE_DESCRIPTION&&row?.detail===SOURCE_RESOURCE_DETAIL&&row?.facility==='HMC'&&row?.location==='HMC-MAIN';return{sourceResourceNamingCount:matches.length,sourceResourceNamingSaved:exact,sourceResourceNamingActiveSaved:exact&&row?.active==='Y',sourceResourceNamingInactiveSaved:exact&&row?.active==='N'}}
