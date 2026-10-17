/** Independent archived81012015 and70481789 administrative clauses.
 * The external intake DOCX body is not supplied; this is an actual neutral
 * exercise artifact, never an approved clinical transfer form. */
export const CII_OOJ_CHART='900225'
export const CII_OOJ_FIXTURE='cih-cii-ooj-source'
export const CII_OOJ_FILE='INTERJURISDICTIONAL-INTAKE-TRAINING.pdf'
export const CII_OOJ_TEAM='CD UNIT CLERICAL'
export const CII_OOJ_TASK='TRAINING REQUEST — FILE PROVIDED OOJ INTAKE'
export const CII_OOJ_DATE='2026.09.18'
export const CII_OOJ_RETURN_DATE='2026.09.25'
export const CII_OOJ_TEXT='Supplied fictional administrative transfer intake for chart900225. Responsible staff supply the out-of-jurisdiction fact and request local Encounter attachment. No clinical findings, legal consent, transfer eligibility or real delivery is represented. This neutral training paper is not the externally linked approved intake DOCX.'
const escape=(text:string)=>text.replaceAll('\\','\\\\').replaceAll('(','\\(').replaceAll(')','\\)')
const lines=['FICTIONAL OOJ INTAKE ADMINISTRATIVE EXTRACT','Chart900225 - supplied out-of-jurisdiction case','Not an approved clinical/legal transfer form',...CII_OOJ_TEXT.match(/.{1,80}/g)??[]]
const stream='BT /F1 10 Tf 30 760 Td 14 TL '+lines.map((text,index)=>(index?'T* ':'')+'('+escape(text)+') Tj').join('\n')+' ET'
const objects=['<</Type/Catalog/Pages 2 0 R>>','<</Type/Pages/Kids[3 0 R]/Count 1>>','<</Type/Page/Parent 2 0 R/MediaBox[0 0 612 792]/Resources<</Font<</F1 5 0 R>>>>/Contents 4 0 R>>',`<</Length ${stream.length}>>\nstream\n${stream}\nendstream`,'<</Type/Font/Subtype/Type1/BaseFont/Helvetica>>']
let pdf='%PDF-1.4\n';const offsets:number[]=[];objects.forEach((object,index)=>{offsets.push(pdf.length);pdf+=`${index+1} 0 obj\n${object}\nendobj\n`});const xref=pdf.length
export const CII_OOJ_PDF=pdf+`xref\n0 6\n0000000000 65535 f \n`+offsets.map(offset=>String(offset).padStart(10,'0')+' 00000 n \n').join('')+`trailer\n<</Size 6/Root 1 0 R>>\nstartxref\n${xref}\n%%EOF`
