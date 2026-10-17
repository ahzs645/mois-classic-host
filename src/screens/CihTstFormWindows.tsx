import {tbComplementKind,TB_NOT_ELIGIBLE_REASON,TB_TST_ADMIN_FIELDS,TB_COMPLEMENT_EDITION} from '../data/cih-tb-screening-complements'
import {usePatient} from '../data/patient-context'
import {StageMessageBox} from './StageWindow'
import { CihSourceDynamicForm, type CihDynamicFormConfig } from './cih-dynamic-form'
import { registerAreaWindow, type AreaWindowProps } from './areaWindowRegistry'
import { registerCihDynamicFormChoice } from '../data/cih-dynamic-form-session'

/** CIH212274063 Appendices A/B. Blank unassessed fields remain blank; no scoring or clinical interpretation. */
export const CIH_TST_ADMINISTER_CONFIG: CihDynamicFormConfig = {
 formType:'tst-administer', title:'TUBERCULIN SKIN TEST ADMINISTER', provenance:'Tuberculosis (TB) Screening Documentation Standard · Appendix A · source version 14. Local source-defined fields; original form geometry is approximate.',
 sectionTitle:'Appendix A: Tuberculin Skin Test Administer',
 initialValues:{'tst-strength':'5 TU','tst-dose':'0.1mls'},
 fieldInstructions:{'tst-population-risk':'Select the appropriate reason. If it does not match the source options, use Not Applicable and complete General Reason for Exam User.','tst-general-reason':'Complete if Population at Risk does not fit; otherwise indicate Not Applicable.','tst-consent-detail':'Document the name and relationship of the person giving consent or the reason consent was not obtained.','tst-strength':'Source default is 5 TU; record only the documented fictional product details.','tst-dose':'Source default is 0.1mls; this prototype does not recommend or administer a dose.','tst-clinical-comments':'Relevant assessment details not covered in other sections. Do not select the Patient’s Interventions hyperlink.'},
 mandatory:['tst-date-given','tst-facility','tst-informed-consent','tst-antigen','tst-lot','tst-expiry','tst-route','tst-site'],
 fields:[
 ['tst-population-risk','Population at Risk Reason for Exam',''],
 ['tst-general-reason','General Reason for Exam User',''],
 ['tst-contact-type','Contact Type',''],
 ['tst-other-contact','Other Tb Contact','yes|no'],
 ['tst-ever-tb','Has client ever had TB',''],
 ['tst-preventative-treatment','Preventative Treatment',''],
 ['tst-not-testing','Reason for not testing client',''],
 ['tst-recent-illness','Has client had recent illness','yes|no'],
 ['tst-illness-date','Date of recent illness',''],
 ['tst-illness-symptoms','Recent illness symptoms',''],
 ['tst-date-given','Date TST given',''],
 ['tst-facility','Facility TST administered at',''],
 ['tst-informed-consent','Informed Consent','yes|no'],
 ['tst-consent-detail','Consent for TST',''],
 ['tst-antigen','TB Serum Antigen','PPD'],
 ['tst-lot','Lot Number',''],
 ['tst-expiry','Expiry date of Agent',''],
 ['tst-strength','Test Strength',''],
 ['tst-dose','Dose',''],
 ['tst-route','Route of Administration','intradermal'],
 ['tst-site','Body site',''],
 ['tst-clinical-comments','Clinical Comments',''],
 ],
}
export const CIH_TST_READ_CONFIG: CihDynamicFormConfig = {
 formType:'tst-read',title:'TUBERCULIN SKIN TEST READ',provenance:'Tuberculosis (TB) Screening Documentation Standard · Appendix B · source version 14. Local source-defined fields; original form geometry is approximate.',
 sectionTitle:'Appendix B: Tuberculin Skin Test Read',
 fieldInstructions:{'tst-read-date':'Complete even if client is a no show.','tst-read-by':'Complete even if client is a no show.','tst-reaction-mm':'Complete unless client no shows.','tst-interpreted-results':'Use the clinician-supplied interpretation. For a no show select Not Reported and explain in Follow up comments.','tst-no-cxr-reason':'Complete when CXR is recommended but the client is not sent.','tst-follow-up-comments':'Include details of follow up or why client was a no show. Do not select the Patient’s Interventions hyperlink.'},
 mandatory:['tst-read-date','tst-read-by'],
 fields:[
 ['tst-read-date','Date Read',''],
 ['tst-read-by','Read By',''],
 ['tst-reaction-mm','Reaction Size (mm)',''],
 ['tst-interpreted-results','Interpreted Results',''],
 ['tst-follow-up','Follow up',''],
 ['tst-no-cxr-reason','Reason for not having CXR',''],
 ['tst-follow-up-comments','Follow up comments',''],
 ],
}
function Administer(props:AreaWindowProps){const {chart}=usePatient(),notEligible=tbComplementKind(chart)==='noteligible';const config:CihDynamicFormConfig=notEligible?{...CIH_TST_ADMINISTER_CONFIG,sourceEdition:TB_COMPLEMENT_EDITION,creatorOnly:true,initialValues:{},mandatory:['tst-not-testing'],readonlyFields:TB_TST_ADMIN_FIELDS,signReasons:['completed'],provenance:'Source150930018 MOIS02.30.35 — provided not-eligible branch. AppendixA source-field contract is reused; no administration defaults or clinical eligibility decision.',fieldInstructions:{...CIH_TST_ADMINISTER_CONFIG.fieldInstructions,'tst-not-testing':'Record only the supplied clinician reason. '+TB_NOT_ELIGIBLE_REASON}}:CIH_TST_ADMINISTER_CONFIG;return <CihSourceDynamicForm {...props} config={config}/>}
function Read(props:AreaWindowProps){const {chart}=usePatient(),kind=tbComplementKind(chart);if(kind==='noteligible')return <StageMessageBox id='tb-read-not-required' title='Tuberculin Skin Test Read' icon='info' buttons={[{label:'Ok',value:'ok',id:'tb-read-not-required-ok'}]} onClose={()=>props.close()}>The supplied clinician decision says this client is not eligible for TST. The source states that no Read form is required; no Read record has been created. No eligibility assessment is computed here.</StageMessageBox>;return <CihSourceDynamicForm {...props} config={kind==='recall'?{...CIH_TST_READ_CONFIG,creatorOnly:true,sourceEdition:TB_COMPLEMENT_EDITION,signReasons:['completed']}:CIH_TST_READ_CONFIG}/>}
registerCihDynamicFormChoice('1400','cih-tst-administer-form','tst-administer','Tuberculin Skin Test Administer')
registerCihDynamicFormChoice('1500','cih-tst-read-form','tst-read','Tuberculin Skin Test Read')
registerAreaWindow('cih-tst-administer-form',Administer)
registerAreaWindow('cih-tst-read-form',Read)
