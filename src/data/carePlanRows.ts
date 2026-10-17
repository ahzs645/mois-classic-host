import {harbourLtmCarePlanMedications} from './cih-harbour-ltm-careplan'
import {rxLtm263CarePlanMedications} from './cih-rx-ltm263-source'
import {clericalCareTeamRows} from './cih-clerical-careteam-source'
import {scp2017Reports} from './cih-scp2017-records'
import {cihRows} from '../screens/cih-demographics-session'
import {isScp2017} from './cih-scp2017-contract'
import {scp2017Medications} from './cih-scp2017-state'
import {censusInitialEncounterSession} from './cih-census-encounters'
/* ============================================================================
   The Care Plan summary's rows, gathered from the chart.

   Art. 303472: "a consolidated view of records in the Care Plan folders,
   Health Issues folders, Long Term Medications and any information that has
   been 'tagged' to the Care Plan. All items marked as Sensitive are
   excluded." By default the summary includes Preferences, Goals, Planned
   Actions, Barriers to Care, Patient Resources, all three Health Issues
   subfolders and Long Term Medications. Its captures also band REACTION RISKS
   (`7abec7c5…`, `3d93f580…`), so allergies are gathered too.

   The Detail column per folder is the article's table: Preferences show the
   setting / reason code, Goals their phase, Planned Actions and Needs their
   participants, Conditions `Certainty: … - Severity: …`, medications their
   dose and frequency. A condition's comment prints on the lines under it.

   Section names and order are 2070139 `3d93f580…` (v02.22): ASSOCIATED PARTY,
   ADVANCE DIRECTIVE, PREFERENCES, GOALS, ACTIONS, BARRIERS TO CARE,
   RESOURCES, HEALTH ISSUES, HEALTH RISKS, HEALTH NEEDS, LONG TERM
   MEDICATIONS, REACTION RISKS, MEASUREMENTS, CONSULTS, GENERAL.
   ========================================================================= */
import type { MoisChartExport, MoisRecord } from './charts'
import type { CarePlanTag } from './chartSession'
import { MOIS_TODAY, toDots } from './clock'
import { goalFieldsOf, goalRecords, type GoalFields } from './goalRecords'
import { carePlanRecords, mergedFolderRecords } from './carePlanRecords'
import { cihHealthIssueRecords } from './cih-health-issues'

export const CARE_PLAN_SECTIONS = [
  'ASSOCIATED PARTY', 'ADVANCE DIRECTIVE', 'PREFERENCES', 'GOALS', 'ACTIONS',
  'BARRIERS TO CARE', 'RESOURCES', 'HEALTH ISSUES', 'HEALTH RISKS', 'HEALTH NEEDS',
  'LONG TERM MEDICATIONS', 'REACTION RISKS', 'MEASUREMENTS', 'CONSULTS', 'GENERAL',
] as const

/** the band colours 303472 `7abec7c5…` shows: green preferences, pale blue
    health issues, yellow reaction risks; every other band is the pale blue */
export const CARE_PLAN_ACCENT: Record<string, string> = {
  PREFERENCES: '#7ee03a',
  'REACTION RISKS': '#f6f36a',
}
export const CARE_PLAN_DEFAULT_ACCENT = '#d3e1fb'

export type CarePlanRow = {
  sourceRecordId?: string
  sourceNode?: string
  sourceChart?: string
  section: string
  date: string
  description: string
  detail: string
  /** the indented comment lines under a row */
  comment: string
  link: string
}

const d = toDots
const visible = (r: MoisRecord) => r.str_sensitive !== 'Y'
const newest = (field: string) => (a: MoisRecord, b: MoisRecord) => String(b[field] ?? '').localeCompare(String(a[field] ?? ''))
const LINK = '↪'

function from(data: MoisChartExport | null, group: keyof MoisChartExport, field: string): MoisRecord[] {
  return [...((data?.[group] as MoisRecord[] | undefined) ?? [])].filter(visible).sort(newest(field))
}

