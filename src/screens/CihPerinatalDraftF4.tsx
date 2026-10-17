import {usePatient} from '../data/patient-context'
import {useScreenReport} from '../host/screen-state'
import {prenatalDraftF4Template,prenatalDraftF4Outcomes} from '../data/cih-prenatal-draft-f4'
import {PBBand} from '../pb'
export function CihPerinatalDraftF4Source(){const {chart}=usePatient(),draft=prenatalDraftF4Template(chart);useScreenReport(prenatalDraftF4Outcomes(chart));return draft?<div style={{padding:10}}><PBBand>{draft.name}</PBBand><p>Independent source{draft.metadata.pageId}, version{draft.metadata.sourceVersion}: WAITING ON APPROVAL. Open the supplied encounter, use native F4 Text Lookup Service, then save an INCOMPLETE draft. All clinical alternatives and placeholders remain unanswered.</p><p>No assessment, score, approved signature, resource email or care decision is supplied.</p></div>:null}
