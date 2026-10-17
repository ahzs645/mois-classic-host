/** Pure retained-source/fixture dictionary. Never import runtime stores here. */
export const CARE52_TARGET='900334'
export const CARE52_FOREIGN='900335'
export const CARE52_LINK_FIXTURE='cih-careplan52-summary-same-record-links'
export const CARE52_CONDITION_FIXTURE='cih-careplan52-historical-condition'
export const CARE52_FIXTURES=[CARE52_LINK_FIXTURE,CARE52_CONDITION_FIXTURE] as const
export type Care52ConditionEdition='2016-confirmed'|'2016-blank'|'2017-impression'
export const CARE52_CONDITION={code:'30002',description:'ANXIETY DISORDER - GENERALIZED',system:'ICD-9',page:'18289601'} as const
export const CARE52_EDITIONS={
 '2016-confirmed':{date:'2016.09.20',certainty:'Confirmed',severity:'High',original:'18291720'},
 '2016-blank':{date:'2016.09.19',certainty:'',severity:'',original:'18292486'},
 '2017-impression':{date:'2017.04.27',certainty:'Impression',severity:'',original:'20979939'},
} as const
export const CARE52_SOURCE_CONDITION_ID='care52-provided-condition'
export const CARE52_ACTION_ID='care52-provided-action'
export const CARE52_GOAL_TEXT='Fictional supplied client goal: review support options'
export const CARE52_ACTION_TEXT='Review the supplied fictional support information'
