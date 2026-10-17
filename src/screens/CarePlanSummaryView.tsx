import {care52,care52NavigationOutcomes,care52ConditionSummaryOutcomes,care52JumpCommand,noteCare52Jump} from '../data/cih-careplan52-source'
import {harbourRefill,isHarbourRefill} from '../data/cih-harbour-refill-source'
import {harbourLtmCarePlanSnapshot} from '../data/cih-harbour-ltm-careplan'
import {rxLtm263,isRxLtm263,rxLtm263CarePlanOutcomes} from '../data/cih-rx-ltm263-source'
import {clericalCareTeamSummarySnapshot} from '../data/cih-clerical-careteam-source'
import {cihRows,useCihRows} from './cih-demographics-session'
import type {MoisRecord as CarePlanConnectionRecord} from '../data/charts'
const EMPTY_CARE_CONNECTIONS:CarePlanConnectionRecord[]=[]
import {isScp2017} from '../data/cih-scp2017-contract'
import {scp2017State,scp2017Outcomes} from '../data/cih-scp2017-state'
import './CihPhaseIICarePlanTearOff'
import {phaseIISummarySurfaces,openPhaseIITearOff,openCurrentCarePlanTearOff,phaseIITearOffOutcomes} from '../data/cih-phaseii-summary-surfaces'
import {openFrameNode} from '../host/frame-nav'
import {PHASEII_FACILITY_ID,phaseIIFacilityTagState,phaseIIFacilityTagIndex,phaseIIFacilityTagOutcomes,followPhaseIIFacilityTag} from '../data/cih-phaseii-facility-tag'
import {isPhaseIICompositions} from '../data/cih-phaseii-compositions'
import {phaseIIClipboard,phaseIICopyOutcomes} from '../data/cih-phaseii-clipboard'
import {phaseIICarePlanOutcomes} from '../data/cih-phaseii-compositions'
import {cihCareSourceSnapshot} from '../data/cih-additional-source-followups';
import { useMemo, useState } from 'react'
import { usePBInstrumentation } from '../pb/instrumentation'
import { PBCommandRow, PBDataWindow, PBTabs, PBViewHeader } from '../pb'
import { useChartExport } from '../data/chart-records'
import { CARE_PLAN_ACCENT, CARE_PLAN_DEFAULT_ACCENT,carePlanRecordTarget,type CarePlanRow } from '../data/carePlanRows'
import { carePlanSummaryRows, carePlanSummarySections, useSummarySettings } from '../data/summarySettings'
import { deleteCarePlanSnapshot, useChartSession } from '../data/chartSession'
import { ChartHeaderIdentity, usePatient } from '../data/patient-context'
import type { ChartScreen } from '../data/chartScreens'
import { useScreenReport } from '../host/screen-state'
import { useOpenWindow } from './areaWindowRegistry'
import { useGoalRecords } from '../data/goalRecords'
import { useCarePlanRecords } from '../data/carePlanRecords'
import { ChartIdentityStrip } from './patientKit'
import { useEncounterSession } from '../host/encounterArea'
import { useCihHealthIssueState } from '../data/cih-health-issues'

/* ============================================================================
   The Care Plan summary (art. 303472).

   Current Care Plan is the consolidated view MOIS gathers from the chart —
   preferences, goals, planned actions, the three Health Issues folders, long
   term medications, reaction risks and anything tagged to the plan, all
   sensitive records excluded — banded by section with a `[n]` count
   (`7abec7c5…`, `3d93f580…`). Rows come from the open chart's export via
   data/carePlanRows.ts, not from the frame's generic row map.

   Care Plan Snapshot is `ede59df4…`: an upper Date / Created By / Note grid
   and, under it, the fixed-pitch text of the plan as it stood — "CARE PLAN AS
   OF … FOR:". Delete Snapshot is enabled once a snapshot row is selected.

   Create Snapshot, Distribute... and the blue Print link each start with the
   Report Letterhead window (screens/CarePlanWindows.tsx).

   Sections and their order, and the relative (rule-based) elements, are the
   chart's Summary Settings (art. 303514, data/summarySettings.ts): a rule's
   records are pulled from the chart as the summary draws, and a rule with no
   record prints its name in red (Record is Required) or grey.
   ========================================================================= */
