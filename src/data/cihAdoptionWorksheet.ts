import { createStore } from './sessionStore'
/** Source66028769 dated worksheet and generated local artifact. It never
 * retrieves Tableau data or stores worksheet/patient text in host snapshots. */
export const cihAdoptionWorksheet=createStore({enabled:false,chart:'',stage:'dashboard',filter:'(All)',selected:false,table:false,headers:false,chartFirst:false,csv:'',filename:''})
export const CIH_ADOPTION_COLUMNS=['Source System','Chart','Service Episode','Calendar Name','Visit Code Description','Visit Reason']
export function seedCihAdoptionWorksheet(chart:string){cihAdoptionWorksheet.set({enabled:true,chart,stage:'dashboard',filter:'(All)',selected:false,table:false,headers:false,chartFirst:false,csv:'',filename:''})}
export function cihAdoptionRows(){return [['TRAINING MOIS',cihAdoptionWorksheet.get().chart,'Missing Service Episode','TRAINING CLINICIAN','In-depth Encounter','SUPPLIED CLIENT EDUCATION']]}
export function saveCihAdoptionCsv(){
 const state=cihAdoptionWorksheet.get();if(!state.table||!state.chartFirst)return
 const quoted=(value:string)=>/[",\n]/.test(value)?`"${value.replaceAll('"','""')}"`:value
 const csv=[['CHART',...CIH_ADOPTION_COLUMNS.slice(2)],...cihAdoptionRows().map(row=>row.slice(1))].map(row=>row.map(quoted).join(',')).join('\r\n')+'\r\n'
 cihAdoptionWorksheet.set(previous=>({...previous,csv,filename:'SERVICES-CORRECTION.csv'}))
 if(typeof URL.createObjectURL==='function'){const url=URL.createObjectURL(new Blob([csv],{type:'text/csv;charset=utf-8'}));const link=document.createElement('a');link.href=url;link.download='SERVICES-CORRECTION.csv';link.click();URL.revokeObjectURL(url)}
}
/** This source edition requires CHART first while retaining the worksheet
 * columns. Extract only identifiers for the native navigator contract. */
export function cihAdoptionNavigatorText(){const state=cihAdoptionWorksheet.get();if(!state.csv.startsWith('CHART,'))return '';return 'CHART\n'+state.csv.trim().split(/\r?\n/).slice(1).map(line=>line.split(',')[0]).join('\n')}
