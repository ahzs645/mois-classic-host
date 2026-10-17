import type {Patient} from './patients'
/** Source32278376 v5, exact2018 images32278377/32278382/32278409–13.
 * Fictional identity and comparison rows are training facts. No assessment is made. */
export const PREF322_FIXTURE='cih-preference322-2018-report',PREF322_CHART='900324',PREF322_PEER='900325',PREF322_DATE='2018.06.19'
export const PREF322_PATIENT:Patient={chart:PREF322_CHART,status:'A',first:'PREFERENCE SOURCE',middle:'',last:'TRAINING',dob:'1980.01.01',gender:'F',address:'1 TRAINING WAY',city:'PRINCE GEORGE',province:'BC',country:'Canada',home:'2505550324',provider:'ADMINISTRATOR',reminders:[]}
export const PREF322_PEER_PATIENT:Patient={...PREF322_PATIENT,chart:PREF322_PEER,first:'UNRELATED PREFERENCE',home:'2505550325'}
export const PREF322_CODE='01003',PREF322_TERM='VIOLENCE RISK ASSESSMENT',PREF322_INSTRUCTION='HIGH',PREF322_DETAIL='Attend home in pairs',PREF322_REASON='Street is deemed unsafe by RCMP',PREF322_MEMBER='PCIPT 1 PRG',PREF322_CONNECTION='PCIPT 1 NURSE 1 PRG',PREF322_EPISODE='COMMUNICABLE DISEASE'
export const PREF322_PRINT_HEAD=['CHART','PATIENT NAME','START','TYPE','SUBJECT','INSTRUCTION']
/** Only the individually captured F–AD headers are supplied. A–E are unknown
 * and are not reconstructed. Local CSV starts with these known columns; the
 * three final local columns expose actual Other-section Form/By/Demographics
 * fields, whose original CSV positions are not supplied. */
export const PREF322_CSV_HEAD=['PREFERENCE START','PREFERENCE END','PREFERENCE TYPE','PREFERENCE SUBJECT','PREFERENCE DESCRIPTION','CODE DESCRIPTION','PREFERENCE SUBJECT DETAIL','INSTRUCTION','INSTRUCTION DETAIL','REASON','REASON DETAIL','SENSITIVE','CODE','CODE SYSTEM','CONCEPT','CONNECTION ROLE','CONNECTION RESOURCE','CONNECTION','CONNECTION START','CONNECTION END','SERVICE EPISODE','SERVICE MRP','SERVICE MEMBER OF','SERVICE START','SERVICE END','FORM','BY','SHOW ON DEMOGRAPHICS']
export const PREF322_PATHS=['pref322ParamType','pref322ParamSubject','pref322ParamCodeMode','pref322ParamCode','pref322ParamInstruction','pref322ParamStart','pref322ParamEnd','pref322ParamEpisode','pref322ParamProvidedBy','pref322ParamMember','pref322ParamRole','pref322ParamResource','pref322ParamConnection','pref322ParamCsv','pref322ParamFreeMode','pref322ParamFreeText','pref322ParentsRetained','pref322PrintVisible','pref322CodeCsvVisible','pref322FreeTextCsvVisible','pref322AllReady','pref322PhysicalPrintPerformed']as const
