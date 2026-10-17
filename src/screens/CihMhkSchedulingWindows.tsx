import {useScreenReport} from '../host/screen-state'
import {useSchedulerStore} from '../data/schedulerStore'
import {AdvancedLookupDialog} from './AdvancedLookupDialog'
import {registerAreaWindow,type AreaWindowProps} from './areaWindowRegistry'
import {usePatientRoster} from '../data/patient-context'
import {currentRow,schedulerStore} from '../data/schedulerStore'
import {mhkRowOnline,isMhkScheduling} from '../data/cih-mhk-scheduling'
/** Native chart picker is available only after the actual slot is removed
 * from the local online schedule. It cannot compete with a live PHR booking. */
function MhkPublishedSlotChart({close}:AreaWindowProps){
 useSchedulerStore()
 const roster=usePatientRoster(),row=currentRow()
 useScreenReport({mhkSlotChartPickerOpen:isMhkScheduling()&&!!row&&!mhkRowOnline(row.key)})
 if(!isMhkScheduling()||!row||mhkRowOnline(row.key))return null
 return <AdvancedLookupDialog roster={roster} chart={row.chart} zIndex={95} rowTutorialId={patient=>'host.mois.row.mhk-booking-chart-'+patient.chart} onClose={close} onPick={chart=>{const selected=roster.find(p=>p.chart===chart);if(selected&&schedulerStore.fillExistingAppointmentSlot(row.key,{chart,first:selected.first,last:selected.last,reason:'PROVIDED ADMINISTRATIVE BOOKING'}))close()}}/>
}
registerAreaWindow('cih-mhk-published-chart',MhkPublishedSlotChart)
