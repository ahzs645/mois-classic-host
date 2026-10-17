import {cihEncounterMetadata} from './cihEncounterMetadata'
import source from './cih-snippet182-source.json'
import {createStore} from './sessionStore'
import {seedCensusEncounter,censusInitialEncounterSession} from './cih-census-encounters'
export const SNIPPET182_FIXTURE='cih-snippet182-regional-source'
export const SNIPPET182_CHART='900277'
export const snippet182=createStore(()=>({enabled:false,group:'',selectedCode:'',selectedRow:0}))
export const snippet182Rows=source.rows
export const snippet182Groups=source.groups
export function enableSnippet182(fixture:string){if(fixture!==SNIPPET182_FIXTURE)return false;snippet182.set({enabled:true,group:'',selectedCode:'',selectedRow:0});seedCensusEncounter(SNIPPET182_CHART,'source','SUPPLIED ADMINISTRATIVE SOURCE REASON');return true}
export function selectSnippet182Group(group:string){if(!snippet182Groups.includes(group))return false;snippet182.set(s=>({...s,group,selectedCode:'',selectedRow:0}));return true}
export function chooseSnippet182(row:typeof source.rows[number]){const s=snippet182.get();if(!s.enabled||s.group!==row.group||!source.rows.some(r=>r.group===row.group&&r.row===row.row&&r.code===row.code&&r.value===row.value))return false;snippet182.set(x=>({...x,selectedCode:row.code,selectedRow:row.row}));return true}
/** Never flatten cross-instance codes; context must be explicitly chosen. */
export function expandSnippet182(chart:string,value:string):string|undefined{const s=snippet182.get();if(chart!==SNIPPET182_CHART||!s.enabled||!s.group||!/^`[^\s`]+$/.test(value))return;const code=value.slice(1).toLowerCase(),rows=source.rows.filter(r=>r.group===s.group&&r.code.toLowerCase()===code);const unique=[...new Set(rows.map(r=>r.value))];return unique.length===1?unique[0]:undefined}
export const snippet182Key=(row:typeof source.rows[number])=>'snippet182-'+row.group.toLowerCase().replace(/[^a-z0-9]+/g,'-')+'-'+row.row
export function snippet182Outcomes():Record<string,string|boolean>{const s=snippet182.get();if(!s.enabled)return{};const row=source.rows.find(r=>r.group===s.group&&r.row===s.selectedRow&&r.code===s.selectedCode),actual=censusInitialEncounterSession(SNIPPET182_CHART)?.saved.find(r=>r.id==='500001');const reason=actual?(cihEncounterMetadata(SNIPPET182_CHART,actual.id)?.str_appt_note??actual.reason??''):'';return{snippet182Group:s.group,snippet182SelectedCode:s.selectedCode,snippet182SourceRowSelected:!!row,snippet182SavedReason:reason,snippet182ChosenReasonSaved:!!row&&!!actual&&reason===row.value,snippet182FreeTextSuffixSaved:!!row&&!!actual&&reason===row.value+' — PROVIDED ADMINISTRATIVE FOLLOW-UP',snippet182ClinicalAssessmentCompleted:false}}
