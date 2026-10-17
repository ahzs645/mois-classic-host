import {createStore} from './sessionStore'
export type CihAai2014Record={id:string;chart:string;response:'No'|'Yes';identification:string;documentedValue:string;reserve:'No'|'Yes';reserveBand:string;sourceEdition:'CIH18284617 MOIS2.16.23';productionCode:string}
const store=createStore<Record<string,CihAai2014Record[]>>({})
export const useCihAai2014=store.use
export const cihAai2014Records=(chart:string)=>store.get()[chart]??[]
export function saveCihAai2014(chart:string,response:string,identification:string,reserve:string,reserveBand=''){if(!chart||!['No','Yes'].includes(response)||response==='Yes'&&identification!=='Does not specify'||!['No','Yes'].includes(reserve)||reserve==='Yes'&&reserveBand!=='Takla Lake First Nation')return false;const value=response==='No'?'asked and not provided':'non-status Indian = aboriginal';store.set(previous=>({...previous,[chart]:[{id:'cih-aai2014-1',chart,response:response as 'No'|'Yes',identification:response==='Yes'?identification:'',documentedValue:value,reserve:reserve as 'No'|'Yes',reserveBand:reserve==='Yes'?reserveBand:'',sourceEdition:'CIH18284617 MOIS2.16.23',productionCode:''}]}));return true}
