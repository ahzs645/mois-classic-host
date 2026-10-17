import {usePatient} from '../data/patient-context'
import {isPhaseI175Measures,filePhaseI175Htn} from '../data/cih-phasei175-measures'
import {registerAreaWindow,type AreaWindowProps} from './areaWindowRegistry'
import {PrintPreviewWindow} from './PrintPreviewWindow'
function CihPhaseI175HtnPreview(props:AreaWindowProps){const chart=usePatient().chart,params={type:String(props.args.type??''),from:String(props.args.from??''),to:String(props.args.to??'')},page=Array.isArray(props.args.pages)?String(props.args.pages[0]??''):'';if(!isPhaseI175Measures(chart)||props.args.chart!==chart)return null;return <PrintPreviewWindow {...props} close={()=>{props.open('flow-sheet',params)}} onPrinted={()=>filePhaseI175Htn(chart,params,page)}/>}
registerAreaWindow('phasei175-htn-print',CihPhaseI175HtnPreview)
