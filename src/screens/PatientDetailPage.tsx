import {coreDatasetKind} from '../data/cih-core-datasets'
import {isMinimumHccUnknown,minimumHccUnknownRelationshipRows,minimumHccUnknownOutcomes} from '../data/cih-minimum-hcc-unknown'
import {phaseIICleanupFollowups,phaseIICleanupFollowupOutcomes,beginPhaseIIAaiCleanup} from '../data/cih-phaseii-cleanup-followups'
import {isPhaseIICompositions} from '../data/cih-phaseii-compositions'
import {PHASEII_LEGACY_STATUSES,phaseIILegacyDemographicOutcomes} from '../data/cih-phaseii-legacy-demographic'
import {CihPhaseIILegacyRaceLookup} from './CihPhaseIILegacyRaceLookup'
import {isCihDeterminantsSource,cihDohSocioeconomicValues,cihDeterminantsSourceOutcomes} from '../data/cihDeterminantsSource'
import {useDeterminants} from '../data/determinants'
import {isCihMrrSource,cihMrrOutcomes} from '../data/cih-mrr-source'
import {isCihIndigenousIdentity,useCihIndigenousIdentityProfile,indigenousIdentityOutcomes} from '../data/cih-indigenous-identity'
import {CihIndigenousIdentityLookup} from './CihIndigenousIdentityLookup'
import { Fragment, useState, type ReactNode } from 'react'
import { usePatient } from '../data/patient-context'
import { useScreenReport } from '../host/screen-state'
import { CihLivingArrangementLookup, CIH_LIVING_ARRANGEMENTS } from './CihLivingArrangementLookup'
import { updatePatient, usePatientSaved } from '../data/patient-edits'
import type { ChartAddressEntry, ChartNameEntry, Patient } from '../data/patients'
import { genderDesignationColumns, genotypicGenderColumns, genotypicGenderRows, preferredGenderRows } from '../data/mois'
import { PBBand, PBInput, PBLookup, PBSelect, PBTextArea, PBCheckbox, PBDataWindow, PBDropDownDataWindow } from '../pb'
import { DemographicLookupDialog, type DemographicTerm } from './DemographicDialogs'
import { CmdButton } from './CmdButton'
import './patient-detail.css'

/* ============================================================================
   Demographics ▸ Patient Detail.

   PROVENANCE: the field audit's DEV captures of this tab, chart 87297
   (evidence/MATRIX-R0082-preferred-gender with the Preferred Gender list
   dropped, MATRIX-R0100-first, MATRIX-R0112-country; MOIS v02.31.23
   b250508). Every measurement below is read off those captures, which are
   painted at 100%:

   - Background Information is a stack of 19px rows in four runs — the three
     Ethnicity rows; the two genders and the four coded fields; Patient
     Adopted / Multi-Gestation; Relationship to Living Arrangements — each
     closed by a single #c9c9c9 hairline, then General Notes. The coded
     fields are 107px past the left edge; a lookup is 194px of field and a
     17px "…", a drop-down 194px (Relationship 115px).
   - Each Ethnicity row is a 55px whose-box (the capture's three read "Self")
     and the ethnicity picked through its "…", which MOIS prints grey: it is
     chosen from the list, never typed.
   - The two genders are drop-down DataWindows (Gender / Description), the
     same lists the Advanced Gender Designations window drops; the field
     shows the code. Their labels are painted yellow once a value is set.
   - Name History is a free-form record: First / Middle / Last at 140px,
     Expiry 82px and a 130 x 39 Note, the record count top right. MOIS prints
     it "1 or 1", not "1 of 1"; that is transcribed as painted.
   - Historical Contact Information pages one address at a time: a blue
     Expiry Date strip ("This is n of m records" at its right), then three
     right-aligned label columns, the second address line unlabelled, and a
     vertical scroll bar down the right edge that pages the records. The
     captures stop at Province / Cell; the Postal Code, Country, Ext. and Fax
     rows below them (the audit sheet's R0111, R0112, R0117) were never on
     screen and keep the widths of the rows above.                         */

