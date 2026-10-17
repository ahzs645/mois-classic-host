import {createStore} from './sessionStore'
/** Original18285344/18285342 v1, MOIS02.12.10: literal captured non-access Alert.
 * All chart identity, dates and administrative facts are explicitly fictional. */
export const CIH_PHONE_ALERT_CHART='900202'
export const CIH_PHONE_ALERT_CODE='PHONE1',CIH_PHONE_ALERT_DESCRIPTION='PHONE CALL UNABLE TO CONTACT'
export const CIH_PHONE_ALERT_DETAIL='Supplied fictional attempt number two made; no answer.'
export const CIH_PHONE_ALERT_COMMENT='Supplied administrative training record; no real phone call or clinical finding.'
export type CihPhoneAlert={id:string;chart:string;start:string;end:string;code:string;description:string;detail:string;sensitive:boolean;comment:string;lookupSelected:boolean;createdBy:string;createdAt:string}
export const cihPhoneAlerts=createStore(()=>({records:[] as CihPhoneAlert[]}))
const validDate=(value:string)=>{const parts=/^(\d{4})\.(\d{2})\.(\d{2})$/.exec(value);if(!parts)return false;const [,y,m,d]=parts,stamp=new Date(Date.UTC(Number(y),Number(m)-1,Number(d)));return stamp.getUTCFullYear()===Number(y)&&stamp.getUTCMonth()===Number(m)-1&&stamp.getUTCDate()===Number(d)}
export function saveCihPhoneAlert(record:CihPhoneAlert,chart:string){if(chart!==CIH_PHONE_ALERT_CHART||record.chart!==chart||!validDate(record.start)||record.end&&!validDate(record.end)||record.code!==CIH_PHONE_ALERT_CODE||record.description!==CIH_PHONE_ALERT_DESCRIPTION||!record.lookupSelected||!record.detail.trim())return false;cihPhoneAlerts.set(s=>{const prior=s.records.find(r=>r.id===record.id);return{records:[...s.records.filter(r=>r.id!==record.id),{...record,createdBy:prior?.createdBy??'TRAINING USER',createdAt:prior?.createdAt??'2026.09.18 10:00'}]}});return true}
export function cihPhoneAlertSnapshot(chart:string){const rows=cihPhoneAlerts.get().records.filter(r=>r.chart===chart),saved=rows.some(r=>r.start==='2026.09.18'&&!r.end&&r.code===CIH_PHONE_ALERT_CODE&&r.description===CIH_PHONE_ALERT_DESCRIPTION&&r.detail===CIH_PHONE_ALERT_DETAIL&&r.comment===CIH_PHONE_ALERT_COMMENT&&r.sensitive&&r.lookupSelected&&!!r.createdAt&&!!r.createdBy);return{cihPhoneAlertCount:rows.length,cihPhoneAlertSaved:chart===CIH_PHONE_ALERT_CHART&&saved,cihPhoneAlertSensitive:chart===CIH_PHONE_ALERT_CHART&&rows.some(r=>r.sensitive&&r.code===CIH_PHONE_ALERT_CODE)}}
