import {expandSnippet182,SNIPPET182_CHART,snippet182} from './cih-snippet182-source'
import { SNIPPETS } from './adminLists'
/** CIH 70456725: exact grave-code entry replaces the entire field on Tab/Enter; never adds/edits snippet definitions. */
export function cihSnippetExpansion(value:string,chart=''):string|undefined {
 if(chart===SNIPPET182_CHART&&snippet182.get().enabled)return expandSnippet182(chart,value)
 const match=/^`([^\s`]+)$/.exec(value)
 if(!match)return
 const row=SNIPPETS.find(r=>String(r.code).toLowerCase()===match[1]!.toLowerCase())
 return row?String(row.value):undefined
}
