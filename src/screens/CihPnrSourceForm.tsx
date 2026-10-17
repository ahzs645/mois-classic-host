import configs from '../data/cih-2014-perinatal-form-configs.json'
import {CihSourceDynamicForm,type CihDynamicFormConfig} from './cih-dynamic-form'
import {registerAreaWindow} from './areaWindowRegistry'
import {registerCihDynamicFormChoice,registerCihDynamicSourceChoice} from '../data/cih-dynamic-form-session'
import {PNR_SOURCE_FORM} from '../data/cih-pnr-source'
const table=configs.find(row=>row.formType==='2014-prenatal')!
const config:CihDynamicFormConfig={...(table as unknown as CihDynamicFormConfig),formType:PNR_SOURCE_FORM,title:'Prenatal Registry and Follow-up',windowTitle:'Prenatal Registry and Follow-up',provenance:'Source120325368 is Yellow/In Process and explicitly says Table9 reference TO FIX. This local training profile reuses the independently exported January2014 Table9 questions without claiming a missing newer table or approved status. Expanded geometry is approximate.',sourceEdition:'CIH120325368 with explicitly selected historicalTable9 adaptation',creatorOnly:true,commitSignature:true,reasonContinueLabel:'Continue',signReasons:['Completed'],unsignReasons:['Correction','Incomplete']}
registerCihDynamicFormChoice('cih-pnr-source',`cih-${PNR_SOURCE_FORM}-form`,PNR_SOURCE_FORM,config.title)
registerCihDynamicSourceChoice('cih-pnr-source',config.title,'Source120325368 — In Process','HistoricalTable9 adaptation explicitly disclosed')
registerAreaWindow(`cih-${PNR_SOURCE_FORM}-form`,props=><CihSourceDynamicForm {...props} config={config}/>)
