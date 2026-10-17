import { useState } from 'react'
import { PBButton, PBCheckbox, PBInput, PBSelect } from '../pb'
import { ModalWindow } from './dialogKit'
import { registerAreaWindow, type AreaWindowProps } from './areaWindowRegistry'
import { useScreenReport } from '../host/screen-state'

/** CIH 90749233, March 2022 captures. All identity/instance outcomes are local fictional examples. */
function CihPManager({close}:AreaWindowProps) {
  const [login,setLogin]=useState('')
  const [resolved,setResolved]=useState(false)
  const [ticket,setTicket]=useState('')
  const [scope,setScope]=useState('')
  const [checked,setChecked]=useState([true,true,true])
  const [verified,setVerified]=useState(false)
  // Passwords never enter host snapshots/actions/events. Only two presence booleans are graded.
  const [password,setPassword]=useState('')
  const [confirm,setConfirm]=useState('')
  const [changed,setChanged]=useState(false)
  const instances=['(NP) MOIS-TRAIN','(NP) MOIS-PRACTICE','(NP) MOIS-TEST']
  useScreenReport({dialog:'cih-pmanager',pmanagerIdentityReady:resolved,pmanagerTicketPresent:!!ticket.trim(),pmanagerSelected:checked.filter(Boolean).length,pmanagerChecked:verified,pmanagerPasswordPresent:!!password,pmanagerConfirmationMatches:!!password&&password===confirm,pmanagerChanged:changed,pmanagerResetNextLogon:true})
  const reset=()=>{setLogin('');setResolved(false);setTicket('');setScope('');setChecked([true,true,true]);setVerified(false);setPassword('');setConfirm('');setChanged(false)}
  return <ModalWindow id="cih-pmanager" title="MOIS Admin Tool" onClose={close} zIndex={95} windowStyle={{width:1080,height:795,maxWidth:'100%',maxHeight:'100%',background:'#dedede',fontSize:14,['--pb-fs' as string]:'14px'}}>
    <div style={{margin:'12px 18px 0',background:'#aaa',padding:'0 10px 6px'}}>
      <b>User account</b><div style={{display:'flex',gap:6}}>
        <div><b>Windows Login name</b><br/><PBInput w={184} value={login} onChange={e=>{setLogin(e.target.value);setResolved(false);setVerified(false);setChanged(false)}} onKeyDown={e=>{if(e.key==='Enter'&&login.trim())setResolved(true)}} data-tutorial-id="host.mois.field.cih-pmanager-login"/><div style={{fontSize:11}}>Windows Username</div></div>
        <div style={{paddingTop:19}}><PBInput w={300} readOnly value={resolved?'TRAINING USER [NH]':''}/><div style={{fontSize:11}}>Windows display name</div></div>
        <div style={{marginLeft:54}}><b>MOIS Login name (if different from windows)</b><br/><PBInput w={184} readOnly value={resolved?'training.user':''}/><div style={{fontSize:11}}>Mois Username</div></div>
        <div style={{marginLeft:'auto',width:180,padding:8,background:'#fff'}}><b>Notice<br/>MOIS logins, when created, should match Windows login names</b></div>
      </div>
      <div style={{display:'flex',gap:20,alignItems:'center'}}><PBButton command="cih-pmanager-reset" style={{width:166}} onClick={reset}>Reset Form</PBButton><b>Ticket Number</b><PBInput w={184} value={ticket} onChange={e=>setTicket(e.target.value)} data-tutorial-id="host.mois.field.cih-pmanager-ticket"/></div>
    </div>
    <div style={{display:'flex',gap:20,flex:'1 1 auto',minHeight:0,padding:'6px 18px 0'}}>
      <div style={{width:284,flex:'none',display:'flex',flexDirection:'column'}}>
        <div style={{display:'flex',alignItems:'center'}}><b>Choose MOIS Instance(s)</b><PBSelect w={98} options={['','ALL','User Profile']} value={scope} disabled={!resolved||!ticket.trim()} onChange={e=>{setScope(e.target.value);setVerified(false)}} data-tutorial-id="host.mois.field.cih-pmanager-scope"/></div>
        <div style={{flex:'1 1 auto',background:'#fff',border:'1px solid #82909a',overflowY:'auto'}}>{scope&&instances.map((name,i)=><div key={name}><PBCheckbox label={name} checked={checked[i]} onChange={v=>{setChecked(a=>a.map((x,j)=>i===j?v:x));setVerified(false);setChanged(false)}} tutorialId={`host.mois.field.cih-pmanager-instance-${i+1}`}/></div>)}</div>
        <PBButton command="cih-pmanager-check" disabled={!scope||!checked.some(Boolean)} onClick={()=>setVerified(true)}>Check Selected MOIS Instances</PBButton>
        <div style={{background:'#c0c0c0',padding:10,marginTop:12}}><b>Unlock Downloads<br/>Step 1: Select the specified MOIS Instance.</b><PBSelect w={270} disabled options={['']}/><b>And enter a ticket number at the top</b></div>
      </div>
      <div style={{width:370,flex:'none',paddingTop:8}}>{verified&&<>
        <div style={{background:'#d5d5d5',padding:8}}><b>MOIS Account Status</b><div style={{textAlign:'right'}}>Account Status <PBInput readOnly w={76} value="ACTIVE"/></div><div style={{textAlign:'right'}}>Enable account (Emergency): <PBButton disabled>Enable</PBButton></div></div>
        <div style={{background:'#c6c6c6',padding:10,marginTop:18}}><b>Passwords</b><div style={{display:'flex',gap:12,marginTop:8}}><b style={{width:145,textAlign:'right'}}>New Password</b><PBInput type="password" autoComplete="off" w={196} value={password} onChange={e=>{setPassword(e.target.value);setChanged(false)}} data-tutorial-id="host.mois.field.cih-pmanager-password"/></div><div style={{display:'flex',gap:12,marginTop:8}}><b style={{width:145,textAlign:'right'}}>Confirm Password</b><PBInput type="password" autoComplete="off" w={196} value={confirm} style={{background:password&&password===confirm?'#90ee90':'#fff'}} onChange={e=>{setConfirm(e.target.value);setChanged(false)}} data-tutorial-id="host.mois.field.cih-pmanager-confirm"/></div><div style={{display:'flex',alignItems:'center',justifyContent:'space-between',marginTop:8}}><PBCheckbox label="Reset PWD next logon?" checked disabled/><PBButton command="cih-pmanager-change" disabled={!password||password!==confirm} onClick={()=>{setChanged(true);setPassword('');setConfirm('')}}>Change Password</PBButton></div></div>
      </>}</div>
      <div style={{flex:'1 1 auto',minWidth:0,display:'flex',flexDirection:'column'}}><div style={{display:'flex',alignItems:'center',justifyContent:'space-between'}}><b>Dialog</b><PBButton command="cih-pmanager-clear-dialog" onClick={()=>setChanged(false)}>Clear Dialog</PBButton></div><div style={{background:'#686868',color:'#fff',padding:3,flex:'1 1 auto',overflowY:'auto'}}>Local training simulation — no live authentication.<br/>{scope&&'Displaying instances of MOIS based on a fictional training profile.'}{verified&&<div style={{color:'#0f8'}}>Selected fictional instances checked: {checked.filter(Boolean).length}.<br/>User found with status: Active.</div>}{changed&&<div style={{color:'#0f8'}}>Password changed for the selected fictional instances. Reset required next logon.</div>}</div></div>
    </div>
  </ModalWindow>
}
registerAreaWindow('cih-pmanager',CihPManager)