export function mostRecentGoalMeasure(goal: Pick<GoalFields, 'quantitative' | 'subject' | 'concept' | 'identifiedBy'>, measurements: Record<string, string>[]) {
  if (!goal.quantitative || goal.subject !== 'MEASURE' || !goal.concept) return undefined
  const normalized = measurements.map(row => ({ code: row.code ?? row.str_code ?? '', test: row.test ?? row.str_description ?? '',
    collected: (row.collected ?? row.dtm_collect_date ?? '').slice(0, 10).replace(/[/-]/g, '.'), value: row.value ?? row.str_value ?? '', units: row.units ?? row.str_units ?? '' }))
  return normalized.filter(row => row.value.trim() && (goal.identifiedBy === 'Code' ? row.code === goal.concept : row.test.toUpperCase() === goal.concept.toUpperCase()))
    .sort((a, b) => b.collected.localeCompare(a.collected))[0]
}

export function carePlanRows(data: MoisChartExport | null, tags: CarePlanTag[] = [], chart?: string, localMeasures: Record<string, string>[] = []): CarePlanRow[] {
  const rows: CarePlanRow[] = chart?clericalCareTeamRows(chart):[]
  const push = (section: string, date: string, description: string, detail = '', comment = '', source: Pick<CarePlanRow,'sourceRecordId'|'sourceNode'|'sourceChart'> = {}) =>
    rows.push({ section, date, description, detail, comment, link: LINK, ...source })

  const folders = chart ? carePlanRecords(chart) : null
  const folderRows = (folder: Parameters<typeof mergedFolderRecords>[1], group: keyof MoisChartExport) => folders
    ? mergedFolderRecords(folders, folder, ((data?.[group] as MoisRecord[] | undefined) ?? [])).filter(visible).sort(newest('dtm_start'))
    : from(data, group, 'dtm_start')
  folderRows('prefs', 'chart_preference').forEach((r) =>
    push('PREFERENCES', d(r.dtm_start), r.str_preference ?? r.str_description ?? '', r.str_instruction_code ?? '', r.str_instruction ?? '', {sourceRecordId:r.id_chart_preference,sourceNode:'prefs',sourceChart:chart}))
  if (chart) {
    const store = goalRecords(chart)
    const goals = [...store.goals, ...((data?.goal ?? []) as MoisRecord[])
      .filter(record => !store.deletedGoals.includes(record.id_goal ?? ''))
      .map(record => ({ ...goalFieldsOf(record), ...store.edits[record.id_goal ?? ''], id:record.id_goal }))]
    goals.filter(goal => !goal.sensitive && (!goal.end || d(goal.end) > MOIS_TODAY))
      .forEach(goal => {
        const latest = mostRecentGoalMeasure(goal, [...localMeasures, ...((data?.measure ?? []) as Record<string, string>[])])
        push('GOALS', goal.start, goal.goal, latest ? `${goal.phase} · Most recent: ${latest.value}${latest.units ? ` ${latest.units}` : ''} (${latest.collected})` : goal.phase, goal.detail, {sourceRecordId:goal.id,sourceNode:'goals',sourceChart:chart})
      })
  } else from(data, 'goal', 'dtm_start').forEach((record) => push('GOALS', d(record.dtm_start), record.str_goal ?? '', record.str_phase ?? ''))
  folderRows('actions', 'action').filter(record => record.str_completed !== 'Y' && (!record.dtm_end || d(record.dtm_end) > MOIS_TODAY)).forEach((r) =>
    push('ACTIONS', d(r.dtm_start), r.str_action ?? r.str_description ?? '', r.str_participants ?? '', r.str_comment ?? '', {sourceRecordId:r.id_action,sourceNode:'actions',sourceChart:chart}))
  folderRows('barriers', 'chart_barrier').forEach(record => push('BARRIERS TO CARE', d(record.dtm_start), record.str_barrier ?? '', '', record.str_note ?? ''))
  folderRows('resources', 'chart_resource').forEach(record => push('RESOURCES', d(record.dtm_start), record.str_resource ?? '', '', record.str_note ?? ''))
  const healthRows = chart ? cihHealthIssueRecords(data, chart).filter(visible).sort(newest('dtm_start')) : from(data, 'health_issue', 'dtm_start')
  healthRows.filter(record => !record.dtm_resolve && (!record.dtm_end || d(record.dtm_end) > MOIS_TODAY)).forEach((r) => {
    const certainty = r.str_certainity || (chart&&isScp2017(chart)?r.str_certainty:'')
    const detail = [certainty && `Certainty: ${certainty}`, r.str_severity && `Severity: ${r.str_severity}`].filter(Boolean).join(' - ')
    push('HEALTH ISSUES', d(r.dtm_start), r.str_problem_name ?? '', detail, r.str_comment ?? r.str_note ?? '', {sourceRecordId:r.id_health_issue,sourceNode:'conditions',sourceChart:chart})
  })
  from(data, 'risk', 'dtm_start').forEach((r) =>
    push('HEALTH RISKS', d(r.dtm_start), r.str_description ?? '', ''))
  from(data, 'need', 'dtm_start').forEach((r) =>
    push('HEALTH NEEDS', d(r.dtm_start), r.str_description ?? r.str_need ?? '', r.str_participants ?? ''))
  if(chart&&isScp2017(chart)){
    cihRows(chart,'connection',[],true).filter(row=>row.str_connection_type==='PRIMARY'&&row.str_member_care_team==='Y'&&!row.dtm_end).forEach(row=>rows.push({section:'CARE TEAM MEMBERS - CONNECTIONS',date:row.dtm_start??'',description:'Primary Provider',detail:row.str_provider??'',comment:'',link:LINK,sourceRecordId:row.id_connection,sourceNode:'demographic',sourceChart:chart}))
    for(const node of ['procedures','interventions'])for(const record of scp2017Reports(chart,node).filter(visible))rows.push({section:node==='procedures'?'PROCEDURES':'INTERVENTIONS',date:record.dtm_finish_date??record.dtm_date??'',description:record.str_description??'',detail:record.str_performed_by??'',comment:record.str_report??record.str_comment??'',link:LINK,sourceRecordId:record.id_order??record.id_intervention,sourceNode:node,sourceChart:chart})
    scp2017Medications(chart).filter(row=>!row.end||d(row.end)>MOIS_TODAY).forEach(row=>rows.push({section:'LONG TERM MEDICATIONS',date:row.order,description:row.med,detail:row.dose,comment:row.office,link:LINK,sourceRecordId:row.id,sourceNode:'ltm',sourceChart:chart}))
    const measures=[...localMeasures,...(censusInitialEncounterSession(chart)?.measureRows??[])],seen=new Set<string>()
    for(const row of measures){const key=row.id??[row.code,row.collected,row.encounter].join(':');if(seen.has(key)||row.chart!==chart||!row.value?.trim())continue;seen.add(key);rows.push({section:'MEASUREMENTS',date:row.collected??'',description:row.test??'',detail:[row.value,row.units].filter(Boolean).join(' '),comment:'',link:LINK,sourceRecordId:row.id,sourceNode:'measures',sourceChart:chart})}
  }
  if(chart)rxLtm263CarePlanMedications(chart).forEach(row=>rows.push({section:'LONG TERM MEDICATIONS',date:row.order,description:row.med,detail:row.dose,comment:row.office,link:LINK,sourceRecordId:row.id,sourceNode:'ltm',sourceChart:chart}))
  if(chart)harbourLtmCarePlanMedications(chart).forEach(row=>rows.push({section:'LONG TERM MEDICATIONS',date:row.order,description:row.med,detail:row.dose,comment:row.office,link:LINK,sourceRecordId:row.id,sourceNode:'ltm',sourceChart:chart}))
  from(data, 'allergy', 'dtm_start').forEach((r) =>
    push('REACTION RISKS', d(r.dtm_start), r.str_substance ?? '', r.str_reactions ?? r.str_reaction ?? ''))
  for (const t of tags) push(t.section || 'GENERAL', t.date, t.description, t.detail)

  const order = (s: string) => {
    const i = (CARE_PLAN_SECTIONS as readonly string[]).indexOf(s)
    return i < 0 ? CARE_PLAN_SECTIONS.length : i
  }
  return rows.map((r, i) => [r, i] as const)
    .sort(([a, i], [b, j]) => order(a.section) - order(b.section) || i - j)
    .map(([r]) => r)
}

