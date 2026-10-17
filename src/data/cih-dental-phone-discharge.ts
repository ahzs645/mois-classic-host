import {writeCihRows,saveCihDemographics} from '../screens/cih-demographics-session'
/** Supplied fictional case: prior completed screen Sep17; parent declines continued service Sep18.
 * Ending the episode on the phone date creates no care service event for that date. */
export function seedCihDentalPhoneDischarge(chart:string){
 writeCihRows(chart,'chart_service',[{id_chart_service:'cih-native-episode-1',dtm_start:'2026.09.17',str_service_code_term:'DENTAL EARLY CHILDHOOD CARIES PREVENTION',cih_episode_code:'PH09',str_service_mrp:'TRAINING CLINICIAN',str_include_demo:'Y',cih_source:'NH.Service List'}],[])
 writeCihRows(chart,'service_event',[{id_service_event:'cih-native-event-1',id_chart_service:'cih-native-episode-1',id_encounter:'cih-prior-dental-encounter',dtm_start:'2026.09.17',cih_event_code:'ACT73',str_service_code_term:'DENTAL SCREEN',str_phase:'One Time',cih_source:'NH.SERVICE'}],[])
 writeCihRows(chart,'connection',[{id_connection:'cih-dental-connection-1',str_connection_type:'PCIPT',str_provider_source:'Org Role (INT)',str_provider:'DENTAL DH 1 RUP',cih_lookup_selected:'Y',dtm_start:'2026.09.17',str_include_demo:'Y',str_member_care_team:'Y'}],[])
 saveCihDemographics(chart)
}
