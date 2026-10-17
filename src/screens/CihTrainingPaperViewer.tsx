import {MoisViewerWindow} from './MoisViewerWindow'
import {registerAreaWindow,type AreaWindowProps} from './areaWindowRegistry'
function CihTrainingPaperViewer({args,close}:AreaWindowProps){return <MoisViewerWindow form={typeof args.title==='string'?args.title:'Fictional provided-score paper attachment'} embedded={false} fileName={typeof args.file==='string'?args.file:undefined} onClose={close}/>}
registerAreaWindow('cih-training-paper-viewer',CihTrainingPaperViewer)
