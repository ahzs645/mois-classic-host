import {useEffect} from 'react'
import {usePatient} from '../data/patient-context'
import {useCihEncounterMetadata} from '../data/cihEncounterMetadata'
import {useCihOrderSession} from '../data/cih-order-records'
import {useCihOrderWorkflowChildren} from '../data/cih-order-workflow'
import {useEncounterSession} from '../host/encounterArea'
import {useScreenReport} from '../host/screen-state'
import {post563,isPost563,post563Outcomes,projectPost563} from '../data/cih-downtime563-post-contact'
export function CihDowntime563PostContactReporter({node,row}:{node:string;row:string}){const chart=usePatient().chart;post563.use();return isPost563(chart)?<ActualReporter node={node} row={row}/>:null}
function ActualReporter({node,row}:{node:string;row:string}){const chart=usePatient().chart,{session}=useEncounterSession();post563.use();useCihEncounterMetadata();useCihOrderSession();useCihOrderWorkflowChildren();useEffect(()=>projectPost563(chart,session,node),[chart,session,node]);useScreenReport(post563Outcomes(chart,node,row));return null}
