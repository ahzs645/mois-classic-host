import {useState,type CSSProperties,type ReactNode} from 'react'
import {PBButton,PBCheckbox,PBRadio,PBInput,PBSelect,PBTextArea,pbSlug} from '../pb'
import {useScreenReport} from '../host/screen-state'
import {CPP_SOURCE_FREQUENCIES,CPP_SOURCE_UNITS,cppSourceIndication,cppSourceSummary,validateCppSource,type CppSourceStep} from '../data/cih-cpp-contract'
import {CppSheet,MoisWebWindow,blankCpp,type CppDetails} from './ControlledRxWindows'
import type {Med} from './medication-model'
import {CppSourceCalendar} from './CppSourceCalendar'
const inputStyle:CSSProperties={height:32,fontFamily:'Segoe UI,Arial,sans-serif',fontSize:13}
const bandStyle:CSSProperties={background:'#ececec',padding:'12px 10px',margin:'16px 0 10px',fontSize:14}
/** The current CIH2.31.23 screenshots, with only supplied transcription facts. */
export function CppSourceEditor({med,initial,onSave,onPrint,onClose}:{med:Med;initial?:CppDetails;onSave:(c:CppDetails)=>void;onPrint:(c:CppDetails)=>void;onClose:()=>void}){
 const [c,setC]=useState<CppDetails>(()=>({...blankCpp(),prnLow:'',prnHigh:'',prnFreqLow:'',prnFreqHigh:'',prnFreqUnit:'Hours',prnMax:'',prnDispense:'',partialDispense:false,partialAmount:'',partialFrequency:'',sourceEnd:'',steps:[],...initial,sourceEdition:'cih-2.31.23'}))
 const [preview,setPreview]=useState(false),[error,setError]=useState('')
 const s=cppSourceSummary(c),oat=['OAT','Dual OAT'].includes(c.indication),safer=c.indication==='Prescribed safer supply'
 const set=<K extends keyof CppDetails>(key:K,value:CppDetails[K])=>{setC(p=>({...p,[key]:value}));setError('')}
 const input=(key:keyof CppDetails,label:string,w=150,readOnly=false)=><label style={{display:'flex',flexDirection:'column',gap:5}}>{label}<PBInput style={inputStyle} w={w} value={String(c[key]??'')} readOnly={readOnly} data-tutorial-id={'host.mois.field.cpp-'+pbSlug(String(key).replace(/([a-z0-9])([A-Z])/g,'$1-$2'))} onChange={e=>set(key,e.target.value as never)}/></label>
 const select=(key:keyof CppDetails,label:string,options:string[],w=155)=><label style={{display:'flex',flexDirection:'column',gap:5}}>{label}<PBSelect style={inputStyle} w={w} value={String(c[key]??'')} options={options} data-tutorial-id={'host.mois.field.cpp-'+pbSlug(String(key).replace(/([a-z0-9])([A-Z])/g,'$1-$2'))} onChange={e=>set(key,e.target.value as never)}/></label>
 const check=(key:keyof CppDetails,label:string,disabled=false)=><PBCheckbox label={label} disabled={disabled} checked={Boolean(c[key])} tutorialId={'host.mois.field.cpp-'+pbSlug(String(key).replace(/([a-z0-9])([A-Z])/g,'$1-$2'))} onChange={value=>set(key,value as never)}/>
 const row=(children:ReactNode)=><div style={{display:'flex',gap:10,alignItems:'flex-end',margin:'15px 0'}}>{children}</div>
 const submit=(print=false)=>{const issue=validateCppSource(c);setError(issue);if(!issue)(print?onPrint:onSave)(structuredClone(c))}
 const initialStep:CppSourceStep={date:c.start,amount:c.amount,frequency:c.frequency,days:c.forN}
 const steps=[...(c.steps?.length?c.steps:[initialStep])];while(steps.length<8)steps.push({date:'',amount:'',frequency:'Once Daily',days:''})
 const stepField=(index:number,key:keyof CppSourceStep,value:string)=>{const next=steps.map(r=>({...r}));next[index][key]=value;set('steps',next)}
 useScreenReport({
  cihCppMultistepEnabled: !!c.multistep,
  cihCppFixedFrequency: safer ? c.frequency : c.prn ? c.prnFreqUnit ?? '' : '',
  cppPreview:preview,cihCppEditorEdition:'cih-2.31.23',cihCppLayout:c.indication,cihCppPrnLocked:safer,cihCppOatPrnDisabled:oat,cihCppPartialVisible:safer&&!!c.partialDispense,cihCppRouteRetained:c.route,cihCppMultistepRows:steps.filter(r=>r.amount&&r.days).length,cihCppValidationBlocked:!!error})
 return <MoisWebWindow id="cpp-prescribing" width={preview?1312:760} height={990} onClose={onClose}>
 <div style={{display:'flex',gap:16,padding:10,borderBottom:'1px solid #ccc'}}><PBButton bare command="cpp-save" style={{background:'#f7941d',color:'white',width:96,height:33}} onClick={()=>submit()}>▣ Save</PBButton><PBButton command="cpp-cancel" onClick={onClose}>× Cancel</PBButton><PBButton command="cpp-print" onClick={()=>submit(true)}>Print...</PBButton><PBButton command="cpp-show-preview" onClick={()=>setPreview(!preview)}>{preview?'Hide preview':'Show preview'}</PBButton></div>
 <div style={{display:'flex',flex:1,minHeight:0,fontFamily:'Segoe UI,Arial,sans-serif',fontSize:13}}><div style={{flex:1,minWidth:0,overflow:'auto',padding:'0 10px 15px'}}>
 <div style={bandStyle}>PRESCRIPTION - {med.med}<span style={{float:'right'}}>ⓘ Detail</span></div>{input('date','Date ordered',160)}
 <div style={{marginTop:20,marginBottom:6}}>Indication</div><div style={{display:'flex',gap:10,flexWrap:'wrap'}}>{['Other','OAT','Dual OAT','Prescribed safer supply'].map(v=><PBRadio key={v} name="cpp-indication-source" label={v} checked={c.indication===v} tutorialId={'host.mois.field.cpp-indication-'+pbSlug(v)} onChange={()=>{setC(p=>cppSourceIndication(p,v));setError('')}}/>)}</div>
 <div style={{margin:'12px 0'}}>{input('description','Indication description',330,oat)}</div>{check('prn','PRN (as necessary)',oat||safer)}
 <div style={bandStyle}>Dose/duration<span style={{float:'right'}}>{s.total?`${s.total} ${s.unit}`:''}</span></div>
 {safer?<>{row(<>{input('start','Dispense start',160)}{input('forN','Days',75)}{input('sourceEnd','Dispense end',160)}</>)}{row(<>{input('amount','Amount',80)}{select('units','Dose units',CPP_SOURCE_UNITS,115)}{select('frequency','Frequency',['Daily'],160)}</>)}{row(<>{input('prnDispense','Total dispense *',160)}{check('partialDispense','Partial dispense')}{c.partialDispense&&<>{input('partialAmount','Dispense *',150)}{input('partialFrequency','Frequency — supplied value',180)}</>}</>)}</>:c.prn?<>{row(<><span>Dosage</span>{input('prnLow','Low *',80)}<span>to</span>{input('prnHigh','High',80)}{select('units','Dose units',CPP_SOURCE_UNITS,115)}{input('prnMax','Do not exceed — per day',150)}</>)}{row(<><span>Frequency</span>{input('prnFreqLow','Low *',80)}<span>to</span>{input('prnFreqHigh','High',80)}{select('prnFreqUnit','Units',['Hours'],115)}</>)}{row(<><span>Dispense</span>{input('prnDispense','Amount *',160)}</>)}</>:<>
 {row(<>{input('start','Dispense start',160)}<label>Dispense end<PBInput w={160} style={inputStyle} readOnly value={s.end||'<calculated below>'}/></label>{c.multistep&&<span>({s.days} days)</span>}</>)}
 {!c.multistep&&<>{row(<>{input('amount','Amount *',80)}{select('units','Dose units',CPP_SOURCE_UNITS,160)}{select('route','Route',['ORAL','SUBLINGUAL'],160)}{select('frequency','Frequency',CPP_SOURCE_FREQUENCIES,160)}</>)}{row(<>{input('forN','For *',80)}{select('forUnit','Frequency',['Days','Weeks'],160)}{check('multistep','Multistep dose')}</>)}</>}
 {c.multistep&&<><div style={{margin:'10px 0'}}>{check('multistep','Multistep dose')}</div><div style={{display:'flex',gap:15}}><div>{steps.map((r,i)=><div key={i} style={{display:'flex',gap:8,marginBottom:12}}>{(['date','amount','frequency','days'] as const).map(key=>key==='frequency'?<PBSelect key={key} w={155} style={inputStyle} options={CPP_SOURCE_FREQUENCIES} value={r[key]} data-tutorial-id={`host.mois.field.cpp-step-${i}-${key}`} onChange={e=>stepField(i,key,e.target.value)}/>:<PBInput key={key} w={key==='date'?105:70} style={inputStyle} value={r[key]} aria-label={'Step '+(i+1)+' '+key} data-tutorial-id={`host.mois.field.cpp-step-${i}-${key}`} onChange={e=>stepField(i,key,e.target.value)}/>)}</div>)}</div><CppSourceCalendar start={c.start}/></div></>}
 </>}
 <PBTextArea readOnly rows={c.multistep?4:2} style={{width:'100%',marginTop:10,color:'#777'}} data-tutorial-id="host.mois.field.cpp-directions" value={s.directions}/>
 <div style={bandStyle}>Direction for use, indication for therapy, or special instructions</div>{row(<>{select('witness','Witness ingestion',['None','1','2','3','4','5','6','7'],120)}{select('carries','Carries frequency',['None','1','2','3','4','5','6','7'],120)}{check('noDelivery','Not authorized for delivery')}</>)}{row(<>{check('noAdapt','Do not adapt')}{check('noSubstitute','Do not substitute')}</>)}<label>Comment<PBTextArea rows={3} style={{width:'100%',marginTop:5}} value={c.comment} data-tutorial-id="host.mois.field.cpp-comment" onChange={e=>set('comment',e.target.value)}/></label>{error&&<p role="alert" style={{color:'#900'}}>{error}</p>}
 </div>{preview&&<div style={{width:560,flex:'none',overflow:'auto',padding:20,borderLeft:'1px solid #ccc',background:'white'}} data-tutorial-id="host.mois.group.cpp-preview"><CppSheet med={med} c={c} scale={1.3}/></div>}</div></MoisWebWindow>
}
