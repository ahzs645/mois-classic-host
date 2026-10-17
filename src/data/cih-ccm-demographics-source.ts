import {isCihCcmSource,cihCcmSource} from './cih-ccm-source'
import {cihRows,cihGroupSaved} from '../screens/cih-demographics-session'
export function cihCcmPcpOutcomes(chart=cihCcmSource.get().chart):Record<string,boolean>{
 if(!isCihCcmSource(chart))return{}
 const rows=cihRows(chart,'connection',[],true),saved=cihGroupSaved(chart,'connection')
 const active=(provider:string)=>rows.some(r=>r.str_connection_type==='PRIMARY'&&r.str_provider_source==='Provider (EXT)'&&r.str_provider===provider&&r.cih_lookup_selected==='Y'&&r.dtm_start==='2026.09.18'&&!r.dtm_end&&r.str_include_demo==='Y')
 const prior=rows.find(r=>r.str_connection_type==='PRIMARY'&&r.str_provider_source==='Provider (EXT)'&&r.str_provider==='TRAINING FAMILY PROVIDER'&&r.cih_lookup_selected==='Y'&&r.dtm_start==='2026.09.01'&&r.dtm_end==='2026.09.18'&&r.str_include_demo==='N')
 return{cihCcmPrimarySaved:saved&&rows.length===1&&active('TRAINING FAMILY PROVIDER'),cihCcmNoPrimarySaved:saved&&rows.length===1&&active('NO PRIMARY CARE PROVIDER'),cihCcmPrimaryReplacementSaved:saved&&rows.length===2&&!!prior&&active('NO PRIMARY CARE PROVIDER')&&rows.every(r=>!!r.id_connection)&&rows[0].id_connection!==rows[1].id_connection}
}
