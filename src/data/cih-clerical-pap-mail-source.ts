import {createStore} from './sessionStore'
import {clericalPap,clericalPapSnapshot} from './cih-clerical-pap-source'
import {cihMailMerge} from './cih-mail-merge'
import {cihReportMove} from './cih-report-move'
import {CLERICAL_PAP_CHARTS as IDS} from './cih-clerical-chain-contract'
export const CLERICAL_PAP_MAIL_TITLE='Pap Reminder Letter'
export const clericalPapMail=createStore(()=>({selected:'',lookupSelected:false,type:'',template:'',cancelled:false}))
export function selectClericalPapMail(template:string){if(!clericalPap.get().enabled)return;clericalPapMail.set(s=>({...s,selected:template,lookupSelected:true,cancelled:false}))}
export function finishClericalPapMail(type:string,template:string,cancelled:boolean){if(!clericalPap.get().enabled)return;clericalPapMail.set(s=>({...s,type,template,cancelled}))}
export function clericalPapMailSnapshot():Record<string,string|number|boolean>{if(!clericalPap.get().enabled)return{};const s=clericalPapMail.get(),m=cihMailMerge.get(),expected=[IDS[0],IDS[2],IDS[4]],subset=JSON.stringify(m.included.map(r=>r.chart))===JSON.stringify(expected),selected=s.lookupSelected&&s.selected===CLERICAL_PAP_MAIL_TITLE&&s.template===CLERICAL_PAP_MAIL_TITLE&&s.type==='mail-merge',copies=Object.values(cihReportMove.get().folders).flatMap(f=>Object.values(f.records)).filter(r=>expected.some(id=>id===r.id_chart)&&r.str_source==='LOCAL-MAIL-MERGE'),stopped=selected&&s.cancelled&&m.jobs.length===0&&copies.length===0;return{clericalPapMailLiteralSelected:selected,clericalPapMailIncludedSubset:subset,clericalPapMailStoppedBeforeContinue:stopped,clericalPapMailNoPrintedJob:m.jobs.length===0,clericalPapMailNoChartCopies:copies.length===0,clericalPapMailComplete:subset&&stopped&&clericalPapSnapshot().clericalPapComplete===true}}
