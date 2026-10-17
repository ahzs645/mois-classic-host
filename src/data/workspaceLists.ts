import {imaging262WorkspaceRows} from './cih-imaging262-source'
import {leadershipBacklogTaskRows} from './cih-leadership-backlog-source'
import {maternity257TaskRows} from './cih-maternity257-source'
import {sourceOrgTaskRows,sourceBehaviour} from './cih-source-behaviour'
import {archivedLabWorkspaceRows} from './cih-archived-labs'
import {cihCcmTaskRows} from './cih-ccm-source'
import {censusStudent,censusActorName} from './cih-documentation-census'
import {movedMeasureRows,movedMeasureRowKey} from './cih-moved-measures'
import { cihTaskMarks, cihTaskRowKey } from './cih-workspace-session'
import { basketFolders, rowOwners } from './basket'
import { CURRENT_USER, taskScreenByNode, type TaskRow } from './tasks'
import { basketKey, type WorkspaceState } from './workspaceStore'
import { workspaceExtras } from './workspaceExtras'

/* ============================================================================
   The Workspace's lists as the session has left them, and the counts every
   summary of them shows — the Workspace Summary's three panels and the
   status bar's Task Item / Msg Item cells — derived from the same rows, so
   the summary can never disagree with the folders it counts.
   ========================================================================= */

/** A list screen's rows: the training data plus what this session raised. */
export function taskListRows(node: string, ws: WorkspaceState): TaskRow[] {
  const leadership=leadershipBacklogTaskRows(node,ws);if(leadership!==null)return leadership
  const maternity=maternity257TaskRows(node,ws);if(maternity)return maternity
  const sourceRows=sourceOrgTaskRows(node,ws);if(sourceRows)return sourceRows
  const screen = taskScreenByNode(node)
  if (!screen) return []
  const ccm=cihCcmTaskRows(node,ws.tasks);if(ccm)return ccm
  const base = screen.rows.map((r) => (
    node === 'ws-msg-inbox' && ws.ackedMessages.includes(String(r.subject)) ? { ...r, ack: true } : r
  ))
  /* Break Glass alerts land in the note owner's inbox: shown while that
     owner's workspace is the one on screen (yours, a blend, or theirs) */
  const people = ws.blend === 'own' ? [CURRENT_USER.name] : ws.blend === 'blend-with-me' ? [CURRENT_USER.name, ...ws.sharedWith] : ws.sharedWith
  const alerts = (box: 'messages' | 'tasks') => workspaceExtras.get().alerts
    .filter((a) => a.box === box && people.includes(String(a.box === 'tasks' ? a.user : a.sentTo)))
    .map(row => { const { box: _box, ...r } = row; return { ...r, cihKey: cihTaskRowKey(row) } as TaskRow })
  const marks = (rows:TaskRow[]) => rows.map(row=>({...row,...cihTaskMarks(node,row)}))
  if (node === 'ws-msg-inbox') return marks([...alerts('messages'), ...ws.messages.filter(message => `${message.sentTo ?? ''};${message.copiedTo ?? ''}`.split(';').some(user => people.includes(user.trim()))), ...base])
  if (node === 'ws-task-inbox') return marks([...alerts('tasks'), ...ws.tasks.filter((t) => censusStudent()&&t.chart==='900158'?t.user===censusActorName():t.box === 'inbox'), ...base])
  if (node === 'ws-task-sent') return marks([...ws.tasks.filter((t) => censusStudent()&&t.chart==='900158'?t.createdBy===censusActorName():t.box === 'sent'), ...base])
  if (node === 'ws-msg-sent') return marks([...ws.messages.filter(message=>message.cihIncoming!==true), ...base])
  return base
}

/** Not yet acknowledged, or acknowledged and not yet completed. */
const outstanding = (r: TaskRow) => !(r.ack && r.comp)

/** The status bar's two counters (art. 3268648 / 303757: they flash pink
    while anything is unacknowledged or uncompleted). */
export function workspaceItemCounts(ws: WorkspaceState): { tasks: number; messages: number } {
  if(sourceBehaviour.get().kind==='orgrole')return{tasks:0,messages:0}
  return {
    /* the captures count what is not yet acknowledged: 1802744 c734bd09 reads Task Item 2 over two unacknowledged tasks, 303753 180bb8f4 Msg Item 1 over one */
    tasks: taskListRows('ws-task-inbox', ws).filter((r) => !r.ack).length,
    messages: taskListRows('ws-msg-inbox', ws).filter((r) => !r.ack).length,
  }
}

export type PriorityCounts = { vhigh: string; high: string; med: string; low: string }

function byPriority(rows: TaskRow[]): PriorityCounts {
  const n = (p: string) => rows.filter((r) => r.p === p).length
  const show = (v: number) => (v ? String(v) : '-')
  return { vhigh: show(n('V')), high: show(n('H')), med: show(n('M')), low: show(n('L')) }
}

/** Workspace Summary (art. 301166; 303599 image `74b97af2`). */
export function workspaceSummary(ws: WorkspaceState) {
  const basket = basketFolders.map((f) => {
    /* your own workspace's rows: another user's show only in a blend */
    const rows = [...imaging262WorkspaceRows(f.id),...archivedLabWorkspaceRows(f.id),...movedMeasureRows(f.id),...f.rows].filter((r) => rowOwners(r).includes(CURRENT_USER.name) && !ws.reassigned.includes(movedMeasureRowKey(f.id,r)))
    const reviews = rows.filter((r) => r.t === 'R').length
      + f.rows.filter((r) => r.t !== 'R' && ws.reviews.includes(basketKey(f.id, String(r.patient)))).length
    const acks = rows.filter((r) => r.t !== 'R').length
    /* the summary names the folder in the plural where the tree does not */
    const item = f.id === 'ws-progress' ? 'Progress Notes' : f.label
    return { item, ack: acks ? String(acks) : '-', review: reviews ? String(reviews) : '-', acks, reviews }
  })
  const total = (k: 'acks' | 'reviews') => basket.reduce((sum, b) => sum + b[k], 0)
  const tasks = taskListRows('ws-task-inbox', ws).filter(outstanding)
  const messages = taskListRows('ws-msg-inbox', ws)
  return {
    basket: [
      ...basket.map(({ item, ack, review }) => ({ item, ack, review })),
      { item: '', ack: String(total('acks') || '-'), review: String(total('reviews') || '-') },
    ],
    tasks: [{ list: `${CURRENT_USER.name} (USER)`, ...byPriority(tasks) }],
    /* acknowledged but not completed, and not yet acknowledged */
    incomplete: [{ who: CURRENT_USER.name, ...byPriority(messages.filter((r) => r.ack && !r.comp)) }],
    fresh: [{ who: CURRENT_USER.name, ...byPriority(messages.filter((r) => !r.ack)) }],
  }
}
