/** Original IN PROCESS Harbour273057318. No approved clinic acronym is inferred. */
export const HARBOUR_CHART='900260'
export const HARBOUR_ORG='Harbour Clinic'
export const HARBOUR_PCA_LITERAL='HBC 1 PCA 1 RUP'
export const HARBOUR_CONNECTION_LITERAL='HBC 1 RUP'
export const HARBOUR_LOCATION='NW'
export type HarbourAppointment={key:string;label:string;code:string;mode:string;minutes:number;providerGroup?:'deklerk-elamin'|'mohammad';providerLiteral?:string;prerequisite?:'doctor-supplies'|'prior-ten-minute-visit'|'physician-prescription-confirmed';nonpatient?:boolean;givenEndOfDay?:boolean;givenTimes?:boolean;phoneRequired?:boolean}
/** Each table variant, not a Cartesian product; ambiguous alternatives explicitly
 * belong to a supplied scenario and never become universal coding rules. */
export const HARBOUR_APPOINTMENTS:readonly HarbourAppointment[]=[
{key:'lfp-indirect',label:'LFP Indirect Care Start per 15',code:'N',mode:'N/A',minutes:15,givenTimes:true},
{key:'lfp-person',label:'LFP In Person Interaction',code:'R',mode:'DE',minutes:10},
{key:'lfp-virtual',label:'LFP Virtual Interactions',code:'V',mode:'TL',minutes:10,phoneRequired:true},
{key:'ln2-phone',label:'LFP LN2 visit 98201 — liquid nitrogen',code:'R',mode:'TL',minutes:10,phoneRequired:true},
{key:'ln2-direct',label:'LFP LN2 visit 98201 — liquid nitrogen',code:'R',mode:'DE',minutes:10},
{key:'lfp-standard-procedure',label:'LFP In Person Standard Procedure',code:'PROC',mode:'DE',minutes:10},
{key:'lfp-standard-injection',label:'LFP In Person Standard Procedure — injection',code:'Q',mode:'DE',minutes:10},
{key:'lfp-advanced',label:'LFP Person with Advanced Procedure',code:'PROC',mode:'DE',minutes:30},
{key:'lfp-home',label:'LFP Home Visit',code:'R',mode:'DE',minutes:30,givenEndOfDay:true},
{key:'lfp-person15',label:'LFP In Person 15',code:'Q',mode:'DE',minutes:15},
{key:'lfp-admin',label:'LFP Admin Start Time',code:'X',mode:'N/A',minutes:30,nonpatient:true,givenTimes:true},
{key:'app-office',label:'In Office 20',code:'X',mode:'N/A',minutes:20,nonpatient:true},
{key:'app-phone',label:'Phone Call',code:'R',mode:'TL',minutes:20,phoneRequired:true},
{key:'acropolis',label:'Acropolis Manor Visit',code:'R',mode:'DE',minutes:30,givenTimes:true},
{key:'app-excision-biopsy',label:'Excision / Biopsy',code:'MINOR',mode:'DE',minutes:30},
{key:'excision-proc',label:'Excision',code:'PROC',mode:'DE',minutes:30,prerequisite:'doctor-supplies'},
{key:'excision-minor',label:'Excision',code:'MINOR',mode:'DE',minutes:30,prerequisite:'doctor-supplies'},
{key:'prp',label:'Platelet Rich Plasma (PRP)',code:'Q',mode:'DE',minutes:30},
{key:'iud',label:'IUD Insertion',code:'PROC',mode:'DE',minutes:30,providerLiteral:'Dr. DeKlerk',prerequisite:'prior-ten-minute-visit'},
{key:'nexplanon',label:'Nexplanon',code:'R',mode:'DE',minutes:30,providerLiteral:'Dr. Elamin',prerequisite:'physician-prescription-confirmed'},
{key:'incision-drainage',label:'Incision and Drainage',code:'PROC',mode:'DE',minutes:30,prerequisite:'doctor-supplies'},
{key:'biopsy',label:'Biopsy',code:'PROC',mode:'DE',minutes:30,prerequisite:'doctor-supplies'},
{key:'trigger-point',label:'Trigger Point Injection',code:'Q',mode:'DE',minutes:10},
{key:'suture-removal',label:'Suture Removal',code:'MINOR',mode:'DE',minutes:10,prerequisite:'doctor-supplies'},
...(['Pap','Paronychia','Nail Removal'] as const).flatMap(label=>([{key:label.toLowerCase().replaceAll(' ','-')+'-10',label,code:label==='Pap'?'PROC':'MINOR',mode:'DE',minutes:10,providerGroup:'deklerk-elamin' as const},{key:label.toLowerCase().replaceAll(' ','-')+'-30',label,code:label==='Pap'?'PROC':'MINOR',mode:'DE',minutes:30,providerGroup:'mohammad' as const}]))]
export const HARBOUR_ORDER_STATUSES=['In Process','Waitlisted','Contact Attempted','On Hold','Scheduled','Assessment Completed','Cancelled','Complete'] as const
export const HARBOUR_PRIORITIES=['ASAP','Routine','Semi Urgent','STAT','Time Crit','Urgent'] as const
export const HARBOUR_SOURCE_CONFLICTS=['HBC requires three letters but HC (NEED 3) remains in incoming workspace text; no acronym/code generator is implemented.','Connection Role is blank; CLINIC is Connection Resource and HBC 1 RUP is the Connection label. Copied HFC in PRG description is retained as a source conflict.','OrderFor asks whether a new code is needed; no service code is supplied.','Templates/snippets are explicitly still questions/placeholders; no expansion or lower clinical body is created.','Generic mode paragraph says V Virtual while scheduling uses Visit CodeV/ModeTL; no global alias to OC or DE is inferred.','Duration auto-population is questioned in source; only actual native timestamp calculation and supplied duration are claimed.','IUD source names Dr.DeKlerk, Nexplanon names Dr.Elamin; other doctor-specific duration variants remain their own cases.'] as const

export const HARBOUR_SCHEDULING_FIXTURES:Record<string,string>=Object.fromEntries(HARBOUR_APPOINTMENTS.map(c=>['cih-harbour-booking-'+c.key,c.key]))
export const HARBOUR_BOOKING_PATHS=['harbourAppointmentSaved','harbourAppointmentEncounterLinked','harbourAppointmentSuppliedPrerequisite','harbourAppointmentPeersRetained','harbourAppointmentComplete']
