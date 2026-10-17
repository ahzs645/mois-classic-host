/** Literal visible template from page70471875v86 / attachment70476114v1
 * COVID.gif, frames67–141. Historical October2020 capture; not current policy.
 * The other captured70476465 edition remains separately unchanged. */
export const COVID70476114_TEMPLATE_NAME='COVID SPECIMEN COLLECTION NOTE'
export const COVID70476114_TEMPLATE_TEXT=`COVID-19 Specimen Collection

See “Measures” for temperature and symptom review
(Temperature routinely checked - additional vitals taken if clinically indicated)

Specimen Collected: Yes_
Specimen Type: Nasopharyngeal Swab / Saline Gargle_

BCCDC information sheets given, client aware of how to receive their results: Yes_
- "Self-isolation after a COVID-19 test"
- "How to isolate for those who have COVID-19 or respiratory symptoms"
- "Guide for caregivers and household members of those with COVID-19 (‘close contacts’)"

Status on Discharge (delete all that do not apply):_
- No voiced or apparent concerns
- Acutely ill - advised to present to Emergency Department. Discussed client’s condition and recommendation with Emergency Department.

Other Notes:_`
export const COVID70476114_ACUTE_ALTERNATIVE='- Acutely ill - advised to present to Emergency Department. Discussed client’s condition and recommendation with Emergency Department.'

/** Only the four literal terms visible in retained70476465v1 frame414.
 * This list is a historical lookup illustration, not a diagnosis/policy. */
export const COVID2020_CAPTURED_LOOKUP_TERMS=[
 {term:'COVID-19',category:'DISORDER',code:'840539006',system:'SNOMED-CT',alternates:[],sets:[]},
 {term:'COVID-19',category:'DIAGNOSIS',code:'C19',system:'MSP-DIAGCODE',alternates:[],sets:[]},
 {term:'COVID-19 VACCINATION',category:'PROCEDURE',code:'840534001',system:'SNOMED-CT',alternates:[],sets:[]},
 {term:'SUSPECTED COVID-19',category:'SITUATION',code:'840544004',system:'SNOMED-CT',alternates:[],sets:['HEALTH CONCERNS','HEALTH CONCERNS (BC)']},
]

/** Exact29 visible rows from October14 attachment70476114 frames201/292. No Oxygen row is supplied in this edition. */
export const COVID70476114_MONITORING_SLOTS: {code:string;name:string;units:string}[]=[
  {
    "code": "X0053",
    "name": "ASYMPTOMATIC",
    "units": ""
  },
  {
    "code": "X0045",
    "name": "ACUTE RESP DISTRESS SYNDROME ARDS",
    "units": ""
  },
  {
    "code": "84053",
    "name": "ARTHRALGIA ANDOR ARTHRITIS MOTHER",
    "units": ""
  },
  {
    "code": "21551",
    "name": "CHILLS",
    "units": ""
  },
  {
    "code": "45092",
    "name": "COMATOSE",
    "units": ""
  },
  {
    "code": "42788",
    "name": "CONFUSION",
    "units": ""
  },
  {
    "code": "45322",
    "name": "CONJUNCTIVITIS",
    "units": ""
  },
  {
    "code": "A12320",
    "name": "COUGH",
    "units": ""
  },
  {
    "code": "21237",
    "name": "DIARRHEA",
    "units": ""
  },
  {
    "code": "1302",
    "name": "ENCEPHALITIS",
    "units": ""
  },
  {
    "code": "21250",
    "name": "FATIGUE",
    "units": ""
  },
  {
    "code": "X0023",
    "name": "FEVERISH SYMPTOMS",
    "units": ""
  },
  {
    "code": "2010",
    "name": "TEMPERATURE",
    "units": "Deg C"
  },
  {
    "code": "45355",
    "name": "HEADACHE",
    "units": ""
  },
  {
    "code": "X0046",
    "name": "IRRITABILITY",
    "units": ""
  },
  {
    "code": "45284",
    "name": "HYPOTENSION",
    "units": ""
  },
  {
    "code": "21563",
    "name": "LACK OF APPETITE",
    "units": ""
  },
  {
    "code": "X0044",
    "name": "LOSS OF SENSE OF SMELL",
    "units": ""
  },
  {
    "code": "X0050",
    "name": "LOSS OF SENSE OF TASTE",
    "units": ""
  },
  {
    "code": "21566",
    "name": "MUSCLE ACHES",
    "units": ""
  },
  {
    "code": "X0043",
    "name": "NASAL CONGESTION",
    "units": ""
  },
  {
    "code": "21567",
    "name": "NAUSEA",
    "units": ""
  },
  {
    "code": "X0021",
    "name": "SORE THROAT",
    "units": ""
  },
  {
    "code": "X0022",
    "name": "RUNNY NOSE",
    "units": ""
  },
  {
    "code": "45345",
    "name": "SHORTNESS OF BREATH",
    "units": ""
  },
  {
    "code": "X0048",
    "name": "SEIZURE",
    "units": ""
  },
  {
    "code": "X0049",
    "name": "TACHYPNEA (RAPID BREATHING)",
    "units": ""
  },
  {
    "code": "21573",
    "name": "VOMITING",
    "units": ""
  },
  {
    "code": "21574",
    "name": "WEAKNESS",
    "units": ""
  }
]
