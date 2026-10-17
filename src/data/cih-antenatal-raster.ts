import {ANTENATAL_RASTER_CHART,ANTENATAL_RASTER_PAGES,isAntenatalRasterPage,type AntenatalRasterPageId} from './cih-antenatal-raster-contract'
import {antenatalSourceRecords,saveAntenatalSource} from './cih-antenatal-source'
import type {CihPdfMark} from '../screens/cih-pdf-ink'
import {SESSION_USER} from './session'
import type {ScreenReport} from '../host/screen-state'
export type AntenatalRasterMark=CihPdfMark&{sourcePageId:AntenatalRasterPageId}
export const rasterMark=(mark:CihPdfMark):mark is AntenatalRasterMark=>'sourcePageId' in mark&&isAntenatalRasterPage(mark.sourcePageId)
export function saveAntenatalRaster(chart:string,encounter:string,author:string,values:Record<string,string>,marks:readonly AntenatalRasterMark[],knownEncounters:readonly string[]){
 const records=antenatalSourceRecords.get().filter(record=>record.chart===chart),record=records[0]
 if(chart!==ANTENATAL_RASTER_CHART||records.length!==1||!record||record.id!=='source-antenatal-1'||record.created!=='2026.09.18'||record.encounter!=='500001'||encounter!==record.encounter||author!==SESSION_USER||!knownEncounters.includes(encounter))return false
 if(Object.keys(values).some(key=>key!=='raster-training-note')||marks.some(mark=>!rasterMark(mark)||!mark.author||!mark.id||!mark.points||!Number.isFinite(mark.dx)||!Number.isFinite(mark.dy)))return false
 return saveAntenatalSource(chart,encounter,author,values,[...marks],knownEncounters)
}
export function antenatalRasterOutcomes(chart:string):ScreenReport{
 if(chart!==ANTENATAL_RASTER_CHART)return{}
 const records=antenatalSourceRecords.get().filter(record=>record.chart===chart),record=records[0]
 const marks=record?.marks.filter(rasterMark)??[]
 const valid=records.length===1&&record?.id==='source-antenatal-1'&&record.created==='2026.09.18'&&record.encounter==='500001'&&record.history.length>0&&record.history.every(entry=>entry.encounter==='500001'&&entry.author===SESSION_USER)
 return {cihAntenatalRasterSaved:valid,cihAntenatalRasterFourPagesMarked:valid&&ANTENATAL_RASTER_PAGES.every(page=>marks.some(mark=>mark.sourcePageId===page.id)),cihAntenatalRasterOriginalDate:record?.created??'',cihAntenatalRasterSavedMarkCount:marks.length,cihAntenatalRasterRecordCount:records.length,cihAntenatalRasterAuthorRetained:valid&&marks.length>0&&marks.every(mark=>mark.author===SESSION_USER),cihAntenatalRasterNoteSaved:valid&&record.values['raster-training-note']==='TC — fictional administrative reference annotation only.'}
}
