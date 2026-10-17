import {antenatalNoteSaved,antenatalAmendmentSaved,antenatalSourceRecords} from '../data/cih-antenatal-source'
import {useEncounterSession} from '../host/encounterArea'
import {sourceWebformHistory,webformSourceOutcomes} from '../data/cih-webforms-source'
import config from '../data/cih-archived-prenatal-config.json'
import {CihSourceDynamicForm,type CihDynamicFormConfig} from './cih-dynamic-form'
import {registerAreaWindow} from './areaWindowRegistry'
import {registerCihDynamicFormChoice,registerCihDynamicSourceChoice} from '../data/cih-dynamic-form-session'
import {usePatient} from '../data/patient-context'
import {useScreenReport} from '../host/screen-state'
import {prenatalRecallOutcomes} from '../data/cih-prenatal-source'
import {cihSavedRecallStore} from '../data/cih-saved-recalls'
export function CihPrenatalSourceBridge(){const p=usePatient(),area=useEncounterSession();antenatalSourceRecords.use();cihSavedRecallStore.use();sourceWebformHistory.use();useScreenReport({...prenatalRecallOutcomes(p.chart),...webformSourceOutcomes(p.chart),cihAntenatalProgressNoteSaved:antenatalNoteSaved(p.chart,area.session.notes),cihAntenatalAmendmentSaved:antenatalAmendmentSaved(p.chart,area.session.notes)});return null}
registerCihDynamicFormChoice(config.catalogWindowId,'cih-archived-prenatal-form',config.formType,config.title)
registerCihDynamicSourceChoice(config.catalogWindowId,config.title+' — Archived MOIS2.27.21','Source editions','Archived90751081; cumulative creator-only documentation; source table114fields')
registerAreaWindow('cih-archived-prenatal-form',props=><CihSourceDynamicForm {...props} config={config as unknown as CihDynamicFormConfig}/>)
