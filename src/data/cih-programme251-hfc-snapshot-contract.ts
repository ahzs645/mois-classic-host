export const HFC251_SNAPSHOT_FIXTURE='cih-programme-hfc-given-md-order-snapshot-source'
export const HFC251_MD_ORDER_PROVIDER='TRAINING NORTH MD'
export const HFC251_MD_ORDER_DESCRIPTION='CHRONIC DISEASE AND CONDITION MANAGEMENT'
export const HFC251_MD_ORDER_NOTE='The responsible fictional MD expressly supplies this new administrative PC03 Education follow-up request. No prescription, investigation, drug, dose, treatment decision or approved clinical letter is supplied. Retain the original incoming Order unchanged and freeze only this actual new request in the local client snapshot.'
export const HFC251_SNAPSHOT_NOTE='Provided HFC MD administrative request — local client snapshot only; no clinical plan or external delivery.'
export const HFC251_SNAPSHOT_PATHS=['programme251HfcActualNewMdOrderSaved','programme251HfcActualNewOrderTagged','programme251HfcNewOrderSnapshotFrozen','programme251HfcSnapshotOriginalOrderRetained'] as const
export {HFC251_NORTH_LETTERHEAD} from './cih-programme251-hfc-letter-contract'
