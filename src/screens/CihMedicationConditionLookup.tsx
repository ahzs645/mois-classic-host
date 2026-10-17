import {useState} from 'react'
import type {MoisRecord} from '../data/charts'
import {PBButton,PBDataWindow} from '../pb'
import {ModalWindow} from './dialogKit'
/** Only the open chart's actual saved Conditions; not a fabricated diagnosis dictionary. */
export function CihMedicationConditionLookup({rows,onPick,onClose}:{rows:MoisRecord[];onPick:(id:string)=>boolean;onClose:()=>void}){
 const [current,setCurrent]=useState(-1)
 const picked=rows[current]?.id_health_issue
 return <ModalWindow id="medication-condition-indication" title="Indication" windowStyle={{width:560,height:330}} onClose={onClose}>
  <PBDataWindow rows={rows} current={current} onCurrentChange={setCurrent} rowTutorialId={r=>`host.mois.row.medication-condition-${r.id_health_issue}`} columns={[{key:'dtm_start',header:'Start',width:90},{key:'dtm_resolve',header:'End',width:90},{key:'str_problem_name',header:'Condition'}]}/>
  <div className="pb-cmdrow"><PBButton command="medication-condition-ok" disabled={!picked} onClick={()=>{if(picked&&onPick(picked))onClose()}}>Ok</PBButton><PBButton command="medication-condition-cancel" onClick={onClose}>Cancel</PBButton></div>
 </ModalWindow>
}
