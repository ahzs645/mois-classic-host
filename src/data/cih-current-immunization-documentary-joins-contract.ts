/** PRIVATE pure source23 candidate; no production/catalog/native registration. */
export const CURRENT_IMM_JOIN_CASES={
 historical:{fixture:'cih-current-imm-history-supporting-document',chart:'900328',page:'145883752',version:'64',section:'Section 4: Historical Vaccine Entry'},
 notTransferred:{fixture:'cih-current-imm-not-transferred-task',chart:'900329',page:'145883752',version:'64',section:'Section 5B: Immunization records not transferred from CMOIS/MOIS to Panorama'},
 previousOutside:{fixture:'cih-current-aefi-previous-outside-panorama',chart:'900330',page:'139723639',version:'37',section:'Appendix C: Previously Reported AEFI'},
 previousPanorama:{fixture:'cih-current-aefi-previous-in-panorama-control',chart:'900331',page:'139723639',version:'37',section:'Appendix C: Previously Reported AEFI'}
} as const
export const CURRENT_IMM_JOIN_GIVEN={
 documentationDate:'2026.09.18',historicalDate:'2025.09.18',historicalReason:'HISTORICAL IMMUNIZATION ENTRY',historicalProvider:'TRAINING OUTSIDE PROVIDER',historicalLocation:'TRAINING OUTSIDE CLINIC',historicalProduct:'TETANUS',historicalConsent:'UNKNOWN',
 supportingFile:'SUPPLIED_TRAINING_IMMUNIZATION_PAPER.pdf',supportingNote:'Independently supplied fictional historical immunization paper; local supporting document only.',
 notTransferredReview:'The responsible fictional clinician explicitly supplies that this same completed MAR entry was reviewed, correctly documented, and has not transferred to Panorama. This exercise records the supplied administrative escalation; it does not assess documentation clinically or query Panorama.',
 taskSourceTeamCaption:'NH Data Entry Team',taskDirectoryCaption:'REGIONAL DATA ENTRY',taskSubject:'REVIEW SUPPLIED IMMUNIZATION RECORD NOT TRANSFERRED',taskDetail:'The responsible fictional clinician supplies that the linked completed MAR record is correctly documented and has not transferred to Panorama. Review this same record for administrative follow-up. No live Panorama update or recipient delivery is performed.',
 previousDoctor:'TRAINING PRIOR MHO',previousDate:'2025.10.01',previousRecommendationToken:'ORIGINAL RECOMMENDATION A — supplied prior documentary text; no interpretation or replacement recommendation is made.',
 previousSupplemental:'10) Independently supplied fictional prior AEFI reported outside Northern Health and other than Panorama. Prior reviewer: TRAINING PRIOR MHO. Prior recommendation date: 2025.10.01. Prior documentary text: ORIGINAL RECOMMENDATION A — supplied prior documentary text; no interpretation or replacement recommendation is made. All other clinical findings are unprovided and remain blank. This unsigned local draft transcribes available documentary facts only.',
 previousSubject:'previously reported AEFI',previousClosing:'closing AEFI loop',coordinator:'CD COORDINATOR 1 NH'
} as const
/** Source supplies historical labels, not a numeric TETANUS vaccine identifier.
 * Select the actual repo Historical Drug Code row; do not invent a numeric code.
 * Section5B gives no exact free-text subject/priority/group: those future lesson
 * values must be disclosed supplied training instructions, not source quotations.
 * Source's NH Data Entry wording and the existing Regional Data Entry picker
 * are retained separately; no claim of a verified live vendor alias is made. */

export const CURRENT_IMM_DOCUMENTARY_TASK_PATHS=['currentImmTaskDueGiven','currentImmTaskDefaultsRetained','currentImmNotTransferredOriginalRetained','currentImmNotTransferredSameRecordTaskSaved','currentImmNotTransferredExternalDelivered','currentImmNotTransferredPanoramaUpdated','currentImmNotTransferredClinicalAssessmentPerformed'] as const

export const CURRENT_IMM_HISTORY_DUPLICATE_FIXTURE='cih-current-imm-history-existing-panorama-control'
export const CURRENT_IMM_HISTORY_DOCUMENT_PATHS=['currentImmHistoricalAccuracyGiven','currentImmHistoricalCopyGiven','currentImmHistoricalNegativePanoramaGiven','currentImmHistoricalNewEncounterSaved','currentImmHistoricalSameEncounterMarSaved','currentImmHistoricalSameEncounterDocumentSaved','currentImmHistoricalExternalDelivered','currentImmHistoricalPanoramaQueried','currentImmHistoricalClinicalAssessmentPerformed'] as const

export const CURRENT_PREVIOUS_AEFI_MESSAGE_DETAIL='Previously reported AEFI outside Northern Health and other than Panorama. Supplied previous report facts are retained in Section 10 of the linked original event. Prior recommendations were already completed as independently supplied. No new clinical recommendation, assessment or external delivery is performed.'
export const CURRENT_PREVIOUS_AEFI_PATHS=['currentPreviousAefiOriginalRetained','currentPreviousAefiSection10DraftSaved','currentPreviousAefiSameEventMessageSaved','currentPreviousAefiClosingMetadataSaved','currentPreviousAefiClinicalComplete','currentPreviousAefiNewRecommendation','currentPreviousAefiReportSigned','currentPreviousAefiExternalDelivered','currentPreviousAefiPanoramaQueried'] as const
