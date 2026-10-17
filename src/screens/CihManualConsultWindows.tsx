import { useState } from 'react'
import { PBButton,PBDataWindow,PBBand } from '../pb'
import { useScreenReport } from '../host/screen-state'
import { ModalWindow,LAYER } from './dialogKit'
import { registerAreaWindow,type AreaWindowProps,useOpenWindow } from './areaWindowRegistry'
import { LetterWriterWindow } from './LetterWriterWindow'
import { beginLetter,setLetterFlow } from '../data/letterFlow'
import { cihManualConsultDistribution,CIH_CONSULT_DISTRIBUTION_TEMPLATE,markCihConsultTemplate,pasteCihConsultProvider,printCihConsult,cihConsultRecipientsComplete } from '../data/cihManualConsultDistribution'
function ConsultTemplate({args,close}:AreaWindowProps){
 const id=String(args.recordId??''),state=cihManualConsultDistribution.use(),record=state.records.find(r=>r.id===id),open=useOpenWindow(),[cur,setCur]=useState(0)
 return <ModalWindow id="cih-consult-template" title="Select Letter Template" zIndex={LAYER.raised} onClose={close} windowStyle={{width:650,height:360}}><PBBand>Letter Templates</PBBand><PBDataWindow style={{flex:1,background:'#fff'}} rows={[{description:CIH_CONSULT_DISTRIBUTION_TEMPLATE}]} columns={[{key:'description',header:'Description'}]} current={cur} onCurrentChange={setCur} rowTutorialId={()=>'host.mois.row.cih-consult-distribution-template'}/><div className="pb-row" style={{justifyContent:'center',padding:8,gap:8}}><PBButton command="cih-consult-template-ok" disabled={!record||!state.selected[id]} onClick={()=>{markCihConsultTemplate(id);beginLetter('consult');setLetterFlow({template:CIH_CONSULT_DISTRIBUTION_TEMPLATE});open('cih-manual-consult-writer',{recordId:id})}}>Ok</PBButton><PBButton command="cih-consult-template-cancel" onClick={close}>Cancel</PBButton></div></ModalWindow>
}
function ConsultWriter({args,close}:AreaWindowProps){
 const id=String(args.recordId??''),state=cihManualConsultDistribution.use(),record=state.records.find(r=>r.id===id)
 useScreenReport({cihConsultTemplateSelected:!!state.templates[id],cihConsultRecipientsComplete:cihConsultRecipientsComplete(id,state),cihConsultPrinted:!!state.printed[id],cihConsultPrintedCount:Object.values(state.printed).filter(Boolean).length})
 if(!record)return null
 return <LetterWriterWindow sourceTextBlocksOnly documentType="consult" initialTextBlocks={[{source:'cih-consult-to',lines:['To:']},{source:'cih-consult-copies',lines:['Copies to:']},{source:'cih-consult-report',lines:record.report.split('\n')}]} providerPasteTargets={['cih-consult-to','cih-consult-copies']} onProviderPaste={(target,name)=>pasteCihConsultProvider(id,target,name)} onPrint={()=>printCihConsult(id)} onClose={close}/>
}
registerAreaWindow('cih-consult-template',ConsultTemplate)
registerAreaWindow('cih-manual-consult-writer',ConsultWriter)
