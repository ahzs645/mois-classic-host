import configs from '../data/cih-2014-perinatal-form-configs.json'
import { CihSourceDynamicForm,type CihDynamicFormConfig } from './cih-dynamic-form'
import { registerAreaWindow } from './areaWindowRegistry'
import { registerCihDynamicFormChoice,registerCihDynamicSourceChoice } from '../data/cih-dynamic-form-session'
/** Exact older source tables remain separate from newer perinatal assessment standards. */
for(const config of configs){
 const window=`cih-${config.formType}-form`
 registerCihDynamicFormChoice(config.catalogWindowId,window,config.formType,config.title)
 registerCihDynamicSourceChoice(config.catalogWindowId,config.title,'Public Health — January2014 standard',`Table ${config.sourceTable} · MOIS2.14.14`)
 registerAreaWindow(window,props=><CihSourceDynamicForm {...props} config={config as unknown as CihDynamicFormConfig}/>)
}
