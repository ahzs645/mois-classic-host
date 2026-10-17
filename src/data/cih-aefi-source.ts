import type {EventAgent} from './allergySession'
/** CIH139723639 Appendix A. Labels are source fields; ui keys are local,
 * explicitly supplemental storage rather than invented vendor columns. */
export const CIH_AEFI_SECTION_HEADS=['str_local_reaction','str_allergic_event','str_neuro_event','str_other_event'] as const
export function cihAefiMissing(values:Record<string,string>,agents:EventAgent[],encounter:string|null|undefined){
 const missing:string[]=[]
 if(!encounter)missing.push('Active ENC#')
 if(!agents.some(agent=>agent.agent.trim()))missing.push('Immunizing agent / Select MAR Record')
 if(!values.dtm_administered)missing.push('Date Vaccine Administered')
 if(!values['ui:errors'])missing.push('5) Immunization Errors')
 if(!values.str_previous_aefi&&!values['ui:previous'])missing.push('6) Previous AEFI')
 for(const [key,label] of [['impact','7a) Highest Impact'],['outcome','7b) Outcome'],['care','7c) Highest Level of Care'],['treatment','7d) Treatment Received']])if(!values[`ui:${key}`])missing.push(label)
 if(!CIH_AEFI_SECTION_HEADS.some(key=>values[key]==='Y'))missing.push('At least one AEFI Details subsection (9a–9d)')
 if(values['ui:errors']==='Yes'&&!values['ui:supplemental']?.trim())missing.push('10) Immunization error details')
 if(values['ui:treatment']==='Yes'&&!values['ui:supplemental']?.trim())missing.push('10) Treatment details')
 return missing
}
