import { useRef, useState, type PointerEvent } from 'react'
import { PBButton, PBInput, PBSelect } from '../pb'
import { ModalWindow } from './dialogKit'
import { useScreenReport } from '../host/screen-state'

/** CIH 70479510 Please Sign capture: white ink pad, More, Clear, Accept. */
export function CihSignaturePad({onAccept,onClose}:{onAccept:(strokes:string[],colour:string,width:number)=>void;onClose:()=>void}) {
  const [strokes,setStrokes]=useState<string[]>([])
  const [more,setMore]=useState(false)
  const [colour,setColour]=useState('#000000')
  const [width,setWidth]=useState(2)
  const drawing=useRef(false)
  const svg=useRef<SVGSVGElement>(null)
  const point=(e:PointerEvent)=>{const r=svg.current!.getBoundingClientRect();return `${Math.round(e.clientX-r.left)},${Math.round(e.clientY-r.top)}`}
  useScreenReport({dialog:'cih-letter-signature',signatureInkPresent:strokes.length>0,signatureStrokes:strokes.length,signatureOptions:more})
  return <ModalWindow id="cih-letter-signature" title="Please Sign" onClose={onClose} zIndex={105} windowStyle={{width:460,maxWidth:'100%',background:'#eee'}}>
    <div style={{padding:12}}><b>Please add a new signature to be inserted at the cursor position.</b>
      <div style={{border:'1px solid #777',padding:'6px 25px',marginTop:14}}><div style={{fontSize:11,color:'#888',marginBottom:6}}>Sign Here...</div><svg ref={svg} width="384" height="80" data-tutorial-id="host.mois.field.cih-letter-signature-pad" style={{display:'block',maxWidth:'100%',background:'#fff',border:'1px solid #aaa',touchAction:'none'}} onPointerDown={e=>{drawing.current=true;const p=point(e);setStrokes(s=>[...s,p])}} onPointerMove={e=>{if(drawing.current){const p=point(e);setStrokes(s=>[...s.slice(0,-1),`${s[s.length-1]} ${p}`])}}} onPointerUp={()=>{drawing.current=false}} onPointerLeave={()=>{drawing.current=false}}>{strokes.map((p,i)=><polyline key={i} points={p} fill="none" stroke={colour} strokeWidth={width} strokeLinecap="round" strokeLinejoin="round"/>)}</svg>
      {more&&<div style={{display:'flex',gap:8,alignItems:'center',paddingTop:8}}>Ink Colour:<PBSelect w={86} options={['#000000','#0000ff','#ff0000']} value={colour} onChange={e=>setColour(e.target.value)} data-tutorial-id="host.mois.field.cih-signature-colour"/>Size:<PBInput type="range" min={1} max={8} w={90} value={width} onChange={e=>setWidth(Number(e.target.value))} data-tutorial-id="host.mois.field.cih-signature-width"/></div>}
      <div style={{display:'flex',gap:4,marginTop:7}}><PBButton command="cih-signature-more" style={{width:80}} onClick={()=>setMore(v=>!v)}>More...</PBButton><span style={{flex:1}}/><PBButton command="cih-signature-clear" style={{width:80}} onClick={()=>setStrokes([])}>Clear</PBButton><PBButton command="cih-signature-accept" style={{width:80}} onClick={()=>{onAccept(strokes,colour,width);onClose()}}>Accept</PBButton></div></div>
    </div>
  </ModalWindow>
}