/** the hairline MOIS closes each run of Background Information with */
const Rule = () => <div className="pb-patient-detail__rule" />

/* DEV MATRIX-R0087/R0090/R0091 ui-original.png, archived in Mois/outputs.
   These are the visible choices, not a claim about every site's vocabulary.
   The final two Education values are clipped in the capture and no local
   export supplies their full strings, so they are not offered as new values.
   Existing chart values remain displayed without rewriting them. */
const FIRST_NATION_STATUSES = ['Asked, but unknown', 'Asked, not provided', 'Non-status Indian', 'Not Asked', 'Status Indian', 'Unknown', 'Asked, does not identify as First Nations']
const RELATIONSHIP_ROWS = [
  { code: 'C', description: 'Common-Law' }, { code: 'D', description: 'Divorced' },
  { code: 'M', description: 'Married' }, { code: 'O', description: 'Other' }, { code: 'S', description: 'Single' },
]
const EDUCATION_ROWS = ['PRIMARY EDUCATION (GRADE 1 TO 3)', 'GRADE 4', 'GRADE 5', 'GRADE 6', 'GRADE 7', 'GRADE 8', 'GRADE 9', 'GRADE 10 OR EQUIVALENT', 'GRADE 11', 'GRADE 12', 'NOT ENROLLED', 'OTHER EDUCATIONAL ENGAGEMENT']
  .map(value => ({ value, description: '' }))

/** one Background Information row: 107px of label, then the control */
function BgRow({ label, flagged, children }: { label: ReactNode; flagged?: boolean; children: ReactNode }) {
  return <div className="pb-patient-detail__bgrow">
    <span className="pb-patient-detail__lbl"><span className={flagged ? 'pb-flag' : undefined}>{label}</span></span>{children}
  </div>
}

