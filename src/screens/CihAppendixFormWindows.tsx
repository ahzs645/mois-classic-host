import configs from '../data/cih-appendix-form-configs.json'
import { CihSourceDynamicForm,type CihDynamicFormConfig } from './cih-dynamic-form'
import { registerAreaWindow } from './areaWindowRegistry'
import { registerCihDynamicFormChoice,registerCihDynamicSourceChoice } from '../data/cih-dynamic-form-session'
export const CIH_APPENDIX_FORM_CONFIGS=configs
/** January2014 appendix fields remain distinct from newer clinical form editions. */
for(const config of configs){
 const window=`cih-${config.formType}-form`
 registerCihDynamicFormChoice(config.catalogWindowId,window,config.formType,config.title)
 registerCihDynamicSourceChoice(config.catalogWindowId,(config as {catalogTitle?:string}).catalogTitle??config.title,'Public Health — January2014 standard',`Table ${config.sourceTable} · MOIS2.14.14`)
 registerAreaWindow(window,props=><CihSourceDynamicForm {...props} config={config as unknown as CihDynamicFormConfig}/>)
}
