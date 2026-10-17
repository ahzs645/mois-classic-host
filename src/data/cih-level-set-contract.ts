import definition from './cih-level-set-columns.json'
export type LevelsetDataset=keyof typeof definition.columns
export const LEVELSET_DATASETS=Object.keys(definition.columns) as LevelsetDataset[]
export const LEVELSET_REPORT_IDS:Record<LevelsetDataset,string>={Connections:'patient-connections','Unresulted Orders':'unresulted-orders',Services:'service-episodes-mrp',Encounters:'visit-mode-code-status'}
export const LEVELSET_ORDER_STATUSES=['A','CA','CM','DC','ER','HD','IP','RP','SC','WL']

export const LEVELSET_EXPORT_COLUMNS=Object.fromEntries(LEVELSET_DATASETS.map(k=>[k,definition.columns[k].filter(c=>!['Connection Correct?','Role Correct?'].includes(c))])) as Record<LevelsetDataset,string[]>
