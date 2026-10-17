import {PBCheckbox,PBButton,PBBand} from '../pb'
import {useScreenReport} from '../host/screen-state'
import {postCovid261Reports,postCovid261Snapshot,selectPostCovid261Role,applyPostCovid261RoleFilter} from '../data/cih-postcovid261-reports'
import {POSTCOVID261_ROLES} from '../data/cih-postcovid261-report-contract'
import {cihReportMove} from '../data/cih-report-move'
import {useCihOrderSession} from '../data/cih-order-records'
export function CihPostCovid261Reporter(){postCovid261Reports.use();cihReportMove.use();useCihOrderSession();useScreenReport(postCovid261Snapshot());return null}
/** Explicit local CSV-review counterpart; no external Excel application is represented. */
export function CihPostCovid261CsvReview(){const s=postCovid261Reports.use();if(!s.enabled||s.current!=='labcodes-dates')return null;return <div style={{padding:6,background:'#fff'}}><PBBand>Local CSV review — ORDER BY</PBBand><p style={{margin:'5px 0'}}>Select the three source Post-COVID roles to include. The archived article also says these roles are “filtered out”; this local review follows its explicit “only show” list and retains that wording conflict.</p><div style={{display:'flex',flexDirection:'column',gap:4}}>{POSTCOVID261_ROLES.map((role,index)=><PBCheckbox key={role} tutorialId={'host.mois.field.postcovid261-role-'+index} label={role} checked={s.selectedRoles.includes(role)} onChange={checked=>selectPostCovid261Role(role,checked)}/>)}</div><PBButton command="postcovid261-role-filter" onClick={applyPostCovid261RoleFilter}>Apply ORDER BY inclusion filter</PBButton><small style={{display:'block'}}>Apply the provided role list to the current report rows. Missing result values remain blank. This local CSV review does not open Microsoft Excel.</small></div>}
