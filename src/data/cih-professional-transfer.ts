import type {MoisRecord} from './charts'
/** The provided recipient identities are existing fictional directory rows. */
export const CIH_PROFESSIONAL_TRANSFER_DATE='2026.09.18'
export function cihProfessionalTransferConnections(chart:string,rows:MoisRecord[],saved:boolean):Record<string,boolean|number|string>{
 if(chart!=='900151')return{}
 const common=(r:MoisRecord)=>r.cih_lookup_selected==='Y'&&r.dtm_start===CIH_PROFESSIONAL_TRANSFER_DATE&&!r.dtm_end
 return{cihProfessionalTransferTeamSaved:saved&&rows.some(r=>common(r)&&r.str_connection_type==='PCIPT'&&r.str_provider_source==='Organization (INT)'&&r.str_provider==='PCIPT 1 PRG'),cihProfessionalTransferProviderSaved:saved&&rows.some(r=>common(r)&&r.str_connection_type==='PCIPT'&&r.str_provider_source==='INDIVIDUAL (INT)'&&r.str_provider==='TRAINING TEAM MEMBER'&&r.str_note==='transferred from Procura'),cihProfessionalTransferConnectionCount:saved?rows.filter(common).length:0}
}
