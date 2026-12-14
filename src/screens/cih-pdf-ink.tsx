import {usePBInstrumentation} from '../pb'
import {SESSION_USER} from '../data/session'
import { useRef, useState, type PointerEvent } from 'react'
import { PASTE_OFFSET, type CihPdfMark } from '../data/pdf-ink'
export type { CihPdfMark } from '../data/pdf-ink'
/** Ink lies on the white PDF surface. Yellow input fields are excluded; existing marks select/drag and Delete removes them. */
export function CihPdfInk({marks,setMarks,enabled,colour,width,onDirty,viewWidth=760,viewHeight=600}:{marks:CihPdfMark[];setMarks:(fn:(marks:CihPdfMark[])=>CihPdfMark[])=>void;enabled:boolean;colour:string;width:number;onDirty:()=>void;viewWidth?:number;viewHeight?:number}){
 const host=usePBInstrumentation()
 const svg=useRef<SVGSVGElement>(null)
 const draw=useRef(false)
 const drag=useRef<{index:number;x:number;y:number;dx:number;dy:number}|null>(null)
 const selected=useRef<number|null>(null)
 const clipboard=useRef<CihPdfMark|null>(null)
 const [menu,setMenu]=useState<{x:number;y:number}|null>(null)
 const remove=()=>{if(selected.current===null)return;const index=selected.current;setMarks(ms=>ms.filter((_,i)=>i!==index));selected.current=null;setMenu(null);onDirty()}
 const copy=()=>{const mark=marks[selected.current??-1];if(mark)clipboard.current={...mark};setMenu(null)}
 const paste=()=>{
  const mark=clipboard.current
  if(!mark)return
  const pastedAt={dx:mark.dx+PASTE_OFFSET,dy:mark.dy+PASTE_OFFSET}
  setMarks(ms=>[...ms,{...mark,id:`ink-${ms.length+1}-${Date.now()}`,copiedFrom:mark.id??mark.points,...pastedAt,pastedAt}])
  selected.current=marks.length
  setMenu(null)
  onDirty()
 }

 const point=(e:PointerEvent)=>{const r=svg.current!.getBoundingClientRect();return {x:(e.clientX-r.left)*viewWidth/(r.width||viewWidth),y:(e.clientY-r.top)*viewHeight/(r.height||viewHeight)}}
 const blocked=(e:PointerEvent)=>[...svg.current!.parentElement!.querySelectorAll('input,textarea,[data-yellow-field]')].some(field=>{const r=field.getBoundingClientRect();return e.clientX>=r.left&&e.clientX<=r.right&&e.clientY>=r.top&&e.clientY<=r.bottom})
 return <><svg ref={svg} viewBox={`0 0 ${viewWidth} ${viewHeight}`} preserveAspectRatio="none" tabIndex={0} aria-label="White PDF ink surface" data-tutorial-id="host.mois.field.cih-pdf-ink" style={{position:'absolute',inset:0,width:'100%',height:'100%',pointerEvents:enabled?'auto':'none',touchAction:'none',outline:'none',zIndex:3}} onPointerDown={e=>{if(!enabled||blocked(e))return;const p=point(e);draw.current=true;selected.current=marks.length;setMarks(ms=>[...ms,{points:`${p.x},${p.y}`,dx:0,dy:0,colour,width,author:SESSION_USER,id:`ink-${ms.length+1}-${Date.now()}`}]);onDirty();svg.current?.focus()}} onPointerMove={e=>{const p=point(e);if(draw.current){setMarks(ms=>ms.map((m,i)=>i===ms.length-1?{...m,points:`${m.points} ${p.x},${p.y}`}:m));onDirty()}else if(drag.current){const d=drag.current;setMarks(ms=>ms.map((m,i)=>i===d.index?{...m,dx:d.dx+p.x-d.x,dy:d.dy+p.y-d.y}:m));onDirty()}}} onPointerUp={()=>{draw.current=false;drag.current=null}} onPointerLeave={()=>{draw.current=false;drag.current=null}} onKeyDown={e=>{if(e.key==='Delete'){e.preventDefault();remove()}else if(e.ctrlKey&&e.key.toLowerCase()==='c'){e.preventDefault();copy();host?.report('key',{key:'c',ctrl:true,field:'cih-pdf-ink'})}else if(e.ctrlKey&&e.key.toLowerCase()==='v'){e.preventDefault();paste();host?.report('key',{key:'v',ctrl:true,field:'cih-pdf-ink'})}}}>
  {marks.map((m,i)=><polyline key={i} data-tutorial-id={`host.mois.field.cih-pdf-mark-${i+1}`} aria-label={`Pencil markup by ${m.author??'Unknown author'}`} onContextMenu={e=>{e.preventDefault();e.stopPropagation();selected.current=i;setMenu({x:e.clientX,y:e.clientY})}} points={m.points} transform={`translate(${m.dx} ${m.dy})`} fill="none" stroke={m.colour} strokeWidth={m.width} strokeLinecap="round" strokeLinejoin="round" style={{pointerEvents:'stroke',cursor:'move'}} onPointerDown={e=>{e.stopPropagation();const p=point(e);selected.current=i;drag.current={index:i,x:p.x,y:p.y,dx:m.dx,dy:m.dy};svg.current?.focus()}}/>) }
 </svg>{menu&&<div role="menu" aria-label="Comment and Markup" style={{position:'fixed',left:menu.x,top:menu.y,zIndex:160,background:'#eee',border:'1px solid #555',padding:4}}><div>{marks[selected.current??-1]?.author??'Unknown author'}</div><PBButton command="cih-pdf-mark-copy" onClick={copy}>Copy　Ctrl+C</PBButton><PBButton command="cih-pdf-mark-paste" disabled={!clipboard.current} onClick={paste}>Paste　Ctrl+V</PBButton><PBButton command="cih-pdf-mark-delete" onClick={remove}>Delete</PBButton></div>}</>
}

