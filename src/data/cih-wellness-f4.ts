import {isWellnessSource} from './cih-wellness-source'
/**119538088 provides this lookup title, but no approved text-and-label body.
 * Selecting it therefore inserts only its literal title into an incomplete
 * local draft; it cannot stand in for an assessment or clinical template. */
export const WELLNESS_F4_TITLE='NHVC CLINICAL DECISION MAKING'
export const wellnessF4Template=(chart:string)=>isWellnessSource(chart)?{name:WELLNESS_F4_TITLE,text:WELLNESS_F4_TITLE}:null
