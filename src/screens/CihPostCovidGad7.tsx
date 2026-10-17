import {useState} from 'react'
import {PBButton,PBBand,PBInput,PBPatientBand,PBRadio} from '../pb'
import {usePatient} from '../data/patient-context'
import {MOIS_TODAY,stageStamp} from '../data/clock'
import {POSTCOVID_COORDINATORS} from '../data/cih-postcovid-contract'
import {useScreenReport} from '../host/screen-state'
import {ModalWindow} from './dialogKit'
/** Source110298211 actual capture111706474: GAD7(v1), dated2019.07.04.
 * No norm/risk interpretation or unprovided clinical recommendation is added. */
export const POSTCOVID_GAD7_ITEMS=[
 '1. Feeling nervous, anxious, or on edge.',
 '2. Not being able to stop or control worrying',
 '3. Worrying too much about different things',
 '4. Trouble relaxing',
 "5. Being so restless that it's hard to sit still",
 '6. Becoming easily annoyed or irritable',
 '7. Feeling afraid as if something awful might happen',
] as const
export type PostCovidGadAnswers={items:string[];difficulty:string}
export type PostCovidGadResult={answers:PostCovidGadAnswers;total:string;report:string;modified:string}
const choices=['Not at all (0)','Several days (1)','More than half the days (2)','Nearly every day (3)'];
const difficulties=['Not difficult at all','Somewhat difficult','Very difficult','Extremely difficult'];
export function CihPostCovidGad7({initial,modified,onSave,onClose}:{initial?:PostCovidGadAnswers;modified?:string;onSave:(result:PostCovidGadResult)=>void;onClose:()=>void}){
 const patient=usePatient(),[answers,setAnswers]=useState<PostCovidGadAnswers>(()=>initial?structuredClone(initial):{items:Array(7).fill(''),difficulty:''}),[lastModified,setLastModified]=useState(modified??'');
 const answered=answers.items.filter(value=>/^[0-3]$/.test(value)).length,total=answered===7?String(answers.items.reduce((sum,value)=>sum+Number(value),0)):'';
 useScreenReport({dialog:'cih-postcovid-gad7',postCovidGadFormOpen:true,postCovidGadAnswered:answered,postCovidGadFormSaved:!!lastModified});
 const save=()=>{const stamp=stageStamp();onSave({answers:structuredClone(answers),total,modified:stamp,report:['GENERALIZED ANXIETY DISORDER / GAD7(v1) — source2019.07.04',...POSTCOVID_GAD7_ITEMS.map((question,index)=>question+': '+(answers.items[index]===''?'Not answered':choices[Number(answers.items[index])])), 'TOTAL SCORE: '+(total||'Unanswered items retained; no total'), 'Difficulty: '+(answers.difficulty===''?'Not answered':difficulties[Number(answers.difficulty)])].join('\n')});setLastModified(stamp)};
 return <ModalWindow id="cih-postcovid-gad7" title="GENERAL ANXIETY DISORDER 7 (v1)" onClose={onClose} zIndex={110} windowStyle={{width:790,height:'min(800px,95vh)'}}><PBPatientBand layout="inline" style={{background:'#005b94',color:'#fff',padding:8}} cells={[{label:'CHART NO.',value:patient.chart,w:100},{label:'PATIENT (F/M/L)',value:patient.full,w:300},{label:'DATE OF BIRTH',value:patient.dob,w:200}]}/><div style={{background:'#fff',padding:8,fontSize:12,overflow:'auto',flex:1}}><div className="pb-row" style={{gap:8}}>Form Date: <PBInput value={MOIS_TODAY} readOnly w={100}/>This form was created by: LOCAL TRAINING USER</div><p>Provider: {POSTCOVID_COORDINATORS[0]}</p><p>Last Modified: {lastModified}</p><PBBand>GENERALIZED ANXIETY DISORDER <span style={{marginLeft:'auto'}}>2019.07.04</span></PBBand><p>Over the last 2 weeks, how often have you been bothered by the following problems?</p><table style={{borderCollapse:'collapse',width:'100%'}}><thead><tr><th style={{width:'46%'}}></th>{choices.map(label=><th key={label} style={{fontWeight:400,border:'1px solid #bbb',width:'13.5%',padding:4}}>{label}</th>)}</tr></thead><tbody>{POSTCOVID_GAD7_ITEMS.map((label,index)=><tr key={label}><td style={{padding:8,border:'1px solid #bbb'}}>{label}</td>{choices.map((choice,score)=><td key={choice} style={{textAlign:'center',border:'1px solid #bbb'}}><PBRadio name={'postcovid-gad-'+index} label="" tutorialId={'host.mois.field.postcovid-gad-'+(index+1)+'-'+score} checked={answers.items[index]===String(score)} onChange={()=>setAnswers(a=>({...a,items:a.items.map((value,i)=>i===index?String(score):value)}))}/></td>)}</tr>)}</tbody></table><div style={{border:'1px solid navy',padding:10,textAlign:'center',fontWeight:700}}>TOTAL SCORE: {total}</div><p>If you checked off any problems, how difficult have these made it for you to do your work, take care of things at home, or get along with other people?</p><div className="pb-row" style={{gap:14,flexWrap:'wrap'}}>{difficulties.map((label,score)=><PBRadio key={label} name="postcovid-gad-difficulty" label={label} tutorialId={'host.mois.field.postcovid-gad-difficulty-'+score} checked={answers.difficulty===String(score)} onChange={()=>setAnswers(a=>({...a,difficulty:String(score)}))}/>)}</div><p style={{fontSize:11,color:'#444'}}>Exact source capture edition. Only supplied fictional completed answers are transcribed. Blank items remain blank; no score is produced for an incomplete response set. No diagnosis, risk interpretation or care recommendation is generated.</p></div><div className="pb-row" style={{padding:8,gap:8,justifyContent:'flex-end',background:'#005b94'}}><PBButton command="postcovid-gad-save" onClick={save}>Save Form</PBButton><PBButton command="postcovid-gad-close" onClick={onClose}>Close Form</PBButton></div></ModalWindow>
}