export function CarePlanSummaryView({ screen }: { screen: ChartScreen }) {
  const rx263=rxLtm263.use(),harbourLtm=harbourRefill.use()
  const scp=scp2017State.use()
  phaseIISummarySurfaces.use()
  phaseIIClipboard.use()
  phaseIIFacilityTagState.use()
  const instrumentation = usePBInstrumentation()
  const patient = usePatient()
  care52.use()
  const data = useChartExport()
  useCihRows(patient.chart,'connection',EMPTY_CARE_CONNECTIONS)
  const sourceConnectionRecords=cihRows(patient.chart,'connection',EMPTY_CARE_CONNECTIONS,true)
  const session = useChartSession(patient.chart)
  const { session: encounterSession } = useEncounterSession()
  const health = useCihHealthIssueState()
  const openWindow = useOpenWindow()
  const [tab, setTab] = useState('Current Care Plan')
  const settings = useSummarySettings(patient.chart)
  const goals = useGoalRecords(patient.chart)
  const folders = useCarePlanRecords(patient.chart)
  const [refresh, setRefresh] = useState(0)
  const rows = useMemo(() => carePlanSummaryRows(data, patient.chart, session.tags, encounterSession.measureRows), [data, patient.chart, session.tags, settings, goals.goals, goals.edits, goals.deletedGoals, folders, refresh, encounterSession.measureRows, health, scp, sourceConnectionRecords, rx263, harbourLtm])
  const groups = useMemo(() => carePlanSummarySections(patient.chart, session.tags, rows), [patient.chart, session.tags, rows])
  const [collapsed, setCollapsed] = useState<Set<string>>(() => new Set())
  const [snap, setSnap] = useState(0)
  const snapshots = session.snapshots
  const current = snapshots[snap]
  /* whether this chart has a snapshot / a tagged record at all: a lesson
     grades "you saved one", which a replay in the same frame must not break */
  useScreenReport({...care52NavigationOutcomes(patient.chart),...care52ConditionSummaryOutcomes(patient.chart,rows),...harbourLtmCarePlanSnapshot(patient.chart,rows),...rxLtm263CarePlanOutcomes(patient.chart,rows),...clericalCareTeamSummarySnapshot(patient.chart,rows),...scp2017Outcomes(patient.chart,rows),...phaseIITearOffOutcomes(patient.chart,rows),...phaseIIFacilityTagOutcomes(patient.chart),...cihCareSourceSnapshot(patient.chart),...phaseIICarePlanOutcomes(patient.chart),...phaseIICopyOutcomes(patient.chart), carePlanRows: rows.length, carePlanSnapshots: snapshots.length > 0, carePlanTags: session.tags.length > 0,
    carePlanSnapshotCount: snapshots.length, carePlanSnapshotNotePresent: !!current?.note.trim(),
    carePlanSnapshotAuthorPresent: !!current?.createdBy.trim(),
    carePlanSnapshotContainsLocalGoal: !!goals.goals[0]?.goal && !!current?.text.includes(goals.goals[0].goal),
  })

  const recordLink=(row:CarePlanRow)=>{const target=carePlanRecordTarget(data,patient.chart,row);if(!target)return <span style={{color:'#1f5fbf',fontWeight:700}}>{'↪'}</span>;const command=target.node==='prefs'?'care-plan-open-prefs-'+target.id:care52JumpCommand(patient.chart,{node:target.node,id:target.id});return <button className="pb-link" title="Navigate to record" data-tutorial-id={'host.mois.command.'+command} onClick={()=>{const live=carePlanRecordTarget(data,patient.chart,row);if(!live)return;if(live.node!=='prefs')noteCare52Jump(patient.chart,{node:live.node,id:live.id});instrumentation?.report('command',{command});openFrameNode(live.node,live.id)}}>{'↪'}</button>}
  const onSnapshotTab = tab === 'Care Plan Snapshot'
  const commands = screen.commands.map((label) => label ? ({
    label,
    disabled: label === 'Delete Snapshot' ? !(onSnapshotTab && current) : screen.disabled?.includes(label),
    onClick: label === 'Create Snapshot' ? () => openWindow('report-letterhead', { purpose: 'snapshot' })
      : label === 'Distribute...' ? () => openWindow('report-letterhead', { purpose: 'distribute' })
      : label === 'Delete Snapshot' ? () => { deleteCarePlanSnapshot(patient.chart, snap); setSnap(0) }
      : label === 'Tear Off' ? () => {if((isPhaseIICompositions(patient.chart)?openPhaseIITearOff:openCurrentCarePlanTearOff)(patient,rows))openWindow('phaseii-careplan-tear-off')}
      : label === 'Refresh' ? () => { setCollapsed(new Set()); setRefresh(value => value + 1) }
      : undefined,
  }) : null)

  return <>
    <PBViewHeader title="Care Plan" right={<ChartHeaderIdentity />} />
    <PBCommandRow commands={commands} />
    <ChartIdentityStrip />
    <div style={{ flex: 1, minHeight: 0, display: 'flex', padding: '3px' }}>
      <PBTabs tabs={['Current Care Plan', 'Care Plan Snapshot']} active={tab} onChange={setTab} compact face>
        {!onSnapshotTab ? <div className="pb-care-summary">
          <div className="pb-row" style={{ padding: '3px 6px', gap: 22, flex: 'none' }}>
            <button className="pb-link" data-tutorial-id="host.mois.command.expand-all" onClick={() => { setCollapsed(new Set()); instrumentation?.report('command', { command: 'expand-all' }) }}>Expand All</button>
            <button className="pb-link" data-tutorial-id="host.mois.command.collapse-all" onClick={() => { setCollapsed(new Set(groups)); instrumentation?.report('command', { command: 'collapse-all' }) }}>Collapse All</button>
            <span className="pb-row__spacer" />
            <button className="pb-link" data-tutorial-id="host.mois.command.copy-to-clipboard" onClick={isPhaseIICompositions(patient.chart)||isScp2017(patient.chart)?()=>{openWindow('report-letterhead',{purpose:'copy'});instrumentation?.report('command',{command:'copy-to-clipboard'})}:undefined}>Copy to Clipboard</button>
            <button
              className="pb-link"
              data-tutorial-id="host.mois.command.print-care-plan"
              onClick={() => { openWindow('report-letterhead', { purpose: 'print' }); instrumentation?.report('command', { command: 'print-care-plan' }) }}
            >
              Print
            </button>
          </div>
          <PBDataWindow flush gutter={false} rules={false} head="grey" wrap
            columns={[
              { key: 'date', header: 'Date', width: 80 },
              {
                key: 'description', header: 'Description', width: 340,
                render: (r) => (
                  <span style={r.tone ? { color: r.tone === 'required' ? '#d00000' : '#8c8c8c' } : undefined}>
                    {r.description}
                    {r.comment && <span style={{ display: 'block', fontFamily: '"Lucida Console", monospace' }}>Comments:<br />{r.comment}</span>}
                  </span>
                ),
              },
              { key: 'detail', header: 'Detail' },
              { key: 'link', header: 'Hyperlink', width: 70, align: 'center', render: r => r.sourceRecordId===PHASEII_FACILITY_ID&&r.sourceNode==='admissions'&&r.sourceChart===patient.chart?<button className="pb-link" data-tutorial-id="host.mois.command.phaseii-facility-tag-link" onClick={()=>{const tag=session.tags[phaseIIFacilityTagIndex(patient.chart)];if(tag&&followPhaseIIFacilityTag(patient.chart,tag)){instrumentation?.report('command',{command:'phaseii-facility-tag-link'});openFrameNode('admissions',PHASEII_FACILITY_ID)}}}>{'↪'}</button>:recordLink(r) },
            ]}
            rows={rows} rowTutorialId={r=>isHarbourRefill(patient.chart)&&r.sourceNode==='ltm'&&r.sourceChart===patient.chart?'host.mois.row.harbour-ltm-careplan-'+r.sourceRecordId:isRxLtm263(patient.chart)&&r.sourceNode==='ltm'&&r.sourceChart===patient.chart?'host.mois.row.rx263-careplan-'+r.sourceRecordId:undefined}
            groups={groups} groupBy={(row) => row.section} groupLabel={(id, records) => `${id}  [${records.length}]`}
            groupTutorialId={(g) => `host.mois.group.care-plan-${g.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`}
            groupAccent={(g) => CARE_PLAN_ACCENT[g] ?? CARE_PLAN_DEFAULT_ACCENT} collapsed={collapsed} onCollapsedChange={setCollapsed}
            empty="No care plan records on file." />
        </div> : (
          <div style={{ display: 'flex', flexDirection: 'column', flex: '1 1 auto', minHeight: 0 }}>
            <div style={{ height: 200, flex: 'none', display: 'flex' }} data-tutorial-id="host.mois.group.care-plan-snapshots">
              <PBDataWindow
                columns={[
                  { key: 'date', header: 'Date', width: 90, align: 'center' },
                  { key: 'createdBy', header: 'Created By', width: 150 },
                  { key: 'note', header: 'Note', width: 490 },
                ]}
                rows={snapshots}
                current={snap}
                onCurrentChange={setSnap}
                rowTutorialId={(_, i) => `host.mois.row.care-plan-snapshot-${i}`}
                empty=" "
              />
            </div>
            <pre
              data-tutorial-id="host.mois.field.care-plan-snapshot-text"
              style={{
                flex: '1 1 auto', minHeight: 0, overflow: 'auto', margin: 0, padding: '4px 6px',
                borderTop: '1px solid #9a9a9a', background: 'var(--pb-face)',
                fontFamily: '"Lucida Console", "DejaVu Sans Mono", monospace', fontSize: 11,
                /* fixed-pitch columns: undo the kit text mode's wider word gaps */
                wordSpacing: 'normal', letterSpacing: 'normal',
              }}
            >
              {current?.text ?? ''}
            </pre>
          </div>
        )}
      </PBTabs>
    </div>
  </>
}
