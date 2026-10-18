import {ModalWindow} from './dialogKit'
import {DemographicsView} from './DemographicsView'
import {DeterminantsView} from './DeterminantsView'
import {ClinicalReportView} from './ClinicalReportView'
import {reportScreens} from '../data/reportScreens'
import {chartRowsFor} from '../data/chart-records'
import {usePatient} from '../data/patient-context'
import {useScreenReport} from '../host/screen-state'
import {PBButton} from '../pb'
export const SOURCE_WEBFORM_LINKS:Record<string,{node:string;title:string}>={DEMOGRAPHICS:{node:'demographic',title:'Demographics'},DETERHEALTH:{node:'doh',title:'Determinants of Health'},'HEALTH ISSUE':{node:'conditions',title:'Conditions'},REACTION_RISKS:{node:'reaction',title:'Reaction Risks'},CHARTBARRIER:{node:'barriers',title:'Barriers to Care'},CHARTRESOURCE:{node:'resources',title:'Patient Resources'}}
/** Same actual chart context; the existing Builder remains mounted underneath. */
export function CihWebformChartOverlay({module,onClose}:{module:string;onClose:()=>void}){const p=usePatient(),link=SOURCE_WEBFORM_LINKS[module];useScreenReport({dialog:'source-webform-linked-chart',cihWebformLinkedChart:p.chart,cihWebformLinkedFolder:link?.node??''});if(p.chart!=='900162'||!link)return null;const screen=reportScreens[link.node];return <ModalWindow id="source-webform-linked-chart" title={link.title} onClose={onClose} zIndex={118} windowStyle={{width:1080,height:760}}><div style={{flex:1,minHeight:0,overflow:'auto'}}>{module==='DEMOGRAPHICS'?<DemographicsView refreshKeepsSaved/>:module==='DETERHEALTH'?<DeterminantsView/>:screen?<ClinicalReportView node={link.node} screen={{...screen,rows:chartRowsFor(p.chart,link.node)}} cihSession/>:<p>The source names this chart folder; no clinical values are supplied.</p>}</div><PBButton command="webform-linked-chart-close" onClick={onClose}>Return to Webform</PBButton></ModalWindow>}
