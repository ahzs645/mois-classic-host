import {useEffect} from 'react'
import {billing252Admin,billing252ProvidedRole,billing252ProvidedMember,billing252AdminOutcomes} from '../data/cih-billing252-admin-source'
import {BILLING252_ADMIN_ROLE as ROLE} from '../data/cih-billing252-admin-contract'
import {clinicListSpec,clinicRowsKey,type ClinicRow} from '../data/clinicManagement'
import {useSessionState} from '../host/screen-windows'
import {useScreenReport} from '../host/screen-state'
import {membersKey,type Member} from './OrgRoleWindows'
import {useStoredList} from './adminSession'
export function CihBilling252AdminReporter(){const {kind}=billing252Admin.use(),[rows,update]=useStoredList<ClinicRow>(clinicRowsKey('ad-org-role-list'),clinicListSpec('ad-org-role-list')?.rows??[]),[members,setMembers]=useSessionState<Member[]>(membersKey('org-role',ROLE),[]);useEffect(()=>{if(!kind)return;update(previous=>previous.some(row=>row.name===ROLE)?previous:[...previous,billing252ProvidedRole(kind)]);if(kind==='members')setMembers(previous=>previous.length?previous:[billing252ProvidedMember()])},[kind]);useScreenReport(billing252AdminOutcomes(rows,members));return null}
