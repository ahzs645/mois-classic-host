/* ============================================================================
   The patient chart roster.

   MOIS is a chart-at-a-time application: one chart is open in the Patient
   Chart module and every screen in it — identity strip, patient banners,
   Demographics — reads that one record. The Advanced Lookup Service is how
   the chart is changed, so the emulator needs more than one patient for the
   lookup to mean anything.

   PROVENANCE: transcribed from the Advanced Lookup Service capture in
   `reference/advanced-lookup-service.png` — the training environment's
   Patient Chart List, which is fictional data. Chart 3924 is the record the
   rest of the kit was already built from (PATCH AADAMS): its middle name is
   kept as JULIAN, the way the older encounter captures show it, and its
   BC Health No. and active encounter come from those same captures.

   Gender is not a column in that list; it is assigned here so Demographics
   and the patient banners have something to show.
   ========================================================================= */

/* --- the shapes the Patient Detail tab reads ------------------------------
   Demographics is one chart record plus four history tables beside it. The
   field audit names the column behind every control on the tab
   (`~/github/Mois/outputs/019ff32b…/audit-inventory.json`, subFolder
   "Demographic"), so these follow those columns rather than the screen. */

/** One `tdt_chart.str_race_*` triple: who reported it, the race, and the
    "Self ID'd" tick. Patient Detail paints three of them, one for the
    patient, one for each parent. */
export type Ethnicity = {
  /** Source-selected CDC-RACE provenance; legacy chart triples remain unchanged. */
  code?: string
  category?: string
  codeSystem?: string
  lookupProvenance?: string
  /** `str_race_*_type` — the capture's small "Self" box */
  type?: string
  /** `str_race_*` */
  race?: string
  /** `str_race_*_sid` */
  selfIdd?: boolean
}

/** One `tdt_chart_status` row — Patient Detail ▸ Status History. */
export type ChartStatusEntry = {
  /** str_status_code */
  code?: string
  /** dtm_effective, YYYY.MM.DD */
  effective?: string
  /** str_note */
  note?: string
}

/** One `tdt_chart_name` row — Patient Detail ▸ Name History. */
export type ChartNameEntry = {
  first?: string
  middle?: string
  last?: string
  /** dtm_expiry, YYYY.MM.DD */
  expiry?: string
  note?: string
}

/** One `tdt_chart_address` row — Patient Detail ▸ Historical Contact
    Information. The block pages through these one record at a time. */
export type ChartAddressEntry = {
  /** dtm_expiry */
  expiry?: string
  address?: string
  address2?: string
  city?: string
  province?: string
  postal?: string
  country?: string
  /** str_phone1 */
  home?: string
  /** str_phone2 */
  work?: string
  /** str_phone4 — the block calls it "Other", the chart calls it Pager */
  other?: string
  /** str_phone3 */
  cell?: string
  /** str_phone2_ext */
  ext?: string
  fax?: string
  emailHome?: string
  emailWork?: string
  note?: string
}

