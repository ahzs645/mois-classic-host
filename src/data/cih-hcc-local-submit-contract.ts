/** Pure current approved1.2.0 output exercise contract. No runtime imports.
 * Expected values are supplied fictional clinician facts. These are validation
 * expectations; the runtime must consume the real generated DCOUpdates rather
 * than turn these rows into writes. */
export const HCC_LOCAL_SUBMIT_FIXTURE='cih-core-hcc-local-measures'
export const HCC_LOCAL_SUBMIT_CHART='900155'
export const HCC_LOCAL_SUBMIT_PATHS=['hccLocalObservationCount','hccLocalObservationsSaved','hccLocalDraftHasNoObservations','hccLocalObservationIdsRetained','hccLocalProjectionExternalSent','hccLocalProjectionClinicalAssessment','hccLocalProjectionSigned'] as const
export const HCC_LOCAL_EXPECTED_OBSERVATIONS=[
  {
    "field": "veteranStatus",
    "code": "84705",
    "description": "VETERAN STATUS",
    "value": "N",
    "display": "No",
    "valueType": "TEXT"
  },
  {
    "field": "medicationConcernsChoice",
    "code": "84717",
    "description": "MEDICATION CONCERNS",
    "value": "Y",
    "display": "Yes - Refer to progress notes",
    "valueType": "TEXT"
  },
  {
    "field": "woundSkinConcernsChoice",
    "code": "84718",
    "description": "WOUND/SKIN CONCERNS",
    "value": "N",
    "display": "No",
    "valueType": "TEXT"
  },
  {
    "field": "painConcernsChoice",
    "code": "84719",
    "description": "PAIN CONCERNS",
    "value": "Y",
    "display": "Yes - Refer to progress notes",
    "valueType": "TEXT"
  },
  {
    "field": "medicalFollowUpChoice",
    "code": "84720",
    "description": "MEDICAL SUPERVISION/FOLLOW UP",
    "value": "Y",
    "display": "Yes - Refer to progress notes",
    "valueType": "TEXT"
  },
  {
    "field": "eliminationChoice",
    "code": "84721",
    "description": "ELIMINATION CONCERNS",
    "value": "N",
    "display": "No",
    "valueType": "TEXT"
  },
  {
    "field": "mobilityChoice",
    "code": "84722",
    "description": "MOBILITY CONCERNS",
    "value": "Y",
    "display": "Yes - Refer to progress notes",
    "valueType": "TEXT"
  },
  {
    "field": "nutritionEatingHabitsChoice",
    "code": "84723",
    "description": "NUTRITION/EATING CONCERNS",
    "value": "N",
    "display": "No",
    "valueType": "TEXT"
  },
  {
    "field": "sleepAndRestChoice",
    "code": "84724",
    "description": "SLEEP AND REST CONCERNS",
    "value": "N",
    "display": "No",
    "valueType": "TEXT"
  },
  {
    "field": "ADLAssistanceChoice",
    "code": "84725",
    "description": "ADL ASSISTANCE",
    "value": "Y",
    "display": "Yes - Refer to progress notes",
    "valueType": "TEXT"
  },
  {
    "field": "lifestyleChoice",
    "code": "84726",
    "description": "EMOTIONAL SOCIAL LIFESTYLE CONCERNS",
    "value": "N",
    "display": "No",
    "valueType": "TEXT"
  },
  {
    "field": "environmentChoice",
    "code": "84727",
    "description": "ENVIRONMENT CONCERNS",
    "value": "N",
    "display": "No",
    "valueType": "TEXT"
  },
  {
    "field": "financialChoice",
    "code": "84728",
    "description": "FINANCIAL CONCERNS",
    "value": "N",
    "display": "No",
    "valueType": "TEXT"
  },
  {
    "field": "historyOfViolence",
    "code": "84712",
    "description": "CLIENT HAS A HISTORY OF BEING VIOLENT",
    "value": "U",
    "display": "Unknown / Not Asked",
    "valueType": "TEXT"
  },
  {
    "field": "contactRai",
    "code": "84707",
    "description": "CONTACT RAI COMPLETED",
    "value": "N",
    "display": "No",
    "valueType": "TEXT"
  },
  {
    "field": "raiHomeCare",
    "code": "84708",
    "description": "HOME CARE RAI COMPLETED",
    "value": "U",
    "display": "Unknown / Not Asked",
    "valueType": "TEXT"
  },
  {
    "field": "estimatedProgramStay",
    "code": "84733",
    "description": "HOME CARE ESTIMATED PROGRAM STAY",
    "value": "3 TO 4 WEEKS",
    "display": "3 - 4 weeks",
    "valueType": "TEXT"
  },
  {
    "field": "treatmentGoals",
    "code": "84734",
    "description": "HOME CARE PROJECTED TREATMENT GOALS",
    "value": "MAINTENANCE",
    "display": "Maintenance",
    "valueType": "TEXT"
  }
] as const
export type HccObservationSubmission={action:'saveSubmit';formData:Record<string,unknown>;DCOUpdates:Record<string,unknown>[]}
