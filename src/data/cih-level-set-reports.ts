import {REPORT_SPECS} from './reportSpecs'
import type {ReportSpec,RSField,RSContext} from './reportSpecs/types'
import {providedLevelsetRows,type LevelsetDataset,type LevelsetRow} from './cih-level-set'
import {LEVELSET_REPORT_IDS,LEVELSET_ORDER_STATUSES,LEVELSET_EXPORT_COLUMNS} from './cih-level-set-contract'
export {LEVELSET_REPORT_IDS,LEVELSET_ORDER_STATUSES} from './cih-level-set-contract'
export function validLevelsetParameters(name:LevelsetDataset,c:RSContext){
 const blank=(keys:string[])=>keys.every(k=>!c.val(k)); const dates=(a:string,b:string)=>c.val(a)==='2026.09.17'&&c.val(b)==='2026.09.18'
 if(name==='Connections')return c.val('lastContact')==='3'&&c.val('statuses')==='A'&&!c.on('stopped')&&c.on('excel')&&!c.on('navigator')&&c.val('match')==='Patient Has at Least 1 Connection Listed Below'&&blank(['serviceCenter','provider',...Array.from({length:16},(_,i)=>'role'+(i+1)),...Array.from({length:16},(_,i)=>'conn'+(i+1))])&&['CLINIC','ORG ROLE (INT)','ORGANIZATION (EXT)','ORGANIZATION (INT)','PROVIDER (EXT)','PROVIDER (INT)'].every((v,i)=>c.val('resource'+(i+1))===v)
 if(name==='Unresulted Orders')return dates('datesFrom','datesTo')&&c.on('consultation')&&!['xray','procedure','labs','intervention','misc'].some(k=>c.on(k))&&c.val('statusMode')==='INCLUDED'&&LEVELSET_ORDER_STATUSES.every(v=>c.val('statuses').split(/[ ,]+/).includes(v))&&c.on('active')&&c.on('excel')&&!c.on('navigator')&&blank(['source','priorities','assignedTo',...Array.from({length:4},(_,i)=>'orderedBy'+(i+1)),...Array.from({length:4},(_,i)=>'orderedTo'+(i+1))])
 if(name==='Services')return c.val('statuses')==='A'&&c.val('providedAs')==='as Either'&&c.val('status')==='Active'&&c.on('serviceEvent')&&c.val('outputTo')==='CSV / Excel'&&blank(['episode','providedBy','dateKind'])&&!['phaseInitial','phaseFollowup','phaseDischarge'].some(k=>c.on(k))
 return dates('start','end')&&c.val('reportType')==='Advanced'&&c.val('grouping')==='Encounter'&&c.val('filterType')==='AND'&&blank(['visitCodes','statusCodes','mode','location',...['provider','attending','author'].flatMap(k=>[1,2,3].map(n=>k+n))])
}
export function levelsetResult(name:LevelsetDataset,c:RSContext):LevelsetRow[]{return validLevelsetParameters(name,c)?providedLevelsetRows(name):[]}
export function levelsetReportSpec(name:LevelsetDataset,onRun:(context:RSContext)=>void):ReportSpec{
 const base=REPORT_SPECS.find(s=>s.id===LEVELSET_REPORT_IDS[name])!;let fields=base.fields
 if(name==='Connections')fields=base.fields.map(f=>f.kind==='row'?{...f,fields:f.fields.map(item=>item.kind==='select'&&item.id.startsWith('resource')?{...item,w:129,options:['','CLINIC','ORG ROLE (INT)','ORGANIZATION (EXT)','ORGANIZATION (INT)','PROVIDER (EXT)','PROVIDER (INT)']}:item.kind==='select'&&item.id.startsWith('role')?{...item,w:119}:item.kind==='text'&&item.id.startsWith('conn')?{...item,w:258,...(item.id==='conn1'?{required:false}:{})}:item)}:f.kind==='select'&&['serviceCenter','provider'].includes(f.id)?{...f,w:174}:f)
 if(name==='Unresulted Orders'){
  const section=(label:string):RSField=>({kind:'section',label})
  fields=[section('*Date Range (Inclusive):'),{kind:'range',id:'dates',label:'Start Date:',joiner:'End Date:',w:94,required:true},section('*Order Types:'),{kind:'columns',columns:[[{kind:'check',id:'xray',text:'Image (XRay)'},{kind:'check',id:'consultation',text:'Consultation'}],[{kind:'check',id:'procedure',text:'Procedure'},{kind:'check',id:'intervention',text:'Intervention'}],[{kind:'check',id:'labs',text:'Labs'},{kind:'check',id:'misc',text:'Misc'}],[{kind:'select',id:'source',label:'Order Source:',options:['','Internal','External'],w:82}]]},section('Order Statuses:'),{kind:'row',fields:[{kind:'select',id:'statusMode',options:['INCLUDED','EXCLUDED'],value:'INCLUDED',w:82},{kind:'text',id:'statuses',value:'IP',w:250,dots:{title:'Select Codes',multi:true,options:LEVELSET_ORDER_STATUSES}}]},...base.fields.slice(base.fields.findIndex(f=>f.kind==='section'&&f.label==='Order Priorities:'))]
 }
 // Keep the 2018 edition separate from the current catalog's parameter definition.
 return {...base,width:name==='Unresulted Orders'?541:base.width,height:name==='Unresulted Orders'?749:name==='Connections'?746:base.height,fields,provenance:'Historical37140382; captures37140384/385/388/390; actual workbook37140406',output:{title:base.name,head:LEVELSET_EXPORT_COLUMNS[name],cols:LEVELSET_EXPORT_COLUMNS[name].map(()=>12),rows:[],excelHead:LEVELSET_EXPORT_COLUMNS[name],excelRows:c=>{onRun(c);return levelsetResult(name,c).map(r=>LEVELSET_EXPORT_COLUMNS[name].map(k=>r[k]??''))}}}
}
