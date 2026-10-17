import {CihAai2014Folder} from './CihAai2014'
import {PBButton} from '../pb'
import {WorkspaceDialogFrame} from './WorkspaceDialogFrame'
import {registerAreaWindow,type AreaWindowProps} from './areaWindowRegistry'
import {isBirthAai2014Family} from '../data/cih-aai2014-complements'
import {usePatient} from '../data/patient-context'
function BirthAai2014Window({close}:AreaWindowProps){const p=usePatient();return <WorkspaceDialogFrame id="cih-birth-aai2014-dialogue" title="Aboriginal Information — separate supplied September2014 facts" width={1080} height={700} onClose={close}>{isBirthAai2014Family()&&['900101','900102'].includes(p.chart)?<CihAai2014Folder/>:<p>No supplied family-source profile is active.</p>}<div className="pb-cmdrow"><PBButton command="cih-birth-aai2014-close" onClick={close}>Close Aboriginal Information</PBButton></div></WorkspaceDialogFrame>}
registerAreaWindow('cih-birth-aai2014-dialogue',BirthAai2014Window)
