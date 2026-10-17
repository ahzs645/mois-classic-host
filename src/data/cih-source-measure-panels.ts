import {isCovid704} from './cih-covid704-template'
import {COVID704_TEMPLATE,COVID704_SLOTS} from './cih-covid704-template-contract'
import {isPhaseI175Measures} from './cih-phasei175-measures'
import {PHASEI175_FALLS_TEMPLATE,PHASEI175_FALLS_SLOTS} from './cih-phasei175-measure-contract'
import {isScp2017,SCP2017_MEASURES,SCP2017_MEASURE_TEMPLATE} from './cih-scp2017-contract'
import {MHSU2017_CAPTURED_SLOTS} from './cih-mhsu-2017-captured-encounter'
import {isCihMhsu2017} from './cih-mhsu-2017-source'
import {OAT_UDS_SLOTS} from './cih-oat-provided-measures'
import {isCihCovidSource} from './cih-covid-service'
import {cihCovidMonitoringSlots} from './cih-covid-measures'
import {CIH_MHSU_SOURCE_CHART,CIH_MHSU_CAPTURED_SLOTS} from './cih-additional-source-followups';
import {cihEncounterProcedureProfile} from './cihEncounterMetadata'
import {createStore} from './sessionStore'
import {isCihMrrSource} from './cih-mrr-source'
import type {MeasureSlot} from './measures'
const fallsProfile=createStore('')
export const enableCihFallsSource=(chart:string)=>{fallsProfile.set(chart);cihEncounterProcedureProfile.set(true)}
export const isCihFallsSource=(chart:string)=>fallsProfile.get()===chart
export const CIH_FALLS_3Q_SLOTS:MeasureSlot[]=[['54235','HISTORY OF FALLS IN THE PAST YEAR'],['NH0017','FEEL UNSTEADY WHEN STANDING OR WALKING'],['NH0007','WORRIED ABOUT FALLING'],['78755','NUMBER OF FALLS IN THE PAST 12 MONTHS (REPORTED)'],['NH0016','IF YES, WERE YOU INJURED'],['76401','FALL RISK ASSESSMENT']].map(([code,name])=>({code,name,units:''}))
export const CIH_FALLS_CHECKLIST_SLOTS:MeasureSlot[]=[['NH0003','FALLEN IN THE LAST 6 MONTHS'],['NH0004','USE AND/OR ADVISED CANE OR WALKER'],['NH0005','SOMETIMES FEEL UNSTEADY WHEN WALKING'],['NH0006','USE FURNITURE TO STEADY WHEN WALKING'],['NH0007','WORRIED ABOUT FALLING'],['NH0008','PUSH WITH HANDS TO STAND UP FROM CHAIR'],['NH0009','TROUBLE STEPPING UP ONTO CURB'],['NH0010','OFTEN RUSH TO TOILET'],['NH0011','LOSS OF FEELING IN FEET'],['NH0012','MED CAUSES LIGHT-HEADEDNESS OR FATIGUE'],['NH0013','TAKING MEDICINE FOR SLEEP OR MOOD'],['NH0014','OFTEN FEEL DEPRESSED'],['NH0015','STAYING INDEPENDENT TOTAL SCORE']].map(([code,name])=>({code,name,units:''}))
/** Current exported lab master codes are explicit and distinct from2017 X0002/3/4. */
export const CIH_MRR_MEASURE_SLOTS:MeasureSlot[]=[['83629','AGE IN YEARS FIRST USE ETOH'],['84634','AGE IN YEARS FIRST USE TOBACCO'],['84633','AGE IN YEARS FIRST USE MARIJUANA'],['83610','HEALTH OF NATIONS OUTCOME SCORE -ADULT'],['83611','HEALTH OF NATIONS OUTCOME SCORE -DEV'],['83612','HEALTH OF NATIONS OUTCOME SCORE -YOUTH']].map(([code,name])=>({code,name,units:''}))
export function cihSourceMeasureSlots(chart:string,name:string){if(isCovid704(chart)&&name===COVID704_TEMPLATE.name)return COVID704_SLOTS;if(isPhaseI175Measures(chart)&&name===PHASEI175_FALLS_TEMPLATE)return PHASEI175_FALLS_SLOTS.map(row=>({...row}));if(isScp2017(chart)&&name===SCP2017_MEASURE_TEMPLATE.name)return SCP2017_MEASURES.map(row=>({...row}));if(isCihMhsu2017(chart)&&name==='MHSU MEASURES')return MHSU2017_CAPTURED_SLOTS;if(chart==='900174'&&name==='URINE DRUG SCREEN')return OAT_UDS_SLOTS;if(isCihCovidSource(chart)&&name==='PH COVID DAILY MONITORING')return cihCovidMonitoringSlots(chart);if(chart===CIH_MHSU_SOURCE_CHART&&name==='MHSU MEASURES')return CIH_MHSU_CAPTURED_SLOTS;if(isCihFallsSource(chart)){if(name==='FALLS - COMMUNITY FALLS PREVENTION 3Q SCREENER')return CIH_FALLS_3Q_SLOTS;if(name==='FALLS - STAYING INDEPENDENT CHECKLIST')return CIH_FALLS_CHECKLIST_SLOTS}if(isCihMrrSource(chart)&&name==='MHSU MEASURES')return CIH_MRR_MEASURE_SLOTS;return []}
export function cihSourceMeasureOutcomes(chart:string,rows:Record<string,string>[]){const has=(code:string,value:string)=>rows.some(row=>row.code===code&&row.value===value);return {cihFalls3qSaved:isCihFallsSource(chart)&&has('54235','YES - 1')&&has('NH0017','YES - 1')&&has('NH0007','YES - 1')&&has('78755','2')&&has('NH0016','NO')&&has('76401','3')&&rows.some(row=>row.code==='76401'&&row.flag==='H'),cihFallsChecklistSaved:isCihFallsSource(chart)&&has('NH0003','YES - 2')&&has('NH0004','YES - 2')&&has('NH0005','YES - 1')&&has('NH0007','YES - 1')&&has('NH0008','YES - 1')&&['NH0006','NH0009','NH0010','NH0011','NH0012','NH0013','NH0014'].every(code=>has(code,'NO - 0'))&&has('NH0015','7')&&rows.some(row=>row.code==='NH0015'&&row.flag==='H'),cihMrrHeightWeightSaved:isCihMrrSource(chart)&&has('1948','170')&&has('22732','65'),cihMrrFirstUseAgesSaved:isCihMrrSource(chart)&&has('83629','18')&&has('84634','19')&&has('84633','20'),cihMrrProvidedHonosSaved:isCihMrrSource(chart)&&has('83610','7')}}
