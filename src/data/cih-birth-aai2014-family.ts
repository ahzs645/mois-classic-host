import type {CihHearingForm} from './cih-dynamic-form-session'
import type {EncounterSession} from '../host/encounterArea'
import {birth2014Outcomes,BIRTH2014_LOCATION} from './cih-birth2014-source'
import {aai2014ComplementOutcomes,isBirthAai2014Family} from './cih-aai2014-complements'
import {cihAai2014Records} from './cihAai2014'
/** Two independently supplied responses; no identity or residence is inherited from a family link. */
export function birthAai2014FamilyOutcomes(mother:readonly CihHearingForm[],baby:readonly CihHearingForm[],ms:EncounterSession,bs:EncounterSession){
 const location=mother.some(m=>m.values['responsible-site']===BIRTH2014_LOCATION.name)&&baby.some(b=>b.values['responsible-site']===BIRTH2014_LOCATION.name&&b.values.sdl===BIRTH2014_LOCATION.sdl&&b.values.authority===BIRTH2014_LOCATION.authority&&b.values.hsda===BIRTH2014_LOCATION.hsda&&b.values.branch===BIRTH2014_LOCATION.branch)
 const response=(chart:string)=>{const a=cihAai2014Records(chart)[0],c=aai2014ComplementOutcomes(chart);return a?.response==='Yes'&&a.identification==='Does not specify'&&a.reserve==='Yes'&&a.reserveBand==='Takla Lake First Nation'&&c.cihAai2014ReserveConnectionSaved&&c.cihAai2014AborgConnectionSaved}
 const sameBirth=isBirthAai2014Family()&&birth2014Outcomes(mother,baby,ms,bs).cihBirth2014ViableReciprocalLinks===true&&location
 return{cihBirthAai2014SameFormsAndLocations:sameBirth,cihBirthAai2014MotherConfirmed:isBirthAai2014Family()&&response('900102'),cihBirthAai2014ChildConfirmed:isBirthAai2014Family()&&response('900101'),cihBirthAai2014FamilyCompositionSaved:sameBirth&&response('900102')&&response('900101')&&aai2014ComplementOutcomes('900101').cihAai2014SuppliedUnder19RiskSaved}
}
