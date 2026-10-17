import {PBDropDownDataWindow,PBSelect} from '../pb'
/** Source70472669 / cdd2 frames69/108: only the legible captured subset.
 * No full vendor dictionary is implied. Blank/unseen descriptions stay blank.
 * AUD is the observed caption for the already-stored Audiology training value;
 * display mapping never rewrites an existing saved native value. */
export const CONNECTIONS_SOURCE_OBSERVED_ROLES:readonly (readonly [string,string])[]=[["ABORG", "Aboriginal Organization"], ["ADS", "Adult Day Services"], ["AIDP", "Aboriginal Infant Development Program"], ["ALLIED", ""], ["AUD", "Audiology"], ["BCCANCERPRG", "BC Cancer Clinic Prince George"], ["CARDIAC REHAB", "Cardiac Rehabilitation"], ["CASE MANAGER", "Case Manager Home Care"], ["CDC", "Child Development Center"], ["CHIRO", "Chiropractor"], ["CINHC", "Central Interior Native Health Center"], ["CNA", "Clinical Nutrition Adult"], ["CNP", "Clinical Nutrition Paediatrics"], ["COLLEGE", "Post Secondary"], ["COLONOS", "Colonoscopist"], ["COM-RN", "Community Nurse"], ["NP", "Nurse Practitioner"], ["NUT", "Nutritionist/Dietitian"], ["OAT CLINIC", "Opiate Agonist Treatment Clinic"], ["OB", "Obstetrician"], ["ONCOL", "Oncologist"], ["OPHTHO", "Ophthalmologist"], ["OPTO", "Optometrist"], ["PAED", "Paediatrician"], ["PCH", "Primary Care Home"], ["PCIPT", "Primary Care Inter Professional Team"], ["PHDENTAL", "PH Dental"], ["PHYSIO", "Physio"], ["PN PROV", "Prenatal Provider"], ["PNREG", "Prenatal Registry"], ["PODI", "Podiatrist"], ["POP", "Pregnancy Outreach Program"]]
export function CihConnectionsSourceRole({values,value,onValue,tutorialId}:{values:string[];value:string;onValue:(value:string)=>void;tutorialId:string}){
 const retained=[...new Set(values)].filter(Boolean)
 const rows=CONNECTIONS_SOURCE_OBSERVED_ROLES.map(([code,description])=>({code,description,nativeValue:code==='AUD'&&retained.includes('Audiology')?'Audiology':code}))
 for(const nativeValue of retained){if(!rows.some(row=>row.nativeValue===nativeValue))rows.push({code:nativeValue,description:'',nativeValue})}
 rows.sort((a,b)=>a.code<b.code?-1:a.code>b.code?1:0)
 const shown=rows.find(row=>row.nativeValue===value)?.code??value
 return <PBDropDownDataWindow w='100%' listW={370} value={shown} tutorialId={tutorialId} rows={rows} columns={[{key:'code',header:'Connection Role',width:163},{key:'description',header:'Description',width:188}]} onSelect={row=>onValue(row.nativeValue)}/>
}
/** Captured resource six-row popup121/129. Labels are the2020 namespace;
 * values retain the existing native record contract used by all saved checks. */
export const CONNECTIONS_SOURCE_RESOURCES=[{label:'CLINIC',value:'Clinic'},{label:'ORG ROLE (INT)',value:'Org Role (INT)'},{label:'ORGANIZATION (EXT)',value:'Organization (EXT)'},{label:'ORGANIZATION (INT)',value:'Organization (INT)'},{label:'PROVIDER (EXT)',value:'Provider (EXT)'},{label:'PROVIDER (INT)',value:'Provider (INT)'}] as const
export function CihConnectionsSourceResource({value,onValue,tutorialId}:{value:string;onValue:(value:string)=>void;tutorialId:string}){
 // A controlled blank needs a real native option: otherwise the hidden select
 // chooses Clinic and PBSelect's first Clinic pick looks like a no-op. The
 // transient blank sentinel is not one of the six captured popup choices.
 const options=[...(value?[]:[{label:'',value:''}]),...CONNECTIONS_SOURCE_RESOURCES,...(value&&!CONNECTIONS_SOURCE_RESOURCES.some(row=>row.value===value)?[{label:value,value}]:[])]
 return <><style>{'.cih-connections-source-resource-list [role="option"][data-value=""]{display:none}'}</style><PBSelect w='100%' value={value} options={options} data-tutorial-id={tutorialId} listClassName='cih-connections-source-resource-list' listStyle={{minWidth:133}} onChange={e=>onValue(e.target.value)}/></>
}
