import {saveCihHealthIssue} from './cih-health-issues'
import {OFFICE82_FIXTURE,OFFICE82_CHART,OFFICE82_GIVEN_CONDITION,OFFICE82_GIVEN_PEER_CONDITION} from './cih-office82-medication-condition-contract'
export function initializeOffice82(fixture:string){if(fixture!==OFFICE82_FIXTURE)return;saveCihHealthIssue(OFFICE82_CHART,{...OFFICE82_GIVEN_CONDITION});saveCihHealthIssue(OFFICE82_CHART,{...OFFICE82_GIVEN_PEER_CONDITION})}
