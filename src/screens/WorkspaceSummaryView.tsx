import {summaryRefreshSource,refreshSourceSummary,summaryRefreshSnapshot} from '../data/cih-summary-refresh-source'
import {useScreenReport} from '../host/screen-state'
import { useEffect } from 'react'
import { PBBand, PBCommandRow, PBDataWindow } from '../pb'
import { workspaceExtras } from '../data/workspaceExtras'
import { expiredDefaults } from './WorkspaceBlendWindows'
import { workspaceSummary } from '../data/workspaceLists'
import { useWorkspaceStore } from '../data/workspaceStore'
import { useOpenWindow } from './areaWindowRegistry'
import { WorkspaceBanner } from './WorkspaceBanner'

/* ============================================================================
   Workspace Summary — what the Workspace module opens on.

   Transcribed from `workspace_summary.PNG` and the manual's 303599 image
   `74b97af2` / 301166 image `e3ec97d1`: a Refresh / Change W/S command row,
   then three banded panels. The manual's "Workspace Summary" article
   describes them: the Basket Summary counts what is waiting in each of the
   eight basket folders, split into acknowledgements (To Acknowledge) and
   reviews (To Review) — the A and R of the folders' T column; the Task List
   and Message Board summaries count by priority. A folder with nothing
   waiting still shows, with a dash.

   The counts are derived from the folders themselves (data/workspaceLists),
   so following a number into its folder finds that many rows.

   Opening the Workspace with a saved default blend that names a user whose
   sharing rule has since expired raises Default Blending Changed first
   (1802767 `47ccdc42…`; WorkspaceBlendWindows.tsx).
   ========================================================================= */

const PRIORITY = [
  { key: 'vhigh', header: 'V. High', width: 62, align: 'center' as const },
  { key: 'high', header: 'High', width: 54, align: 'center' as const },
  { key: 'med', header: 'Med.', width: 54, align: 'center' as const },
  { key: 'low', header: 'Low', width: 54, align: 'center' as const },
]

export function WorkspaceSummaryView() {
  const ws = useWorkspaceStore()
  const openWindow = useOpenWindow()
  const sourceRefresh=summaryRefreshSource.use()
  const liveSummary = workspaceSummary(ws)
  const summary = sourceRefresh.enabled ? {...liveSummary,basket:liveSummary.basket.map(row=>({...row,ack:row.item==='Progress Notes'||!row.item?String(sourceRefresh.cached||'-'):'-',review:'-'}))} : liveSummary
  useScreenReport(summaryRefreshSnapshot())
  useEffect(() => {
    const gone = expiredDefaults(workspaceExtras.get().defaultBlend)
    if (gone.length) openWindow('default-blending-changed', { users: gone })
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])
  return (
    <>
      <WorkspaceBanner title="Workspace Summary" />
      <PBCommandRow commands={[
        { label: 'Refresh', onClick: refreshSourceSummary },
        { label: 'Change W/S', onClick: () => { openWindow('change-workspace') } },
      ]} />
      <div style={{ flex: '1 1 auto', minHeight: 0, display: 'flex', flexDirection: 'column', padding: 3, gap: 6 }}>
        <div style={{ display: 'flex', flexDirection: 'column', flex: '0 0 auto' }} data-tutorial-id="host.mois.field.basket-summary">
          <PBBand>Basket Summary</PBBand>
          {/* nine rows — eight folders and the total — at the grid's pitch */}
          <div style={{ display: 'flex', height: 222 }}>
            <PBDataWindow
              rows={summary.basket}
              gutter={false}
              current={-1}
              rowTutorialId={(r) => (r.item ? `host.mois.row.summary-${r.item.toLowerCase().replace(/[^a-z0-9]+/g, '-')}` : 'host.mois.row.summary-total')}
              columns={[
                { key: 'item', header: 'Item', width: 240 },
                { key: 'ack', header: 'To Acknowledge', width: 150, align: 'right', render: (r) => (r.item ? r.ack : <b>{r.ack}</b>) },
                { key: 'review', header: 'To Review', width: 150, align: 'right' },
                { key: 'pad', header: '' },
              ]}
            />
          </div>
        </div>
        <div style={{ display: 'flex', flex: '1 1 auto', minHeight: 0, gap: 6 }}>
          <div style={{ display: 'flex', flexDirection: 'column', flex: '1 1 0', minWidth: 0 }} data-tutorial-id="host.mois.field.task-summary">
            <PBBand>Task List Summary</PBBand>
            <div style={{ display: 'flex', flex: '1 1 auto', minHeight: 0 }}>
              <PBDataWindow
                rows={summary.tasks}
                gutter={false}
                current={-1}
                columns={[{ key: 'list', header: 'Task List', width: 168 }, ...PRIORITY]}
              />
            </div>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', flex: '1 1 0', minWidth: 0 }} data-tutorial-id="host.mois.field.message-summary">
            <PBBand>Message Board Summary</PBBand>
            <div style={{ display: 'flex', flex: '1 1 auto', minHeight: 0, flexDirection: 'column' }}>
              <PBDataWindow
                rows={summary.incomplete}
                gutter={false}
                current={-1}
                columns={[{ key: 'who', header: 'Incomplete Messages', width: 168 }, ...PRIORITY]}
              />
              <PBDataWindow
                rows={summary.fresh}
                gutter={false}
                current={-1}
                columns={[{ key: 'who', header: 'New Messages', width: 168 }, ...PRIORITY]}
              />
            </div>
          </div>
        </div>
      </div>
    </>
  )
}

/** The independently cached Summary is distinct from the live Basket list. */
export function SourceRefreshBasketView(){
  summaryRefreshSource.use()
  const state=summaryRefreshSnapshot()
  useScreenReport(state)
  return <><WorkspaceBanner title="Basket"/><PBDataWindow gutter={false} current={-1} rows={[{folder:'Progress Notes',count:String(state.summaryRefreshLiveCount??0)}]} rowTutorialId={()=>'host.mois.row.source-refresh-progress-count'} columns={[{key:'folder',header:'Basket Folder',width:240},{key:'count',header:'Records',width:120,align:'right'}]}/></>
}
