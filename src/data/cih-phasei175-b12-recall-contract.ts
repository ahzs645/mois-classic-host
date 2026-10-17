/** Pure source17531563 v147 administrative recall exercise. No clinical product mapping. */
export const PHASEI175_B12_RECALL_FIXTURE='cih-phasei175-b12-order-renewal-recall'
export const PHASEI175_B12_RECALL_CHART='900295'
export const PHASEI175_B12_SOURCE_ORDER='phasei175-provided-b12-service-request'
export const PHASEI175_B12_RECALL_DATE='2027.03.18'
export const PHASEI175_B12_RECALL_CODE='PHASEI175-MEDICATION-ORDER-RENEWAL'
export const PHASEI175_B12_RECALL_CAPTION='MEDICATION ORDER RENEWAL'
export const PHASEI175_B12_RECALL_TRIGGERS=['Booking Appointment','Open Chart'] as const
export const PHASEI175_B12_RECALL_PATHS=['phaseI175B12SourceOrderRetained','phaseI175B12OrderRecallSaved','phaseI175B12OrderRecallCount','phaseI175B12OrderRecallDue','phaseI175B12OrderClinicalRenewalPerformed','phaseI175B12OrderExternalSent'] as const