/** The fixed-pitch text a snapshot freezes: 1673065 `ede59df4…`. */
export function carePlanSnapshotText(
  rows: CarePlanRow[],
  patient: { first: string; last: string; age: string; sex: string; bchn?: string; insurance?: string },
  date: string,
  letterhead: string[],
): string {
  const rule = '-'.repeat(79)
  const out = [
    `CARE PLAN AS OF ${date.replace(/\./g, '-')} FOR:`,
    `${patient.first} ${patient.last}`.toUpperCase(),
    `${patient.age.toUpperCase()}     ${patient.sex}`,
    `PHN: ${patient.bchn || patient.insurance || ''}`,
    '',
    rule,
    ...letterhead,
    rule,
  ]
  const sections = [...new Set(rows.map((r) => r.section))]
  for (const s of sections) {
    out.push(s)
    for (const r of rows.filter((x) => x.section === s)) {
      out.push(`${r.date.replace(/\./g, '-').padEnd(11)}${r.description.padEnd(41)}${r.detail}`.trimEnd())
      if (r.comment) out.push('           Comments:', `           ${r.comment}`)
    }
    out.push('', rule)
  }
  return out.join('\n')
}

/** Resolve a real current-plan source record, never a caption or snapshot line.
 * A stale, sensitive, ended, deleted or foreign-chart row cannot navigate. */
