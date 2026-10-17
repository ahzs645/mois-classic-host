export const HFC251_LTM_FIXTURE='cih-programme-hfc-given-medication-status-source'
export const HFC251_LTM_LITERAL='Lopressor'
/** Source supplies this brand example but no verified product tuple or regimen. */
export const HFC251_LTM_DRUG={f:'',generic:HFC251_LTM_LITERAL,brand:HFC251_LTM_LITERAL,atc:'',atcName:'',cost:'',lca:'',cdic:'',manufacturer:''}
export const HFC251_LTM_NOTE='Provided medication history only: the responsible fictional clinician supplies the already reported brand Lopressor, source class B-Blocker and documentary status Below Target Dose. Actual dose, target dose, strength, formulation, route, frequency, verified product identifier and clinical reason are unprovided and remain blank. This transcribes the supplied classification only; it is not a prescription, dose recommendation, titration decision or CSBC submission.'
export const HFC251_LTM_REFERENCE=[
 {category:'B-Blocker',statuses:['On Target Dose','Below Target Dose'],notTakingReasons:['Hypotension','Bradycardia','Actively Titrating']},
 {category:'ACE-i/ARB',statuses:['On Target Dose','Below Target Dose'],notTakingReasons:['Hypotension','Hyperkalemia','Renal Dysfunction','Actively Titrating']},
 {category:'ARNI',statuses:['On Target Dose','Below Target Dose'],notTakingReasons:['Hypotension','Hyperkalemia','Renal Dysfunction','Actively Titrating']},
 {category:'MRA',statuses:['On Target Dose','Below Target Dose'],notTakingReasons:['Hypotension','Hyperkalemia','Renal Dysfunction','Actively Titrating']},
 {category:'SGLT2i',statuses:['On Target Dose','Below Target Dose'],notTakingReasons:['Renal Dysfunction','Contraindication','Cost']},
] as const
export const HFC251_LTM_PATHS=['programme251HfcProvidedMedicationStatusSaved','programme251HfcMedicationProductAndDoseRemainUnprovided','programme251HfcMedicationOriginalOrderRetained'] as const
