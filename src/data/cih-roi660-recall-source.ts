import {createStore} from './sessionStore'
import {cihSavedRecallStore,publishCihSavedRecalls} from './cih-saved-recalls'
import type {CihRecallRow} from './cih-recalls'
import {ROI660_FIXTURE,ROI660_CHART,ROI660_FOREIGN_CHART,ROI660_CODE,ROI660_DUE,ROI660_SOURCE_HASH} from './cih-roi660-recall-contract'

/** This profile keeps only exercise activation/validation. Clinical rows use the existing Recall owner store. */
export const roi660Profile=createStore({enabled:false,message:''})
const peer:CihRecallRow={key:'roi660-retained-tst1',code:'TST1',note:'Tuberculin Skin Test Read',due:'2019.12.09',stop:'Y',saved:'saved',repeat:'',triggers:'',grace:'0'}
const foreign:CihRecallRow={key:'roi660-foreign-retained',code:'OTHER',note:'Fictional foreign control record',due:'2020.01.23',stop:'',saved:'saved',repeat:'',triggers:'',grace:'0'}
const same=(a:unknown,b:unknown)=>JSON.stringify(a)===JSON.stringify(b)
export const roi660Enabled=(chart:string)=>roi660Profile.get().enabled&&chart===ROI660_CHART
export function enableRoi660(fixture:string):void{
 if(fixture!==ROI660_FIXTURE)return
 roi660Profile.set({enabled:true,message:''})
 publishCihSavedRecalls(ROI660_CHART,[{...peer}])
 publishCihSavedRecalls(ROI660_FOREIGN_CHART,[{...foreign}])
}
export function roi660Choices<T extends {code:string;description:string}>(chart:string,ordinary:T[]):(T|typeof ROI660_CODE)[]{return roi660Enabled(chart)?[ROI660_CODE]:ordinary}
export function roi660Blank(chart:string,row:CihRecallRow):CihRecallRow{return roi660Enabled(chart)?{...row,due:'',repeat:'',repeatUnit:'Month(s)',stopWhen:'No End',grace:'0',triggers:'',flag:''}:row}
/** Only the real dropdown selection calls this; typing a code into a draft does not certify a lookup. */
export function roi660LookupStamp(chart:string,pick:{code:string;description:string}):Partial<CihRecallRow>{return roi660Enabled(chart)&&pick.code===ROI660_CODE.code&&pick.description===ROI660_CODE.description?{sourceLookup:ROI660_SOURCE_HASH,sourcePage:'66034506',sourceAttachment:'66034514/v1'}:{}}
const validNew=(row:CihRecallRow)=>!!row.key&&row.key.startsWith('recall-'+ROI660_CHART+'-')&&row.code===ROI660_CODE.code&&row.note===ROI660_CODE.description&&row.due===ROI660_DUE&&row.sourceLookup===ROI660_SOURCE_HASH&&row.sourcePage==='66034506'&&row.sourceAttachment==='66034514/v1'&&!row.stop&&!row.repeat&&!row.repeatFor&&!row.endBy&&!row.triggers&&!row.flag&&!row.detail&&row.grace==='0'
/** Constraints are the explicitly supplied training packet, never a current clinical policy or inferred expiry. */
export function roi660CanSave(chart:string,rows:CihRecallRow[]):boolean{
 if(!roi660Enabled(chart))return true
 const retained=rows.find(row=>row.key===peer.key),fresh=rows.filter(row=>row.key!==peer.key)
 const message=!same(retained,peer)?'Retain the existing stopped TST1 record. Use Undo to restore it.':fresh.length!==1?'Create one ROI recall for this supplied example.':!validNew(fresh[0]!)?'Select the supplied ROI code from the list and enter the given due date 2020.01.22. This exercise supplies no repeat, notification event, or additional clinical instruction.':''
 roi660Profile.set({enabled:true,message})
 return !message
}
export function roi660Outcomes(chart:string):Record<string,string|number|boolean>{
 if(!roi660Enabled(chart))return{roi660Enabled:false,roi660Saved:false,roi660SavedKey:'',roi660LookupRecorded:false,roi660PeerRetained:false,roi660ForeignRetained:false,roi660SavedCount:0,roi660ValidationMessage:''}
 const rows=cihSavedRecallStore.get()[chart]?.saved??[],record=rows.find(row=>validNew(row)&&row.saved==='saved'),foreignRows=cihSavedRecallStore.get()[ROI660_FOREIGN_CHART]?.saved??[]
 return{roi660Enabled:true,roi660Saved:!!record,roi660SavedKey:record?.key??'',roi660LookupRecorded:!!record&&record.sourceLookup===ROI660_SOURCE_HASH,roi660PeerRetained:same(rows.find(row=>row.key===peer.key),peer),roi660ForeignRetained:same(foreignRows,[foreign]),roi660SavedCount:rows.length,roi660ValidationMessage:roi660Profile.get().message}
}
