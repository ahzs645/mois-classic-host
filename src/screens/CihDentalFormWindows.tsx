import config from '../data/cih-dental-form-config.json'
import {CihSourceDynamicForm,type CihDynamicFormConfig} from './cih-dynamic-form'
import {registerAreaWindow} from './areaWindowRegistry'
import {registerCihDynamicFormChoice,registerCihDynamicSourceChoice} from '../data/cih-dynamic-form-session'
registerCihDynamicFormChoice(config.catalogWindowId,'cih-dental-2026-form',config.formType,config.title)
registerCihDynamicSourceChoice(config.catalogWindowId,'Dental (v2)','Public Health — Dental Documentation Standard','MOIS02.30.35 ·2026captured edition')
registerAreaWindow('cih-dental-2026-form',props=><CihSourceDynamicForm {...props} config={config as unknown as CihDynamicFormConfig}/>)
