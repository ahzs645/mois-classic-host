import {cihRcdSource,RCD_ORDER} from './cih-rcd-source'
import {workspaceStore} from './workspaceStore'
import {cihWorkspaceSession} from './cih-workspace-session'
import {cihOrders} from './cih-order-records'
export const RCD_ROLE='CD COORDINATOR 1 NH',RCD_ASSISTANT_ROLE='PH PRINCE GEORGE'
export function cihRcdWorkspaceSnapshot(chart:string):Record<string,boolean|number|string>{const p=cihRcdSource.get()[chart];if(!p)return {};const w=workspaceStore.get(),scope=`ws-orders|ADMINISTRATOR~${RCD_ROLE}`,marks=cihWorkspaceSession.get().baskets[scope],order=cihOrders(null,chart).find(r=>r.id_order===RCD_ORDER);return {cihRcdWorkspaceBlended:w.blend==='blend-with-me'&&w.sharedWith.length===1&&w.sharedWith[0]===RCD_ROLE,cihRcdWorkspaceAcknowledged:marks?.includes('cih-publichealth-order-'+RCD_ORDER)===true,cihRcdWorkspaceContactUnacknowledged:order?.str_status==='CONTACT ATTEMPTED'&&Array.isArray(marks)&&!marks.includes('cih-publichealth-order-'+RCD_ORDER)}}