export type Patient = {
  /** tdt_chart.chart_no — the identifier MOIS puts on every window */
  chart: string
  /** Opening-chart reminders; a stopped or future reminder does not pop up. */
  reminders?: { code: string; reminder: string; level: string; note: string; due: string; stopped?: boolean }[]
  /** A = active, LU = look-up only */
  status: string
  first: string
  middle: string
  last: string
  alias?: string
  aliasLast?: string
  photo?: string
  /** YYYY.MM.DD, the way MOIS renders dates everywhere */
  dob: string
  gender: 'M' | 'F' | 'X' | 'U' | ''
  /* --- the other gender designations -----------------------------------
     `gender` above is the chart's *administrative* gender. MOIS keeps the
     patient's preferred and genotypic gender beside it, behind the `.*.`
     next to the Gender field, each with its own "Include on Demographics"
     flag — see `reference/advanced-gender-designations.png`. A chart
     carrying one of them is what paints the Gender label yellow. */
  genderDesignations?: {
    /** a code from `preferredGenderRows` (F, M, N) */
    preferred?: string
    /** a code from `genotypicGenderRows` (F, M, XO, XXY, XYY) */
    genotypic?: string
    /** the designations MOIS prints on Demographics */
    onDemographics?: ('administrative' | 'preferred' | 'genotypic')[]
    comment?: string
  }
  /** preferred phone, as typed into the chart — MOIS does not normalise it */
  home?: string
  /* --- Contact Information, as Demographics paints it ------------------
     A host supplies these from the chart it already holds (Webforms projects
     them out of the same PatientScenario a form binds against), so the
     emulator's Demographics window and a form's patient fields never
     disagree. The training roster fills them from the captures. */
  address?: string
  address2?: string
  city?: string
  province?: string
  postal?: string
  country?: string
  work?: string
  workExt?: string
  cell?: string
  /** tdt_chart.str_phone4 — Contact Information ▸ Pager, and the number the
      Historical Contact block calls "Other" */
  pager?: string
  fax?: string
  emailHome?: string
  emailWork?: string
  /** the contact method the chart prefers — MOIS underlines that label */
  preferredPhone?: string
  /** the "Leave Message" flag beside each number */
  homeMessage?: boolean
  workMessage?: boolean

  /* --- Office / Pharmacy / audit --------------------------------------- */
  lastContact?: string
  /** tdt_chart.str_facility_code — Office Information ▸ Facility */
  facility?: string
  /** tdt_chart.str_location_code — Office Information ▸ Location. Distinct
      from `location` below, which is the Chart Loc. the paper file sits in. */
  officeLocation?: string
  /** tdt_chart.str_service_center — Office Information ▸ Service */
  service?: string
  /** Office Information ▸ Invoice Balance. Read-only in MOIS, computed from
      billing rather than stored on the chart; MOIS prints `-` for nothing. */
  invoiceBalance?: string
  pharmacy?: { name?: string; address?: string; phone?: string; fax?: string }
  /** `YYYY.MM.DD  HH:MM  USER` — the window's Created / Last Modified line */
  created?: string
  modified?: string
  /** the chart's coded flags, as the Selected Items grid lists them */
  selectedItems?: { code: string; value: string }[]
  insurance?: string
  /** insurance carrier: BC (MSP), AB, PP (private pay) */
  insuranceBy?: string
  dep?: string
  /** tdt_chart.str_benefit_source — Insurance Information ▸ Benefit Source */
  benefitSource?: string
  bchn?: string
  /** tdt_chart.str_short_note — General Information ▸ Short Note */
  note?: string
  /** tdt_chart.str_note — General Information ▸ General Note. The same column
      feeds Patient Detail ▸ Background Information ▸ General Notes, so both
      windows read this one field. */
  generalNotes?: string
  /** chart location */
  location?: string
  provider?: string
  /** tdt_chart registration date, the "Date:" on Patient Summary */
  registered?: string
  /** the open encounter, when the chart has one */
  encounter?: string

  /* --- Patient Detail ▸ Background Information (all tdt_chart) ----------
     The audit maps every control on that block to a column on the chart
     record, so they belong to the patient rather than to the window. */
  /** str_race_self* / str_race_father* / str_race_mother*, the three
      "Ethnicity:" rows in painting order */
  ethnicity?: { self?: Ethnicity; father?: Ethnicity; mother?: Ethnicity }
  /** str_country_origin */
  countryOrigin?: string
  /** str_language_first */
  firstLanguage?: string
  /** str_religion */
  religion?: string
  /** str_first_nation_status */
  firstNationStatus?: string
  /** str_adopted */
  adopted?: boolean
  /** str_gestation */
  multiGestation?: boolean
  /** str_relationship_status */
  relationshipStatus?: string
  /** str_education_level */
  educationLevel?: string
  /** str_socio_economic */
  socioeconomic?: string
  /** str_live_arrangement — the window's "Living Arrangements:" (the audit
      sheet spells it "Living Arranegments"; the screen does not) */
  livingArrangements?: string

  /* --- Patient Detail's three history tables ---------------------------- */
  /** tdt_chart_status */
  statusHistory?: ChartStatusEntry[]
  /** tdt_chart_name */
  nameHistory?: ChartNameEntry[]
  /** tdt_chart_address */
  addressHistory?: ChartAddressEntry[]

  /* --- Demographics' list tabs -------------------------------------------
     Kept on the chart (and so in `patient-edits`) rather than in the tab's
     own state, so New adds a row that Save keeps and Undo takes back, and so
     Print Demographics and Selected Items read the same rows the tab shows. */
  /** ID Alias ▸ Alias Identification List */
  aliasIds?: AliasIdEntry[]
  /** Associated Parties ▸ Associated Party List */
  associatedParties?: AssociatedPartyEntry[]
  /** WCB Claims ▸ WCB Claim List */
  wcbClaims?: WcbClaimEntry[]
  /** Other Claims ▸ Other Claim List (tdt_claim_other) */
  otherClaims?: OtherClaimEntry[]
  /** Incentives ▸ Incentive Claim List (tdt_claim_incentive) */
  incentiveClaims?: IncentiveClaimEntry[]
  /** Benefits — one row per benefit source / service */
  benefits?: BenefitEntry[]
  /** Settings ▸ Patient Contact Preferences (art. 303800): who the clinic's
      automated notifications reach, in what order, by what method */
  contactPreferences?: ContactPreferenceEntry[]
}

