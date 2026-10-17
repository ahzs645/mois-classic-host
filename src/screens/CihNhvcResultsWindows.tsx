import {registerAreaWindow,type AreaWindowProps} from './areaWindowRegistry'
import {ReportSpecParams} from './ReportSpecWindow'
import {cihNhvcUnresultedReport} from '../data/cih-nhvc-results-report'
function NhvcUnresulted(props:AreaWindowProps){return <ReportSpecParams {...props} spec={cihNhvcUnresultedReport}/>}
registerAreaWindow('cih-nhvc-unresulted-params',NhvcUnresulted)
