import {quickEntryTemplates,saveQuickEntryTemplate} from './quickEntryTemplates'
/** Current captured titles alias actual TRAINING exported configurations.
 * Vendor values come from the export, not from the blank lower source capture. */
export function seedCihQuickEntrySource(){
 const templates=quickEntryTemplates()
 for(const [id,name,original] of [['pre-visit','HOME RISK ASSESSMENT - PRE-VISIT','PRE-VISIT RISK ASSESSMENT'],['first-visit','HOME RISK ASSESSMENT - FIRST VISIT','HOME RISK ASSESSMENT'],['on-going','HOME RISK ASSESSMENT - ON-GOING','HOME RISK ASSESSMENT'],['discharge','HOME RISK ASSESSMENT - DISCHARGE','HOME RISK ASSESSMENT']]){
  const source=templates.find(template=>template.group==='Chart Preference'&&template.name===original)
  if(source)saveQuickEntryTemplate({...structuredClone(source),id:`cih-source-qe-${id}`,name:name!,description:`CIH112853621 captured title alias of actual TRAINING configuration ${original}; no vendor configuration inferred.`})
 }
}
