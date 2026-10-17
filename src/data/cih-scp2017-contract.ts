/** Exact August2017 source. Canonical page24806890 v6; original Word artifact24806898. */
export const SCP2017_SOURCE={pageId:'24806890',artifactId:'24806898',edition:'August2017; captured MOIS02.21.21 b170115'} as const
export const SCP2017_FIXTURE='cih-scp-2017-source'
export const SCP2017_CHART='900232'
export const SCP2017_GOAL_NAME='BREAST CANCER SURVIVORSHIP & SURVEILLANCE'
export const SCP2017_SURVEILLANCE_TEXT=`Survivorship and Surveillance Plan of Care: Breast Cancer

-Mammography at one year intervals
-Examination of breast every three months for first three years
-Examination of breast every six months for years three to five
-ER negative (does not require hormonal maneuvers)
-Does not require imaging (nuclear bone scan, CT scan or tumor markers)`
export const SCP2017_HAZARD_TEXT=`HAZARD LIST

1.Recurrence of primary breast cancer
2. Metastatic recurrence of breast cancer (bone, brain, liver, lung are common sites of recurrence)
3. Cardio-toxicity or cardiac compromise (secondary to systemic treatment and possibly pre-morbid risk factors: continuous, early or late)
4. Lung side effects due to radiation
5. Side effects of hormonal maneuvers
6. Treatment related cognitive issues; mental and physical fatigue
7. Osteoporosis
8. Sexual function (mental and physical)`
export const SCP2017_AROMATASE_TEXT=`AROMATASE INHIBITORS (POST MENOPAUSAL)

-Hot flashes (avoid HRT)
-Vaginal dryness/discharge
-Vaginal bleeding (consider endometrial biopsy)
-Peripheral edema
-Osteoporosis/fracture risk (consider bone densitometry q 2-3years)
-Headache (18 %)
-Depression
-Arthralgia/myalgia (36% risk)
-Sexual function (mental and physical)`
/** This is a dated template illustration selected by the supplied qualified clinician. It is never a current protocol, an automatically recommended plan, or a classification of this training patient. */
export const SCP2017_TEXT_TEMPLATES=[
 {id:'surveillance',author:'SOURCE2017',name:'SPC-BREAST CANCER',description:'SURVIVORSHIP AND SURVEILLANCE',text:SCP2017_SURVEILLANCE_TEXT},
 {id:'hazard',author:'SOURCE2017',name:'SPCHAZARD LIST',description:'',text:SCP2017_HAZARD_TEXT},
 {id:'aromatase',author:'SOURCE2017',name:'SPC-AROMATASE INHIBITORS',description:'POST MENOPAUSAL',text:SCP2017_AROMATASE_TEXT},
] as const
export type Scp2017TemplateId=typeof SCP2017_TEXT_TEMPLATES[number]['id']
/** Original image7 and21 exact MOIS measure strings; no LOINC/SNOMED crosswalk or assessment algorithm is asserted. */
export const SCP2017_MEASURES=[
 {code:'8650',name:'PROGEST RECEP TISS-IMP',units:''},
 {code:'42748',name:'ECOG PERF STATUS GRADE OBSERV',units:''},
 {code:'1980',name:'CARDIAC EJECTION FRACTION',units:'%'},
 {code:'890',name:'MONTREAL COGNITIVE ASSESSMENT',units:''},
 {code:'8648',name:'ERA TISS-IMP',units:''},
 {code:'48016',name:'HER2 TISS-IMP',units:''},
] as const
export const SCP2017_CONDITION={code:'278053003',description:'INTRADUCTAL CARCINOMA OF BREAST',laterality:'LT',system:'',provenance:'Original24806898 image16 Code column278053003; code system unpictured; laterality supplied in source Problem Name'} as const
/** Exact source screenshot Code/Name/ATC fields only. The screenshot is not an independently verified current product master. */
export const SCP2017_MEDICATIONS=[
 {code:'02224135',name:'ANASTROZOLE 1MG TABLET',atc:'L02BG03',provenance:'Original24806898 image10/11 Code and ATC; current product identity unverified'},
 {code:'02237597',name:'TAMOXIFEN',atc:'',provenance:'Original24806898 image10 Code/name; strength/ATC unprovided; current product identity unverified'},
 {code:'02240692',name:'TRASTUZUMAB 440MG POWDER FOR SOLUTION',atc:'L01XC03',provenance:'Original24806898 image10 Code/name/ATC; current product identity unverified'},
] as const

export const isScp2017=(chart:string)=>chart===SCP2017_CHART
export const SCP2017_MEASURE_TEMPLATE={name:'SCP CANCER CARE MEASURES',description:'SCP CANCER CARE MEASURES',type:'TEMPLATE' as const}

export const SCP2017_PATHS=['cihScp2017SurveillanceGoalSaved','cihScp2017LateralityHazardSaved','cihScp2017AromataseOfficeSaved','cihScp2017ActualSummaryTemplates','cihScp2017MeasuresSaved','cihScp2017Printed','cihScp2017Copied','cihScp2017EndedLtmTagged'] as const

export const SCP2017_COMPLEMENT_PATHS=['cihScp2017ChemoProcedureSaved','cihScp2017RadiationInterventionSaved','cihScp2017ProviderConnectionsSaved','cihScp2017GpoTransitionEnded','cihScp2017GoalConditionLinked'] as const
