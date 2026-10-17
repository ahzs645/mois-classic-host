import { useState } from 'react'
import { PBDataWindow,PBInput } from '../pb'
import { WorkspaceDialogFrame,FormBand,DialogButton } from './WorkspaceDialogFrame'
import { DialogFooter } from './formKit'
/** Source18285372, QS Imm RF1: source-preserved RF codes/descriptions; supplied facts only. */
export const CIH_IMMUNIZATION_RISK_TERMS=[
 ['RF1','ABORIGINAL ANCESTRY'],['RF10','ORGAN OR TISSUE TRANSPLANT'],['RF11','UNIMMUNIZED/DISEASE SUSCEPTIBLE VARICELLA'],['RF2','ASPLENIA-CONGENITAL/ACQUIRED/FUNCTIONAL'],['RF3','CHRONIC MEDICAL CONDITIONS BLOOD DYSCRASIAS'],['RF4','CHRONIC MEDICAL CONDITIONS CARDIAC DISEASE'],['RF5','COCHLEAR IMPLANT'],['RF6','CYSTIC FIBROSIS'],['RF7','TRAVEL'],['RF8','PRE EXPOSURE'],['RF9','IMMUNOCOMPROMISED']
].map(([code,term])=>({code,term,category:'RISK FACTOR'}))
export function CihRiskFactorLookup({onClose,onPick,terms=CIH_IMMUNIZATION_RISK_TERMS,codeSystem='ICD-9',heading='ICD-9 Diagnostic Codes'}:{onClose:()=>void;onPick:(term:{code:string;term:string;system:string})=>void;terms?:{code:string;term:string;category:string}[];codeSystem?:string;heading?:string}){
 const [search,setSearch]=useState(''),[cur,setCur]=useState(0)
 const rows=terms.filter(r=>(r.code+' '+r.term).includes(search.toUpperCase()))
 const pick=()=>{if(rows[cur]){onPick({...rows[cur],system:codeSystem});onClose()}}
 return <WorkspaceDialogFrame id="cih-risk-factor-lookup" title="Advanced Lookup Service" width={610} height={470} onClose={onClose}>
 <FormBand>{heading}</FormBand><PBInput w="100%" value={search} data-tutorial-id="host.mois.field.cih-risk-factor-search" onChange={e=>{setSearch(e.target.value);setCur(0)}}/>
 <PBDataWindow rows={rows} current={cur} onCurrentChange={setCur} onActivate={pick} rowTutorialId={r=>`host.mois.row.cih-risk-factor-${r.code.toLowerCase()}`} columns={[{key:'code',header:'Code',width:116},{key:'term',header:'Description'},{key:'category',header:'Category',width:116}]}/>
 <DialogFooter><DialogButton id="cih-risk-factor-ok" disabled={!rows[cur]} onClick={pick}>Ok</DialogButton><DialogButton id="cih-risk-factor-cancel" onClick={onClose}>Cancel</DialogButton></DialogFooter>
 </WorkspaceDialogFrame>
}
