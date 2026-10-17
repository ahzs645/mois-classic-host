import type {CppDetails} from '../screens/ControlledRxWindows'
import type {Med} from '../screens/medication-model'
export type CppSourceStep={date:string;amount:string;frequency:string;days:string}
export type CppSourceFields={
 sourceEdition?:'cih-2.31.23';prnLow?:string;prnHigh?:string;prnFreqLow?:string;prnFreqHigh?:string;prnFreqUnit?:string;prnMax?:string;prnDispense?:string;
 partialDispense?:boolean;partialAmount?:string;partialFrequency?:string;sourceEnd?:string;steps?:CppSourceStep[]
}
/** Only frequencies actually printed in the exported CPP examples. */
export const CPP_SOURCE_FREQUENCIES=['Once Daily','Twice Daily','Every 4 Hours']
export const CPP_SOURCE_UNITS=['Milligram','Millilitre','Tablet','Capsule']
export const CPP_OAT_DESCRIPTION='OPIOID DEPENDENCE, ON AGONIST THERAPY'
const rate:Record<string,number>={'Once Daily':1,'Twice Daily':2,'Every 4 Hours':6,Daily:1}
const units:Record<string,string>={Milligram:'MG',Millilitre:'ML',Tablet:'TAB',Capsule:'CAP'}
export function cppSourceDate(value:string){if(!/^\d{4}\.\d{2}\.\d{2}$/.test(value))return false;const [y,m,d]=value.split('.').map(Number);const date=new Date(Date.UTC(y,m-1,d));return date.getUTCFullYear()===y&&date.getUTCMonth()===m-1&&date.getUTCDate()===d}
export function cppSourceAfter(value:string,days:number){if(!cppSourceDate(value)||!Number.isInteger(days))return '';const [y,m,d]=value.split('.').map(Number);const dt=new Date(Date.UTC(y,m-1,d+days));return dt.toISOString().slice(0,10).replaceAll('-','.')}
export function cppSourceIndication(c:CppDetails,value:string):CppDetails{
 const oat=value==='OAT'||value==='Dual OAT',safer=value==='Prescribed safer supply'
 return {...c,indication:value,description:oat?CPP_OAT_DESCRIPTION:oat===((c.indication==='OAT'||c.indication==='Dual OAT'))?c.description:'',prn:safer?true:oat?false:c.prn,multistep:safer?false:c.multistep,partialDispense:safer?c.partialDispense:false,frequency:safer?'Daily':c.frequency==='Daily'?'Once Daily':c.frequency,units:safer?'Tablet':c.units}
}
export function cppSourceMayEdit(m:Pick<Med,'created'|'cppAuthor'>,actor:string,now='2026-09-18T09:00:00Z'){
 const stamp=m.created.match(/^(\d{4})\.(\d{2})\.(\d{2})\s+(\d{2}):(\d{2})/)
 if(!stamp||m.cppAuthor!==actor)return false
 const age=(Date.parse(now)-Date.parse(`${stamp[1]}-${stamp[2]}-${stamp[3]}T${stamp[4]}:${stamp[5]}:00Z`))/3600000
 return Number.isFinite(age)&&age>=0&&age<=48
}
export function cppSourceSummary(c:CppDetails){
 const unit=units[c.units]??'',amount=Number(c.amount)||0,perDay=rate[c.frequency]??0,days=(Number(c.forN)||0)*(c.forUnit==='Weeks'?7:1)
 if(c.multistep){const rows=(c.steps??[]).filter(r=>r.amount&&r.days);const lines=rows.map(r=>`${r.date} - ${cppSourceAfter(r.date,Number(r.days)-1)} (${r.days} DAY): ${r.amount} ${unit} ${c.route} ${r.frequency.toUpperCase()}`);return {unit,amount,perDay,days:rows.reduce((n,r)=>n+Number(r.days),0),total:rows.reduce((n,r)=>n+Number(r.amount)*Number(r.days)*(rate[r.frequency]??0),0),end:rows.length?cppSourceAfter(rows[rows.length-1].date,Number(rows[rows.length-1].days)-1):'',daily:0,directions:lines.join('\n')}}
 if(c.indication==='Prescribed safer supply'){const total=Number(c.prnDispense)||0;return {unit,amount,perDay,days,total,end:c.sourceEnd??cppSourceAfter(c.start,days-1),daily:0,directions:[`${c.amount} ${unit} ${c.route} ${c.frequency.toUpperCase()} AS NEEDED`,total?`DISPENSE ${total} ${unit}`:'',c.partialDispense?`PARTIAL DISPENSE ${c.partialAmount??''} ${unit} ${c.partialFrequency??''}`:''].filter(Boolean).join('; ')}}
 if(c.prn){const total=Number(c.prnDispense)||0;return {unit,amount,perDay,days:0,total,end:'',daily:0,directions:`${c.prnLow??''}${c.prnHigh?'-'+c.prnHigh:''} ${unit} ${c.route} EVERY ${c.prnFreqLow??''}${c.prnFreqHigh?'-'+c.prnFreqHigh:''} ${(c.prnFreqUnit??'Hours').toUpperCase()} AS NEEDED (MAX: ${c.prnMax??''} ${unit}/DAY), DISPENSE ${total} ${unit}`}}
 return {unit,amount,perDay,days,total:amount*perDay*days,end:c.start&&days?cppSourceAfter(c.start,days-1):'',daily:amount*perDay,directions:amount?`${amount} ${unit} ${c.route} ${c.frequency.toUpperCase()}${days?' DISPENSE '+days+' DAY':''}`:''}
}
/** Validates given transcription only; this does not choose therapy or dosage. */
export function validateCppSource(c:CppDetails){
 if(!cppSourceDate(c.date))return 'Enter the supplied Order date.'
 const positive=(v:string|undefined)=>!!v&&Number.isFinite(Number(v))&&Number(v)>0
 if(c.indication==='OAT'||c.indication==='Dual OAT'){if(c.prn||c.description!==CPP_OAT_DESCRIPTION)return 'Retain the captured OAT layout.'}
 if(c.multistep){const rows=(c.steps??[]).filter(r=>r.amount||r.days||r.date);if(!cppSourceDate(c.start)||rows.length<2||rows.some(r=>!cppSourceDate(r.date)||!positive(r.amount)||!positive(r.days)||!Number.isInteger(Number(r.days))||!rate[r.frequency]))return 'Enter the supplied dates, amounts, frequencies and whole-day durations for each dosing step.';let next=c.start;for(const r of rows){if(r.date!==next)return 'Use the supplied consecutive step dates; do not infer a dosing schedule.';next=cppSourceAfter(r.date,Number(r.days))}}
 else if(c.indication==='Prescribed safer supply'){if(!c.prn||c.multistep||!cppSourceDate(c.start)||!cppSourceDate(c.sourceEnd??'')||!positive(c.forN)||!positive(c.amount)||!positive(c.prnDispense)||(c.partialDispense&&(!positive(c.partialAmount)||!c.partialFrequency)))return 'Retain PRN and enter the supplied safer-supply dispensing facts.'}
 else if(c.prn){if(![c.prnLow,c.prnFreqLow,c.prnMax,c.prnDispense].every(positive)||(c.prnHigh&&Number(c.prnHigh)<Number(c.prnLow))||(c.prnFreqHigh&&Number(c.prnFreqHigh)<Number(c.prnFreqLow)))return 'Enter the supplied PRN ranges, maximum and dispense amount.'}
 else if(!cppSourceDate(c.start)||!positive(c.amount)||!positive(c.forN)||!rate[c.frequency])return 'Enter the supplied start, amount, frequency and duration.'
 return ''
}

