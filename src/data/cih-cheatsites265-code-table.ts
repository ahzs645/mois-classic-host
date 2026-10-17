import table from './cih-cheatsites265-code-table.json'
/** Historical source186024165 v23 only. Context and domain are required; never a global current NH.SERVICE dictionary. */
export const CHEAT265_SOURCE_CODE_TABLE=table
export type Cheat265SourceDomain='order'|'episode'|'event'|'service-health-issue'
export function cheat265SourceTableRows(context:readonly string[],domain:Cheat265SourceDomain){
 return table.rows.filter(row=>row.domain===domain&&row.context.length===context.length&&row.context.every((part,i)=>part===context[i]))
}
/** Duplicate literal captions are kept in evidence but deduplicated in the picker.
 * A code with two distinct captions in the same context/domain is reference-only;
 * e.g. CAST ACT66 names both Mental Health and Sexual/Reproduction Health Counselling.
 * Neither meaning is silently chosen or used to replace the current native master. */
export function cheat265SourceTableChoices(context:readonly string[],domain:Cheat265SourceDomain):{code:string;description:string}[]{
 const rows=cheat265SourceTableRows(context,domain),captions=new Map<string,Set<string>>()
 for(const row of rows){const terms=captions.get(row.code)??new Set<string>();terms.add(row.description);captions.set(row.code,terms)}
 return rows.filter((row,i)=>captions.get(row.code)?.size===1&&rows.findIndex(other=>other.code===row.code&&other.description===row.description)===i).map(({code,description})=>({code,description}))
}
