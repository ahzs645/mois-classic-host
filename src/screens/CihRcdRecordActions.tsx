import { useState,type MouseEvent } from 'react'
import type { MoisRecord } from '../data/charts'
import { usePatient } from '../data/patient-context'
import { useOpenWindow } from './areaWindowRegistry'
import { RowContextMenu,contextPoint,type ContextMenuAt } from './RowContextMenu'
/** Source286918169: create the local clerical task from the selected saved Condition. */
export function useCihRcdRecordActions(record:MoisRecord|undefined,active:boolean){
 const patient=usePatient(),open=useOpenWindow(),[at,setAt]=useState<ContextMenuAt>(null)
 return {onContextMenu:(event:MouseEvent<HTMLElement>)=>{if(active&&record?.id_health_issue)setAt(contextPoint(event))},menu:active?<RowContextMenu at={at} onClose={()=>setAt(null)} reportDialog="record-option-list" items={[{label:'Create Task',disabled:!record?.id_health_issue,onSelect:()=>open('create-task',{chart:patient.chart,patient:`${patient.last}, ${patient.first}`,linkedTo:`Condition - record id: ${record?.id_health_issue}`})}]}/>:null}
}
