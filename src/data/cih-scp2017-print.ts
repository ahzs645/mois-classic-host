/** Genuine local multi-page training PDF. All pages retain the actual frozen
 * chart text. PrintAll creates this artifact, never an external spool job. */
export function scp2017Pdf(text:string){
 const lines=text.replace(/[^\x20-\x7e\n]/g,'?').split('\n').flatMap(line=>line.match(/.{1,90}/g)??['']),pages:string[][]=[]
 for(let n=0;n<lines.length;n+=52)pages.push(lines.slice(n,n+52))
 const objects:string[]=['','', '<</Type/Font/Subtype/Type1/BaseFont/Helvetica>>'],kids:number[]=[]
 const escape=(s:string)=>s.replaceAll('\\','\\\\').replaceAll('(','\\(').replaceAll(')','\\)')
 for(const page of pages){const id=objects.length+1,stream='BT /F1 9 Tf 28 760 Td 12 TL '+page.map((line,i)=>(i?'T* ':'')+'('+escape(line)+') Tj').join('\n')+' ET';kids.push(id);objects.push(`<</Type/Page/Parent 2 0 R/MediaBox[0 0 612 792]/Resources<</Font<</F1 3 0 R>>>>/Contents ${id+1} 0 R>>`,`<</Length ${stream.length}>>\nstream\n${stream}\nendstream`)}
 objects[0]='<</Type/Catalog/Pages 2 0 R>>';objects[1]=`<</Type/Pages/Kids[${kids.map(id=>id+' 0 R').join(' ')}]/Count ${kids.length}>>`
 let out='%PDF-1.4\n';const offsets:number[]=[];objects.forEach((object,i)=>{offsets.push(out.length);out+=`${i+1} 0 obj\n${object}\nendobj\n`});const xref=out.length;return out+`xref\n0 ${objects.length+1}\n0000000000 65535 f \n`+offsets.map(n=>String(n).padStart(10,'0')+' 00000 n \n').join('')+`trailer\n<</Size ${objects.length+1}/Root 1 0 R>>\nstartxref\n${xref}\n%%EOF`
}