/** One Patient Contact Preferences row. `contact` is PATIENT or the name of
    an associated party picked through Select Secondary Contact. */
export type ContactPreferenceEntry = { reason?: string; order?: string; method?: string; source?: string; contact?: string }

/** One ID Alias row: Code / Description / Value / Effective / Note / Show On Demo. */
export type AliasIdEntry = { code?: string; desc?: string; value?: string; effective?: string; note?: string; demo?: boolean
  /** Alias ID Detail ▸ Comment — its own column on tdt_alias_id, apart from Note */
  comment?: string }

/** One Associated Party. `type` is the Detail pane's Type — art. 301554
    (`4eeb5e4f…png`) and art. 301149 (`0e1c7555…png`) list exactly two:
    Emergency Contact and Next of Kin. The grid prints it as Role. */
export type AssociatedPartyEntry = {
  name?: string; type?: string; relationship?: string; notes?: string
  address?: string; address2?: string; city?: string; province?: string; postal?: string; country?: string
  home?: string; work?: string; ext?: string; cell?: string; pager?: string; preferredPhone?: string
  emailHome?: string; emailWork?: string; homeMessage?: boolean; workMessage?: boolean
  demo?: boolean; carePlan?: boolean
}

/** One WCB claim (art. 301555 `1a4ec3cf…png`, art. 301149). */
export type WcbClaimEntry = {
  doi?: string; claim?: string; area?: string; position?: string; nature?: string; icd9?: string
  employer?: string; isDefault?: boolean
  company?: string; address?: string; city?: string; postal?: string; province?: string; country?: string
  phone?: string; note?: string
  /** Source273057318 body-derived local assignment; no production access or clinical opinion inferred. */
  sourceAssignedPhysician?: string
}

/** One Other Claims row (art. 301149 `fa7212ff…png`): Date Issued / Claim
    Number / Description, e.g. an ICBC claim number for an MVA. */
export type OtherClaimEntry = { issued?: string; claim?: string; desc?: string }

/** One Incentive Claims row (art. 301149 `a0c45e54…png`): the fee code and
    its description, the ICD-9 diagnostic code, the allowable billing
    frequency in months and the Claim Detail memo. */
export type IncentiveClaimEntry = {
  start?: string; end?: string; fee?: string; feeDesc?: string; diag?: string; freq?: string; detail?: string
}

/** One Benefits row (art. 2951102 / 2257761): source, service, dates, and the
    PBF status a change request moves it through. */
export type BenefitEntry = {
  source: string; service: string; description?: string;note?:string
  /** Source167314288 contact/provenance on the actual saved benefit; no numeric vendor ID is inferred. */
  sourceContactInfo?:string;sourcePageId?:string;sourceLiteralOnly?:boolean
  start?: string; stop?: string; stopReason?: string
  status?: 'Requested' | 'Approved' | 'Submitted' | 'Registered' | 'Rejected' | 'Unenrollment Requested'
  deductible?: string; coverage?: string; demo?: boolean; carePlan?: boolean
}

/* --- Training rows on the reference chart ------------------------------------
   The 87288 export carries no ID Alias, Associated Party or Benefits rows
   (see its header), but the lessons that print or edit those tabs need a
   chart that has some, and the v02.31 Patient Summary capture
   (`reference/patient-summary-loaded.png`: ALIAS IDS [16], ASSOCIATED
   PARTIES [8]) shows a working chart carries them. These are synthetic
   training rows, modelled on art. 319687's print sample (`efa54f10…png`:
   NORTHERN HEALTH NUMB, an Emergency Contact mother) and on art. 2951102's
   BC-PBF record; they are marked here so nobody mistakes them for export
   data. */
export const TRAINING_CHART_ROWS: Record<string, Partial<Patient>> = {
  '87288': {
    aliasIds: [
      { code: 'NHN', desc: 'NORTHERN HEALTH NUMB', value: '10-666-6554', effective: '2025.09.17', note: '', demo: true },
    ],
    associatedParties: [
      { name: 'AARONSON, FLO', type: 'Emergency Contact', relationship: 'MOTHER', home: '250.765.3212', city: 'TERRACE', province: 'BC', country: 'CANADA', preferredPhone: 'Home', demo: true },
    ],
    benefits: [
      { source: 'MSP', service: 'BC-PBF', description: 'BC Population Based Funding', start: '2025.10.01', status: 'Registered', demo: false },
    ],
  },
}

