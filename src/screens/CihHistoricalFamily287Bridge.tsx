import{useCarePlanRecords}from'../data/carePlanRecords'
import{cihFamilyStore}from'../data/cih-family-history'
import{family287Profile,historicalFamily287Outcomes,family287PreferenceOutcomes,family287ManualOutcomes}from'../data/cih-historical-family287'
import{usePatientEdits,usePatientSaved}from'../data/patient-edits'
import{useScreenReport}from'../host/screen-state'
export function CihHistoricalFamily287Bridge(){cihFamilyStore.use();family287Profile.use();usePatientEdits('900287');usePatientSaved('900287');usePatientEdits('900102');usePatientSaved('900102');useCarePlanRecords('900287');useCarePlanRecords('900102');useScreenReport({...historicalFamily287Outcomes(),...family287PreferenceOutcomes(),...family287ManualOutcomes()});return null}
