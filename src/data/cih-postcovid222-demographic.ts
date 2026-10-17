import type {EncounterSession} from '../host/encounterArea'
import {DESKTOP_PROVIDER_DEFAULT} from './session'
import type {RecordedObservation} from './determinants'
import {createStore} from './sessionStore'
import type {Patient} from './patients'
import {isPatientSaved,patientSavedEdits} from './patient-edits'
import {cihOrders} from './cih-order-records'
import {censusInitialEncounterSession} from './cih-census-encounters'
import {cihRows,cihGroupSaved} from '../screens/cih-demographics-session'
import {indigenousIdentityOutcomes,enableCihIndigenousIdentity} from './cih-indigenous-identity'
import {enableCihDeterminantsSource} from './cihDeterminantsSource'
import {readDeterminants} from './determinants'
import {POSTCOVID_ORDER,POSTCOVID_CHART} from './cih-postcovid-contract'
import * as C from './cih-postcovid222-demographic-contract'
export const postCovid222Demographic=createStore(()=>({enabled:false,orders:'',encounters:''}))
export function enablePostCovid222Demographic(fixture:string){if(fixture!==C.POSTCOVID222_DEMOGRAPHIC_FIXTURE)return;enableCihIndigenousIdentity(POSTCOVID_CHART);enableCihDeterminantsSource(POSTCOVID_CHART,'110298211');postCovid222Demographic.set({enabled:true,orders:JSON.stringify(cihOrders(null,POSTCOVID_CHART)),encounters:JSON.stringify(censusInitialEncounterSession(POSTCOVID_CHART))})}
/** Original records remain byte-identical. The native DOH panel adds only its
 * exact own source-ID Measures rows; current-row selection is view state. */