/** The date the training environment was captured; ages are figured from it.
    Defined in data/clock.ts (a leaf module the React-free manifest can
    import) and re-exported here, where the screens have always read it. */
export { MOIS_TODAY } from './clock'

import { MOIS_TODAY } from './clock'
import { chart87288Summary } from './charts/chart-87288.summary'
import { patientFromChartRecord } from './charts/to-patient'

/* The one chart with a real MOIS export behind it. Its demographics are
   derived from that export rather than transcribed, so the Demographics window
   and every clinical screen describe the same person. */
export const referencePatient: Patient = patientFromChartRecord(chart87288Summary)

export const patients: Patient[] = [
  {
    /* the chart `reference/demographics-full.png` was captured on, so the
       standalone gallery opens on a Demographics window with every block
       filled the way the training environment shows it */
    chart: '3424', status: 'A', registered: '2025.08.08', last: 'AADAMS', first: 'PATCH', middle: 'WARREN',
    dob: '2024.12.06', gender: 'F', home: '250-565-7890', insurance: '91234657899', insuranceBy: 'AB', dep: '00',
    /* the Gender label is yellow on this chart's Patient Summary capture, so
       the chart carries a second designation; which one the capture does not
       say, and it is assigned here the way `gender` itself is */
    genderDesignations: { preferred: 'N', onDemographics: ['preferred'] },
    address: '#4554 HOME STREET', city: 'PRINCE GEORGE', province: 'BC', postal: 'V2M 2N0', country: 'Canada',
    preferredPhone: 'Home', homeMessage: true, workMessage: false,
    lastContact: '2026.09.08',
    pharmacy: {
      name: 'LONDON DRUGS #51 - PRINCE GEORGE ...',
      address: 'Parkwood Place Mall',
      phone: '1 250-561-1118',
      fax: '1 250-561-1050',
    },
    created: '2024.02.14  10:28  DUCHARME, AMARILYS',
    modified: '2026.04.27  13:26  AMINORROAYAEE, MONA',
    /* the chart's coded flags; the first two rows have no code in the capture */
    selectedItems: [
      { code: '', value: 'MORTICIA ADAAMS   453.798.7938' },
      { code: '', value: 'UPCC 1 PRG' },
      { code: 'ABORG', value: '123' },
      { code: 'ABORG', value: 'Canim Lake Indian Band' },
      { code: 'ABORG', value: "Lheidli T'enneh Band" },
      { code: 'ABORG', value: 'Blueberry River First Nation' },
      { code: 'ABORG', value: "Lheidli T'enneh Band" },
      { code: 'ABORG', value: 'Lhtako Dene Nation' },
      { code: 'ABORG', value: '123' },
    ],
  },
  /* chart block read off `reference/patient-summary-3598.png`: MOIS prints
     this chart's insurance and health numbers in groups of three */
  { chart: '3598', status: 'A', registered: '2024.09.17',  last: 'AADAMS',   first: 'PATCH',  middle: 'HARRY',      dob: '1993.05.12', gender: 'M', home: '259.876.5678', cell: '778999666', insurance: '9876 588 666', insuranceBy: 'BC', dep: '00', bchn: '9876 588 666',
    /* contact block read off the 2026-09-29 Determinants of Health ▸ Housing
       capture ("Contact Information as per Demographics") */
    address: 'P.O. BOX 12345', address2: '123 HOME STREET', city: 'QUESNEL', province: 'BC', postal: 'V2M 3T3', country: 'Canada', preferredPhone: 'Home',
    /* the summary capture's DEMOGRAPHICS band: ETHNICITY  FIRST NATIONS (who
       reported it is not captured) */
    ethnicity: { self: { race: 'FIRST NATIONS' } } },
  {
    /* `reference/patient-summary-3924.png` is the newest capture of this chart
       and the one the emulator opens on, so its chart block is the authority:
       no middle name, no insurer, no Dep, no BC Health No. and no service
       provider. The older encounter captures still show MIDDLE: JULIAN, which
       is the same chart earlier in its life, not a second reading. */
    chart: '3924', status: 'A', registered: '2025.08.27', last: 'AADAMS', first: 'PATCH', middle: '',
    alias: 'WEBFORMS TEST', dob: '1986.12.19', gender: 'M', home: '250.765.3212',
    /* the 2026-09-29 Determinants of Health ▸ Housing capture's contact block:
       only the second address line, Canada and the Home preference are set */
    address2: 'WEBFORMS TEST mtvx0yd5 1ugx', country: 'Canada', preferredPhone: 'Home',
    insurance: 'WFvx0zyo', note: 'WEBFORMS TEST mtvx0y',
    encounter: '10065087',
    reminders: [{
      code: 'FNE HSST', reminder: 'HS Fort Nelson Short Term', level: 'PATIENT',
      note: 'Short Term Home Support 1 Month End Date', due: '2026.03.02',
    }],
  },
  { chart: '2429', status: 'A', registered: '2019.06.11',  last: 'AARONSON', first: 'FLO',    middle: '',           alias: 'MICKEY', dob: '1970.03.04', gender: 'F', home: '555.555.5678', insurance: '987836902', bchn: '987836902' },
  { chart: '746',  status: 'A', registered: '2016.09.02',  last: 'AARONSON', first: 'FRANK',  middle: 'WOLTER',     dob: '2000.06.14', gender: 'M', home: '250.983.4566', insurance: '9086756685', insuranceBy: 'BC', bchn: '9086756685' },
  { chart: '2680', status: 'LU', registered: '2018.03.22', last: 'AD',       first: 'AD',     middle: 'AD',         dob: '1980.04.14', gender: '',  note: 'LONG APPOINTMENT' },
  { chart: '3429', status: 'A', registered: '2025.01.30',  last: 'ADAAMS',   first: 'PATCH',  middle: '',           dob: '1990.01.15', gender: 'M', home: '250.786.5432', insurance: '9657896456', insuranceBy: 'BC', bchn: '9657896456' },
  { chart: '3436', status: 'A', registered: '2025.02.04',  last: 'ADAAMS',   first: 'PATCH',  middle: 'BERT',       dob: '1989.01.25', gender: 'M', home: '256.789.0987', insurance: '9106543425', insuranceBy: 'BC', bchn: '9106543425' },
  { chart: '1003', status: 'A', registered: '2024.07.03',  last: 'ADAMS',    first: 'BRYAN',  middle: '',           alias: 'SUSAN', dob: '2024.06.25', gender: 'M', home: '250-562-7304', insurance: '9234567156', insuranceBy: 'BC', bchn: '9234567156' },
  { chart: '2365', status: 'A', registered: '2021.05.17',  last: 'ADAMS',    first: 'BRYAN',  middle: '',           dob: '', gender: 'M', home: '778999666', insuranceBy: 'PP' },
  { chart: '1336', status: 'A', registered: '2026.03.05',  last: 'ADAMS',    first: 'JOSEPH', middle: 'CHARLES',    alias: 'DOLORES', dob: '2026.03.01', gender: 'M', home: '250.111.2255', insurance: '654657658', insuranceBy: 'BC', bchn: '654657658' },
  { chart: '3093', status: 'A', registered: '2024.02.20',  last: 'ADAMS',    first: 'JUSTINE', middle: '',          dob: '2024.02.06', gender: 'F', insurance: '9878375689', insuranceBy: 'BC', bchn: '9878375689' },
  { chart: '3609', status: 'A', registered: '2025.04.14',  last: 'ADAMS',    first: 'NICOLE', middle: '',           dob: '1998.09.23', gender: 'F', home: '250.987.6756', insurance: '87567576598', insuranceBy: 'BC' },
  { chart: '3811', status: 'A', registered: '2026.06.18',  last: 'ADAMS',    first: 'NICOLE', middle: '',           dob: '2026.06.15', gender: 'F', home: '250987867', insurance: '765657655', insuranceBy: 'BC' },
  { chart: '2350', status: 'A', registered: '2020.10.08',  last: 'ADAMS',    first: 'PATCH',  middle: '',           dob: '1990.12.12', gender: 'M', home: '250.111.1234', insurance: '987784786', insuranceBy: 'BC', bchn: '987784786' },
  { chart: '3132', status: 'A', registered: '2023.08.29',  last: 'ADAMS',    first: 'PATCH',  middle: '',           dob: '1990.01.01', gender: 'M', home: '250.987.7867', insurance: '9523654125', insuranceBy: 'BC', bchn: '9523654125' },
  { chart: '1885', status: 'A', registered: '2017.11.23',  last: 'ADAMS',    first: 'SAMUEL', middle: '',           dob: '1974.05.06', gender: 'M', home: '250.565.3542', insurance: '9250737623', insuranceBy: 'BC', bchn: '9250737623' },
  { chart: '3658', status: 'A', registered: '2025.05.06',  last: 'ADAMS',    first: 'SARAH',  middle: '',           dob: '2000.06.06', gender: 'F', insurance: '9878768765675', insuranceBy: 'BC' },
  { chart: '712',  status: 'A', registered: '2015.04.09',  last: 'ADAMSON',  first: 'SAM',    middle: '',           alias: 'SAMMY', dob: '1972.03.08', gender: 'M', home: '250.987.6543', insurance: '9042191021', insuranceBy: 'PP', bchn: '9042191021' },
  { chart: '2494', status: 'A', registered: '2024.01.25',  last: 'AKEEM',    first: 'BABY',   middle: 'TEDDY JAMES', dob: '2024.01.23', gender: 'M', insurance: '9876567898', insuranceBy: 'PP' },
  { chart: '4146', status: 'A', registered: '2026.06.04',  last: 'ALAN',     first: 'BABY',   middle: '',           dob: '2026.06.03', gender: 'M', home: '250.333.2222', insurance: '9874587458', insuranceBy: 'BC', bchn: '9874587458' },
  referencePatient,
]