/** Exact supplied case grading, separate from whether an arbitrary prescription is valid. */
export function cppRetainsProvidedTrainingPlan(m: Med, start='2026.09.18'): boolean {
 const c=m.cppDetails
 if(m.cdic!=='00705438'||!c||c.sourceEdition!=='cih-2.31.23'||c.date!=='2026.09.18'||c.comment!=='Fictional supplied prescriber plan — local transcription only.')return false
 if(c.indication==='Prescribed safer supply')return c.description==='Fictional supplied safer-alternative plan'&&c.prn&&!c.multistep&&c.start===start&&c.sourceEnd==='2026.09.19'&&c.amount==='1'&&c.units==='Tablet'&&c.frequency==='Daily'&&c.forN==='2'&&c.prnDispense==='2'&&c.partialDispense===true&&c.partialAmount==='1'&&c.partialFrequency==='Daily'
 if(!['Other','OAT','Dual OAT'].includes(c.indication)||c.description!==(c.indication==='Other'?'Fictional supplied indication':CPP_OAT_DESCRIPTION))return false
 if(c.prn)return c.indication==='Other'&&!c.multistep&&c.prnLow==='1'&&c.prnHigh==='2'&&c.units==='Tablet'&&c.prnFreqLow==='4'&&c.prnFreqHigh==='6'&&c.prnFreqUnit==='Hours'&&c.prnMax==='4'&&c.prnDispense==='10'
 if(c.start!==start||c.amount!=='1'||c.units!=='Milligram'||c.route!=='ORAL'||c.frequency!=='Once Daily'||c.forN!=='2'||c.forUnit!=='Days')return false
 if(!c.multistep)return true
 const rows=(c.steps??[]).filter(r=>r.amount||r.days||r.date)
 return rows.length===2&&rows[0].date==='2026.09.18'&&rows[0].amount==='1'&&rows[0].days==='2'&&rows[0].frequency==='Once Daily'&&rows[1].date==='2026.09.20'&&rows[1].amount==='2'&&rows[1].days==='2'&&rows[1].frequency==='Once Daily'
}
