import { pbSlug } from '../pb/instrumentation'
import { createStore } from './sessionStore'
import { taskScreens } from './tasks'
const fixtureSubjects = new Set(taskScreens.flatMap(screen => screen.rows.map(row => String(row.task ?? row.subject ?? ''))))
const structuralKeys = new WeakMap<object, string>()
let structuralSerial = 0
export function cihTaskRowKey(row: Record<string, unknown>): string {
  if (row.cihKey) return String(row.cihKey)
  const subject = String(row.task ?? row.subject ?? '')
  // Keep established anchors for fixed fictional fixtures; user-entered subjects never become IDs.
  if (fixtureSubjects.has(subject)) return `task-${pbSlug(subject.slice(0, 24))}`
  let key = structuralKeys.get(row)
  if (!key) { key = `workspace-record-${++structuralSerial}`; structuralKeys.set(row, key) }
  return key
}
export function cihTaskMarks(node:string,row:Record<string,unknown>) {const key=cihTaskRowKey(row);return cihWorkspaceSession.get().taskMarks[key.startsWith('ccm-source-')?'ccm-source':key.startsWith('census-student-task-')?'census-student':node]?.[key]??{}}
export type CihTaskMark = { ack?: boolean; comp?: boolean }
type CihWorkspaceState = { taskMarks: Record<string,Record<string,CihTaskMark>>; taskSaves:number; baskets:Record<string,string[]> }
export const cihWorkspaceSession = createStore<CihWorkspaceState>(()=>({taskMarks:{},taskSaves:0,baskets:{}}))
export const useCihWorkspaceSession = ()=>cihWorkspaceSession.use()
const mergeTaskMarks=(previous:Record<string,CihTaskMark>,patches:Record<string,CihTaskMark>)=>({...previous,...Object.fromEntries(Object.entries(patches).map(([key,patch])=>[key,{...previous[key],...patch}]))})
export function saveCihTaskMarks(node:string,marks:Record<string,CihTaskMark>) {
  if(!Object.keys(marks).length)return
  cihWorkspaceSession.set(s=>{
    const taskMarks={...s.taskMarks,[node]:mergeTaskMarks(s.taskMarks[node]??{},marks)}
    for(const [prefix,namespace] of [['ccm-source-','ccm-source'],['census-student-task-','census-student']]){
      const patches=Object.fromEntries(Object.entries(marks).filter(([key])=>key.startsWith(prefix)))
      if(Object.keys(patches).length)taskMarks[namespace]=mergeTaskMarks(s.taskMarks[namespace]??{},patches)
    }
    return {...s,taskSaves:s.taskSaves+1,taskMarks}
  })
}
export function cihBasketMarks(key:string,state=cihWorkspaceSession.get()) {
  const [node,people='']=key.split('|');
  return state.baskets[key] ?? [...new Set(people.split('~').flatMap(person=>state.baskets[`${node}|${person}`]??[]))]
}
export function saveCihBasketMarks(key:string,marks:Set<string>) {
  cihWorkspaceSession.set(s=>{const [node,people='']=key.split('|'); const previous=cihBasketMarks(key,s); const removed=previous.filter(k=>!marks.has(k));const baskets={...s.baskets,[key]:[...marks]};
    for(const person of people.split('~'))baskets[`${node}|${person}`]=[...new Set([...(s.baskets[`${node}|${person}`]??[]).filter(k=>!removed.includes(k)),...marks])];
    return {...s,baskets}
  })
}
