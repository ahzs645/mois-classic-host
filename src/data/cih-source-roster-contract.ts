import type {Patient} from './patients'
/** Pure fictional roster data, shared by server-readable manifests and client runtime. */
export const HIM_PATIENTS:Patient[]=[{chart:'900177',status:'I',first:'HIM CLOSED CASE',middle:'',last:'TRAINING',dob:'1988.03.14',gender:'F',reminders:[]},{chart:'900178',status:'FAKE',first:'HIM EXCLUDED CONTROL',middle:'',last:'TRAINING',dob:'1988.03.14',gender:'F',reminders:[]}]
export const CLERICAL_RECALL_PATIENTS:Patient[]=Array.from({length:5},(_,i)=>({chart:'9001940'+(i+1),status:'A',first:'RECALL '+(i+1),middle:'',last:'TRAINING',dob:'1988.03.14',gender:'F',reminders:[]}))
