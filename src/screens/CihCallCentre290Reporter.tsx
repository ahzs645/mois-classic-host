import{usePatient}from'../data/patient-context'
import{usePatientSaved}from'../data/patient-edits'
import{useSchedulerStore}from'../data/schedulerStore'
import{useCihRegisteredPatients}from'../data/cih-registration-session'
import{useCarePlanRecords}from'../data/carePlanRecords'
import{useEncounterSession}from'../host/encounterArea'
import{useScreenReport}from'../host/screen-state'
import{call290,call290Outcomes}from'../data/cih-callcentre290-source'
export function CihCallCentre290Reporter(){const p=usePatient();call290.use();usePatientSaved(p.chart);useSchedulerStore();useCihRegisteredPatients();useCarePlanRecords(p.chart);useEncounterSession();useScreenReport(call290Outcomes());return null}
