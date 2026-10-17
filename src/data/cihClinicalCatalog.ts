import type { AgentType, CodedTerm } from './allergySession'
/** Bounded fictional training dictionary. These identifiers are not clinical interface codes. */
export const CIH_AGENT_TERMS: Record<AgentType, CodedTerm[]> = {
  'Drug (Specific)': [{ code: 'TRAIN-DRUG-01', term: 'PENICILLIN V' }, { code: 'TRAIN-DRUG-02', term: 'AMOXICILLIN' }],
  'Drug (Category)': [{ code: 'TRAIN-CLASS-01', term: 'PENICILLINS' }],
  Food: [{ code: 'TRAIN-FOOD-01', term: 'EGGS' }, { code: 'TRAIN-FOOD-02', term: 'PEANUTS' }],
  Environmental: [{ code: 'TRAIN-ENV-01', term: 'POLLEN' }, { code: 'TRAIN-ENV-02', term: 'LATEX' }],
}
export const CIH_REACTION_TERMS: CodedTerm[] = [{ code: 'TRAIN-RXN-01', term: 'RASH' }, { code: 'TRAIN-RXN-02', term: 'NAUSEA' }, { code: 'TRAIN-RXN-03', term: 'HIVES' }]
