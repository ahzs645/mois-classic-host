import {PBBand,PBSelect} from '../pb'
import {cihCcmSource,cihCcmRole,CIH_CCM_ROLES} from '../data/cih-ccm-source'
export function CihCcmRoleBand(){const s=cihCcmSource.use();if(!s.kind)return null;return <PBBand><span style={{display:'inline-flex',gap:8,alignItems:'center'}}>Desktop For / Workspace — archived02.26.25<PBSelect w={190} options={[...CIH_CCM_ROLES]} value={s.role} onChange={e=>cihCcmRole(e.target.value)} data-tutorial-id="host.mois.field.ccm-source-role"/></span></PBBand>}
