import {isProgramme251Hfc,programme251} from './cih-programme251-source'
import {cihFamilyStore} from './cih-family-history'
import {cihOrders} from './cih-order-records'
import {HFC251_ORDER} from './cih-programme251-contract'
import {HFC251_FAMILY_FIXTURE,HFC251_FAMILY_NAME,HFC251_FAMILY_RELATION,HFC251_FAMILY_CONDITION} from './cih-programme251-hfc-family-contract'
export const isHfc251Family=(chart:string)=>isProgramme251Hfc(chart)&&programme251.get().fixture===HFC251_FAMILY_FIXTURE
export function hfc251FamilyOutcomes(chart:string):Record<string,boolean>{if(!isHfc251Family(chart))return{};const rows=cihFamilyStore.get().filter(r=>r.chart===chart&&!r.archived),r=rows.find(r=>r.name===HFC251_FAMILY_NAME&&r.relationship===HFC251_FAMILY_RELATION&&r.condition===HFC251_FAMILY_CONDITION&&!r.linkedChart&&!r.deletionReason),orders=cihOrders(null,chart),original=orders.find(r=>r.id_order===HFC251_ORDER&&r.id_chart===chart&&r.id_encounter==='500001'&&r.str_code==='PC03'&&r.str_status==='IP');return{programme251HfcProvidedFamilyConditionSaved:rows.length===1&&!!r,programme251HfcFamilyOriginalOrderRetained:orders.length===1&&!!original}}
