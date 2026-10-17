import {cihCppConfiguration,cihCppPrinter,CIH_CPP_PRINTER} from './cih-cpp-source'
import {useSessionState} from '../host/screen-windows'
import {useScreenReport} from '../host/screen-state'
import {useSpecialFunction,FN_CONTROLLED_RX,FN_OAT} from './accessSettings'
import {SYSTEM_SETTINGS_KEY} from './systemSettings'
import {useClinicRows} from '../screens/ClinicEditorWindows'
import {useDesktopProvider} from './chart-basics-state'
export const CPP_CONFIGURATION_USER={user:'cpptraining',display:'CPP TRAINING USER',first:'CPP',last:'TRAINING USER',status:'A',role:'PHYSICIAN',effective:'2026.09.18',profiles:'PHYSICIAN'}
export const CPP_CONFIGURATION_PROVIDER='CPP, TRAINING'
/** Reads only actual saved configuration; supplied identifiers remain fictional tokens. */
export function CihCppConfigurationReport(){
 const active=cihCppConfiguration.use(),[saved]=useSessionState<Record<string,string>>(SYSTEM_SETTINGS_KEY,{})
 const permitted=useSpecialFunction(FN_CONTROLLED_RX),oat=useSpecialFunction(FN_OAT)
 const [providers]=useClinicRows('ad-provider-list'),desktop=useDesktopProvider(),printer=cihCppPrinter.use()
 const provider=providers.find(p=>p.name===CPP_CONFIGURATION_PROVIDER)
 const system=saved['enable-controlled-prescriptions-feature']==='Y'&&saved['who-can-create-controlled-prescriptions']==='P'
 const providerReady=provider?.display===CPP_CONFIGURATION_PROVIDER&&provider.phone1==='250-555-0100'&&provider.profId==='TRAINING-CPP-ID'&&provider.userProfile===CPP_CONFIGURATION_USER.display
 const defaultReady=desktop.provider===CPP_CONFIGURATION_PROVIDER&&desktop.saved===CPP_CONFIGURATION_PROVIDER
 useScreenReport(active?{cihCppCfgSystemSaved:system,cihCppCfgPermission:permitted,cihCppCfgOatPermission:oat,cihCppCfgProviderSaved:providerReady,cihCppCfgDesktopDefaultSaved:defaultReady,cihCppCfgReady:system&&permitted&&oat&&providerReady&&defaultReady&&printer.printer===CIH_CPP_PRINTER}: {})
 return null
}