import { useSessionState } from '../host/screen-windows'
import { useScreenReport } from '../host/screen-state'
import { PBButton, PBSelect } from '../pb'
import { ModalWindow } from './dialogKit'
import { registerAreaWindow, type AreaWindowProps } from './areaWindowRegistry'
export const useCihPdfPenStyle=()=>useSessionState<{colour:string;width:number}>('cih-pdf-pen-style',{colour:'#000000',width:2})
function CihPdfPenStyles({close}:AreaWindowProps){
 const [style,setStyle]=useCihPdfPenStyle()
 useScreenReport({dialog:'cih-pdf-pen-styles',pdfPenBlack:style.colour==='#000000',pdfPenThickness:style.width})
 return <ModalWindow id="cih-pdf-pen-styles" title="Comment Styles Palette" onClose={close} zIndex={105} windowStyle={{width:600,height:300}}>
  <div style={{display:'flex',background:'#fff',flex:1,minHeight:0}}><div style={{width:200,borderRight:'4px solid #ddd'}}><PBButton command="cih-pdf-style-reset" onClick={()=>setStyle({colour:'#000000',width:2})}>Reset</PBButton>{['Arrow','Line','Rectangle','Oval','Polygon','Poly Line','Cloud','Pencil','Sticky Note','Type Writer'].map(label=><div key={label} style={{padding:'3px 8px',background:label==='Pencil'?'#8ad1f2':undefined}}>{label}</div>)}</div><div style={{flex:1,padding:8}}><div style={{padding:8,background:'#ddd',display:'inline-block'}}>✎<br/>Default Style</div><div style={{marginTop:135,display:'flex',gap:8}}>Ink Colour:<PBSelect w={80} options={['#000000','#0000ff','#ff0000']} value={style.colour} onChange={e=>setStyle({...style,colour:e.target.value})} data-tutorial-id="host.mois.field.cih-pdf-pen-colour"/>Thickness:<PBSelect w={44} options={['1','2','3','4','5','6','7','8']} value={String(style.width)} onChange={e=>setStyle({...style,width:Number(e.target.value)})} data-tutorial-id="host.mois.field.cih-pdf-pen-thickness"/></div></div></div>
 <div style={{padding:8,textAlign:'center'}}><PBButton command="cih-pdf-style-close" onClick={close}>Close</PBButton></div></ModalWindow>
}
registerAreaWindow('cih-pdf-pen-styles',CihPdfPenStyles)