/**
 * Fill a host-supplied chart out to the shape the screens read. A host knows
 * its patients' names and chart numbers; the MOIS-specific columns it has no
 * answer for stay blank rather than showing someone else's data.
 */
export function normalizePatient(input: {
  chart: string
  first: string
  last: string
  status?: string
  middle?: string
  dob?: string
  gender?: string
} & Partial<Omit<Patient, 'chart' | 'first' | 'last' | 'status' | 'middle' | 'dob' | 'gender'>>): Patient {
  const gender = (input.gender ?? '').trim().charAt(0).toUpperCase()
  return {
    ...input,
    chart: input.chart,
    status: input.status === 'LU' ? 'LU' : 'A',
    first: input.first,
    middle: input.middle ?? '',
    last: input.last,
    dob: input.dob ?? '',
    gender: gender === 'M' || gender === 'F' ? gender : '',
  }
}

/** The chart the Patient Chart module opens on when no roster is supplied. */
export const DEFAULT_CHART = '3924'

export function findPatient(chart: string, roster: Patient[] = patients): Patient | undefined {
  return roster.find((p) => p.chart === chart)
}

/**
 * The age caption MOIS puts on a window. art. 303741 ("Information Bar"):
 * days up to 28, weeks from 29 days to four months minus a day, then months
 * until two years, then years and months until 18, then years —
 * `21 MTH OLD`, `39 YR OLD`. The day, week and years-and-months captions are
 * not in any capture; `DAY OLD` / `WK OLD` / `5 YR 3 MTH OLD` follow the
 * `MTH OLD` / `YR OLD` pattern the captures do show and are inferred. Empty
 * for a chart with no birth date.
 */
