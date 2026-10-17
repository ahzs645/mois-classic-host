import type {Patient} from './patients'
export const SOURCE770_FIXTURE='cih-source770-reaction-event-link',SOURCE770_CHART='900311'
export const SOURCE770_PATIENT:Patient={chart:SOURCE770_CHART,status:'A',first:'REACTION SOURCE',middle:'',last:'TRAINING',dob:'1973.08.06',gender:'M',reminders:[]}
/** Exact source70452770 caption is clipped: this is not a complete product dictionary. */
export const SOURCE770_AGENT={code:'02362384',term:'HAEMAGGLUTININ-STRAIN B 15MCG HAEMAGGLUTININ-ST...'}
export const SOURCE770_REACTION={code:'65124004',term:'SWELLING'}
export const SOURCE770_DATE='2013.06.16'
export const SOURCE770_COMMENT='Reaction Risk added on review of Adverse Event Recommendations from MHO or designate.'
export const SOURCE770_RECOMMENDATION='Supplied fictional MHO/designate recommendation: the vaccine is contraindicated for this client and is never to be administered in future. This is an already provided recommendation; no clinical assessment occurs in this exercise.'
export const SOURCE770_LEGACY={
 'cih-source770-penicillin2014':{kind:'penicillin2014',date:'2014.09.30',comment:'Mom verified that child is severely allergic to penicillin.'},
 'cih-source770-nka2014-new':{kind:'nka2014-new',date:'2014.10.27',comment:'Mother states child has no known allergies.'},
 'cih-source770-nka2014-saved':{kind:'nka2014-saved',date:'2014.03.05',comment:'Mother states that child has no known allergies'},
} as const
export const SOURCE770_FIXTURES=[SOURCE770_FIXTURE,...Object.keys(SOURCE770_LEGACY)]
export const SOURCE770_PENICILLIN={code:'3',term:'PENICILLIN'}
export const SOURCE770_LEGACY_REACTIONS=[{code:'271807003',term:'RASH - ERUPTION OF SKIN'},{code:'271808008',term:'EDEMA, GENERALIZED'}]
export const SOURCE770_PATHS=['source770LegacyPenAllergyDraftReady','source770LegacySaved','source770LegacyNoKnownMarker','source770LegacyNoEventLink','source770LegacySummaryVisible','source770DetailReviewed','source770RecommendationReviewed','source770RiskSaved','source770ActualLinked','source770PeerRetained','source770NoInferredEventCode','source770ClinicalDecisionPerformed','source770SummaryVisible'] as const
