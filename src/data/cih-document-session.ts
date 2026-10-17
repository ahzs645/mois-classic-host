import { createStore } from './sessionStore'
import { SCAN_FILES, ATTACH_FILES } from './exchange'
export type CihScan = { modified?:string; folder?: 'Temp' | 'OneDrive'; name: string; pages: number; owner: string; rotation: number; attached: boolean; parts?: string[] }
export type CihFiledScan = { file: string; chart: string; type: string; note: string; distribute: string; documentType?: string; report?:string;controlledPrescriptionId?:string;folio?:string;signingMethod?:string }
const initial = () => ({ files: [...SCAN_FILES.files, ...ATTACH_FILES.files].filter((f,i,a) => a.indexOf(f)===i).map(name => ({ name, pages: name.startsWith('merged') ? 2 : 1, owner: name.includes('admin') ? 'admin' : '', rotation: 0, attached: false } as CihScan)), records: [] as CihFiledScan[], scans: 0, merges: 0, splits: 0, rotations: 0 })
export const cihDocuments = createStore(initial)
export const useCihDocuments = () => cihDocuments.use()
export function cihScanDuplex(duplex=true) {
  cihDocuments.set(s => ({ ...s, scans: s.scans+1, files: [...s.files, ...(duplex?[1,2]:[1]).map(page => ({ name: `20261013_0930${String(s.scans).padStart(2,'0')}_${String(page).padStart(2,'0')}_TRAINING.pdf`, pages: 1, owner: 'TRAINING', rotation: 0, attached: false }))] }))
}
export function cihMerge(names: string[]) {
  if(names.length < 2)return
  cihDocuments.set(s => ({ ...s, merges:s.merges+1, files: [...s.files.filter(f => !names.includes(f.name)), { name:`merged_${s.merges+1}_TRAINING.pdf`,pages:names.reduce((n,name)=>n+(s.files.find(f=>f.name===name)?.pages??0),0),owner:'TRAINING',rotation:0,attached:false,parts:names.flatMap(name=>s.files.find(f=>f.name===name)?.parts??[name]) }] }))
}
export function cihSplit(names: string[]) {
  cihDocuments.set(s=>({...s,splits:s.splits+1,files:s.files.flatMap(f=>names.includes(f.name)&&f.pages>1?Array.from({length:f.pages},(_,i)=>({...f,name:f.name.replace(/\.pdf$/,`_p${i+1}.pdf`),pages:1})): [f])}))
}
export function cihRotate(name: string, degrees: number) {
  cihDocuments.set(s=>({...s,rotations:s.rotations+1,files:s.files.map(f=>f.name===name?{...f,rotation:(f.rotation+degrees+360)%360}:f)}))
}
export function cihFileScan(record: CihFiledScan) {
  cihDocuments.set(s=>({...s,records:[...s.records,record],files:s.files.map(f=>f.name===record.file?{...f,attached:true}:f)}))
}
export function cihUnfileScan(name:string) {
  cihDocuments.set(s=>({...s,records:s.records.filter(r=>r.file!==name),files:s.files.map(f=>f.name===name?{...f,attached:false}:f)}))
}
