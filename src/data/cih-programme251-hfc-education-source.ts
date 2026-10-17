import {programme251,isProgramme251Hfc} from './cih-programme251-source'
import {cihOrders} from './cih-order-records'
import {workspaceStore} from './workspaceStore'
import {HFC251_ORDER,HFC251_MOA} from './cih-programme251-contract'
import {HFC251_EDUCATION_FIXTURES,hfc251EducationSubject,hfc251EducationDetail} from './cih-programme251-hfc-education-contract'
export function programme251HfcEducationSnapshot(chart='900251'):Record<string,boolean>{const fixture=programme251.get().fixture,kind=HFC251_EDUCATION_FIXTURES[fixture as keyof typeof HFC251_EDUCATION_FIXTURES];if(!isProgramme251Hfc(chart)||!kind)return{};const order=cihOrders(null,chart).find(row=>row.id_chart===chart&&row.id_order===HFC251_ORDER&&row.str_code==='PC03'&&row.id_encounter==='500001'),task=workspaceStore.get().tasks.find(row=>row.chart===chart&&row.linkedTo==='Order - record id: '+HFC251_ORDER&&row.user===HFC251_MOA&&row.task===hfc251EducationSubject(kind)&&row.detail===hfc251EducationDetail(kind));return{programme251HfcEducationDischargeTaskSaved:!!order&&!!task,programme251HfcEducationClinicalRecordsRetained:!!order&&order.str_status==='IP'}}
