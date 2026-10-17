/** Canonical article24806890; original attachment24806927, November2016,
 * slides6/11/13. These identities and allocations are fictional case facts,
 * not source patient data, clinical findings, vendor codes or an ID algorithm. */
export const MERGE_PRACTICE_FIXTURE='cih-rcd-merge-practice-source'
export const MERGE_PRACTICE_REASON='Duplicate Chart — supplied training practice'
export const MERGE_PRACTICE_PEOPLE=[
 {first:'CASEY',middle:'',last:'ZZMERGEMAIN',dob:'1988.03.14',gender:'F' as const,address:'10 CURRENT TRAINING WAY',home:'250.555.0101'},
 {first:'CASEY',middle:'',last:'ZZMERGEMAIM',dob:'1988.03.14',gender:'F' as const,address:'20 FORMER TRAINING WAY',home:'250.555.0102'},
] as const
export const MERGE_PRACTICE_ENCOUNTERS=['740001','740101'] as const
export const MERGE_PRACTICE_COMMENTS=['MAIN — retained fictional merge practice form','ARCHIVE — retained fictional merge practice form'] as const

export const MERGE_PRACTICE_PROBLEM={name:'FICTIONAL PROVIDED HEALTH ISSUE',code:'TRAIN-ISSUE-1',start:'2026.09.18',certainty:'Confirmed',severity:'Mild',comment:'Supplied fictional condition for merge practice; no real diagnosis.'} as const
export const MERGE_PRACTICE_MAR={generic:'T',date:'2026.09.18',dose:'0.5',units:'ML',status:'OTHER PROVIDER',comment:'Supplied fictional historical event for merge practice; no administration occurred.'} as const
