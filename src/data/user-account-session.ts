import {isPhaseI175Joint,phaseI175JointProfile} from './cih-phasei175-joint'
import {PHASEI175_JOINT_CASE} from './cih-phasei175-joint-contract'
import{isCall292}from './cih-callcentre292-source'
import{CALL292_CASES,CALL292_LOCATION}from './cih-callcentre292-contract'
import {isCall291}from './cih-callcentre291-source'
import {CALL291_PROVIDER}from './cih-callcentre291-contract'
import {isCall290}from './cih-callcentre290-source'
import {CALL290_PROVIDER,CALL290_LOCATION}from './cih-callcentre290-contract'
import {isNhvsuc132} from './cih-nhvsuc132-source'
import {NHVSUC132_PROVIDER,NHVSUC132_NG,NHVSUC132_LOCATION,NHVSUC132_RESOURCE} from './cih-nhvsuc132-contract'
import {isFamily2020} from './cih-covid2020-family-source'
import {FAMILY2020_PROVIDER,FAMILY2020_LOCATION} from './cih-covid2020-family-contract'
import {postpartumBookingDirectory,isPostpartumBooking} from './cih-postpartum-booking'
import {POSTPARTUM_BOOKING_RESOURCE} from './cih-postpartum-booking-contract'
import {isRoleLocatorSource,ROLE_LOCATOR_ACCOUNT} from './cih-account-role-locator'
import {isHarbourNoShow} from './cih-harbour-noshow-source'
import {isHarbourClinical} from './cih-harbour-clinical-source'
import {isHarbourScheduling,HARBOUR_BOOKING_PROVIDERS} from './cih-harbour-scheduling-source'
import {maternity257Directory,maternity257Resources,maternity257Config} from './cih-maternity257-source'
import {isTeladoc256} from './cih-teladoc256-source'
import {TELADOC256_ORG,TELADOC256_PROVIDER,TELADOC256_RESOURCE,TELADOC256_SITE} from './cih-teladoc256-contract'
import {isSus251Booking} from './cih-programme251-sus-booking-source'
import {SUS251_ROLES} from './cih-programme251-sus-contract'
import {SUS251_BOOKING_RESOURCE,SUS251_BOOKING_LOCATION} from './cih-programme251-sus-booking-contract'
import {isWitset251Booking} from './cih-programme251-witset-booking-source'
import {WITSET251_BOOKING_PROVIDER,WITSET251_BOOKING_LOCATIONS} from './cih-programme251-witset-booking-contract'
import {isProgramme251Hfc} from './cih-programme251-source'
import {HFC251_PROVIDER,HFC251_LOCATION,HFC251_RESOURCE} from './cih-programme251-contract'
import {isNhvcSopSource} from './cih-nhvc-sop-source'
import {NHVC_SOP_PROVIDER,NHVC_SOP_LOCATION,NHVC_SOP_RESOURCE} from './cih-nhvc-sop-contract'
import {isCprpSource} from './cih-cprp-source'
import {CPRP_PROVIDER} from './cih-cprp-source-contract'
import {isKidneySource} from './cih-kidney-source'
import {KIDNEY_PROVIDERS} from './cih-kidney-source-contract'
import {isWellnessSource} from './cih-wellness-source'
import {WELLNESS_PROVIDER,WELLNESS_RESOURCE,WELLNESS_LOCATIONS} from './cih-wellness-contract'
import {postCovidDirectory} from './cih-postcovid-source'
import {POSTCOVID_CLINIC} from './cih-postcovid-contract'
import {isPhaseIIGroupProfile} from './cih-phaseii-groups'
import {cihProgrammeProfiles,cihProgrammeDirectory,CIH_PROGRAMME_CONFIG} from './cih-programme-source'
import {isMhkSourceAccess,MHK_SOURCE_ACCESS_USER} from './cih-mhk-source'
import {cihCppConfiguration} from './cih-cpp-source'
import {CPP_CONFIGURATION_USER} from './cih-cpp-configuration'
import {isCihFallsSource} from './cih-source-measure-panels'
import { useSessionState } from '../host/screen-windows'
import { clinicListSpec, clinicRowsKey, type ClinicRow } from './clinicManagement'
import { userListSpec, USER_ALIAS_ROWS, SHARING_WORKSPACE_ROWS, type UserRow } from './userManagement'
import { daybookProviders } from './mois'
import { RESOURCES } from './daybook'

