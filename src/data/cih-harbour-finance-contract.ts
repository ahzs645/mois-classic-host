/** Harbour source273057318 IN PROCESS:85 is given; other amounts below are
 * explicitly fictional case facts, never a fee schedule or coverage decision. */
export type HarbourFinanceKind='cpp'|'disability'|'employment'|'coast-guard'|'driver-covered'|'driver-private'
export const HARBOUR_FINANCE_FIXTURES:Record<string,HarbourFinanceKind>=Object.fromEntries(['cpp','disability','employment','coast-guard','driver-covered','driver-private'].map(kind=>['cih-harbour-form-invoice-'+kind+'-source',kind as HarbourFinanceKind]))
export const HARBOUR_FINANCE_DATE='2026.09.18'
export const HARBOUR_FINANCE_PROVIDER='BEARDWOOD, WALTER'
export const HARBOUR_FINANCE_SIN='TRAINING-SIN-NOT-VALID'
export const HARBOUR_FINANCE_LICENSE='TRAINING-LICENSE-NOT-VALID'
export const HARBOUR_FINANCE_CASES:Record<HarbourFinanceKind,{title:string;amount:string;payor:string;payorName:string;footer:string;payment:''|'Cash'|'Cheque'}>={
 cpp:{title:'Canadian Pension Plan (CPP)',amount:'85.00',payor:'SELF PAY',payorName:'SELF PAY',footer:'Provided fictional physician SIN: '+HARBOUR_FINANCE_SIN,payment:'Cheque'},
 disability:{title:'Disability Forms',amount:'30.00',payor:'TRAINING-MINISTRY-PWD',payorName:'Ministry for Persons with Disabilities',footer:'',payment:''},
 employment:{title:'Pre-employment / Continuing Employment Forms',amount:'25.00',payor:'SELF PAY',payorName:'SELF PAY',footer:'',payment:'Cash'},
 'coast-guard':{title:'Coast Guard Medical Forms',amount:'40.00',payor:'SELF PAY',payorName:'SELF PAY',footer:'',payment:''},
 'driver-covered':{title:'Driver’s Medical Forms — explicitly supplied covered case',amount:'50.00',payor:'TRAINING-COVERING-ORG',payorName:'PROVIDED COVERING TRAINING ORGANIZATION',footer:'Provided fictional Driver license: '+HARBOUR_FINANCE_LICENSE,payment:''},
 'driver-private':{title:'Driver’s Medical Forms — explicitly supplied privately billed case',amount:'50.00',payor:'SELF PAY',payorName:'SELF PAY',footer:'',payment:''},
}
export const HARBOUR_FINANCE_PATHS=['harbourFormInvoiceSaved','harbourFormInvoiceExactPayor','harbourFormInvoiceGivenAmount','harbourFormInvoicePayment','harbourFormInvoicePrintedMetadata','harbourFormInvoicePeerRecordsRetained','harbourFormInvoiceComplete']

export const harbourFinanceComment=(kind:HarbourFinanceKind)=>'PROVIDED '+HARBOUR_FINANCE_CASES[kind].title+' — fee amount and advance notification on17September are expressly supplied fictional administrative facts; not a fee/coverage decision.'
