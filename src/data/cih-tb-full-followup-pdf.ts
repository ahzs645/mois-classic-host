/** Retain every provided field in a genuine multipage local transcription.
 * This artifact is a draft, not an approved clinical requisition. */
export function tbFullFollowupPdf(chart:string,parent:string,values:Record<string,string>,identity?:{first:string;last:string;dob:string;gender:string}){
 const text=['TB FOLLOW-UP FORM - captured2017 edition','LOCAL TRAINING DRAFT', 'Chart: '+chart,'Condition: '+parent,
  ...(identity?['Client: '+identity.last+', '+identity.first,'Date of birth: '+identity.dob,'Gender: '+identity.gender]:[]),
  ...Object.entries(values).map(([key,value])=>key+': '+value),'No clinical completion, referral or approval is implied.'].join('\n')
 const lines=text.replace(/[^\x20-\x7e\n]/g,'?').split('\n').flatMap(line=>line.match(/.{1,90}/g)??[''])
 const pages=Array.from({length:Math.max(1,Math.ceil(lines.length/50))},(_,i)=>lines.slice(i*50,(i+1)*50))
 const escape=(line:string)=>line.replaceAll('\\','\\\\').replaceAll('(','\\(').replaceAll(')','\\)')
 const objects=['<</Type/Catalog/Pages 2 0 R>>',`<</Type/Pages/Kids[${pages.map((_,i)=>(4+i*2)+' 0 R').join(' ')}]/Count ${pages.length}>>`,'<</Type/Font/Subtype/Type1/BaseFont/Helvetica>>']
 pages.forEach((page,i)=>{
  objects.push(`<</Type/Page/Parent 2 0 R/MediaBox[0 0 612 792]/Resources<</Font<</F1 3 0 R>>>>/Contents ${5+i*2} 0 R>>`)
  const stream='BT /F1 9 Tf 28 760 Td 12 TL '+page.map((line,index)=>(index?'T* ':'')+'('+escape(line)+') Tj').join('\n')+' ET'
  objects.push(`<</Length ${stream.length}>>\nstream\n${stream}\nendstream`)
 })
 let output='%PDF-1.4\n';const offsets:number[]=[]
 objects.forEach((object,i)=>{offsets.push(output.length);output+=`${i+1} 0 obj\n${object}\nendobj\n`})
 const xref=output.length
 return output+`xref\n0 ${objects.length+1}\n0000000000 65535 f \n`+offsets.map(offset=>String(offset).padStart(10,'0')+' 00000 n \n').join('')+`trailer\n<</Size ${objects.length+1}/Root 1 0 R>>\nstartxref\n${xref}\n%%EOF`
}