function retainedPostCovid222Encounter(priorText:string,current:EncounterSession|null,observations:RecordedObservation[]){
 if(!priorText||!current)return false;const prior=JSON.parse(priorText) as EncounterSession|null;if(!prior)return false;
 const originalIds=new Set(prior.measureRows.map(row=>row.id));const added=current.measureRows.filter(row=>!originalIds.has(row.id));
 if(added.length!==observations.length||new Set(added.map(row=>row.id)).size!==added.length)return false;
 for(const observation of observations){const row=added.find(row=>row.id===observation.sourceId);if(!row||!observation.sourceId||originalIds.has(observation.sourceId))return false;const expected:Record<string,string>={id:observation.sourceId,collected:observation.collected,by:DESKTOP_PROVIDER_DEFAULT,code:observation.code,test:observation.name,value:observation.value,flag:'-',units:'',status:'F',clip:'-',marker:'-',cih_doh_source_id:observation.sourceId,cih_doh_time:'09:00'};if(Object.keys(row).length!==Object.keys(expected).length||Object.keys(expected).some(key=>row[key]!==expected[key]))return false;}
 // MeasuresView selects an own newly published row and points the taskbar at
 // that same row. This target is view state; persisted attachments and their
 // Encounter bindings below still have to match the original byte-for-byte.
 const selected=current.measureSelected,ownSelected=selected&&added.find(row=>row.id===selected.id);
 const selectedMatches=!!ownSelected&&Object.keys(selected!).length===Object.keys(ownSelected).length&&Object.keys(ownSelected).every(key=>selected![key]===ownSelected[key]);
 const ownViewTarget=selectedMatches&&current.attachTarget==='measure:'+selected!.id;
 if(current.attachTarget!==prior.attachTarget&&!ownViewTarget)return false;
 const{measureSelected:_priorSelection,...original}=prior;const{measureSelected:_currentSelection,...retained}=current;
 return JSON.stringify({...retained,attachTarget:prior.attachTarget,measureRows:current.measureRows.filter(row=>originalIds.has(row.id))})===JSON.stringify(original);
}
export function postCovid222DemographicOutcomes(patient:Partial<Patient>):Record<string,boolean>{const chart=patient.chart??'',state=postCovid222Demographic.get();if(!state.enabled||chart!==POSTCOVID_CHART)return{};const saved=patientSavedEdits(chart),current={...patient,...saved,chart},ids=indigenousIdentityOutcomes(current),connections=cihRows(chart,'connection',[],true),doh=readDeterminants(chart),observations=doh.observations,employment=doh.saved.employment??[],education=doh.saved.education??[],has=(name:string,value:string)=>observations.filter(r=>r.name===name&&r.value===value&&r.collected===C.POSTCOVID222_DEMOGRAPHIC_DATE&&r.code===''&&!!r.sourceId).length===1;
 const nativeIdentity=isPatientSaved(chart)&&current.first==='POSTCOVID SOURCE'&&current.last==='TRAINING'&&current.dob==='1988.03.14'&&current.gender==='F'&&current.insurance===C.POSTCOVID222_INITIAL_CONTACT.insurance&&current.insuranceBy==='BC'&&current.bchn===C.POSTCOVID222_INITIAL_CONTACT.bchn,contact=nativeIdentity&&Object.entries(C.POSTCOVID222_NEW_CONTACT).every(([key,value])=>current[key as keyof Patient]===value)&&current.genderDesignations?.preferred==='N'&&current.genderDesignations.genotypic===''&&current.genderDesignations.comment===C.POSTCOVID222_PRONOUNS&&current.genderDesignations.onDemographics?.includes('preferred')===true&&saved.addressHistory?.length===1&&saved.addressHistory.some(r=>r.address===C.POSTCOVID222_INITIAL_CONTACT.address&&r.home===C.POSTCOVID222_INITIAL_CONTACT.home&&r.expiry===C.POSTCOVID222_DEMOGRAPHIC_DATE),identity=nativeIdentity&&current.relationshipStatus==='M'&&ids.cihIndigenousFirstNationsSaved&&ids.cihIndigenousSelfIdentifiedSaved&&ids.cihIndigenousStatusSaved&&ids.cihIndigenousReserveSaved&&ids.cihIndigenousHealthCentreSaved&&cihGroupSaved(chart,'connection')&&connections.length===2&&new Set(connections.map(r=>r.id_connection)).size===2;
 const employmentSaved=employment.length===1&&!!employment[0]?.key&&employment[0].start==='2026.09.01'&&!employment[0].end&&employment[0].occupation==='INSURANCE REPRESENTATIVES'&&employment[0].hrs==='15'&&employment[0].company==='TRAINING COMPANY'&&employment[0].phoneMain==='250.555.0100'&&employment[0].note==='Fictional client-provided employment history; no employment capacity assessed.'&&has('EMPLOYMENT STATUS','EMPLOYED')&&has('TOTAL EMPLOYMENT HRS/WK','11-20 HRS/WK'),educationSaved=education.length===1&&!!education[0]?.key&&education[0].start==='2026.09.01'&&education[0].stop==='2026.09.17'&&education[0].institution==='CORRELIEU SECONDARY SCHOOL'&&education[0].level==='GRADE 11-12'&&education[0].completed==='2026.09.17'&&education[0].enrolledAs==='Full Time'&&has('CURRENT EDUCATIONAL ENGAGEMENT','NOT ENROLLED')&&has('HIGHEST LEVEL OF EDUCATION','GRADE 11-12')&&current.educationLevel==='GRADE 11-12';
 const parents=JSON.stringify(cihOrders(null,chart))===state.orders&&cihOrders(null,chart).some(o=>o.id_order===POSTCOVID_ORDER&&o.id_chart===chart&&o.cih_source_page==='110298211')&&retainedPostCovid222Encounter(state.encounters,censusInitialEncounterSession(chart),observations);
 return{postCovid222ContactSaved:!!contact,postCovid222IdentitySaved:!!identity,postCovid222EmploymentSaved:employmentSaved,postCovid222EducationSaved:educationSaved,postCovid222ProgrammeParentsRetained:parents,postCovid222DemographicCompositionSaved:!!contact&&!!identity&&employmentSaved&&educationSaved&&observations.length===4&&new Set(observations.map(o=>o.sourceId)).size===4&&parents}}