/** Administration and scheduler read one per-stage roster; no live accounts are created. */
export function useUserAccounts() {
  return useSessionState<UserRow[]>('admin:user-accounts', isRoleLocatorSource()?[ROLE_LOCATOR_ACCOUNT]:isMhkSourceAccess()?[MHK_SOURCE_ACCESS_USER]:cihCppConfiguration.get()?[CPP_CONFIGURATION_USER]:userListSpec('ad-users')?.rows ?? [])
}
export function useProviderRoster(chart?:string) {
  phaseI175JointProfile.use()
  const programmes=cihProgrammeProfiles.use()
  const programmeProviders=Object.entries(programmes).flatMap(([chart,p])=>cihProgrammeDirectory(chart).filter(r=>r.kind==='role').map(r=>({provider:r.name,type:'Organization Role',loc:CIH_PROGRAMME_CONFIG[p.kind].location})))
  const [rows] = useSessionState<ClinicRow[] | null>(clinicRowsKey('ad-provider-list'), null)
  const providers = rows ?? clinicListSpec('ad-provider-list')?.rows ?? []
  return [...(isPhaseI175Joint(chart??'')?[PHASEI175_JOINT_CASE.firstProvider,PHASEI175_JOINT_CASE.secondProvider].map(provider=>({provider,type:'Exact archived2016 source caption; no vendor identity supplied',loc:PHASEI175_JOINT_CASE.location})):[]),...(isCall292(chart??'')?[...new Set(Object.values(CALL292_CASES).map(s=>s.provider))].map(provider=>({provider,type:'Exact earlier source provider caption; supplied local training case',loc:CALL292_LOCATION})):[]),...(isCall291(chart??'')?[{provider:CALL291_PROVIDER,type:'Historical trainer81006568 provider',loc:'TRAINING HEALTH UNIT'}]:[]),...(isCall290(chart??'')?[{provider:CALL290_PROVIDER,type:'Historical source ORG daybook; supplied availability',loc:CALL290_LOCATION}]:[]),...(isNhvsuc132(chart??'')?[NHVSUC132_PROVIDER,NHVSUC132_NG].map(provider=>({provider,type:'Supplied source training provider',loc:NHVSUC132_LOCATION})):[]),...postpartumBookingDirectory(chart??'').filter(row=>!daybookProviders.some(p=>p.provider===row.provider)&&!providers.some(p=>p.name===row.provider)),...((isHarbourScheduling(chart??'')||isHarbourClinical(chart??'')||isHarbourNoShow(chart??''))?HARBOUR_BOOKING_PROVIDERS.map(provider=>({provider,type:'Provided fictional Harbour training caption',loc:'NW'})):[]),...maternity257Directory(chart??'').filter(r=>r.kind==='role'||r.name.startsWith('TRAINING MATERNITY')).map(r=>({provider:r.name,type:r.kind,loc:maternity257Config()?.location??''})),...(isTeladoc256(chart??'')?[TELADOC256_ORG,TELADOC256_PROVIDER].map(provider=>({provider,type:'Provided existing account',loc:TELADOC256_SITE})):[]),...(isSus251Booking(chart??'')?SUS251_ROLES.map(provider=>({provider,type:'Source ORG Role caption; numeric identity unprovided',loc:SUS251_BOOKING_LOCATION})):[]),...(isWitset251Booking(chart??'')?[{provider:WITSET251_BOOKING_PROVIDER,type:'Provided existing fictional Provider',loc:WITSET251_BOOKING_LOCATIONS[0]}]:[]),...(isProgramme251Hfc(chart??'')?[{provider:HFC251_PROVIDER,type:'Organization Role',loc:HFC251_LOCATION}]:[]),...(isFamily2020(chart??'')?[{provider:FAMILY2020_PROVIDER,type:'Organization Role',loc:FAMILY2020_LOCATION}]:[]),...(isNhvcSopSource(chart??'')?[{provider:NHVC_SOP_PROVIDER,type:'Organization Role',loc:NHVC_SOP_LOCATION}]:[]),...(isCprpSource(chart??'')&&!daybookProviders.some(row=>row.provider===CPRP_PROVIDER)&&!providers.some(row=>row.name===CPRP_PROVIDER)?[{provider:CPRP_PROVIDER,type:'Organization Role',loc:''}]:[]),...(isKidneySource(chart??'')?KIDNEY_PROVIDERS.map(provider=>({provider,type:'Organization Role',loc:''})):[]),...(isWellnessSource(chart??'')?[{provider:WELLNESS_PROVIDER,type:'Organization Role',loc:WELLNESS_LOCATIONS[0]}]:[]),...(chart==='900223'?[{provider:'UCDR CN',type:'Organization Role',loc:''}]:[]),...postCovidDirectory(chart??'').filter(r=>r.kind==='role').map(r=>({provider:r.name,type:'Organization Role',loc:POSTCOVID_CLINIC})),...(isPhaseIIGroupProfile(chart??'')?[{provider:'IPT 1 MHAC 3 PRG',type:'',loc:''}]:[]),...(['900197','900211','900212'].includes(chart??'')?[{provider:'NHVC 1 NURSE 1 CAS NHA',type:'Organization Role',loc:'URGENT VIRTUAL CLINIC NHA'}]:[]),...(chart==='900174'?[{provider:'PCIPT 1 NURSE 1 TER',type:'Organization Role',loc:'TER HEALTH UNIT'}]:[]),...programmeProviders,...(isCihFallsSource('900126')?[{provider:'TRAINING VIRTUAL CLINICIAN',type:'Organization Role',loc:'URGENT VIRTUAL CLINIC NHA'}]:[]),...daybookProviders, ...providers.filter(r => !daybookProviders.some(p => p.provider === r.name))
    .map(r => ({ provider: String(r.name), type: String(r.ptype ?? ''), loc: '' }))]
}
export function useResourceRoster(chart?:string) {
  const programmes=cihProgrammeProfiles.use()
  const programmeResources=Object.values(programmes).some(p=>p.kind==='ngc')?['NHA 1 NGC']:[]
  const [rows] = useSessionState<ClinicRow[] | null>(clinicRowsKey('ad-resource-list'), null)
  return [...new Set([...(isNhvsuc132(chart??'')?[NHVSUC132_RESOURCE]:[]),...(isPostpartumBooking(chart??'')?[POSTPARTUM_BOOKING_RESOURCE]:[]),...maternity257Resources(chart??''),...(isTeladoc256(chart??'')?[TELADOC256_RESOURCE]:[]),...(isSus251Booking(chart??'')?[SUS251_BOOKING_RESOURCE]:[]),...(isProgramme251Hfc(chart??'')?[HFC251_RESOURCE]:[]),...(isNhvcSopSource(chart??'')?[NHVC_SOP_RESOURCE]:[]),...(isWellnessSource(chart??'')?[WELLNESS_RESOURCE]:[]),...(['900197','900211','900212'].includes(chart??'')?['VC1NHA']:[]),...(chart==='900174'?['TEROAT']:[]),...programmeResources,...(isCihFallsSource('900126')?['VC1NHA']:[]),...RESOURCES, ...(rows ?? clinicListSpec('ad-resource-list')?.rows ?? []).map(r => String(r.code ?? '')).filter(Boolean)])]
}
export type AccountSettings = {
  desktopProvider: string; author: string; ackProgressNotes: boolean;
  profiles: string[]; aliases: UserRow[]; sharing: UserRow[]; saves: number;
}
export const accountSettingsKey = (row: UserRow) => `admin:user-settings:${row.user ?? row.display}`
export const initialAccountSettings = (row: UserRow): AccountSettings => ({
  desktopProvider: '', author: '', ackProgressNotes: false,
  profiles: typeof row.profiles === 'string' ? row.profiles.split('|').filter(Boolean) : [String(row.role || 'MOA')],
  aliases: row.profiles !== undefined ? [] : USER_ALIAS_ROWS, sharing: row.profiles !== undefined ? [] : SHARING_WORKSPACE_ROWS, saves: 0,
})
export function accountOutcomes(settings: AccountSettings, row: UserRow) {
  return {
    residentProfile: settings.profiles.includes('RESIDENT'),
    clericalSupportAccount: row.user === 'ctraining',
    primaryCareAssistantProfile: settings.profiles.includes('PRIMARY CARE ASSISTANT'),
    readOnlyProfile: settings.profiles.includes('READ ONLY'),
    defaultAuthorSelf: Boolean(settings.author && settings.author === row.display),
    desktopProviderPresent: Boolean(settings.desktopProvider),
    manualProgressNotesAcknowledged: !settings.ackProgressNotes,
    completeAliases: settings.aliases.filter(r => r.source && r.value).length,
    workspaceShares: new Set(settings.sharing.filter(r => r.user && !r.stop).map(r => r.user)).size,
    accountSaves: settings.saves,
  }
}
