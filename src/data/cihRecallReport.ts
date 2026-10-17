import type { ReportSpec, RSField, RSContext } from './reportSpecs/types'
import { patients } from './patients'
const recalls = patients.slice(0, 8).map((patient, i) => ({ patient, due: `2026.08.${String(12 + i).padStart(2, '0')}`, code: i % 2 ? 'FLU' : 'PAP', stopped: i % 3 === 0, episode: i % 2 ? 'COMMUNICABLE DISEASE' : 'PRIMARY CARE', provider: i % 2 ? 'TRAINING COMMUNITY TEAM' : 'TRAINING PRIMARY TEAM', connection: i % 2 ? 'TRAINING RN ROLE' : 'TRAINING PRIMARY TEAM', connectionStopped: i % 4 === 0, episodeStopped: i % 3 === 0 }))
const connections: RSField[] = [
  { kind: 'note', text: 'Connection Role　　 Connection Resource　　 Connection' },
  ...[1,2,3,4].map(n => ({ kind: 'row' as const, fields: [
    { kind: 'select' as const, id: `role${n}`, options: ['', 'PCIPT', 'CASE MANAGER'], w: 95 },
    { kind: 'select' as const, id: `resource${n}`, options: ['', 'ORG ROLE (INT)', 'ORGANIZATION (INT)'], w: 120 },
    { kind: 'text' as const, id: `connection${n}`, w: 240, dots: { title: 'Connection', options: ['', 'TRAINING RN ROLE', 'TRAINING PRIMARY TEAM'] } },
  ] })),
]
function rows(ctx: RSContext) {
  return recalls.filter(row => (!ctx.val('statuses') || ctx.val('statuses').split(',').includes(row.patient.status))
    && ctx.like(ctx.val('provider'), row.provider)
    && (!ctx.val('dueFrom') || row.due >= ctx.val('dueFrom')) && (!ctx.val('dueTo') || row.due <= ctx.val('dueTo'))
    && (!ctx.val('code') || row.code === ctx.val('code')) && ctx.like(ctx.val('includes'), row.code)
    && (ctx.val('recallStatus') === 'All Recalls' || (ctx.val('recallStatus') === 'Completed Recalls' ? row.stopped : !row.stopped))
    && (ctx.val('episodeStatus') === 'Ignore Episodes' || ((!row.episodeStopped || ctx.val('episodeStatus') === 'All Episodes') && ctx.like(ctx.val('episode'), row.episode) && ctx.like(ctx.val('providedBy'), row.provider)))
    && (ctx.val('connectionStatus') === 'Ignore Connections' || ((!row.connectionStopped || ctx.val('connectionStatus') === 'All Connections') && (() => {
      const matches = [1,2,3,4].flatMap(n => {
        const term = ctx.val(`connection${n}`), role = ctx.val(`role${n}`), resource = ctx.val(`resource${n}`);
        return term || role || resource ? [ctx.like(term, row.connection) && (!role || role === 'PCIPT') && (!resource || resource === 'ORG ROLE (INT)')] : [];
      });
      return !matches.length || (ctx.val('connectionMatch') === 'all' ? matches.every(Boolean) : matches.some(Boolean));
    })()))
  ).map(row => [row.patient.chart, `${row.patient.last}, ${row.patient.first}`, row.due, row.code, row.stopped ? 'Completed' : 'Due', row.provider, row.episode, row.connection])
}
/** CIH 32278422 / 18289096 screenshots, explicit newer report variant. */
export const cihRecallReport: ReportSpec = {
  folder: 'Recalls / Reminders', name: 'Recall List', id: 'cih-recall-list', width: 580, height: 815, labelW: 95,
  provenance: '32278422 Report Recall List.png (2018 full parameter layout)',
  fields: [
    { kind: 'section', label: 'Patient Details:' },
    { kind: 'text', id: 'statuses', label: 'Statuses:', value: 'A', w: 190, dots: { title: 'Patient Status', options: 'statuses', multi: true } },
    { kind: 'select', id: 'provider', label: 'Service Provider:', options: ['', 'TRAINING COMMUNITY TEAM', 'TRAINING PRIMARY TEAM'], w: 340 },
    { kind: 'section', label: 'Recall Details:' },
    { kind: 'range', id: 'due', label: 'Due Date:', w: 110, hint: '(Inclusive)' },
    { kind: 'row', label: 'Code:', fields: [
      { kind: 'select', id: 'code', options: ['', 'FLU', 'PAP'], w: 110, hint: '(Matches)' },
      { kind: 'text', id: 'includes', w: 110, hint: '(Includes)', visibleIf: { field: 'code', is: '' } },
    ] },
    { kind: 'radio', id: 'recallStatus', label: 'Status:', options: ['All Recalls', 'Due Recalls', 'Completed Recalls'], value: 'All Recalls', column: true },
    { kind: 'section', label: 'Service Episodes:' },
    { kind: 'radio', id: 'episodeStatus', label: 'Status:', options: ['All Episodes', 'Active Episodes', 'Ignore Episodes'], value: 'Ignore Episodes' },
    { kind: 'text', id: 'episode', label: 'Service Episode:', w: 340, dots: { title: 'Service Episode', options: ['COMMUNICABLE DISEASE', 'PRIMARY CARE'] } },
    { kind: 'text', id: 'providedBy', label: 'Provided by / as member of:', w: 340, dots: { title: 'Service Provided By', options: ['TRAINING COMMUNITY TEAM', 'TRAINING PRIMARY TEAM'] } },
    { kind: 'section', label: 'Patient Connections:' },
    { kind: 'radio', id: 'connectionStatus', label: 'Status:', options: ['All Connections', 'Active Connections', 'Ignore Connections'], value: 'Ignore Connections' },
    { kind: 'radio', id: 'connectionMatch', label: 'Patient has:', options: ['any', 'all'], value: 'any', hint: 'of the connections below...' },
    ...connections,
    { kind: 'section', label: 'Output Options:' },
    { kind: 'radio', id: 'outputTo', label: 'Choose:', options: ['Report', 'Report grouped by Provider', 'Direct output to Excel', 'Direct output to Chart Navigator for Chart Review / Mail Merge'], value: 'Report', column: true, outputs: { 'Direct output to Excel': 'excel', 'Direct output to Chart Navigator for Chart Review / Mail Merge': 'navigator' } },
    { kind: 'section', label: 'Automatically Stop Printed Recalls:' },
    { kind: 'check', id: 'autoStop', text: 'Yes, automatically stop printed Recalls', disabled: true, hint: '(Do not select: CIH reporting standard)' },
  ],
  output: { title: 'RECALL LIST AS OF 2026.08.11', cols: [8, 22, 12, 8, 8, 14, 14, 14], head: ['CHART','PATIENT','DUE','CODE','STATUS','PROVIDER','SERVICE EPISODE','CONNECTION'], rows, chartCol: 0 },
}
