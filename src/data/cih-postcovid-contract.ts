import {POSTCOVID222_DEMOGRAPHIC_FIXTURE} from './cih-postcovid222-demographic-contract'
/** Archived110298211 / MOIS02.29.15. Literal roles, headings and source choices. */
export const POSTCOVID_CHART='900222';
export const POSTCOVID_SOURCE='110298211';
export const POSTCOVID_TEAM='POST COVID-19 CARE TEAM NHA';
export const POSTCOVID_COORDINATORS=['POST COVID-19 CARE TEAM COORD 1 NHA','POST COVID-19 CARE TEAM COORD 2 NHA'] as const;
export const POSTCOVID_ADMIN='POST COVID-19 CARE TEAM ADMIN 1 NHA';
export const POSTCOVID_CLINIC='POST COVID-19 CARE TEAM CLINIC';
export const POSTCOVID_ORDER='postcovid-source-referral-1';
export const POSTCOVID_EPISODE={code:'PH16',description:'POST-COVID CARE MANAGEMENT'} as const;
export const POSTCOVID_ISSUE={code:'1119303003',term:'POST-ACUTE COVID-19',system:'SNOMED-CT'} as const;
export const POSTCOVID_LETTERS=['POST-COVID Initial Service Letter','POST-COVID Case Status Report','POST-COVID Completion Letter'] as const;
export const POSTCOVID_CONTACT_NOTE='Provided fictional contact attempt: no answer. No clinical information disclosed; follow-up timing has already been supplied.';
export const POSTCOVID_FOLLOWUP_NOTE='Provided fictional responsible-clinician instruction: follow-up services are required. No assessment or care decision is made in this exercise.';
export const POSTCOVID_LOST_NOTE='Provided fictional responsible-team instruction: client lost to follow-up after documented contact attempts. Close the supplied programme records; no new contact attempt is claimed.';
export const POSTCOVID_PROGRESS_NOTE='Supplied completed fictional Post-COVID administrative encounter documentation. Clinical findings, goals and assessment decisions were recorded by the responsible clinician and are not inferred here.';
export const POSTCOVID_RESCHEDULE_NOTE='Provided fictional client requests rescheduling but has not supplied a new date. Call to arrange the provided follow-up; no contact is made in training.';
export type PostCovidScenario='received'|'initial'|'followup'|'discharge'|'lost'|'letter-0'|'letter-1'|'letter-2';
export const POSTCOVID_FIXTURES:Record<string,PostCovidScenario>={[POSTCOVID222_DEMOGRAPHIC_FIXTURE]:'initial','cih-postcovid-source':'received',...Object.fromEntries((['initial','followup','discharge','lost','letter-0','letter-1','letter-2'] as PostCovidScenario[]).map(s=>['cih-postcovid-source-'+s,s]))};
export const POSTCOVID_STATUS_CHOICES=['IN PROCESS','CONTACT ATTEMPTED','SCHEDULED','SERVICES IN PLACE','COMPLETED','CANCELLED'] as const;
/** Source-independent2026 documentation case facts, not historical clinical recommendations. */
export const POSTCOVID_PROVIDED_CASE={date:'2026.09.18',prior:'2026.09.14',time:'09:00',next:'2026.09.22',primaryProvider:'TRAINING POSTCOVID PCP',orderBy:'TRAINING REFERRING PROVIDER'} as const;
