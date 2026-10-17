import {cihProgrammeProfile} from './cih-programme-source'
import {cihMrrSource} from './cih-mrr-source'
export const PROGRAMME_ICY_EMPLOYMENT='NOT IN LABOUR FORCE';
export const PROGRAMME_ICY_EMPLOYMENT_NOTE='Supplied fictional clinician intake fact: client is not of age for the employment reporting metric. Record the source-approved free-text exception only; no age cutoff or work-capacity decision is inferred.';
export function isProgrammeNotOfAge(chart:string){const p=cihProgrammeProfile(chart);return !!p&&p.kind.startsWith('icy')&&p.scenario==='not-of-age';}
export function cihProgrammeEmploymentSnapshot(chart:string):Record<string,boolean|number|string>{if(!isProgrammeNotOfAge(chart))return {};return {cihProgrammeIcyNotInLabourForceSaved:(cihMrrSource.get().occupations[chart]??[]).some(r=>r.description===PROGRAMME_ICY_EMPLOYMENT&&!r.code&&r.start==='2026.09.18'&&!r.end&&r.hoursSnippet===PROGRAMME_ICY_EMPLOYMENT_NOTE)};}
