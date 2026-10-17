import {usePatient} from '../data/patient-context'
import {prepareCheat265OriginalPrint} from '../data/cih-cheatsites265-redirect-source'
import {MoisViewerWindow} from './MoisViewerWindow'
import {registerAreaWindow,useOpenWindow,type AreaWindowProps} from './areaWindowRegistry'
function Cheat265RedirectPaper({args,close}:AreaWindowProps){const chart=usePatient().chart,file=typeof args.file==='string'?args.file:'',open=useOpenWindow();return <MoisViewerWindow form="Original neutral PCIPT referral — not approved clinical documentation" embedded={false} fileName={file} onClose={close} onPrint={()=>{const page=prepareCheat265OriginalPrint(chart,file);if(page){close();open('print-preview',{title:'Same original PCIPT referral — local print preparation, no external fax',bare:true,pages:[page]})}}}/>}
registerAreaWindow('cih-cheat265-redirect-paper',Cheat265RedirectPaper)
