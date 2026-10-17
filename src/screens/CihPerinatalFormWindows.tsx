import {useState} from 'react'
import configs from '../data/cihPerinatalFormConfigs.json'
import {currentBirthDraftConfig,currentBirthDraftOutcomes} from '../data/cih-current-birth-draft'
import {useEncounterSession} from '../host/encounterArea'
import { CihSourceDynamicForm, type CihDynamicFormConfig } from './cih-dynamic-form'
import { useScreenReport } from '../host/screen-state'
import { usePatient } from '../data/patient-context'
import { useCihSourceDynamicForms } from '../data/cih-dynamic-form-session'
import { registerAreaWindow, type AreaWindowProps } from './areaWindowRegistry'
import { registerCihDynamicFormChoice } from '../data/cih-dynamic-form-session'

/** Complete Field/Definition/Practice Points tables in the six CIH perinatal sources.
 * Matching answer choices come from the existing TRAINING question bank; unknown fields remain text/blank.
 * Derived scores are readonly and are never calculated or inferred. Source IN PROCESS editions remain explicit.
 */
export const CIH_PERINATAL_FORM_CONFIGS = configs
function PerinatalForm({config,...props}:AreaWindowProps & {config:typeof configs[number]}) {
 const patient=usePatient(),area=useEncounterSession()
 const [sourceChart]=useState(patient.chart)
 const [forms] = useCihSourceDynamicForms(patient.chart,config.formType)
 useScreenReport(currentBirthDraftOutcomes(patient.chart,forms,area.activeEncounter))
 const saved=forms.find(form=>form.id===props.args.formId)??forms.at(-1)
 useScreenReport({cihPerinatalProvidedFactsSaved:!!saved && Object.values(saved.values).filter(Boolean).length>=2, cihPerinatalDerivedBlank: !saved || config.readonlyFields.every(key=>!saved.values[key])})
 return <CihSourceDynamicForm {...props} config={currentBirthDraftConfig(sourceChart,config as unknown as CihDynamicFormConfig)}/>
}
for (const config of configs) {
 const window = `cih-${config.formType}-form`
 registerCihDynamicFormChoice(config.catalogWindowId, window, config.formType, config.title)
 registerAreaWindow(window, props => <PerinatalForm {...props} config={config}/>)
}