export function ageOf(dob: string, today = MOIS_TODAY): string {
  if (!dob) return ''
  const [by, bm, bd] = dob.split('.').map(Number)
  const [ty, tm, td] = today.split('.').map(Number)
  if (!by || !ty) return ''
  let months = (ty - by) * 12 + (tm - bm)
  if (td < bd) months -= 1
  if (months < 0) return ''
  const days = Math.round((Date.UTC(ty, tm - 1, td) - Date.UTC(by, bm - 1, bd)) / 86_400_000)
  if (days <= 28) return `${days} DAY OLD`
  if (months < 4) return `${Math.floor(days / 7)} WK OLD`
  if (months < 24) return `${months} MTH OLD`
  const years = Math.floor(months / 12)
  if (years < 18) return months % 12 ? `${years} YR ${months % 12} MTH OLD` : `${years} YR OLD`
  return `${years} YR OLD`
}

export const fullName = (p: Patient) => [p.first, p.middle, p.last].filter(Boolean).join(' ')
export const shortName = (p: Patient) => `${p.first} ${p.last}`

/** The next / previous chart in list order — MOIS's Next Chart / Previous Chart. */
export function stepChart(chart: string, delta: 1 | -1, roster: Patient[] = patients): string {
  if (roster.length === 0) return chart
  const i = roster.findIndex((p) => p.chart === chart)
  if (i < 0) return roster[0].chart
  return roster[(i + delta + roster.length) % roster.length].chart
}
