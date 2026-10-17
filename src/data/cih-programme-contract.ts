export type CihProgramme='icy-dawson'|'icy-hazelton'|'ngc'|'palliative'
export type CihProgrammeScenario='new'|'received'|'initial'|'followup'|'discharge'|'refused'|'unable-started'|'unable-not-started'|'unable-never'|'intake-received'|'ipt'|'not-of-age'|'lab-cc'
export const CIH_PROGRAMME_CONFIG={
 'icy-dawson':{source:'239404135',chart:'900198',team:'ICY 1 DAW',clinician:'ICY MHSUC 1 DAW',workflowClinician:'ICY 1 MHSUC 1 DAW',episode:'MHSU02',location:'DAWSON CREEK MHSU',visit:'R',intake:'ICY INTAKE',intakeSnippet:'`ICY07',followup:'INITIATION OF SERVICES',followupSnippet:'`ICY21',discharge:'DISCHARGE',dischargeSnippet:'`ICY13',note:'See Integrate for progress note'},
 'icy-hazelton':{source:'226624903',chart:'900199',team:'ICY 1 HAZ',clinician:'ICY MHSUC 1 HAZ',workflowClinician:'ICY 1 MHSUC 1 HAZ',episode:'MHSU02',location:'HAZELTON HEALTH UNIT',visit:'O',intake:'ICY INTAKE',intakeSnippet:'`ICY1',followup:'ICY FOLLOW-UP',followupSnippet:'`ICY2',discharge:'ICY DISCHARGE',dischargeSnippet:'`ICY4',note:'See Integrate for progress note'},
 ngc:{source:'273056489',chart:'900200',team:'NGC 1 NHA',clinician:'NGC 1 NURSE 1 NHA',workflowClinician:'NGC 1 NURSE 2 NHA',episode:'PC13',location:'Northern Gender Clinic',visit:'V',intake:'INITIAL INTAKE',intakeSnippet:'`NGC4',followup:'MENTAL HEALTH FOLLOW UP',followupSnippet:'`NGC8',discharge:'SUPPLIED NURSING DISCHARGE',dischargeSnippet:'',note:'Supplied completed fictional documentation only; no clinical decision is made.'},
 palliative:{source:'226624901',chart:'900201',team:'PCS 1 NHA',clinician:'PCS 1 NURSE 1 NHA',workflowClinician:'PCS 1 ADMIN NHA',episode:'PC14',location:'TRAINING CLINIC',visit:'R',intake:'PALLIATIVE CLINIC INTAKE',intakeSnippet:'`P01',followup:'PALLIATIVE CLINIC FOLLOW-UP',followupSnippet:'`P03',discharge:'SUPPLIED COMPLETED PRIMARY CARE',dischargeSnippet:'',note:'Supplied completed fictional documentation only; no clinical decision is made.'},
} as const
export const CIH_PROGRAMME_FIXTURES=Object.fromEntries((Object.keys(CIH_PROGRAMME_CONFIG) as CihProgramme[]).flatMap(kind=>(['new','received','initial','followup','discharge','refused','unable-started','unable-not-started','unable-never','intake-received'] as CihProgrammeScenario[]).map(scenario=>['cih-programme-'+kind+'-'+scenario,{kind,scenario,chart:CIH_PROGRAMME_CONFIG[kind].chart}]))) as Record<string,{kind:CihProgramme;scenario:CihProgrammeScenario;chart:string}>;

/** The DOCX names these modes but provides no numeric code IDs; retain literal labels. */
export const CIH_PROGRAMME_CLIENT_INCLUDED_MODES=['DIRECT ENCOUNTER WITH CLIENT IN A GROUP','TELEPHONE WITH CLIENT IN A GROUP','TELEMEDICINE WITH CLIENT IN A GROUP','DIRECT ENCOUNTER WITH CLIENT AND THIRD PARTY','TELEPHONE WITH CLIENT AND THIRD PARTY','TELEMEDICINE WITH CLIENT AND THIRD PARTY'] as const;
export const CIH_PROGRAMME_THIRD_PARTY_MODES=['DIRECT ENCOUNTER WITH THIRD PARTY','TELEPHONE WITH THIRD PARTY','TELEMEDICINE WITH THIRD PARTY'] as const;

CIH_PROGRAMME_FIXTURES['cih-programme-ngc-ipt']={kind:'ngc',scenario:'ipt',chart:CIH_PROGRAMME_CONFIG.ngc.chart};

CIH_PROGRAMME_FIXTURES['cih-programme-icy-dawson-not-of-age']={kind:'icy-dawson',scenario:'not-of-age',chart:'900216'};
CIH_PROGRAMME_FIXTURES['cih-programme-icy-hazelton-not-of-age']={kind:'icy-hazelton',scenario:'not-of-age',chart:'900216'};

CIH_PROGRAMME_FIXTURES['cih-programme-ngc-lab-cc']={kind:'ngc',scenario:'lab-cc',chart:'900200'};
