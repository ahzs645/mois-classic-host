import {PBInput,usePBInstrumentation} from '../pb'
import {KIDNEY_INTERNAL_PROVIDER} from '../data/cih-kidney-internal-contract'
/** Original24806903 body explicitly calls for replacing the auto-populated
 * OrderedBy with free text and expanding REN10 in OrderTo. Its reused CPRP
 * screenshots do not replace that Kidney body contract. */
export function CihKidneyInternalOrderCell({field,value,onChange,onExpanded}:{field:'date'|'by'|'to';value:string;onChange:(value:string)=>void;onExpanded:()=>void}){const host=usePBInstrumentation();return <PBInput w="100%" value={value} onChange={event=>onChange(event.target.value)} data-tutorial-id={'host.mois.field.kidney-internal-'+field} onKeyDown={event=>{if(field==='to'&&['Tab','Enter'].includes(event.key)&&value==='`REN10'){if(event.key==='Enter')event.preventDefault();onChange(KIDNEY_INTERNAL_PROVIDER);onExpanded();host?.report('key',{field:'kidney-internal-to',key:event.key})}}}/>}
