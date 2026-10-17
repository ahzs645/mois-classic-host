import { CIH_ORDER_WORKFLOW_STATUS_ROWS } from './orderVocab'
import { cihOrderWorkflowProfile, cihOrderWorkflowRows, cihOrderWorkflowPatient } from './cih-order-workflow'
import { rsOptions, rsAge, type ReportSpec, type RSContext, type RSField } from './reportSpecs/types'
import { toDots } from './clock'

const within = (ctx: RSContext, stem: string, date: string) => {
  const low = ctx.val(stem + 'From'), high = ctx.val(stem + 'To')
  return (!low || /^0+\.0+\.0+$/.test(low) || date >= low) && (!high || /^0+\.0+\.0+$/.test(high) || date <= high)
}
const codes = (ctx: RSContext, stem: string, value: string) => {
  const wanted = ctx.val(stem).split(',').map(code => code.trim()).filter(Boolean)
  if (!wanted.length) return true
  const matches = wanted.some(code => ctx.like(code, value, 'equals'))
  return ctx.val(stem === 'types' ? 'typeMode' : stem === 'statuses' ? 'statusMode' : 'priorityMode').startsWith('EX') ? !matches : matches
}
const anyName = (ctx: RSContext, stem: string, value: string) => {
  const filters = [1,2,3,4].map(number => ctx.val(stem + number)).filter(Boolean)
  return !filters.length || filters.some(filter => ctx.like(filter, value))
}
function actualRows(ctx: RSContext, statusReport = false) {
  return cihOrderWorkflowRows().filter(({ chart, record, history }) => {
    const patient = cihOrderWorkflowPatient(chart)
    if (!patient) return false
    const date = toDots(record.dtm_ord_date)
    const active = statusReport ? ctx.on('activeOnly') : ctx.on('active')
    const typeCodes: Record<string,string> = { Image:'IMAGE',Procedure:'PROCEDURE',Labs:'LAB',Consult:'CONSULTATION',Intervention:'INTERVENTION',Misc:'MISC' }
    const selectedTypes = ['Image','Procedure','Labs','Consult','Intervention','Misc'].filter(type => ctx.on('type' + type)).map(type => typeCodes[type])
    const dateMatches = within(ctx, statusReport ? 'created' : 'dates', date)
      || (statusReport && ctx.on('alsoStatus') && history.some(entry => within(ctx, 'created', toDots(entry.when))))
    return (!active || patient.status === 'A') && dateMatches && codes(ctx,'statuses',record.str_status ?? '')
      && (statusReport ? !selectedTypes.length || selectedTypes.includes(record.str_order_type ?? '') : codes(ctx,'types',record.str_order_type ?? ''))
      && anyName(ctx,'orderedBy',record.str_order_by ?? '') && anyName(ctx,statusReport?'orderTo':'orderedTo',record.str_performed_by ?? '')
      && (statusReport || (ctx.like(ctx.val('assignedTo'),record.str_assignedto ?? '') && codes(ctx,'priorities',record.str_priority_code ?? '') && (!ctx.val('source') || ctx.val('source') === 'Internal')))
  })
}
export function cihWorkflowUnresultedRows(ctx: RSContext): string[][] {
  return actualRows(ctx).map(({ chart,record }) => {
    const patient = cihOrderWorkflowPatient(chart)!
    return [`${patient.last}, ${patient.first}`,chart,rsAge(patient.dob),toDots(record.dtm_ord_date).slice(2),record.str_performed_by ?? '',record.str_priority_code ?? '',record.str_description ?? '',record.str_status ?? '',record.str_assignedto ?? '']
  })
}
const sourceFields = (fields: RSField[]): RSField[] => fields.map(field => {
  if (field.kind === 'text') {
    if (field.id === 'statuses') return { ...field, value:'IN PROCESS', dots: { title:'Order Statuses',multi:true,options:CIH_ORDER_WORKFLOW_STATUS_ROWS.map(row=>row.status) } }
    if (field.id === 'priorities' && field.dots) return { ...field,dots:{ ...field.dots,options:[...rsOptions(field.dots.options),'ROUTINE'] } }
    if (field.dots && /^(orderedBy|orderedTo|orderTo|assignedTo)/.test(field.id)) return { ...field,dots:{ ...field.dots,options:[...rsOptions(field.dots.options),'SELF','TRAINING CLINICIAN','PCIPT 1 MCB','PCIPT 1 NURSE 1 MCB'] } }
  }
  if (field.kind === 'row') return { ...field, fields:sourceFields(field.fields) }
  if (field.kind === 'columns') return { ...field, columns:field.columns.map(sourceFields) }
  if (field.kind === 'section' && field.right) return { ...field,right:sourceFields([field.right])[0] }
  return field
})
/** The captured baseline report remains unchanged. This fixture appends only
 * actual source-workflow saved orders and exposes their literal status filters. */
export function withCihOrderWorkflowReport(spec: ReportSpec): ReportSpec {
  if (!cihOrderWorkflowProfile.get() || !['unresulted-orders','order-status'].includes(spec.id)) return spec
  const original = spec.output
  if (!original) return spec
  const baseRows = (ctx: RSContext) => typeof original.rows === 'function' ? original.rows(ctx) : original.rows
  if (spec.id === 'unresulted-orders') return { ...spec,fields:sourceFields(spec.fields),output:{ ...original,rows:ctx=>[...baseRows(ctx),...cihWorkflowUnresultedRows(ctx)],excelRows:(ctx,rows)=>rows.map(row=>{
    const found=cihOrderWorkflowRows().find(item=>item.chart===row[1]&&item.record.str_description===row[6]&&item.record.str_performed_by===row[4])
    // No diagnostic-code/number-of-results contract is supplied for these
    // local service requests. The actual known fields remain intact.
    return found?[...row,'','',found.record.str_priority_code??'','','A']:(original.excelRows?original.excelRows(ctx,[row])[0]!:row)
  }) } }
  return { ...spec,fields:sourceFields(spec.fields),output:{ ...original,rows:ctx=>[...baseRows(ctx),...actualRows(ctx,true).map(({chart,record})=>{const patient=cihOrderWorkflowPatient(chart)!;return[chart,`${patient.last}, ${patient.first}`,toDots(record.dtm_ord_date),record.str_order_type??'',record.str_description??'',record.str_order_by??'',record.str_performed_by??'',record.str_status??'']})]},pages:ctx=>{
    const captured=spec.pages?.(ctx)??[]
    const local=actualRows(ctx,true).filter(item=>item.history.some(entry=>entry.field==='Status'&&entry.from)).map(({chart,record,history})=>[
      '%TITLE%ORDER STATUS FOR THE DATE RANGE',`%LINE:10,30,10,50%**NAME:**|${cihOrderWorkflowPatient(chart)?.last}, ${cihOrderWorkflowPatient(chart)?.first}|**CHART:**|${chart}`,
      `%LINE:14,52,34%**ORDER DESC:**|${record.str_description??''}|**ASSIGNED TO** ${record.str_assignedto??''}`,
      '%COLS:16,16,16,20,32%','%TH%STATUS CHANGE DATE|FROM STATUS|TO STATUS|BY USER|COMMENT',
      ...history.filter(entry=>entry.field==='Status'&&entry.from).map(entry=>`%TR%${entry.when}|${entry.from}|${entry.to}|${entry.by}|${entry.reason}`),
    ].join('\n'))
    return local.length && !baseRows(ctx).some(row=>Array.isArray(row)) ? local : [...captured,...local]
  } }
}
