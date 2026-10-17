import type {Med} from '../screens/medication-model'
/** Source226624376 distinguishes duplication from protected same-author amendment. */
export function cppDuplicateRetainsOriginal(rows:readonly Med[]):boolean{
 const copy=rows.find(r=>!!r.record?.str_cpp_duplicate_original_id),original=copy&&rows.find(r=>r.id===copy.record?.str_cpp_duplicate_original_id)
 return rows.length===2&&!!copy&&!!original&&copy.id!==original.id&&JSON.stringify(original)===copy.record?.str_cpp_duplicate_original_snapshot&&copy.type==='CPP'&&copy.cdic===original.cdic&&copy.cppDetails?.sourceEdition==='cih-2.31.23'&&copy.cppDetails.start==='2026.09.20'&&!!copy.cppAuthor&&copy.created==='2026.09.18 09:00 '+copy.cppAuthor
}
