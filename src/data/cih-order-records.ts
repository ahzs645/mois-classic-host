import {POST563_CHART,POST563_PEER,POST563_ORDER,POST563_OTHER_ORDER,POST563_ENC,POST563_OTHER_ENC} from './cih-downtime563-post-contact-contract'
import {HUDDLE_CHARTS} from './cih-clerical-huddle-contract'
import { createStore } from './sessionStore'
import type { MoisChartExport, MoisRecord } from './charts'

/** CIH 66034104/18290456: saved orders survive folder changes; exports stay read-only. */
type OrderSession = { records: Record<string, MoisRecord[]>; saves: number }
const orders = createStore<OrderSession>(() => ({ records: {}, saves: 0 }))
export function useCihOrderSession() { return orders.use() }
export function cihOrders(data: MoisChartExport | null, chart: string, state = orders.get()) {
  const local = state.records[chart] ?? []
  return [...local, ...(data?.order ?? []).filter(r => !local.some(x => x.id_order === r.id_order))]
}
export function saveCihOrder(chart: string, record: MoisRecord) {
  orders.set(s => ({ saves: s.saves + 1, records: { ...s.records, [chart]: [record, ...(s.records[chart] ?? []).filter(r => r.id_order !== record.id_order)] } }))
}
export function cihOrderExport(data: MoisChartExport | null, chart: string, state = orders.get()): MoisChartExport | null {
  if(data)return {...data,order:cihOrders(data,chart,state)}
  // Source-only fictional chart: a saved local Order remains selectable even
  // without an imported chart. Other record groups remain explicitly empty.
  const archivedSourcePages:Record<string,string>={'900274':'108496979','900275':'108496982','900276':'108496982','900278':'111707475','900279':'111707475','900280':'111707527','900281':'111707501','900282':'111707615','900283':'110297132'}
  const post563Owned=[POST563_CHART,POST563_PEER].includes(chart)&&state.records[chart]?.some(row=>row.id_chart===chart&&row.cih_source_page==='56362675'&&row.cih_source_downtime_post==='Y'&&row.str_order_type==='CONSULTATION'&&((row.id_order===POST563_ORDER&&row.id_encounter===POST563_ENC)||(row.id_order===POST563_OTHER_ORDER&&row.id_encounter===POST563_OTHER_ENC)))
  const archivedPage=archivedSourcePages[chart],archivedSourceOrder=!!archivedPage&&!!state.records[chart]?.some(row=>row.id_chart===chart&&row.cih_source_page===archivedPage&&!!row.id_order&&!!row.id_encounter&&row.str_order_type==='CONSULTATION')
  if(!post563Owned&&!archivedSourceOrder&&!(chart==='900262'&&state.records[chart]?.some(r=>r.cih_source_page==='17531810'))&&!(chart==='900265'&&state.records[chart]?.some(r=>r.cih_cheatsites265==='Y'&&r.cih_source_page==='186024165'))&&!(chart==='900261'&&state.records[chart]?.some(r=>r.cih_source_page==='111706507'))&&!(chart==='9002612'&&state.records[chart]?.some(r=>r.cih_source_page==='111706507'))&&!(chart==='900260'&&state.records[chart]?.some(r=>r.cih_harbour_order==='Y'&&r.cih_source_page==='273057318'))&&!(chart==='900256'&&state.records[chart]?.some(r=>r.cih_maternity_provided_lab==='Y'&&r.cih_source_page==='292918181'))&&!(chart==='900248'&&state.records[chart]?.some(r=>r.cih_source_leadership_order==='Y'))&&!(HUDDLE_CHARTS.some(id=>id===chart)&&state.records[chart]?.some(r=>r.cih_source_huddle==='Y'))&&!['900267','900266','900257','900254','900251','900149','900167','900168','900192','900197','900211','900212','900222','900218','900226','900229','900233','900239'].includes(chart)&&(chart!=='900126'||!(state.records[chart]?.length)))return null
  const groups=['chart_address','chart_occupant','chart_preference','chart_service','connection','encounter','encounter_note','measure','panel','order','document','prescription','drug_dose','drug_duration','health_issue','allergy','reaction_risk','reaction_event','adverse_event','adverse_agent','adverse_link','alert','family_hx','risk','need','action','goal','goal_link','mar','mar_action','mar_instruction','service_event','service_event_diag','form_header','form_wcb','dform_header','dform_data'] as const
  const empty=Object.fromEntries(groups.map(group=>[group,[]])) as unknown as Pick<MoisChartExport,typeof groups[number]>
  return {...empty,header:{source:'Fictional local source case; no imported chart export'},chart:{chart_no:chart},order:cihOrders(null,chart,state)}
}

/**17538410 After Training: only the saved synthetic Housing/Finance Order;
 * this never deletes an imported/foreign Order or sends a cancellation. */
export function removeCihPhaseIITrainingOrder(chart:string,id:string){const row=(orders.get().records[chart]??[]).find(r=>r.id_order===id);if(chart!=='900218'||!row||row.id_chart!==chart||row.cih_source_page!=='17538410'||row.str_description!=='HOUSING AND FINANCE'||row.str_order_type!=='CONSULTATION'||row.str_source!=='INT'||row.str_code)return false;orders.set(s=>({...s,saves:s.saves+1,records:{...s.records,[chart]:(s.records[chart]??[]).filter(r=>r.id_order!==id)}}));return true}
