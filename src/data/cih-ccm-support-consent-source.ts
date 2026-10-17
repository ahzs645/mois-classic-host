import {carePlanRecords} from './carePlanRecords'
import {CIH_CCM_DISCLOSURE_TERMS,CIH_CCM_CONSENT_START,CIH_CCM_CONSENT_END} from './cih-ccm-consent-contract'
import {cihCcmSource,isCihCcmSource} from './cih-ccm-source'
import {cihCcmSiblingServiceOutcomes} from './cih-ccm-service-source'
import {censusInitialEncounterSession} from './cih-census-encounters'
/** Verifies two already supplied administrative records. It does not grant
 * eligibility, determine consent or prevent a user documenting a service. */
export function cihCcmSupportConsentOutcomes(chart:string):Record<string,boolean>{
 if(!isCihCcmSource(chart)||!['cii','cn'].includes(cihCcmSource.get().kind??''))return{}
 const service=cihCcmSiblingServiceOutcomes(chart),encounter=censusInitialEncounterSession(chart)?.saved.find(row=>row.id==='500002'),preferences=carePlanRecords(chart).preferences
 const matches=(index:0|1,event:'ACT133'|'ACT134')=>service.cihCcmSiblingServiceSaved===true&&service.cihCcmSiblingServiceEvent===event&&encounter?.date===CIH_CCM_CONSENT_START&&preferences.some(p=>p.type.toUpperCase()==='DISCLOSURE'&&p.subject==='OTHER'&&p.identifiedBy==='Concept'&&!p.code&&p.concept===CIH_CCM_DISCLOSURE_TERMS[index].description&&p.instruction==='ALLOW'&&p.form==='PHONE'&&p.by==='CLIENT'&&p.showOnDemo&&p.start===CIH_CCM_CONSENT_START&&p.end===CIH_CCM_CONSENT_END)
 return {cihCcmFnhaDisclosureAndServiceSaved:matches(0,'ACT133'),cihCcmMnbcDisclosureAndServiceSaved:matches(1,'ACT134')}
}