export function carePlanRecordTarget(data:MoisChartExport|null,chart:string,row:CarePlanRow):{node:'goals'|'actions'|'conditions'|'prefs';id:string}|null{
 if(row.sourceChart!==chart||!row.sourceRecordId||!['goals','actions','conditions','prefs'].includes(row.sourceNode??''))return null;
 const exported=data&&String(data.chart.chart_no??data.chart.id_chart??'')===chart?data:null,id=row.sourceRecordId,node=row.sourceNode;
 if(node==='prefs'){const record=mergedFolderRecords(carePlanRecords(chart),'prefs',exported?.chart_preference??[]).find(record=>record.id_chart_preference===id&&(!record.id_chart||record.id_chart===chart));return record&&visible(record)&&(!record.dtm_end||d(record.dtm_end)>MOIS_TODAY)?{node:'prefs',id}:null}
 if(node==='goals'){const state=goalRecords(chart),local=state.goals.find(goal=>goal.id===id),record=local??(exported?.goal??[]).filter(record=>record.id_goal===id&&!state.deletedGoals.includes(id)).map(record=>({...goalFieldsOf(record),...state.edits[id]}))[0];return record&&!record.sensitive&&(!record.end||d(record.end)>MOIS_TODAY)?{node,id}:null}
 if(node==='actions'){const record=mergedFolderRecords(carePlanRecords(chart),'actions',exported?.action??[]).find(record=>record.id_action===id);return record&&visible(record)&&record.str_completed!=='Y'&&(!record.dtm_end||d(record.dtm_end)>MOIS_TODAY)?{node,id}:null}
 const record=cihHealthIssueRecords(exported,chart).find(record=>record.id_health_issue===id&&(!record.id_chart||record.id_chart===chart));return record&&visible(record)&&!record.dtm_resolve&&(!record.dtm_end||d(record.dtm_end)>MOIS_TODAY)?{node:'conditions',id}:null;
}