export function PatientDetailPage() {
  const patient = usePatient()
  useDeterminants(patient.chart)
  useScreenReport(cihDeterminantsSourceOutcomes(patient.chart))
  useCihIndigenousIdentityProfile()
  const indigenous=isCihIndigenousIdentity(patient.chart),legacy=isPhaseIICompositions(patient.chart)
  const [legacyLookup,setLegacyLookup]=useState(false)
  const [indigenousLookup,setIndigenousLookup]=useState<'self'|'father'|'mother'|null>(null)
  const saved=usePatientSaved(patient.chart)
  const relationshipRows=[...RELATIONSHIP_ROWS,...minimumHccUnknownRelationshipRows(patient.chart)]
  useScreenReport(minimumHccUnknownOutcomes(patient))
  phaseIICleanupFollowups.use()
  useScreenReport({...phaseIICleanupFollowupOutcomes(patient),...phaseIILegacyDemographicOutcomes(patient),...indigenousIdentityOutcomes(patient),...cihMrrOutcomes(patient),cihCchLivingSaved:saved&&CIH_LIVING_ARRANGEMENTS.some(r=>!!r.quick&&r.value===patient.livingArrangements)})
  const [addressIndex, setAddressIndex] = useState(0)
  const [nameIndex, setNameIndex] = useState(0)
  const [lookup, setLookup] = useState<{ label: string; value: string; options: string[]; pick: (value: string) => void } | null>(null)
  const change = (patch: Partial<Patient>) => updatePatient(patient.chart, patch)
  const addresses = patient.addressHistory ?? []
  const names = patient.nameHistory ?? []
  const ai = Math.min(addressIndex, Math.max(0, addresses.length - 1))
  const ni = Math.min(nameIndex, Math.max(0, names.length - 1))
  const addr = addresses[ai] ?? {}
  const changeAddress = (field: keyof ChartAddressEntry, value: string) => change({ addressHistory: addresses.map((a, i) => i === ai ? { ...a, [field]: value } : a) })
  const changeName = (index: number, field: keyof ChartNameEntry, value: string) => change({ nameHistory: names.map((n, i) => i === index ? { ...n, [field]: value } : n) })
  /** a coded field: a 194px drop-down, or a 211px lookup ("…" included) */
  const coded = (key: keyof Patient, label: string, options?: string[], w = 194) => {
    const value = String(patient[key] ?? '')
    return <BgRow label={`${label}:`} key={key}>{options
      ? <PBSelect data-tutorial-id={isMinimumHccUnknown(patient.chart)&&key==='firstNationStatus'?'host.mois.field.minimum-hcc-first-nation-status':legacy&&key==='firstNationStatus'?'host.mois.field.phaseii-legacy-first-nation-status':indigenous&&key==='firstNationStatus'?'host.mois.field.cih-indigenous-first-nation-status':undefined} aria-label={label} w={w} options={[...new Set(['', ...options, value])]} value={value} onChange={e => change({ [key]: e.target.value })} />
      : <PBLookup fieldId={isCihMrrSource(patient.chart)&&key==='livingArrangements'?'host.mois.field.patient-detail-living-arrangements':undefined} name={`patient-detail-${key}`} w={211} value={value} readOnly={key === 'firstLanguage'} onChange={v => change({ [key]: v })}
        onDots={() => setLookup({ label, value, options: key === 'firstLanguage' ? ['ENGLISH', 'FRENCH', ...(value ? [value] : [])] : value ? [value] : [], pick: v => change({ [key]: v }) })} />}</BgRow>
  }
  const gender = (kind: 'preferred' | 'genotypic') => {
    const rows = kind === 'preferred' ? preferredGenderRows : genotypicGenderRows
    const value = patient.genderDesignations?.[kind] ?? ''
    return <PBDropDownDataWindow w={59} listW={kind === 'preferred' ? 176 : 224} value={value} display="gender"
      rows={rows} columns={kind === 'preferred' ? genderDesignationColumns : genotypicGenderColumns}
      tutorialId={`host.mois.field.patient-detail-${kind}-gender`}
      onSelect={r => change({ genderDesignations: { ...patient.genderDesignations, [kind]: r.gender } })} />
  }
  return <div className={`pb-patient-detail${coreDatasetKind(patient.chart)==='hcc'?' pb-patient-detail--hcc-source':''}`} data-tutorial-id="host.mois.patient-detail">
    <div className="pb-patient-detail__upper">
      <div className="pb-groupbox pb-patient-detail__background"><PBBand>Background Information</PBBand>
        <div className="pb-patient-detail__bg">
          {/* self, father, mother — the order art. 301177 (`13d38c58…png`,
              `e3b55814…png`) and the header comment in DemographicsView give */}
          {(['self', 'father', 'mother'] as const).map(who => {
            const ethnicity = patient.ethnicity?.[who] ?? {}
            const set = (patch: Partial<typeof ethnicity>) => change({ ethnicity: { ...patient.ethnicity, [who]: { ...ethnicity, ...patch } } })
            return <div className="pb-patient-detail__ethnicity" key={who}><span>Ethnicity:</span>
              <PBInput data-tutorial-id={legacy&&who==='self'?'host.mois.field.phaseii-legacy-ethnicity-type':indigenous?`host.mois.field.cih-indigenous-provider-${who}`:undefined} aria-label={`${who} ethnicity type`} w={55} value={ethnicity.type ?? ''} onChange={e => set({ type: e.target.value })} />
              <span className="pb-patient-detail__race">
                <PBLookup fieldId={legacy&&who==='self'?'host.mois.field.ethnicity-self':undefined} name={`ethnicity-${who}`} w={154} value={ethnicity.race ?? ''} readOnly={!(legacy&&who==='self')} onChange={value=>{if(legacy&&who==='self'&&value===''){beginPhaseIIAaiCleanup(patient);set({race:'',category:'',code:'',codeSystem:'',lookupProvenance:'',selfIdd:false})}}}
                  onDots={() => legacy&&who==='self'?setLegacyLookup(true):indigenous ? setIndigenousLookup(who) : setLookup({ label: `${who} ethnicity`, value: ethnicity.race ?? '', options: ['CANADIAN INDIAN (FIRST NATIONS)', 'LATIN AMERICAN HISPANIC', 'INUIT'], pick: race => set({ race }) })} />
              </span>
              <span data-tutorial-id={indigenous?`host.mois.field.cih-indigenous-self-id-${who}`:undefined}><PBCheckbox label="Self ID'd" checked={ethnicity.selfIdd ?? false} onChange={e => set({ selfIdd: e })} /></span>
            </div>
          })}
          <Rule />
          <div className="pb-patient-detail__genders">
            <span className="pb-patient-detail__lbl"><span className={patient.genderDesignations?.preferred ? 'pb-flag' : undefined}>Preferred Gender:</span></span>
            {gender('preferred')}
            <span className="pb-patient-detail__lbl pb-patient-detail__lbl--genotypic"><span className={patient.genderDesignations?.genotypic ? 'pb-flag' : undefined}>Genotypic Gender:</span></span>
            {gender('genotypic')}
          </div>
          {coded('countryOrigin', 'Country Origin')}{coded('firstLanguage', 'First Language')}
          <BgRow label="Religion:"><PBInput aria-label="Religion" w={194} value={patient.religion ?? ''} onChange={e => change({ religion: e.target.value })} /></BgRow>
          {coded('firstNationStatus', 'First Nation Status', legacy?PHASEII_LEGACY_STATUSES:FIRST_NATION_STATUSES)}
          <Rule />
          <BgRow label="Patient Adopted:">
            <PBCheckbox tutorialId={patient.chart==='900196'?'host.mois.field.inactivation-adopted':undefined} label="Yes" checked={patient.adopted ?? false} onChange={e => change({ adopted: e })} />
            <span className="pb-patient-detail__gestation">Multi-Gestation:</span>
            <PBCheckbox label="Yes" checked={patient.multiGestation ?? false} onChange={e => change({ multiGestation: e })} />
          </BgRow>
          <Rule />
          <BgRow label="Relationship:"><PBDropDownDataWindow w={115} listW={207}
            columns={[{ key: 'code', header: 'Code', width: 54 }, { key: 'description', header: 'Description' }]}
            rows={relationshipRows} display="description" value={relationshipRows.find(row => row.code === patient.relationshipStatus)?.description ?? patient.relationshipStatus ?? ''}
            tutorialId="host.mois.field.patient-detail-relationship"
            onSelect={row => change({ relationshipStatus: row.code })} /></BgRow>
          <BgRow label="Education Level:"><PBDropDownDataWindow w={194} listW={528}
            columns={[{ key: 'value', header: 'Value', width: 204 }, { key: 'description', header: 'Description' }]}
            rows={EDUCATION_ROWS} display="value" value={patient.educationLevel ?? ''}
            tutorialId="host.mois.field.patient-detail-education"
            onSelect={row => change({ educationLevel: row.value })} /></BgRow>
          {coded('socioeconomic', 'Socioeconomic')}{isCihDeterminantsSource(patient.chart)&&<div style={{padding:6,fontSize:11}} data-tutorial-id="host.mois.group.cih-doh-socioeconomic-synced">Have you struggled making ends meet at EOM?: <b>{cihDohSocioeconomicValues(patient.chart).endsMeet||'NOT DOCUMENTED'}</b><br/>Suspect significant Socioeconomic challenges: <b>{cihDohSocioeconomicValues(patient.chart).challenges||'NOT DOCUMENTED'}</b><br/>Actual synchronized source responses; no unprovided combined socioeconomic classification is inferred.</div>}{coded('livingArrangements', 'Living Arrangements')}
          <Rule />
          {/* tdt_chart.str_note, the column the Demographics tab's General Notes
              also shows — painted in the fixed-pitch face there and here */}
          <div className="pb-patient-detail__bgrow pb-patient-detail__notes"><span className="pb-patient-detail__lbl">General Notes:</span>
            <PBTextArea aria-label="Patient detail general notes" rows={4} value={patient.generalNotes ?? ''} onChange={e => change({ generalNotes: e.target.value })} /></div>
        </div>
      </div>
      <div className="pb-patient-detail__histories">
        <div className="pb-groupbox pb-patient-detail__status" data-tutorial-id="host.mois.field.status-history">
          <PBBand>Status History</PBBand><PBDataWindow style={{ flex: 1 }} rows={patient.statusHistory ?? []}
            columns={[{ key: 'code', header: 'Status Code', width: 82 }, { key: 'effective', header: 'Effective', width: 75, align: 'center' }, { key: 'note', header: 'Note', width: 207,render:['900157','900196'].includes(patient.chart)?(r,i)=><PBInput value={r.note??''} data-tutorial-id={`host.mois.field.${patient.chart==='900196'?'inactivation':'census'}-status-history-note-${i+1}`} onChange={e=>change({statusHistory:(patient.statusHistory??[]).map((h,index)=>index===i?{...h,note:e.target.value}:h)})}/>:undefined }]} empty=" " />
        </div>
        <div className="pb-groupbox pb-patient-detail__names" data-tutorial-id="host.mois.field.name-history">
          <PBBand right={<><CmdButton command="new-name-history" size="sm" aria-label="New name history" onClick={() => { change({ nameHistory: [{}, ...names] }); setNameIndex(0) }}>New</CmdButton>
            <CmdButton command="delete-name-history" size="sm" aria-label="Delete name history" disabled={!names.length} onClick={() => change({ nameHistory: names.filter((_, i) => i !== ni) })}>Delete</CmdButton></>}>Name History</PBBand>
          {names.map((n, i) => <div key={i} className={`pb-patient-detail__name ${i === ni ? 'is-current' : ''}`} onFocus={() => setNameIndex(i)} onMouseDown={() => setNameIndex(i)}>
            {(['first', 'middle', 'last'] as const).map(field => <label className={`pb-patient-detail__name-${field}`} key={field}><span>{field}:</span><PBInput data-tutorial-id={`host.mois.field.cih-name-history-${field}-${i + 1}`} aria-label={`Name history ${i + 1} ${field}`} value={n[field] ?? ''} onChange={e => changeName(i, field, e.target.value)} /></label>)}
            <label className="pb-patient-detail__name-expiry"><span>Expiry:</span><PBInput data-tutorial-id={`host.mois.field.cih-name-history-expiry-${i + 1}`} aria-label={`Name history ${i + 1} expiry`} value={n.expiry ?? ''} onChange={e => changeName(i, 'expiry', e.target.value)} /></label>
            <label className="pb-patient-detail__name-note"><span>Note:</span><PBTextArea data-tutorial-id={`host.mois.field.cih-name-history-note-${i + 1}`} aria-label={`Name history ${i + 1} note`} value={n.note ?? ''} onChange={e => changeName(i, 'note', e.target.value)} /></label>
            <span className="pb-patient-detail__name-count">{i + 1} or {names.length}</span>
          </div>)}
        </div>
      </div>
    </div>
    <div className="pb-groupbox pb-patient-detail__addresses" data-tutorial-id="host.mois.field.address-history">
      <PBBand right={<><CmdButton command="new-historical-address" size="sm" aria-label="New historical address" onClick={() => { change({ addressHistory: [{}, ...addresses] }); setAddressIndex(0) }}>New</CmdButton>
        <CmdButton command="delete-historical-address" size="sm" aria-label="Delete historical address" disabled={!addresses.length} onClick={() => change({ addressHistory: addresses.filter((_, i) => i !== ai) })}>Delete</CmdButton></>}>Historical Contact Information</PBBand>
      <div className="pb-patient-detail__record">
        <div className="pb-patient-detail__record-body">
          <div className="pb-patient-detail__expiry"><strong>Expiry Date:</strong>
            <PBInput aria-label="Historical address expiry" w={89} align="center" disabled={!addresses.length} value={addr.expiry ?? ''} onChange={e => changeAddress('expiry', e.target.value)} />
            <span className="pb-row__spacer" /><strong>This is {addresses.length ? ai + 1 : 0} of {addresses.length} records</strong></div>
          <div className="pb-patient-detail__contact-grid">
            {([
              [['address', 'Address:'], ['address2', ''], ['city', 'City:'], ['province', 'Province:'], ['postal', 'Postal Code:'], ['country', 'Country:']],
              [['home', 'Home:'], ['work', 'Work:'], ['other', 'Other:'], ['cell', 'Cell:'], ['ext', 'Ext.:'], ['fax', 'Fax:']],
              [['emailHome', 'eMail (H):'], ['emailWork', 'eMail (W):'], ['note', 'Note:']],
            ] as [keyof ChartAddressEntry, string][][]).map((fields, col) => fields.map(([field, label], row) => <Fragment key={field}>
              <span className="pb-patient-detail__clabel" style={{ gridColumn: col * 2 + 1, gridRow: row + 1 }}>{label}</span>
              {field === 'note'
                ? <PBTextArea aria-label={`Historical ${label.replace(':', '')}`} disabled={!addresses.length} value={addr[field] ?? ''} onChange={e => changeAddress(field, e.target.value)}
                  style={{ gridColumn: col * 2 + 2, gridRow: `${row + 1} / span 4`, width: '100%', height: '100%' }} />
                : <PBInput aria-label={`Historical ${field}`} disabled={!addresses.length} value={addr[field] ?? ''} onChange={e => changeAddress(field, e.target.value)}
                  className={`pb-patient-detail__c-${field}`} style={{ gridColumn: col * 2 + 2, gridRow: row + 1 }} />}
            </Fragment>))}
          </div>
        </div>
        {/* the record pager is the DataWindow's own vertical scroll bar */}
        <div className="pb-patient-detail__vscroll">
          <button type="button" aria-label="Previous historical address" disabled={ai === 0} onClick={() => setAddressIndex(ai - 1)}>
            <svg width="9" height="5" viewBox="0 0 9 5" aria-hidden><path d="M0.5 4.5 4.5 0.5 8.5 4.5" fill="none" stroke="currentColor" /></svg>
          </button>
          <span className="pb-patient-detail__vscroll-track">
            {addresses.length > 1 && <span className="pb-patient-detail__vscroll-thumb" style={{ top: `${(ai / addresses.length) * 100}%`, height: `${100 / addresses.length}%` }} />}
          </span>
          <button type="button" aria-label="Next historical address" disabled={ai >= addresses.length - 1} onClick={() => setAddressIndex(ai + 1)}>
            <svg width="9" height="5" viewBox="0 0 9 5" aria-hidden><path d="M0.5 0.5 4.5 4.5 8.5 0.5" fill="none" stroke="currentColor" /></svg>
          </button>
        </div>
      </div>
    </div>
    {legacyLookup&&<CihPhaseIILegacyRaceLookup onClose={()=>setLegacyLookup(false)} onPick={term=>change({ethnicity:{...patient.ethnicity,self:{...patient.ethnicity?.self,...term}}})}/>}
    {indigenousLookup&&<CihIndigenousIdentityLookup onClose={()=>setIndigenousLookup(null)} onPick={term=>{const who=indigenousLookup!;change({ethnicity:{...patient.ethnicity,[who]:{...patient.ethnicity?.[who],race:term.term,code:term.code,category:term.category,codeSystem:term.codeSystem,lookupProvenance:'CDC-RACE'}}})}}/>}
    {lookup?.label==='Living Arrangements' ? <CihLivingArrangementLookup onSelect={lookup.pick} onClose={()=>setLookup(null)}/> : lookup && <DemographicLookupDialog tutorialPrefix={lookup.label === 'First Language' ? 'cih-standard-language' : undefined} title={lookup.label} value={lookup.value}
      rows={[...new Set([...lookup.options, lookup.value].filter(Boolean))].map(term => ({ term, category: lookup.label.toUpperCase(), code: '', system: 'MOIS' } satisfies DemographicTerm))}
      onPick={r => { lookup.pick(r.term); setLookup(null) }} onClose={() => setLookup(null)} />}
  </div>
}
