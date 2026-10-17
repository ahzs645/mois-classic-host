import type {CihHearingForm} from './cih-dynamic-form-session'
import type {ScreenReport} from '../host/screen-state'
import {tbRecommendationSourceContext,cihTbRecommendations,TB_RECOMMENDATION_NOTE} from './cih-tb-recommendation-followups'
import {cihTbSavedPapers,cihTbPaperOutcomes} from './cihTbPapers'
import {tbFullFollowupPdf} from './cih-tb-full-followup-pdf'
import {censusInitialEncounterSession} from './cih-census-encounters'
import {workspaceStore} from './workspaceStore'
import {TB_CURRENT_FOLLOWUP_TASK,TB_CURRENT_FOLLOWUP_DETAIL} from './cih-tb-current-followup-contract'
export function tbCurrentFollowupOutcomes(chart:string,forms:readonly CihHearingForm[]):ScreenReport{
 const context=tbRecommendationSourceContext.get(),state=cihTbRecommendations.get();if(chart!=='900214'||context.chart!==chart||context.sourcePage!=='179799026'||!state.enabled||state.scenario!=='current-investigation')return{}
 const papers=cihTbSavedPapers(chart),paper=papers[0],saved=cihTbPaperOutcomes(chart),bound=!!paper&&papers.length===1&&paper.kind==='followup'&&paper.sourcePage==='150930018'&&paper.status==='LOCAL DRAFT'&&!paper.completeClinicalRequisition&&paper.pdf===tbFullFollowupPdf(chart,paper.parentId,paper.values,paper.identity)&&saved.cihTbFullFollowupGivenOnsetsSaved&&saved.cihTbFullFollowupParentRetained;
 const session=censusInitialEncounterSession(chart),contact=session?.saved.find(r=>r.id==='500001'&&r.date==='2026.09.18'&&r.reason==='TB RECOMMENDATIONS — SUPPLIED ADMINISTRATIVE DOCUMENTATION'),note=!!contact&&session?.notes['500001']?.some(n=>n.text===TB_RECOMMENDATION_NOTE&&!!n.created);
 const tasks=workspaceStore.get().tasks.filter(t=>t.chart===chart),t=tasks[0],request=tasks.length===1&&t?.linkedTo==='Encounter - record id: 500001'&&t.team==='REGIONAL DATA ENTRY CD'&&!t.user&&t.p==='V'&&t.group==='CD FOLLOW UP'&&t.task===TB_CURRENT_FOLLOWUP_TASK&&t.detail===TB_CURRENT_FOLLOWUP_DETAIL;
 const noTests=!forms.some(f=>f.formType==='tst-administer'||f.formType==='tst-read');
 return{cihTbCurrentFollowupPaperSaved:!!bound,cihTbCurrentFollowupSpecificRequestSaved:!!bound&&!!note&&request,cihTbCurrentFollowupNoAdministerOrRead:noTests,cihTbCurrentFollowupWorkflowSaved:!!bound&&!!note&&request&&noTests}
}
