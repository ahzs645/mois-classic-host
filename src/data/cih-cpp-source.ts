import {createStore} from './sessionStore'
/** Explicit fictional access for the supplied CPP source exercise only. */
export const cihCppSourceProfile=createStore({enabled:false,owner:true,actor:'TRAINING PRESCRIBER'})

/** Session-only supplied training printer; remote sessions reset it. */
export const cihCppPrinter=createStore({printer:'Default',offset:'No Offset'})
export const CIH_CPP_PRINTER='TRAINING CPP SHEET PRINTER'

/** Separate administration case; no prescribing permissions are pre-granted. */
export const cihCppConfiguration=createStore(false)
