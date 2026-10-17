import {CLERICAL_MONTH_FIXTURE,CLERICAL_MONTH_PATIENT,CLERICAL_MONTH_PEER} from './cih-clerical2016-month-contract'
import {PHASEI175_REVIEW_FIXTURE,PHASEI175_REVIEW_PATIENT} from './cih-phasei175-chart-review-contract'
import {CHEAT2018_CASES,CHEAT2018_KINDS,CHEAT2018_CONTROL_FIXTURE,CHEAT2018_CONTROL_CHART} from './cih-cheatsheet2018-preference-contract'
import {ICE2026_CASES,ICE2026_KINDS,ICE2026_CONTROL_FIXTURE,ICE2026_CONTROL_CHART} from './cih-ice2026-contract'
import {MHK_FINITE_FIXTURES,MHK_FINITE_PATIENT} from './cih-mhk-finite-contract'
import {PAPER2023_FIXTURE,PAPER2023_FOREIGN_FIXTURE,PAPER2023_PATIENT,PAPER2023_FOREIGN_PATIENT} from './cih-paper-recovery2023-contract'
import {COVID704_FIXTURE,COVID704_TARGET,COVID704_FOREIGN} from './cih-covid704-template-contract'
import {CURRENT_IMM_JOIN_CASES} from './cih-current-immunization-documentary-joins-contract'
import {PREF322_FIXTURE,PREF322_PATIENT} from './cih-preference322-contract'
import {POST563_FIXTURE,POST563_PEER_FIXTURE,POST563_PATIENT,POST563_PEER_PATIENT} from './cih-downtime563-post-contact-contract'
import {REC563_FIXTURE,REC563_PEER_FIXTURE,REC563_PATIENT,REC563_PEER_PATIENT} from './cih-downtime563-recovery-contract'
import {DT563_FIXTURE,DT563_PATIENT} from './cih-downtime563-contract'
import{DENTAL280_FIXTURE,DENTAL280_PATIENT}from'./cih-dental280-reaction-contract'
import {SLIDE182_FIXTURE,SLIDE182_PATIENT} from './cih-scheduler-slide182-contract'
import {SOURCE770_FIXTURES,SOURCE770_PATIENT} from './cih-source770-contract'
import{CALL292_FIXTURES,CALL292_PERSON}from './cih-callcentre292-contract'
import {SOURCE755_PATIENTS} from './cih-source755-contract'
import {COVID810_CONFLICT_FIXTURE} from './cih-covid810-conflict-contract'
import {COVID2020_ROUTE_FIXTURES,COVID2020_ROUTE_PATIENT} from './cih-covid2020-routes-contract'
import {COVID810_FIXTURES} from './cih-covid810-contract'
import {INFLUENZA171_FIXTURES,INFLUENZA171_CASES,INFLUENZA171_CHART} from './cih-influenza171-contract'
import{FAMILY287_FIXTURE,FAMILY287_OLD,FAMILY287_CORRECT}from'./cih-historical-family287-contract'
import {CALL291_FIXTURES,CALL291_PERSON}from './cih-callcentre291-contract'
import {CALL290_FIXTURES,CALL290_PERSON}from './cih-callcentre290-contract'
import{TRAINING287_FIXTURE,PNR288_FIXTURE}from'./cih-historical-training287-contract'
import {COVID2020_OLDER_FIXTURES} from './cih-covid2020-older-contract'
import {HISTORICAL_RESOURCE286_FIXTURE,HISTORICAL_RESOURCE286_CHART,HISTORICAL_RESOURCE286_CASE}from './cih-historical-resource286-contract'
import {NHVSUC132_FIXTURES,NHVSUC132_CHART} from './cih-nhvsuc132-contract'
import {ADMIN110_FIXTURES,ADMIN110_CHARTS,ADMIN110_EMAIL,ADMIN110_PRIOR_NOTE} from './cih-admin110-contract'
import {OVERVIEW615_FIXTURES,OVERVIEW615_CHART} from './cih-overview615-contract'
import {POSTCOVID222_DEMOGRAPHIC_FIXTURE,POSTCOVID222_INITIAL_CONTACT} from './cih-postcovid222-demographic-contract'
import {CHEAT265_RESIDUAL_FIXTURES} from './cih-cheatsites265-residual-contract'
import {POSTPARTUM_CSSRS_FIXTURE} from './cih-postpartum-documentation-contract'
import {POSTPARTUM_ORIGIN_FIXTURES} from './cih-postpartum-origins-contract'
import {PERINATAL_CONTINUITY_FIXTURES} from './cih-perinatal-continuity-contract'
import {TB_CURRENT_ADDITIONAL_LETTER_FIXTURE} from './cih-tb-current-additional-letters-contract'
import {CHEAT265_FINAL_FIXTURES} from './cih-cheatsites265-final-contract'
import {TB_CURRENT_DEMOGRAPHIC_FIXTURE} from './cih-tb-current-demographics-contract'
import {NHVC119_FIXTURES} from './cih-nhvc119-contract'
import {POSTPARTUM_DOC_FIXTURES} from './cih-postpartum-documentation-contract'
import {TB_CURRENT_DOT_FIXTURE} from './cih-tb-current-dot-contract'
import {MINIMUM_HCC_UNKNOWN_FIXTURE,MINIMUM_HCC_UNKNOWN_CHART} from './cih-minimum-hcc-unknown-contract'
import {POSTPARTUM_BOOKING_FIXTURES} from './cih-postpartum-booking-contract'
import {TB_CURRENT_NON_TB_FIXTURE} from './cih-tb-current-nontb-contract'
import {TB_CURRENT_CONSULT_FIXTURE} from './cih-tb-current-consult-contract'
import {TB_CURRENT_COMM_FIXTURES,TB_CURRENT_TEMPORARY_FIXTURE} from './cih-tb-current-communication-contract'
import {E2E267_MISC_FIXTURE,E2E267_FIXTURES,E2E267_PATIENT} from './cih-e2e267-contract'
import {CONSISTENT269_FIXTURE} from './cih-consistent269-contract'
import {PANEL268_FIXTURE,PANEL268_PATIENT} from './cih-historical-panel268-contract'
import {MHSU266_FIXTURES,MHSU266_CHART} from './cih-mhsu266-contract'
import {IMAGING262_FIXTURES,IMAGING262_PATIENT} from './cih-imaging262-contract'
import {POSTCOVID261_FIXTURE,POSTCOVID261_PATIENTS} from './cih-postcovid261-report-contract'
import {MAR264_FIXTURES,MAR264_CHART} from './cih-mar264-contract'
import {SRSP259_FIXTURE,SRSP259_UNKNOWN_FIXTURE,SRSP259_CHART} from './cih-srsp259-contract'
import {TB2024_RX_CHANGE_FIXTURE} from './cih-tb2024-rx-change-contract'
import {TB2017_RX_CHANGE_FIXTURE} from './cih-tb2017-rx-change-contract'
import {HARBOUR_FAX_FIXTURES} from './cih-harbour-fax-contract'
import {HARBOUR_REFILL_FIXTURES} from './cih-harbour-refill-contract'
import {HARBOUR_ROI_FIXTURES} from './cih-harbour-roi-contract'
import {HARBOUR_CODING_FIXTURES} from './cih-harbour-coding-contract'
import {HARBOUR_WCB_FIXTURES} from './cih-harbour-wcb-contract'
import {HARBOUR_ICBC_FIXTURE} from './cih-harbour-icbc-contract'
import {HARBOUR_FINANCE_FIXTURES} from './cih-harbour-finance-contract'
import {HARBOUR_NOCHARGE_FIXTURE} from './cih-harbour-nocharge-contract'
import {HARBOUR_NOSHOW_FIXTURES} from './cih-harbour-noshow-contract'
import {HARBOUR_CONNECTION_FIXTURE} from './cih-harbour-connection-contract'
import {HARBOUR_CLINICAL_FIXTURE} from './cih-harbour-clinical-contract'
import {HARBOUR_ORDER_FIXTURES} from './cih-harbour-order-contract'
import {HARBOUR_TASK_FIXTURE} from './cih-harbour-task-contract'
import {HARBOUR_SCHEDULING_FIXTURES,HARBOUR_CHART} from './cih-harbour-contract'
import {HISTORICAL_DAYBOOK_FIXTURE,HISTORICAL_PREPARE_FIXTURE,HISTORICAL_DAYBOOK_CHART} from './cih-historical-daybook-contract'
import {HISTORICAL_INVOICE_EXTRA_FIXTURE,HISTORICAL_INVOICE_EXTRA_CHART} from './cih-historical-invoice-extras-contract'
import {LEADERSHIP_SHIFTS_FIXTURE} from './cih-leadership-shifts-contract'
import {LEADERSHIP_ORDER_FIXTURE} from './cih-leadership-order-contract'
import {CURRENT_CREATION_FIXTURES,CURRENT_CREATION_TELADOC_FIXTURE} from './cih-current-mar-creation-contract'
import {LEADERSHIP_BACKLOG_FIXTURE} from './cih-leadership-backlog-contract'
import {LEADERSHIP_WORKSPACE_FIXTURE} from './cih-leadership-workspace-contract'
import {MATERNITY257_FIXTURES} from './cih-maternity257-contract'
import {LEADERSHIP_NOTIFICATION_FIXTURE,LEADERSHIP_NOTIFICATION_PATIENT} from './cih-leadership-notification-contract'
import {CLERICAL_CARETEAM_FIXTURE,CLERICAL_CARETEAM_PATIENT} from './cih-clerical-careteam-contract'
import {TB2017_COMM_FIXTURES} from './cih-tb2017-communication-contract'
import {HISTORICAL_INVOICE_CHART,HISTORICAL_INVOICE_FIXTURES} from './cih-historical-invoice-contract'
import {CLERICAL_VISIT_FIXTURE} from './cih-clerical-visit-recall-contract'
import {TELADOC256_FIXTURES} from './cih-teladoc256-contract'
import {BILLING252_ADMIN_FIXTURES} from './cih-billing252-admin-contract'
import {HUDDLE_FIXTURE} from './cih-clerical-huddle-contract'
import {BILLING252_REVIEW_FIXTURES,BILLING252_REVIEW_PATIENT} from './cih-billing252-review-contract'
import {IPT_MOIS_FIXTURES,IPT_CHART,IPT_CASE} from './cih-ipt-contract'
import {CLERICAL_TRANSFER_FIXTURE} from './cih-clerical-transfer-contract'
import {BILLING252_FIXTURES,BILLING252_CHART} from './cih-billing252-contract'
import {CLERICAL_ATTACH_FIXTURE,CLERICAL_PAP_FIXTURE,CLERICAL_PAP_PATIENTS,CLERICAL_CHAIN_CHART} from './cih-clerical-chain-contract'
import {SOURCE_MEASURE_NAV_FIXTURES} from './cih-measures70457124-navigation-contract'
import {SOURCE_MEASURES_CHART,SOURCE_MEASURES_FIXTURE} from './cih-measures-70457124-contract'
import {ROOT40_TB_FIXTURE,ROOT40_TB_PARENT_FIXTURES,ROOT40_CCM_FIXTURES} from './cih-root40-handoff-contract'
import {HCC_LOCAL_SUBMIT_FIXTURE,HCC_LOCAL_SUBMIT_CHART} from './cih-hcc-local-submit-contract'
import {PHASEI175_MAR_FIXTURES,PHASEI175_MAR_CHART} from './cih-phasei175-mar-contract'
import {PHASEI175_B12_RECALL_FIXTURE,PHASEI175_B12_RECALL_CHART} from './cih-phasei175-b12-recall-contract'
import {PHASEI175_PREFERENCE_FIXTURES,PHASEI175_PREFERENCE_CHART} from './cih-phasei175-preference-contract'
import {PHASEI175_AEFI_FIXTURES,PHASEI175_AEFI_CHART} from './cih-phasei175-aefi-contract'
import {PHASEI175_ADMIN_FIXTURES,PHASEI175_ADMIN_CHART} from './cih-phasei175-admin-contract'
import {PHASEI175_REACTION_FIXTURES,PHASEI175_REACTION_CHART} from './cih-phasei175-reaction-contract'
import {PHASEI175_MEASURE_FIXTURE,PHASEI175_MEASURE_CHART} from './cih-phasei175-measure-contract'
import {PHASEI175_NOTE_FIXTURES,PHASEI175_NOTE_CHART} from './cih-phasei175-note-contract'
import {PHASEI175_FIXTURES,PHASEI175_ACTION_CHART,PHASEI175_SCHEDULE_CHART} from './cih-phasei175-contract'
import {PHASEI175_SHARING_FIXTURE,PHASEI175_SHARING_CHART} from './cih-phasei175-sharing-contract'
import {CURRENT_AEFI_RETURN_FIXTURE,CURRENT_AEFI_RETURN_CHART} from './cih-current-aefi-return-contract'
import {MHA2023_FIXTURE,MHA2023_CONTROL_FIXTURE,MHA2023_CHART,MHA2023_CONTROL_CHART} from './cih-mha2023-captured-contract'
import {CAPTURED_PREF_FIXTURES,CAPTURED_PREF_CHART,CAPTURED_PREF_CONTROL_FIXTURE,CAPTURED_PREF_CONTROL_CHART} from './cih-captured-preference-variants-contract'
import {CURRENT_IMM_TASK_FIXTURES,CURRENT_IMM_TASK_CHART} from './cih-current-immunization-task-contract'
import {PHASEI175_ORDER_FIXTURES,PHASEI175_ORDER_CHART} from './cih-phasei175-order-contract'
import {PHASEI175_MESSAGE_FIXTURE,PHASEI175_MESSAGE_CHART} from './cih-phasei175-message-contract'
import {PHASEI175_JOINT_FIXTURE,PHASEI175_JOINT_CHART,PHASEI175_JOINT_CASE} from './cih-phasei175-joint-contract'
import {HISTORICAL_JO_FIXTURE,HISTORICAL_JO_CHART,HISTORICAL_JO_CASE} from './cih-historical-jo-contract'
import {ORG_CONVERSION_CHART,ORG_CONVERSION_FIXTURE} from './cih-org-conversion-contract'
import {TOPS_CHART,TOPS_FIXTURES} from './cih-tops-contract'
import {NHVC_SOP_CASES} from './cih-nhvc-sop-contract'
import {CPRP_FIXTURES,CPRP_CHART} from './cih-cprp-source-contract'
import {KIDNEY_FIXTURES,KIDNEY_CHART} from './cih-kidney-source-contract'
import {HISTORICAL_RECALL_FIXTURES} from './cih-historical-recall-contract'
import {HISTORICAL_MAR_COMPLEMENT_FIXTURES} from './cih-historical-mar-contract'
import {TB_COMPLEMENT_FIXTURES} from './cih-tb-screening-contract'
import {POSTCOVID_FIXTURES} from './cih-postcovid-contract'
import {CIH_ARCHIVED_LAB_FIXTURES,ARCHIVED_LAB_PATIENT} from './cih-archived-labs-contract'
import {CIH_PROGRAMME_FIXTURES} from './cih-programme-contract'
import {CARE52_FIXTURES,CARE52_TARGET,CARE52_FOREIGN} from './cih-careplan52-contract'
import {ICY_OPS_FIXTURE,ICY_OPS_TARGET,ICY_OPS_PEER} from './cih-icy-operational-reports-contract'
import {CLERICAL_RECALL_PATIENTS,HIM_PATIENTS} from './cih-source-roster-contract'
import type { Patient } from './patients'

/** Invented training records, dated against the MOIS 2026.09.18 scenario clock. */
export const CIH_CLINICAL_PATIENTS: Record<string, Patient> = {
 [COVID704_FIXTURE]:{chart:COVID704_TARGET,status:'A',first:'COVID HISTORICAL',middle:'',last:'TRAINING',dob:'1937.04.17',gender:'F',reminders:[]},
 [COVID704_FIXTURE+'-foreign']:{chart:COVID704_FOREIGN,status:'A',first:'COVID FOREIGN',middle:'',last:'TRAINING',dob:'1937.04.17',gender:'F',reminders:[]},
 ...Object.fromEntries(CARE52_FIXTURES.map(id=>[id,{chart:CARE52_TARGET,status:'A',first:'CARE PLAN TARGET',middle:'',last:'TRAINING',dob:'1988.03.14',gender:'F',reminders:[]}])),
 'care52-foreign':{chart:CARE52_FOREIGN,status:'A',first:'CARE PLAN FOREIGN',middle:'',last:'TRAINING',dob:'1988.03.14',gender:'F',reminders:[]},
 [ICY_OPS_FIXTURE]:{chart:ICY_OPS_TARGET,status:'A',first:'ICY DAW REPORT',middle:'',last:'TRAINING',dob:'2010.03.14',gender:'F',reminders:[]},
 [ICY_OPS_FIXTURE+'-peer']:{chart:ICY_OPS_PEER,status:'A',first:'ICY HAZ CONTROL',middle:'',last:'TRAINING',dob:'2010.03.14',gender:'F',reminders:[]},
 [PREF322_FIXTURE]:{...PREF322_PATIENT},
 [POST563_FIXTURE]:{...POST563_PATIENT},
 [POST563_PEER_FIXTURE]:{...POST563_PEER_PATIENT},
 [REC563_FIXTURE]:{...REC563_PATIENT},
 [REC563_PEER_FIXTURE]:{...REC563_PEER_PATIENT},
 [DT563_FIXTURE]:{...DT563_PATIENT},
 [SLIDE182_FIXTURE]:{...SLIDE182_PATIENT},
 [DENTAL280_FIXTURE]:DENTAL280_PATIENT,
 ...SOURCE755_PATIENTS,
 [PHASEI175_B12_RECALL_FIXTURE]:{chart:PHASEI175_B12_RECALL_CHART,status:'A',first:'PHASE I GIVEN B12 ORDER',middle:'',last:'TRAINING',dob:'1988.03.14',gender:'U',reminders:[]},
 ...Object.fromEntries(Object.keys(PHASEI175_PREFERENCE_FIXTURES).map(id=>[id,{chart:PHASEI175_PREFERENCE_CHART,status:'A',first:'PHASE I GIVEN PREFERENCES',middle:'',last:'TRAINING',dob:'1988.03.14',gender:'U' as const,reminders:[]}])) ,
 ...Object.fromEntries(Object.keys(PHASEI175_AEFI_FIXTURES).map(id=>[id,{chart:PHASEI175_AEFI_CHART,status:'A',first:'PHASE I GOLDEN AEFI',middle:'',last:'TRAINING',dob:'1988.03.14',gender:'U' as const,reminders:[]}])) ,
 ...Object.fromEntries(Object.keys(PHASEI175_ADMIN_FIXTURES).map(id=>[id,{chart:PHASEI175_ADMIN_CHART,status:'A',first:'PHASE I GIVEN ADMINISTRATION',middle:'',last:'TRAINING',dob:'1988.03.14',gender:'U' as const,reminders:[]}])) ,
 [COVID810_CONFLICT_FIXTURE]:{chart:'900187',status:'A',first:'VACCINATION',middle:'',last:'TRAINING',dob:'1988.03.14',gender:'F',insuranceBy:'PP',insurance:'9700000187',home:'2025550187',reminders:[]},
 ...Object.fromEntries(PHASEI175_REACTION_FIXTURES.map(id=>[id,{chart:PHASEI175_REACTION_CHART,status:'A',first:'PHASE I REACTION SOURCE',middle:'',last:'TRAINING',dob:'1988.03.14',gender:'U' as const,reminders:[]}])),
 [PHASEI175_MEASURE_FIXTURE]:{chart:PHASEI175_MEASURE_CHART,status:'A',first:'PHASE I GIVEN READINGS',middle:'',last:'TRAINING',dob:'1988.03.14',gender:'U',reminders:[]},
  'cih-hcc-historical-page1':{chart:'900310',status:'A',first:'HISTORICAL HCC',middle:'',last:'TRAINING',dob:'1940.01.01',gender:'U',reminders:[]},
 ...Object.fromEntries(PHASEI175_NOTE_FIXTURES.map(id=>[id,{chart:PHASEI175_NOTE_CHART,status:'A',first:'PHASE I NOTE SOURCE',middle:'',last:'TRAINING',dob:'1988.03.14',gender:'U' as const,reminders:[]}])),
 ...Object.fromEntries(Object.keys(COVID2020_ROUTE_FIXTURES).map(id=>[id,{...COVID2020_ROUTE_PATIENT}])),
 ...Object.fromEntries(Object.keys(COVID810_FIXTURES).map(id=>[id,{chart:'900187',status:'A',first:'VACCINATION',middle:'',last:'TRAINING',dob:'1988.03.14',gender:'F',insuranceBy:'PP',insurance:'9700000187',home:'2025550187',reminders:[]} ])),
 ...Object.fromEntries(Object.keys(PHASEI175_MAR_FIXTURES).map(id=>[id,{chart:PHASEI175_MAR_CHART,status:'A',first:'HISTORICAL MAR SOURCE',middle:'',last:'TRAINING',dob:'1988.03.14',gender:'U' as const,reminders:[]}])),
 ...Object.fromEntries(PHASEI175_FIXTURES.map(id=>[id,{chart:id.endsWith('planned-action')?PHASEI175_ACTION_CHART:PHASEI175_SCHEDULE_CHART,status:'A',first:'PHASE I SOURCE',middle:'',last:'TRAINING',dob:'1988.03.14',gender:'U' as const,reminders:[]}])),
 ...Object.fromEntries(Object.entries(INFLUENZA171_FIXTURES).map(([id,kind])=>[id,{chart:INFLUENZA171_CHART,status:'A',first:'INFLUENZA PNEUMOCOCCAL',middle:'',last:'TRAINING',dob:INFLUENZA171_CASES[kind].dob,gender:'U',insuranceBy:'PP',insurance:'TRAINING-171',home:'2025550189',reminders:[]} ])),
 [TRAINING287_FIXTURE]:{chart:'900287',status:'A',first:'SUPPLIED INFANT',middle:'',last:'TRAINING',dob:'2026.09.14',gender:'U',reminders:[]},
 [PNR288_FIXTURE]:{chart:'900288',status:'A',first:'PRENATAL2014',middle:'',last:'TRAINING',dob:'1988.03.14',gender:'F',reminders:[]},
 [HISTORICAL_RESOURCE286_FIXTURE]:{chart:HISTORICAL_RESOURCE286_CHART,status:'A',first:HISTORICAL_RESOURCE286_CASE.first,middle:'',last:HISTORICAL_RESOURCE286_CASE.last,dob:'1990.01.01',gender:'U',reminders:[]},
 ...Object.fromEntries(Object.keys(CHEAT265_RESIDUAL_FIXTURES).map(id=>[id,{chart:'900265',status:'A',first:'CHEAT SITES FINAL CONTEXT',middle:'',last:'TRAINING',dob:'1988.03.14',gender:'F',insuranceBy:'PP',insurance:'TRAINING-265',home:'2025550165',reminders:[]}])),
 ...Object.fromEntries(Object.keys(CHEAT265_FINAL_FIXTURES).map(id=>[id,{chart:'900265',status:'A',first:'CHEAT SITES FINAL SOURCE',middle:'',last:'TRAINING',dob:'1988.03.14',gender:'F',insuranceBy:'PP',insurance:'TRAINING-265',home:'2025550165',reminders:[]}])),
 ...Object.fromEntries(Object.keys(NHVC119_FIXTURES).map(id=>[id,{chart:'900251',status:'A',first:'ARCHIVED NHVC SOURCE',middle:'',last:'TRAINING',dob:'1988.03.14',gender:'F',insuranceBy:'PP',insurance:'TRAINING-251',home:'2025550151',reminders:[]}])),
 ...Object.fromEntries(['cih-rx-ltm263-policy-own','cih-rx-ltm263-policy-old','cih-rx-ltm263-policy-pca','cih-rx-ltm263-encounter-review','cih-rx-ltm263-print-workflow'].map(id=>[id,{chart:'900263',status:'A',first:'RX LTM SOURCE',middle:'',last:'TRAINING',dob:'1988.03.14',gender:'F',reminders:[],pharmacy:{name:'TRAINING DEMOGRAPHIC PHARMACY',address:'SUPPLIED FICTIONAL ADDRESS',phone:'',fax:''}}])),
 ...Object.fromEntries(['cih-rx-ltm263-empty','cih-rx-ltm263-lifecycle','cih-rx-ltm263-review','cih-rx-ltm263-denied-historical','cih-rx-ltm263-denied-ordinary'].map(id=>[id,{chart:'900263',status:'A',first:'RX LTM SOURCE',middle:'',last:'TRAINING',dob:'1988.03.14',gender:'F',reminders:[]}])),
 ...Object.keys(BILLING252_ADMIN_FIXTURES).reduce<Record<string,Patient>>((rows,id)=>({...rows,[id]:{chart:'900252',status:'A',first:'BILLING SOURCE',middle:'',last:'TRAINING',dob:'1988.03.14',gender:'U',reminders:[]}}),{}),
 ...Object.entries(BILLING252_REVIEW_FIXTURES).reduce<Record<string,Patient>>((rows,[id,kind])=>({...rows,[id]:{...BILLING252_REVIEW_PATIENT,reminders:[],...(kind==='writeoff'?{insurance:'',insuranceBy:''}:{})}}),{}),
 ...Object.fromEntries(Object.keys(IPT_MOIS_FIXTURES).map(id=>[id,{chart:IPT_CHART,status:'A',first:IPT_CASE.first,middle:'',last:IPT_CASE.last,dob:'1950.01.01',gender:'F',insurance:IPT_CASE.phn,home:'2505550154',reminders:[]} ])),
 ...Object.entries(BILLING252_FIXTURES).reduce<Record<string,Patient>>((rows,[id,kind])=>({...rows,[id]:{chart:BILLING252_CHART,status:'A',first:'BILLING SOURCE',middle:'',last:'TRAINING',dob:'1988.03.14',gender:'U',insuranceBy:kind==='rn-no-msp'?'':'BC',insurance:kind==='rn-no-msp'?'':'DEMO-NOT-A-PHN-252',reminders:[]}}),{}),
 [CLERICAL_ATTACH_FIXTURE]:{chart:CLERICAL_CHAIN_CHART,status:'A',first:'CLERICAL CHAIN',middle:'',last:'TRAINING',dob:'1988.03.14',gender:'U',reminders:[]},
 ...Object.fromEntries(SOURCE_MEASURE_NAV_FIXTURES.map(id=>[id,{chart:SOURCE_MEASURES_CHART,status:'A',first:'MEASURES SOURCE',middle:'',last:'TRAINING',dob:'1988.03.14',gender:'U',reminders:[]}])),
 [SOURCE_MEASURES_FIXTURE]:{chart:SOURCE_MEASURES_CHART,status:'A',first:'MEASURES SOURCE',middle:'',last:'TRAINING',dob:'1988.03.14',gender:'U',reminders:[]},
 [ROOT40_TB_FIXTURE]:{chart:'900238',status:'A',first:'TB RETURN',middle:'',last:'TRAINING',dob:'1980.01.01',gender:'U',insurance:'DEMO-PHN-TB238',reminders:[]},
 ...Object.fromEntries(Object.keys(ROOT40_TB_PARENT_FIXTURES).map(id=>[id,{chart:'900238',status:'A',first:'TB RETURN',middle:'',last:'TRAINING',dob:'1980.01.01',gender:'U',insurance:'DEMO-PHN-TB238',reminders:[]} ])),
 ...Object.fromEntries(Object.keys(ROOT40_CCM_FIXTURES).map(id=>[id,{chart:'900243',status:'A',first:'CCM HISTORICAL',middle:'',last:'TRAINING',dob:id==='cih-ccm2020-contact-child'?'2016.01.01':'1980.01.01',gender:'U',insurance:'DEMO-PHN-CCM243',reminders:[]}])),
 [PHASEI175_SHARING_FIXTURE]:{chart:PHASEI175_SHARING_CHART,status:'A',first:'PHASE I SHARING',middle:'',last:'TRAINING',dob:'1988.03.14',gender:'U',reminders:[]},
 ...Object.fromEntries(Object.keys(CAPTURED_PREF_FIXTURES).map(id=>[id,{chart:CAPTURED_PREF_CHART,status:'A',first:'CAPTURED PREFERENCE',middle:'',last:'TRAINING',dob:'1988.03.14',gender:'U' as const,reminders:[]}])),
 [CAPTURED_PREF_CONTROL_FIXTURE]:{chart:CAPTURED_PREF_CONTROL_CHART,status:'A',first:'PREFERENCE CONTROL',middle:'',last:'TRAINING',dob:'1988.03.14',gender:'U' as const,reminders:[]},
 ...Object.fromEntries(CHEAT2018_KINDS.map(kind=>[CHEAT2018_CASES[kind].fixture,{chart:CHEAT2018_CASES[kind].chart,status:'A',first:'HISTORICAL DOCUMENTARY',middle:'',last:'TRAINING',dob:'1988.03.14',gender:'U' as const,reminders:[]}])),
 [CHEAT2018_CONTROL_FIXTURE]:{chart:CHEAT2018_CONTROL_CHART,status:'A',first:'DOCUMENTARY CONTROL',middle:'',last:'TRAINING',dob:'1988.03.14',gender:'U' as const,reminders:[]},
 ...Object.fromEntries(ICE2026_KINDS.map(kind=>[ICE2026_CASES[kind].fixture,{chart:ICE2026_CASES[kind].chart,status:'A',first:'ICE DOCUMENTARY',middle:'',last:'TRAINING',dob:'1988.03.14',gender:'U' as const,home:'',reminders:[]}])),
 [ICE2026_CONTROL_FIXTURE]:{chart:ICE2026_CONTROL_CHART,status:'A',first:'ICE CONTROL',middle:'',last:'TRAINING',dob:'1988.03.14',gender:'U' as const,reminders:[]},
 [MHA2023_FIXTURE]:{chart:MHA2023_CHART,status:'A',first:'MHA 2023',middle:'',last:'TRAINING',dob:'1988.03.14',gender:'U' as const,reminders:[]},
 [MHA2023_CONTROL_FIXTURE]:{chart:MHA2023_CONTROL_CHART,status:'A',first:'MHA CONTROL',middle:'',last:'TRAINING',dob:'1988.03.14',gender:'U' as const,reminders:[]},
 [CURRENT_AEFI_RETURN_FIXTURE]:{chart:CURRENT_AEFI_RETURN_CHART,status:'A',first:'CURRENT AEFI RETURN',middle:'',last:'TRAINING',dob:'1988.03.14',gender:'U' as const,reminders:[]},
 ...Object.fromEntries(Object.keys(CURRENT_IMM_TASK_FIXTURES).map(id=>[id,{chart:CURRENT_IMM_TASK_CHART,status:'A',first:'CURRENT SOURCE ADMIN',middle:'',last:'TRAINING',dob:'1988.03.14',gender:'U' as const,reminders:[]}])),
 [CURRENT_IMM_JOIN_CASES.notTransferred.fixture]:{chart:CURRENT_IMM_JOIN_CASES.notTransferred.chart,status:'A',first:'CURRENT IMM FOLLOWUP',middle:'',last:'TRAINING',dob:'1988.03.14',gender:'U',reminders:[]},
 [CURRENT_IMM_JOIN_CASES.historical.fixture]:{chart:CURRENT_IMM_JOIN_CASES.historical.chart,status:'A',first:'CURRENT IMM HISTORY',middle:'',last:'TRAINING',dob:'1988.03.14',gender:'U',reminders:[]},
 [CURRENT_IMM_JOIN_CASES.previousOutside.fixture]:{chart:CURRENT_IMM_JOIN_CASES.previousOutside.chart,status:'A',first:'PREVIOUS AEFI DOCUMENTARY',middle:'',last:'TRAINING',dob:'1988.03.14',gender:'U',reminders:[]},
 [CURRENT_IMM_JOIN_CASES.previousPanorama.fixture]:{chart:CURRENT_IMM_JOIN_CASES.previousPanorama.chart,status:'A',first:'PREVIOUS AEFI CONTROL',middle:'',last:'TRAINING',dob:'1988.03.14',gender:'U',reminders:[]},
 ['cih-current-imm-history-existing-panorama-control']:{chart:CURRENT_IMM_JOIN_CASES.previousPanorama.chart,status:'A',first:'CURRENT IMM CONTROL',middle:'',last:'TRAINING',dob:'1988.03.14',gender:'U',reminders:[]},
 ...Object.fromEntries(Object.keys(PHASEI175_ORDER_FIXTURES).map(id=>[id,{chart:PHASEI175_ORDER_CHART,status:'A',first:'PHASE I ORDERS',middle:'',last:'TRAINING',dob:'1988.03.14',gender:'U' as const,reminders:[]}])),
 [PHASEI175_MESSAGE_FIXTURE]:{chart:PHASEI175_MESSAGE_CHART,status:'A',first:'PHASE I MESSAGE',middle:'',last:'TRAINING',dob:'1988.03.14',gender:'U',reminders:[]},
 [PHASEI175_JOINT_FIXTURE]:{chart:PHASEI175_JOINT_CHART,status:'A',first:PHASEI175_JOINT_CASE.first,middle:'',last:PHASEI175_JOINT_CASE.last,dob:'1988.03.14',gender:'U',reminders:[]},
 [HISTORICAL_JO_FIXTURE]:{chart:HISTORICAL_JO_CHART,status:'A',first:HISTORICAL_JO_CASE.first,middle:'',last:HISTORICAL_JO_CASE.last,dob:'1988.03.14',gender:'U',reminders:[]},
 [ORG_CONVERSION_FIXTURE]:{chart:ORG_CONVERSION_CHART,status:'A',first:'ORG CONVERSION',middle:'',last:'TRAINING',dob:'1988.03.14',gender:'U',reminders:[]},
 'cih-collateral-encounter-source':{chart:'900242',status:'A',first:'COLLATERAL SOURCE',middle:'',last:'TRAINING',dob:'1988.03.14',gender:'U',reminders:[]},
 ...Object.fromEntries(Object.keys(TOPS_FIXTURES).map(id=>[id,{chart:TOPS_CHART,status:'A',first:'TOPS',middle:'',last:'TRAINING',dob:'1988.03.14',gender:'U',reminders:[]}])),
 ...Object.fromEntries(Object.entries(NHVC_SOP_CASES).map(([chart,c])=>[c.fixture,{chart,status:'A',first:c.first,middle:'',last:c.last,dob:c.dob,gender:'U',reminders:[]}])),
 ...Object.fromEntries(Object.keys(CPRP_FIXTURES).map(id=>[id,{chart:CPRP_CHART,status:'A',first:'CPRP SOURCE',middle:'',last:'TRAINING',dob:'1988.03.14',gender:'U',home:'2025550233',lastContact:'2026.09.18',reminders:[]}])),
 ...Object.fromEntries(CURRENT_CREATION_FIXTURES.map(id=>[id,{chart:'900245',status:'A',first:'CURRENT MAR SOURCE',middle:'',last:'TRAINING',dob:'1988.03.14',gender:'F',reminders:[]} ])),
 [CURRENT_CREATION_TELADOC_FIXTURE]:{chart:'900256',status:'A',first:'TELADOC SOURCE',middle:'',last:'TRAINING',dob:'1980.01.01',gender:'U',reminders:[]},
 [TB2024_RX_CHANGE_FIXTURE]:{chart:'900249',status:'A',first:'TB2024 SOURCE',middle:'',last:'TRAINING',dob:'1988.03.14',gender:'U',reminders:[]},
 [TB2017_RX_CHANGE_FIXTURE]:{chart:'900249',status:'A',first:'TB2017 SOURCE',middle:'',last:'TRAINING',dob:'1988.03.14',gender:'U',reminders:[]},
 'cih-current-mar-own':{chart:'900245',status:'A',first:'CURRENT MAR SOURCE',middle:'',last:'TRAINING',dob:'1988.03.14',gender:'F',reminders:[]},
 'cih-current-mar-locked':{chart:'900245',status:'A',first:'CURRENT MAR SOURCE',middle:'',last:'TRAINING',dob:'1988.03.14',gender:'F',reminders:[]},
 'cih-current-mar-foreign':{chart:'900245',status:'A',first:'CURRENT MAR SOURCE',middle:'',last:'TRAINING',dob:'1988.03.14',gender:'F',reminders:[]},
 'cih-current-mar-error':{chart:'900245',status:'A',first:'CURRENT MAR SOURCE',middle:'',last:'TRAINING',dob:'1988.03.14',gender:'F',reminders:[]},
 'cih-mha-leave-source':{chart:'900244',status:'A',first:'EXTENDED LEAVE SOURCE',middle:'',last:'TRAINING',dob:'1988.03.14',gender:'F',reminders:[]},
 'cih-prenatal-registry-source':{chart:'900237',status:'A',first:'PRENATAL REGISTRY',middle:'',last:'TRAINING',dob:'1988.03.14',gender:'F',reminders:[]},
 'cih-scp-2017-source':{chart:'900232',status:'A',first:'SURVIVORSHIP SOURCE',middle:'',last:'TRAINING',dob:'1988.03.14',gender:'F',insuranceBy:'PP',insurance:'TRAINING-SCP-232',home:'2025550232',reminders:[]},
 'cih-provider-naming-source':{chart:'900234',status:'A',first:'PROVIDER NAMING',middle:'',last:'TRAINING',dob:'1988.03.14',gender:'U',reminders:[]},
 ...Object.fromEntries(Object.keys(KIDNEY_FIXTURES).map(id=>[id,{chart:KIDNEY_CHART,status:'A',first:'KIDNEY SOURCE',middle:'',last:'TRAINING',dob:'1988.03.14',gender:'U',home:'2025550229',lastContact:'2026.09.18',reminders:[]}])),
 'cih-intake157-plan-received':{chart:'900227',status:'A',first:'MORGAN',middle:'J',last:'INTAKE TRAINING',dob:'1958.03.14',gender:'F',insurance:'DEMO-PHN-INTAKE-01',home:'2505550118',reminders:[]},
 'cih-care-contact-roi-source':{chart:'900224',status:'A',first:'CASEY',middle:'',last:'ROWAN',dob:'2000.01.01',gender:'F',insurance:'DEMO-PHN-001',home:'2505550101',reminders:[]},
 ...Object.fromEntries(Object.keys(POSTCOVID_FIXTURES).map(id=>[id,{chart:'900222',status:'A',first:'POSTCOVID SOURCE',middle:'',last:'TRAINING',dob:'1988.03.14',gender:'F',reminders:[]}])),
 ...Object.fromEntries(Object.keys(CIH_ARCHIVED_LAB_FIXTURES).map(id=>[id,ARCHIVED_LAB_PATIENT])),
 'cih-tb-recommendation-recommendations':{chart:'900214',status:'A',first:'TB FULL FORM',middle:'',last:'TRAINING',dob:'1988.03.14',gender:'F',reminders:[]},
 'cih-tb-recommendation-repeat-cxr':{chart:'900214',status:'A',first:'TB FULL FORM',middle:'',last:'TRAINING',dob:'1988.03.14',gender:'F',reminders:[]},
 'cih-tb-recommendation-igra-accepted':{chart:'900214',status:'A',first:'TB FULL FORM',middle:'',last:'TRAINING',dob:'1988.03.14',gender:'F',reminders:[]},
 'cih-tb-recommendation-igra-declined':{chart:'900214',status:'A',first:'TB FULL FORM',middle:'',last:'TRAINING',dob:'1988.03.14',gender:'F',reminders:[]},
 'cih-tb-recommendation-letter-0':{chart:'900214',status:'A',first:'TB FULL FORM',middle:'',last:'TRAINING',dob:'1988.03.14',gender:'F',reminders:[]},
 'cih-tb-recommendation-letter-1':{chart:'900214',status:'A',first:'TB FULL FORM',middle:'',last:'TRAINING',dob:'1988.03.14',gender:'F',reminders:[]},
 'cih-tb-recommendation-letter-2':{chart:'900214',status:'A',first:'TB FULL FORM',middle:'',last:'TRAINING',dob:'1988.03.14',gender:'F',reminders:[]},
 'cih-tb-recommendation-letter-3':{chart:'900214',status:'A',first:'TB FULL FORM',middle:'',last:'TRAINING',dob:'1988.03.14',gender:'F',reminders:[]},

 'cih-ccm-ecom-not-allow':{chart:'900207',status:'A',first:'CCM ECOM SOURCE',middle:'',last:'TRAINING',dob:'1988.03.14',gender:'F',reminders:[]},
 'cih-ccm-ecom-already-allow':{chart:'900207',status:'A',first:'CCM ECOM SOURCE',middle:'',last:'TRAINING',dob:'1988.03.14',gender:'F',reminders:[]},
 'cih-covid-registration-station':{chart:'900219',status:'A',first:'REGISTRATION STATION',middle:'',last:'TRAINING',dob:'1988.03.14',gender:'F',insuranceBy:'BC',insurance:'9700000219',address:'1 TRAINING WAY',city:'TRAINING CITY',home:'2505550219',reminders:[]},
 'cih-cdx-quality-existing':{chart:'900228',status:'A',first:'TRAINING',middle:'',last:'ZZCDX',dob:'1990.03.14',gender:'F',insuranceBy:'PP',insurance:'TRAINING-CDX-228',home:'2505550228',reminders:[]},
 'cih-cdx-quality-potential':{chart:'900228',status:'A',first:'TRAINING',middle:'',last:'ZZCDX',dob:'1990.03.14',gender:'F',insuranceBy:'PP',insurance:'TRAINING-CDX-228',home:'2505550228',reminders:[]},
 'cih-programme-ystar-soap-family-draft-source':{chart:'900251',status:'A',first:'YSTAR SOAP FAMILY SOURCE',middle:'',last:'TRAINING',dob:'2010.03.14',gender:'F',insuranceBy:'PP',insurance:'TRAINING-251',home:'2025550151',reminders:[]},
 'cih-programme-ystar-followup-service-source':{chart:'900251',status:'A',first:'YSTAR GIVEN FOLLOWUP SOURCE',middle:'',last:'TRAINING',dob:'2010.03.14',gender:'F',insuranceBy:'PP',insurance:'TRAINING-251',home:'2025550151',reminders:[]},
 ...Object.fromEntries(['cih-programme-valemount-dot-request-source','cih-programme-ystar-primary-request-source','cih-programme-vanderhoof-intake-source'].map(id=>[id,{chart:'900251',status:'A',first:'PROGRAMME SITE REQUEST SOURCE',middle:'',last:'TRAINING',dob:id.includes('ystar')?'2010.03.14':'1988.03.14',gender:'F',insuranceBy:'PP',insurance:'TRAINING-251',home:'2025550151',reminders:[]}])),
 ...Object.fromEntries(['cih-programme-hfc-narrative-source','cih-programme-colon-task-response-source','cih-programme-colon-given-assessment-request-source','cih-programme-colon-given-postprocedure-stop-source','cih-programme-colon-completion-source','cih-programme-colon-service-source','cih-programme-hfc-booking-source','cih-programme-hfc-service-source','cih-programme-hfc-connection-source','cih-programme-hfc-weight-source','cih-programme-hfc-pnd-source'].map(id=>[id,{chart:'900251',status:'A',first:id.includes('colon')?'PROGRAMME COLON SOURCE':'PROGRAMME HFC SOURCE',middle:'',last:'TRAINING',dob:'1988.03.14',gender:'F',insuranceBy:'PP',insurance:'TRAINING-251',home:'2025550151',reminders:[]}])),
 ...Object.fromEntries(['cih-programme-witset-given-automated-calls-booking-source','cih-programme-witset-no-automated-calls-booking-source'].map(id=>[id,{chart:'900251',status:'A',first:'WITSET BOOKING SOURCE',middle:'',last:'TRAINING',dob:'1988.03.14',gender:'F',insuranceBy:'PP',insurance:'TRAINING-251',home:'2025550151',reminders:[]}])),
 ...Object.fromEntries(['cih-programme-sus-referral-role-task-source','cih-programme-sus-self-call-task-source'].map(id=>[id,{chart:'900251',status:'A',first:'SUS NOW SOURCE',middle:'',last:'TRAINING',dob:'1988.03.14',gender:'F',insuranceBy:'PP',insurance:'TRAINING-251',home:'2025550151',reminders:[]}])),
 'cih-programme-witset-lab-copies-fax-source':{chart:'900251',status:'A',first:'WITSET HEADER SOURCE',middle:'',last:'TRAINING',dob:'1988.03.14',gender:'F',insuranceBy:'PP',insurance:'TRAINING-251',home:'2025550151',reminders:[]},
 ...Object.fromEntries(['cih-programme-sus-initial-connections-source','cih-programme-sus-discharge-retained-source'].map(id=>[id,{chart:'900251',status:'A',first:'SUS CLINICAL SOURCE',middle:'',last:'TRAINING',dob:'1988.03.14',gender:'F',insuranceBy:'PP',insurance:'TRAINING-251',home:'2025550151',reminders:[]}])),
 ...Object.fromEntries(['cih-programme-sus-outgoing-paper-source','cih-programme-sus-internal-paper-source','cih-programme-sus-transport-paper-source'].map(id=>[id,{chart:'900251',status:'A',first:'SUS PAPER SOURCE',middle:'',last:'TRAINING',dob:'1988.03.14',gender:'F',insuranceBy:'PP',insurance:'TRAINING-251',home:'2025550151',reminders:[]}])),
 'cih-programme-sus-resource-capacity-source':{chart:'900251',status:'A',first:'SUS RESOURCE SOURCE',middle:'',last:'TRAINING',dob:'1988.03.14',gender:'F',insuranceBy:'PP',insurance:'TRAINING-251',home:'2025550151',reminders:[]},
 'cih-programme-witset-discharge-source':{chart:'900251',status:'A',first:'PROGRAMME SOURCE',middle:'',last:'TRAINING',dob:'1988.03.14',gender:'F',insuranceBy:'PP',insurance:'TRAINING-251',home:'2025550151',reminders:[]},
 'cih-programme-valemount-lsw-source':{chart:'900251',status:'A',first:'PROGRAMME SOURCE',middle:'',last:'TRAINING',dob:'1988.03.14',gender:'F',insuranceBy:'PP',insurance:'TRAINING-251',home:'2025550151',reminders:[]},
 ...Object.fromEntries(['cih-programme-hfc-given-medication-status-source','cih-programme-hfc-given-family-condition-source','cih-programme-hfc-given-md-order-snapshot-source','cih-programme-hfc-no-new-orders-gp-letter-source','cih-programme-hfc-team-order-watch-source','cih-programme-hfc-hf-education-discharge-source','cih-programme-hfc-cr-education-discharge-source'].map(id=>[id,{chart:'900251',status:'A',first:'HFC EDUCATION SOURCE',middle:'',last:'TRAINING',dob:'1988.03.14',gender:'F',insuranceBy:'PP',insurance:'TRAINING-251',home:'2025550151',reminders:[]}])),
 ...Object.fromEntries(['cih-programme-vanderhoof-lsw-followup-source','cih-programme-vanderhoof-lsw-no-episode-source'].map(id=>[id,{chart:'900251',status:'A',first:'VHF LSW SOURCE',middle:'',last:'TRAINING',dob:'1988.03.14',gender:'F',insuranceBy:'PP',insurance:'TRAINING-251',home:'2025550151',reminders:[]}])),
 'cih-programme-path-consult-letter-source':{chart:'900251',status:'A',first:'PATH CONSULT SOURCE',middle:'',last:'TRAINING',dob:'1988.03.14',gender:'F',insuranceBy:'PP',insurance:'TRAINING-251',home:'2025550151',reminders:[]},
 'cih-programme-path-pca-task-reply-source':{chart:'900251',status:'A',first:'PATH PCA SOURCE',middle:'',last:'TRAINING',dob:'1988.03.14',gender:'F',insuranceBy:'PP',insurance:'TRAINING-251',home:'2025550151',reminders:[]},
 'cih-programme-path-service-end-recall-source':{chart:'900251',status:'A',first:'PATH RECALL SOURCE',middle:'',last:'TRAINING',dob:'1988.03.14',gender:'F',insuranceBy:'PP',insurance:'TRAINING-251',home:'2025550151',reminders:[]},
 'cih-programme-path-risk-reassessment-dot-source':{chart:'900251',status:'A',first:'PATH DOT SOURCE',middle:'',last:'TRAINING',dob:'1988.03.14',gender:'F',insuranceBy:'PP',insurance:'TRAINING-251',home:'2025550151',reminders:[]},
 ...Object.fromEntries(['cih-programme-path-risk-preference-paper-source','cih-programme-path-agreement-preference-paper-source'].map(id=>[id,{chart:'900251',status:'A',first:'PATH PAPER SOURCE',middle:'',last:'TRAINING',dob:'1988.03.14',gender:'F',insuranceBy:'PP',insurance:'TRAINING-251',home:'2025550151',reminders:[]}])),
 'cih-programme-path-transition-source':{chart:'900251',status:'A',first:'PROGRAMME SOURCE',middle:'',last:'TRAINING',dob:'1988.03.14',gender:'F',insuranceBy:'PP',insurance:'TRAINING-251',home:'2025550151',reminders:[]},
 'cih-programme-ystar-word-source':{chart:'900251',status:'A',first:'PROGRAMME SOURCE',middle:'',last:'TRAINING',dob:'1988.03.14',gender:'F',insuranceBy:'PP',insurance:'TRAINING-251',home:'2025550151',reminders:[]},
 'cih-workspace-summary-refresh-source':{chart:'900250',status:'A',first:'SUMMARY REFRESH',middle:'',last:'TRAINING',dob:'1988.03.14',gender:'F',insuranceBy:'PP',insurance:'TRAINING-250',home:'2025550150',reminders:[]},
 'cih-source-measure-order-retention':{chart:'900240',status:'A',first:'SOURCE BEHAVIOUR',middle:'',last:'TRAINING',dob:'1988.03.14',gender:'F',insuranceBy:'PP',insurance:'TRAINING-240',home:'2025550140',reminders:[]},
 'cih-source-referral-assignment':{chart:'900240',status:'A',first:'SOURCE BEHAVIOUR',middle:'',last:'TRAINING',dob:'1988.03.14',gender:'F',insuranceBy:'PP',insurance:'TRAINING-240',home:'2025550140',reminders:[]},
 'cih-source-org-role-refresh':{chart:'900240',status:'A',first:'SOURCE BEHAVIOUR',middle:'',last:'TRAINING',dob:'1988.03.14',gender:'F',insuranceBy:'PP',insurance:'TRAINING-240',home:'2025550140',reminders:[]},
 'cih-source-mandatory-226':{chart:'900240',status:'A',first:'SOURCE BEHAVIOUR',middle:'',last:'TRAINING',dob:'1988.03.14',gender:'F',insuranceBy:'PP',insurance:'TRAINING-240',home:'2025550140',reminders:[]},
 'cih-source-mandatory-224':{chart:'900240',status:'A',first:'SOURCE BEHAVIOUR',middle:'',last:'TRAINING',dob:'1988.03.14',gender:'F',insuranceBy:'PP',insurance:'TRAINING-240',home:'2025550140',reminders:[]},
 'cih-source-joint-code-retention':{chart:'900240',status:'A',first:'SOURCE BEHAVIOUR',middle:'',last:'TRAINING',dob:'1988.03.14',gender:'F',insuranceBy:'PP',insurance:'TRAINING-240',home:'2025550140',reminders:[]},
 'cih-perinatal-np-connection':{chart:'900225',status:'A',first:'PERINATAL CONNECTION',middle:'',last:'TRAINING',dob:'1988.03.14',gender:'F',insuranceBy:'PP',insurance:'TRAINING-PERINATAL-225',home:'2025550125',reminders:[]},
 'cih-cii-ooj-source':{chart:'900225',status:'A',first:'PCP NOTIFICATION',middle:'',last:'TRAINING',dob:'1988.03.14',gender:'F',insuranceBy:'BC',insurance:'9700000225',home:'2025550125',address:'1 TRAINING WAY',city:'TRAINING CITY',reminders:[]},
 'cih-cii-pcp-notification-source':{chart:'900225',status:'A',first:'PCP NOTIFICATION',middle:'',last:'TRAINING',dob:'1988.03.14',gender:'F',insuranceBy:'BC',insurance:'9700000225',home:'2025550125',address:'1 TRAINING WAY',city:'TRAINING CITY',reminders:[]},
 'cih-cn-adm-video-source':{chart:'900223',status:'A',first:'CN ADM SOURCE',middle:'',last:'TRAINING',dob:'1988.03.14',gender:'F',reminders:[]},
 'cih-nhvc-interrai-source':{chart:'900211',status:'A',first:'INTERRAI SOURCE',middle:'',last:'TRAINING',dob:'1988.03.14',gender:'F',emailHome:'training211@example.invalid',reminders:[]},
 'cih-nhvc-displaced-source':{chart:'900212',status:'A',first:'DISPLACED SOURCE',middle:'',last:'TRAINING',dob:'1988.03.14',gender:'F',emailHome:'training212@example.invalid',reminders:[]},
 [PHASEI175_REVIEW_FIXTURE]:PHASEI175_REVIEW_PATIENT,
 'cih-phaseii-compositions':{chart:'900218',status:'A',first:'PHASE II COMPOSITION',middle:'',last:'TRAINING',dob:'1988.03.14',gender:'F',address:'1 TRAINING WAY',city:'TRAINING CITY',home:'2505550218',reminders:[]},
 'cih-phaseii-historical-source':{chart:'900217',status:'A',first:'PHASE II SOURCE',middle:'',last:'TRAINING',dob:'1988.03.14',gender:'F',reminders:[]},
 'cih-programme-witset-received-result-source':{chart:'900251',status:'A',first:'WITSET FOLLOWUP SOURCE',middle:'',last:'TRAINING',dob:'1988.03.14',gender:'F',reminders:[]},
 'cih-programme-valemount-confirmed-no-primary-source':{chart:'900251',status:'A',first:'VALEMOUNT PCP SOURCE',middle:'',last:'TRAINING',dob:'1988.03.14',gender:'F',reminders:[]},
 'cih-programme-valemount-team-connection-source':{chart:'900251',status:'A',first:'VALEMOUNT FOLLOWUP SOURCE',middle:'',last:'TRAINING',dob:'1988.03.14',gender:'F',reminders:[]},
 'cih-programme-ystar-team-connection-source':{chart:'900251',status:'A',first:'YSTAR FOLLOWUP SOURCE',middle:'',last:'TRAINING',dob:'1988.03.14',gender:'F',reminders:[]},
 'cih-ctb-misdirected-error-source':{chart:'900209',status:'A',first:'CTB FINAL SOURCE',middle:'',last:'TRAINING',dob:'1988.03.14',gender:'F',reminders:[]},
 'cih-ctb-epi-linked-initial-source':{chart:'900209',status:'A',first:'CTB FINAL SOURCE',middle:'',last:'TRAINING',dob:'1988.03.14',gender:'F',reminders:[]},
 'cih-ctb-epi-linked-onetime-source':{chart:'900209',status:'A',first:'CTB FINAL SOURCE',middle:'',last:'TRAINING',dob:'1988.03.14',gender:'F',reminders:[]},
 'cih-ctb-route-h':{chart:'900209',status:'A',first:'CTB ROUTING SOURCE',middle:'',last:'TRAINING',dob:'1988.03.14',gender:'F',reminders:[]},
 'cih-ctb-route-m':{chart:'900209',status:'A',first:'CTB ROUTING SOURCE',middle:'',last:'TRAINING',dob:'1988.03.14',gender:'F',reminders:[]},
 'cih-ctb-route-l':{chart:'900209',status:'A',first:'CTB ROUTING SOURCE',middle:'',last:'TRAINING',dob:'1988.03.14',gender:'F',reminders:[]},
 'cih-ctb-route-i':{chart:'900209',status:'A',first:'CTB ROUTING SOURCE',middle:'',last:'TRAINING',dob:'1988.03.14',gender:'F',reminders:[]},
 'cih-ctb-route-cd':{chart:'900209',status:'A',first:'CTB ROUTING SOURCE',middle:'',last:'TRAINING',dob:'1988.03.14',gender:'F',reminders:[]},
 'cih-ctb-route-working':{chart:'900209',status:'A',first:'CTB ROUTING SOURCE',middle:'',last:'TRAINING',dob:'1988.03.14',gender:'F',reminders:[]},
 'cih-mhk-scheduling-slots':{chart:'900203',status:'A',first:'PATIENT',middle:'',last:'TRAINING',dob:'1980.01.01',gender:'F',bchn:'9999990203',insurance:'9999990203',insuranceBy:'BC',emailHome:'mhk203@example.invalid',reminders:[]},
 'cih-mhk-scheduling-published':{chart:'900203',status:'A',first:'PATIENT',middle:'',last:'TRAINING',dob:'1980.01.01',gender:'F',bchn:'9999990203',insurance:'9999990203',insuranceBy:'BC',emailHome:'mhk203@example.invalid',reminders:[]},
 'cih-mhk-scheduling-reason':{chart:'900203',status:'A',first:'PATIENT',middle:'',last:'TRAINING',dob:'1980.01.01',gender:'F',bchn:'9999990203',insurance:'9999990203',insuranceBy:'BC',emailHome:'mhk203@example.invalid',reminders:[]},
 'cih-mhk-scheduling-report':{chart:'900203',status:'A',first:'PATIENT',middle:'',last:'TRAINING',dob:'1980.01.01',gender:'F',bchn:'9999990203',insurance:'9999990203',insuranceBy:'BC',emailHome:'mhk203@example.invalid',reminders:[]},
 'cih-ctb-service-source':{chart:'900209',status:'A',first:'CTB SERVICE SOURCE',middle:'',last:'TRAINING',dob:'1988.03.14',gender:'F',reminders:[]},
 'cih-cii-source':{chart:'900207',status:'A',first:'CII SOURCE',middle:'',last:'TRAINING',dob:'1988.03.14',gender:'F',reminders:[]},
 'cih-cii-final-source':{chart:'900207',status:'A',first:'CII SOURCE',middle:'',last:'TRAINING',dob:'1988.03.14',gender:'F',reminders:[]},
 'cih-cn-source':{chart:'900208',status:'A',first:'CN SOURCE',middle:'',last:'TRAINING',dob:'1988.03.14',gender:'F',reminders:[]},
 'cih-cn-final-source':{chart:'900208',status:'A',first:'CN SOURCE',middle:'',last:'TRAINING',dob:'1988.03.14',gender:'F',reminders:[]},
 'cih-ctb-source':{chart:'900209',status:'A',first:'CTB SOURCE',middle:'',last:'TRAINING',dob:'1988.03.14',gender:'F',reminders:[]},
 'cih-ctb-final-source':{chart:'900209',status:'A',first:'CTB SOURCE',middle:'',last:'TRAINING',dob:'1988.03.14',gender:'F',reminders:[]},

 'cih-quality-review-all-source':{chart:'900210',status:'A',first:'QUALITY REVIEW',middle:'',last:'TRAINING',dob:'1988.03.14',gender:'F',reminders:[]},
 'cih-mhk-source-existing':{chart:'900203',status:'A',first:'PATIENT',middle:'',last:'TRAINING',dob:'1980.01.01',gender:'F',bchn:'9999990203',insurance:'9999990203',insuranceBy:'BC',emailHome:'mhk203@example.invalid',reminders:[]},
 'cih-mhk-source-decline':{chart:'900203',status:'A',first:'PATIENT',middle:'',last:'TRAINING',dob:'1980.01.01',gender:'F',bchn:'9999990203',insurance:'9999990203',insuranceBy:'BC',emailHome:'mhk203@example.invalid',reminders:[]},
 'cih-wellness-paper-bindings':{chart:'900226',status:'A',first:'WELLNESS SOURCE',middle:'',last:'TRAINING',dob:'1988.03.14',gender:'U',reminders:[]},
 'cih-wellness-source':{chart:'900226',status:'A',first:'WELLNESS SOURCE',middle:'',last:'TRAINING',dob:'1988.03.14',gender:'U',reminders:[]},
 'cih-wellness-initial':{chart:'900226',status:'A',first:'WELLNESS SOURCE',middle:'',last:'TRAINING',dob:'1988.03.14',gender:'U',reminders:[]},
 'cih-wellness-one-time':{chart:'900226',status:'A',first:'WELLNESS SOURCE',middle:'',last:'TRAINING',dob:'1988.03.14',gender:'U',reminders:[]},
 'cih-wellness-followup':{chart:'900226',status:'A',first:'WELLNESS SOURCE',middle:'',last:'TRAINING',dob:'1988.03.14',gender:'U',reminders:[]},
 'cih-wellness-discharge':{chart:'900226',status:'A',first:'WELLNESS SOURCE',middle:'',last:'TRAINING',dob:'1988.03.14',gender:'U',reminders:[]},
 'cih-wellness-booking':{chart:'900226',status:'A',first:'WELLNESS SOURCE',middle:'',last:'TRAINING',dob:'1988.03.14',gender:'U',reminders:[]},
 'cih-sendfax-document-note':{chart:'900213',status:'A',first:'FAX SOURCE',middle:'',last:'TRAINING',dob:'1980.01.01',gender:'U',reminders:[]},
 'cih-sendfax-unable-resend':{chart:'900213',status:'A',first:'FAX SOURCE',middle:'',last:'TRAINING',dob:'1980.01.01',gender:'U',reminders:[]},
 'cih-sendfax-setup-sso':{chart:'900213',status:'A',first:'FAX SOURCE',middle:'',last:'TRAINING',dob:'1980.01.01',gender:'U',reminders:[]},
 'cih-sendfax-setup-basic':{chart:'900213',status:'A',first:'FAX SOURCE',middle:'',last:'TRAINING',dob:'1980.01.01',gender:'U',reminders:[]},
 'cih-sendfax-compose':{chart:'900213',status:'A',first:'FAX SOURCE',middle:'',last:'TRAINING',dob:'1980.01.01',gender:'U',reminders:[]},
 'cih-sendfax-personal':{chart:'900213',status:'A',first:'FAX SOURCE',middle:'',last:'TRAINING',dob:'1980.01.01',gender:'U',reminders:[]},
 'cih-sendfax-coordinator':{chart:'900213',status:'A',first:'FAX SOURCE',middle:'',last:'TRAINING',dob:'1980.01.01',gender:'U',reminders:[]},
 'cih-sendfax-nhvc':{chart:'900213',status:'A',first:'FAX SOURCE',middle:'',last:'TRAINING',dob:'1980.01.01',gender:'U',reminders:[]},
 'cih-sendfax-verify':{chart:'900213',status:'A',first:'FAX SOURCE',middle:'',last:'TRAINING',dob:'1980.01.01',gender:'U',reminders:[]},
 [MHK_FINITE_FIXTURES.correct]:{...MHK_FINITE_PATIENT,reminders:[]},
 [MHK_FINITE_FIXTURES.retain]:{...MHK_FINITE_PATIENT,emailHome:'mhk203@example.invalid',reminders:[]},
 'cih-mhk-source-invite':{chart:'900203',status:'A',first:'PATIENT',middle:'',last:'TRAINING',dob:'1980.01.01',gender:'F',bchn:'9999990203',insurance:'9999990203',insuranceBy:'BC',emailHome:'mhk203@example.invalid',reminders:[]},
 'cih-mhk-source-registered':{chart:'900203',status:'A',first:'PATIENT',middle:'',last:'TRAINING',dob:'1980.01.01',gender:'F',bchn:'9999990203',insurance:'9999990203',insuranceBy:'BC',emailHome:'mhk203@example.invalid',reminders:[]},
 'cih-mhk-source-portal':{chart:'900203',status:'A',first:'PATIENT',middle:'',last:'TRAINING',dob:'1980.01.01',gender:'F',bchn:'9999990203',insurance:'9999990203',insuranceBy:'BC',emailHome:'mhk203@example.invalid',reminders:[]},
 'cih-mhk-source-appointments':{chart:'900203',status:'A',first:'PATIENT',middle:'',last:'TRAINING',dob:'1980.01.01',gender:'F',bchn:'9999990203',insurance:'9999990203',insuranceBy:'BC',emailHome:'mhk203@example.invalid',reminders:[]},
 'cih-mhk-source-labs':{chart:'900203',status:'A',first:'PATIENT',middle:'',last:'TRAINING',dob:'1980.01.01',gender:'F',bchn:'9999990203',insurance:'9999990203',insuranceBy:'BC',emailHome:'mhk203@example.invalid',reminders:[]},
 'cih-mhk-source-access':{chart:'900203',status:'A',first:'PATIENT',middle:'',last:'TRAINING',dob:'1980.01.01',gender:'F',bchn:'9999990203',insurance:'9999990203',insuranceBy:'BC',emailHome:'mhk203@example.invalid',reminders:[]},

 'cih-seasonal-mar-2014-source':{chart:'900204',status:'A',first:'SEASONAL SOURCE',middle:'',last:'TRAINING',dob:'2022.03.14',gender:'F',reminders:[]},
 'cih-phone-alert-source':{chart:'900202',status:'A',first:'PHONE ALERT SOURCE',middle:'',last:'TRAINING',dob:'1988.03.14',gender:'F',reminders:[]},
 ...Object.fromEntries(Object.entries(CIH_PROGRAMME_FIXTURES).map(([id,p])=>[id,{chart:p.chart,status:'A',first:p.kind.toUpperCase(),middle:'',last:'TRAINING',dob:p.scenario==='not-of-age'?'2018.03.14':p.kind.startsWith('icy')?'2010.03.14':'1988.03.14',gender:'F',reminders:[]}])),
 'cih-covid-procedure-allow-default':{chart:'900186',status:'A',first:'VACCINATION',middle:'',last:'TRAINING',dob:'1988.03.14',gender:'F',reminders:[]},
 'cih-covid-procedure-allow-new':{chart:'900186',status:'A',first:'VACCINATION',middle:'',last:'TRAINING',dob:'1988.03.14',gender:'F',reminders:[]},
 'cih-covid-procedure-refusal':{chart:'900186',status:'A',first:'VACCINATION',middle:'',last:'TRAINING',dob:'1988.03.14',gender:'F',reminders:[]},
 'cih-covid-procedure-decline':{chart:'900186',status:'A',first:'VACCINATION',middle:'',last:'TRAINING',dob:'1988.03.14',gender:'F',reminders:[]},
 'cih-covid-procedure-end-decline':{chart:'900186',status:'A',first:'VACCINATION',middle:'',last:'TRAINING',dob:'1988.03.14',gender:'F',reminders:[]},
 'cih-covid-procedure-home-visit':{chart:'900186',status:'A',first:'VACCINATION',middle:'',last:'TRAINING',dob:'1988.03.14',gender:'F',reminders:[]},
 'cih-covid-procedure-no-email':{chart:'900186',status:'A',first:'VACCINATION',middle:'',last:'TRAINING',dob:'1988.03.14',gender:'F',reminders:[]},
 'cih-covid-procedure-confirmation':{chart:'900186',status:'A',first:'VACCINATION',middle:'',last:'TRAINING',dob:'1988.03.14',gender:'F',reminders:[]},
 'cih-covid-procedure-desktop':{chart:'900186',status:'A',first:'VACCINATION',middle:'',last:'TRAINING',dob:'1988.03.14',gender:'F',reminders:[]},
 'cih-covid-procedure-reference-call-centre':{chart:'900186',status:'A',first:'VACCINATION',middle:'',last:'TRAINING',dob:'1988.03.14',gender:'F',reminders:[]},
 'cih-covid-procedure-reference-community':{chart:'900187',status:'A',first:'VACCINATION',middle:'',last:'TRAINING',dob:'1988.03.14',gender:'F',reminders:[]},
 'cih-inactivation-deceased':{chart:'900196',status:'A',first:'INACTIVATION SOURCE',middle:'',last:'TRAINING',dob:'1988.03.14',gender:'F',reminders:[]},
 'cih-inactivation-adopted':{chart:'900196',status:'A',first:'INACTIVATION SOURCE',middle:'',last:'TRAINING',dob:'1988.03.14',gender:'F',reminders:[]},

 'cih-clerical-phase-two':{chart:'900194',status:'A',first:'CLERICAL PHASE II',middle:'',last:'TRAINING',dob:'1988.03.14',gender:'F',reminders:[]},
 'cih-nhvc-results-complete':{chart:'900195',status:'A',first:'NHVC RESULTS SOURCE',middle:'',last:'TRAINING',dob:'1988.03.14',gender:'F',reminders:[]},
 'cih-nhvc-results-partial':{chart:'900195',status:'A',first:'NHVC RESULTS SOURCE',middle:'',last:'TRAINING',dob:'1988.03.14',gender:'F',reminders:[]},
 'cih-nhvc-results-error':{chart:'900195',status:'A',first:'NHVC RESULTS SOURCE',middle:'',last:'TRAINING',dob:'1988.03.14',gender:'F',reminders:[]},
 'cih-nhvc-results-refer':{chart:'900195',status:'A',first:'NHVC RESULTS SOURCE',middle:'',last:'TRAINING',dob:'1988.03.14',gender:'F',reminders:[]},
 'cih-nhvc-results-inprocess':{chart:'900195',status:'A',first:'NHVC RESULTS SOURCE',middle:'',last:'TRAINING',dob:'1988.03.14',gender:'F',reminders:[]},

 'cih-nhvc-bpmh-complement-scheduler':{chart:'900197',status:'A',first:'NHVC BPMH',middle:'',last:'TRAINING',dob:'1988.03.14',gender:'F',reminders:[]},
 'cih-nhvc-bpmh-complement-assigned':{chart:'900197',status:'A',first:'NHVC BPMH',middle:'',last:'TRAINING',dob:'1988.03.14',gender:'F',reminders:[]},
 'cih-nhvc-bpmh-complement-other':{chart:'900197',status:'A',first:'NHVC BPMH',middle:'',last:'TRAINING',dob:'1988.03.14',gender:'F',reminders:[]},
 'cih-nhvc-bpmh-complement-self':{chart:'900197',status:'A',first:'NHVC BPMH',middle:'',last:'TRAINING',dob:'1988.03.14',gender:'F',reminders:[]},
 'cih-nhvc-bpmh-complement-contact72':{chart:'900197',status:'A',first:'NHVC BPMH',middle:'',last:'TRAINING',dob:'1988.03.14',gender:'F',reminders:[]},
 'cih-nhvc-bpmh-source':{chart:'900197',status:'A',first:'NHVC BPMH',middle:'',last:'TRAINING',dob:'1988.03.14',gender:'F',reminders:[]},
 'cih-inactivation-verified':{chart:'900196',status:'A',first:'INACTIVATION SOURCE',middle:'',last:'TRAINING',dob:'1988.03.14',gender:'F',reminders:[]},
 'cih-inactivation-moved':{chart:'900196',status:'A',first:'INACTIVATION SOURCE',middle:'',last:'TRAINING',dob:'1988.03.14',gender:'F',reminders:[]},
 'cih-inactivation-unknown':{chart:'900196',status:'A',first:'INACTIVATION SOURCE',middle:'',last:'TRAINING',dob:'1988.03.14',gender:'F',reminders:[]},
 'cih-inactivation-restore':{chart:'900196',status:'A',first:'INACTIVATION SOURCE',middle:'',last:'TRAINING',dob:'1988.03.14',gender:'F',reminders:[]},
 'cih-inactivation-other':{chart:'900196',status:'A',first:'INACTIVATION SOURCE',middle:'',last:'TRAINING',dob:'1988.03.14',gender:'F',reminders:[]},
 'cih-inactivation-future':{chart:'900196',status:'A',first:'INACTIVATION SOURCE',middle:'',last:'TRAINING',dob:'1988.03.14',gender:'F',reminders:[]},
 'cih-inactivation-reserve':{chart:'900196',status:'A',first:'INACTIVATION SOURCE',middle:'',last:'TRAINING',dob:'1988.03.14',gender:'F',reminders:[]},
 'cih-inactivation-uncertain':{chart:'900196',status:'A',first:'INACTIVATION SOURCE',middle:'',last:'TRAINING',dob:'1988.03.14',gender:'F',reminders:[]},

 'cih-nhvc-guide-assigned':{chart:'900192',status:'A',first:'NHVC GUIDE',middle:'',last:'TRAINING',dob:'1988.03.14',gender:'F',reminders:[]},
 'cih-nhvc-guide-direct':{chart:'900192',status:'A',first:'NHVC GUIDE',middle:'',last:'TRAINING',dob:'1988.03.14',gender:'F',reminders:[]},
 'cih-nhvc-guide-direct-inprocess':{chart:'900192',status:'A',first:'NHVC GUIDE',middle:'',last:'TRAINING',dob:'1988.03.14',gender:'F',reminders:[]},
 'cih-nhvc-guide-other':{chart:'900192',status:'A',first:'NHVC GUIDE',middle:'',last:'TRAINING',dob:'1988.03.14',gender:'F',reminders:[]},
 'cih-nhvc-guide-information':{chart:'900192',status:'A',first:'NHVC GUIDE',middle:'',last:'TRAINING',dob:'1988.03.14',gender:'F',reminders:[]},
 'cih-nhvc-guide-clinical':{chart:'900192',status:'A',first:'NHVC GUIDE',middle:'',last:'TRAINING',dob:'1988.03.14',gender:'F',reminders:[]},
 'cih-perinatal-draft-prenatal':{chart:'900185',status:'A',first:'PRENATAL DRAFT',middle:'',last:'TRAINING',dob:'1994.03.14',gender:'F',reminders:[]},
 'cih-perinatal-draft-postpartum':{chart:'900205',status:'A',first:'POSTPARTUM DRAFT',middle:'',last:'TRAINING',dob:'1988.03.14',gender:'F',reminders:[]},
 'cih-perinatal-draft-newborn':{chart:'900206',status:'A',first:'NEWBORN DRAFT',middle:'',last:'TRAINING',dob:'2026.09.17',gender:'U',reminders:[]},
 'cih-prenatal-vc-source':{chart:'900185',status:'A',first:'PRENATAL VC',middle:'',last:'TRAINING',dob:'1994.03.14',gender:'F',reminders:[]},
 'cih-ipt-notification-source':{chart:'900193',status:'A',first:'IPT NOTIFICATION',middle:'',last:'TRAINING',dob:'1980.01.01',gender:'U',bchn:'9999990193',insurance:'9999990193',insuranceBy:'BC',reminders:[]},
 'cih-powerchart-careplan-source':{chart:'900190',status:'A',first:'CAREPLAN SOURCE',middle:'',last:'ZZZTEST',dob:'1980.01.01',gender:'M',bchn:'9999990190',insurance:'9999990190',insuranceBy:'BC',reminders:[]},
 'cih-covid-pediatric-booking-source':{chart:'900191',status:'A',first:'PEDIATRIC COVID BOOKING',middle:'',last:'TRAINING',dob:'2026.09.14',gender:'F',reminders:[]},
 'cih-cdx-team-source':{chart:'900189',status:'A',first:'CDX TEAM',middle:'',last:'TRAINING',dob:'1980.01.01',gender:'U',reminders:[]},
 'cih-covid-clinic-call-centre':{chart:'900186',status:'A',first:'VACCINATION',middle:'',last:'TRAINING',dob:'1988.03.14',gender:'F',reminders:[]},
 'cih-covid-clinic-community':{chart:'900187',status:'A',first:'VACCINATION',middle:'',last:'TRAINING',dob:'1988.03.14',gender:'F',reminders:[]},
 'cih-covid-him-source':{chart:'900188',status:'A',first:'WAITLIST',middle:'',last:'TRAINING',dob:'1988.03.14',gender:'F',reminders:[]},
 'cih-wdny-source':{chart:'900180',status:'A',first:'WDNY SUMMARY',middle:'',last:'TRAINING',dob:'1988.03.14',gender:'F',reminders:[]},
 ...Object.fromEntries(['cih-cheatsites265-daw-assignment','cih-cheatsites265-mcb-assignment','cih-cheatsites265-abi-assignment','cih-cheatsites265-gat-original-esp-referral','cih-cheatsites265-urgent-available','cih-cheatsites265-urgent-unavailable','cih-cheatsites265-within-community-redirect','cih-cheatsites265-outside-community-redirect','cih-cheatsites265-pg-otpt-scanned-referral','cih-cheatsites265-flk-internal-referral','cih-cheatsites265-gim-internal-referral','cih-cheatsites265-flk-clinician-referral','cih-cheatsites265-flk-external-referral','cih-cheatsites265-flk-nurse-distribute'].map(id=>[id,{chart:'900265',status:'A',first:'SITE CHEAT SHEETS SOURCE',middle:'',last:'TRAINING',dob:'1988.03.14',gender:'F',insuranceBy:'PP',insurance:'TRAINING-265',home:'2025550165',reminders:[]}])),
 'cih-programme-witset-given-incoming-and-connection-source':{chart:'900251',status:'A',first:'WITSET SOURCE',middle:'',last:'TRAINING',dob:'1988.03.14',gender:'F',insuranceBy:'PP',insurance:'TRAINING-251',home:'2025550151',reminders:[]},
 'cih-programme-hfc-md-telephone-encounter-source':{chart:'900251',status:'A',first:'HFC SOURCE',middle:'',last:'TRAINING',dob:'1988.03.14',gender:'F',insuranceBy:'PP',insurance:'TRAINING-251',home:'2025550151',reminders:[]},
 'cih-cta-epi-two-notes-source':{chart:'900181',status:'A',first:'CTA SOURCE',middle:'',last:'TRAINING',dob:'1988.03.14',gender:'F',reminders:[],emailHome:''},
 'cih-cta-neutral-pdf-source':{chart:'900181',status:'A',first:'CTA SOURCE',middle:'',last:'TRAINING',dob:'1988.03.14',gender:'F',reminders:[],emailHome:''},
 'cih-quick-neutral-pdf-source':{chart:'900182',status:'A',first:'QUICK CALL SOURCE',middle:'',last:'TRAINING',dob:'1988.03.14',gender:'F',reminders:[],emailHome:''},
 'cih-cta-archived-source':{chart:'900181',status:'A',first:'CTA SOURCE',middle:'',last:'TRAINING',dob:'1988.03.14',gender:'F',reminders:[],emailHome:''},
 'cih-quick-call-archived-source':{chart:'900182',status:'A',first:'QUICK CALL SOURCE',middle:'',last:'TRAINING',dob:'1988.03.14',gender:'F',reminders:[],emailHome:''},
 'cih-intake-admin-archived-source':{chart:'900183',status:'A',first:'INTAKE SOURCE',middle:'',last:'TRAINING',dob:'1988.03.14',gender:'F',reminders:[],emailHome:''},
 'cih-intake-empty-archived-source':{chart:'900184',status:'A',first:'INTAKE EMPTY SOURCE',middle:'',last:'TRAINING',dob:'1988.03.14',gender:'F',reminders:[],emailHome:''},
 'cih-rcd-him-source':HIM_PATIENTS[0]!,
 'cih-rcd-him-excluded-source':HIM_PATIENTS[1]!,
 'cih-archived-prenatal-child':{chart:'900172',status:'A',first:'LINKED PRENATAL CHILD',middle:'',last:'TRAINING',dob:'2026.07.18',gender:'F',reminders:[]},
 'cih-webforms-source':{chart:'900162',status:'A',first:'WEBFORMS SOURCE',middle:'',last:'TRAINING',dob:'1988.03.14',gender:'F',reminders:[]},
 'cih-antenatal-source':{chart:'900161',status:'A',first:'ANTENATAL SOURCE',middle:'',last:'TRAINING',dob:'1994.03.14',gender:'F',reminders:[]},
 'cih-antenatal-july2022-captured-raster':{chart:'900320',status:'A',first:'ANTENATAL RASTER',middle:'',last:'TRAINING',dob:'1994.03.14',gender:'F',reminders:[]},
 'cih-baby-current-v2-incomplete-draft':{chart:'900321',status:'A',first:'BABY CURRENT V2',middle:'',last:'TRAINING',dob:'2026.09.17',gender:'F',reminders:[]},
 'cih-maternal-current-v2-incomplete-draft':{chart:'900322',status:'A',first:'MATERNAL CURRENT V2',middle:'',last:'TRAINING',dob:'1994.03.14',gender:'F',reminders:[]},
 'cih-antenatal-raster-peer':{chart:'900323',status:'A',first:'RASTER PEER',middle:'',last:'TRAINING',dob:'1990.03.14',gender:'F',reminders:[]},
 'cih-archived-prenatal-source':{chart:'900160',status:'A',first:'PRENATAL SOURCE',middle:'',last:'TRAINING',dob:'1994.03.14',gender:'F',reminders:[]},
  'cih-census-scan-source':{chart:'900159',status:'A',first:'POCT ATTACHMENT',middle:'',last:'TRAINING',dob:'1988.03.14',gender:'F',reminders:[]},
  'cih-rcd-contact-source':{chart:'900175',status:'A',first:'RCD CONTACT CASE',middle:'',last:'TRAINING',dob:'1988.03.14',gender:'F',reminders:[]},
  'cih-rcd-retain-source':{chart:'900175',status:'A',first:'RCD RETAIN CASE',middle:'',last:'TRAINING',dob:'1988.03.14',gender:'F',reminders:[]},
  'cih-rcd-no-lab-source':{chart:'900175',status:'A',first:'RCD NO LAB CASE',middle:'',last:'TRAINING',dob:'1988.03.14',gender:'F',reminders:[]},
  'cih-rcd-coordinator':{chart:'900175',status:'A',first:'RCD COORDINATOR CASE',middle:'',last:'TRAINING',dob:'1988.03.14',gender:'F',reminders:[]},
  'cih-rcd-assistant':{chart:'900176',status:'A',first:'RCD ASSISTANT CASE',middle:'',last:'TRAINING',dob:'1988.03.14',gender:'F',reminders:[]},
  'cih-rcd-assistant-old-hepc':{chart:'900176',status:'A',first:'RCD OLD CASE',middle:'',last:'TRAINING',dob:'1988.03.14',gender:'F',reminders:[]},
  'cih-tb-contact-tracing-source':{chart:'900173',status:'A',first:'TB CONTACT SOURCE',middle:'',last:'TRAINING',dob:'1988.03.14',gender:'F',reminders:[]},
  'cih-tb-medication-source':{chart:'900173',status:'A',first:'TB MEDICATION',middle:'',last:'TRAINING',dob:'1988.03.14',gender:'F',reminders:[]},
  'cih-oat-medication-source':{chart:'900174',status:'A',first:'OAT MEDICATION',middle:'',last:'TRAINING',dob:'1988.03.14',gender:'F',reminders:[]},
  'cih-mhsu-narrative-source': {chart:'900163',status:'A',first:'MHSU SOURCE',middle:'',last:'TRAINING',dob:'1988.03.14',gender:'F',reminders:[],emailHome:''},
  'cih-communication-source': {chart:'900164',status:'A',first:'COMMUNICATION SOURCE',middle:'',last:'TRAINING',dob:'1988.03.14',gender:'F',reminders:[],emailHome:''},
  'cih-care-tag-source': {chart:'900165',status:'A',first:'CARE TAG SOURCE',middle:'',last:'TRAINING',dob:'1988.03.14',gender:'F',reminders:[],emailHome:''},
  'cih-transport-source': {chart:'900166',status:'A',first:'TRANSPORT SOURCE',middle:'',last:'TRAINING',dob:'1988.03.14',gender:'F',reminders:[],emailHome:'',pharmacy:{name:'TRAINING PHARMACY',address:'100 Training Way',phone:'202-555-0101',fax:'202-555-0100'}},
  'cih-core-mhsu':{chart:'900154',status:'A',first:'CORE DATA NEW',middle:'',last:'TRAINING',dob:'2000.01.01',gender:'U',reminders:[]},
  [HCC_LOCAL_SUBMIT_FIXTURE]:{chart:HCC_LOCAL_SUBMIT_CHART,status:'A',first:'CORE DATA HCC',middle:'',last:'TRAINING',dob:'1940.01.01',gender:'U',reminders:[]},
  'cih-core-hcc':{chart:'900155',status:'A',first:'CORE DATA HCC',middle:'',last:'TRAINING',dob:'1940.01.01',gender:'U',reminders:[]},
  'cih-cpp-source':{chart:'900153',status:'A',first:'PRESCRIPTION',middle:'',last:'TRAINING',dob:'1986.03.14',gender:'F',reminders:[]},
  'cih-template-media-source':{chart:'900152',status:'A',first:'TEMPLATE DESIGN',middle:'',last:'TRAINING',dob:'1988.03.14',gender:'F',reminders:[]},
  'cih-levelset-empty-services':{chart:'900150',status:'A',first:'ANALYTICS',middle:'',last:'TRAINING',dob:'1988.03.14',gender:'F',reminders:[]},
  'cih-levelset-source':{chart:'900150',status:'A',first:'ANALYTICS',middle:'',last:'TRAINING',dob:'1988.03.14',gender:'F',reminders:[]},
  'cih-aai-2014-reserve':{chart:'900116',status:'A',first:'SELF IDENTIFICATION',middle:'',last:'TRAINING',dob:'1988.03.14',gender:'F',reminders:[]},
  'cih-aai-2014-under19':{chart:'900103',status:'A',first:'CHILD',middle:'',last:'TRAINING',dob:'2026.03.14',gender:'F',reminders:[]},
  'cih-aai-2014-source':{chart:'900116',status:'A',first:'SELF IDENTIFICATION',middle:'',last:'TRAINING',dob:'1988.03.14',gender:'F',reminders:[]},
  'cih-census-death-source':{chart:'900157',status:'A',first:'DECEASED CLIENT',middle:'',last:'TRAINING',dob:'1988.03.14',gender:'F',reminders:[]},
  'cih-census-status-error-source':{chart:'900157',status:'DE',first:'STATUS ERROR',middle:'',last:'TRAINING',dob:'1988.03.14',gender:'F',reminders:[],statusHistory:[{code:'A',effective:'2026.08.01',note:'Provided prior active status'},{code:'DE',effective:'2026.09.17',note:'Fictional erroneous status entry'}]},
  'cih-census-student-source':{chart:'900158',status:'A',first:'STUDENT AUTHENTICATION',middle:'',last:'TRAINING',dob:'1988.03.14',gender:'F',reminders:[]},
  'cih-census-contact-source':{chart:'900158',status:'A',first:'CONTACT ATTEMPT',middle:'',last:'TRAINING',dob:'1988.03.14',gender:'F',reminders:[]},
  'cih-census-access-source':{chart:'900159',status:'A',first:'ACCESS REASON',middle:'',last:'TRAINING',dob:'1988.03.14',gender:'F',reminders:[]},
  'cih-professional-transfer-source':{chart:'900151',status:'A',first:'PROFESSIONAL TRANSFER',middle:'',last:'TRAINING',dob:'1988.03.14',gender:'F',reminders:[]},
  'cih-historical-documentation':{chart:'900149',status:'A',first:'HISTORICAL DOCUMENTATION',middle:'',last:'TRAINING',dob:'1988.03.14',gender:'F',reminders:[]},
  'cih-historical-dep1-mother':{chart:'900117',status:'A',first:'HISTORICAL MOTHER RECALL',middle:'',last:'TRAINING',dob:'1995.09.18',gender:'F',reminders:[]},
  'cih-historical-dep1-child':{chart:'900108',status:'A',first:'HISTORICAL CHILD RECALL',middle:'',last:'TRAINING',dob:'2025.09.18',gender:'F',reminders:[]},
  'cih-rnc-orderer-source': {chart:'900167',status:'A',first:'RN(C) ORDERER',middle:'',last:'TRAINING',dob:'1988.03.14',gender:'F',reminders:[]},
  'cih-rnc-receiver-source': {chart:'900168',status:'A',first:'RN(C) RECEIVER',middle:'',last:'TRAINING',dob:'1988.03.14',gender:'F',reminders:[]},
  'cih-sti-index-source': {chart:'900169',status:'A',first:'STI INDEX',middle:'',last:'TRAINING',dob:'1988.03.14',gender:'F',reminders:[]},
  'cih-sti-contact-source': {chart:'900170',status:'A',first:'STI CONTACT',middle:'',last:'TRAINING',dob:'1988.03.14',gender:'F',reminders:[]},
  'cih-covid-swab-source': {chart:'900171',status:'A',first:'COVID SWAB',middle:'',last:'TRAINING',dob:'1988.03.14',gender:'F',reminders:[]},
  'cih-covid-swab-oct14-70476114-source': {chart:'900171',status:'A',first:'COVID SWAB',middle:'',last:'TRAINING',dob:'1988.03.14',gender:'F',reminders:[]},
  'cih-determinants-source': {chart:'900156',status:'A',first:'DETERMINANTS SOURCE',middle:'',last:'TRAINING',dob:'1988.03.14',gender:'F',reminders:[]},
  'cih-organization-2014-source': {chart:'900148',status:'A',first:'ORGANIZATION SOURCE',middle:'',last:'TRAINING',dob:'1988.03.14',gender:'F',reminders:[]},
  'cih-historical-immunization': { chart:'900147',status:'A',first:'HISTORICAL IMMUNIZATION',middle:'',last:'TRAINING',dob:'1988.03.14',gender:'F',reminders:[] },
  'cih-aefi-historical-recommendation-risk': { chart:'900123',status:'A',first:'HISTORICAL AEFI RISK',middle:'',last:'TRAINING',dob:'1988.03.14',gender:'F',reminders:[] },
  'cih-aefi-historical-recommendation-precaution': { chart:'900123',status:'A',first:'HISTORICAL AEFI PRECAUTION',middle:'',last:'TRAINING',dob:'1988.03.14',gender:'F',reminders:[] },
  'cih-aefi-historical-source': { chart:'900123',status:'A',first:'HISTORICAL AEFI',middle:'',last:'TRAINING',dob:'1988.03.14',gender:'F',reminders:[] },
  'cih-aefi-historical-reviewer': { chart:'900123',status:'A',first:'HISTORICAL AEFI REVIEWER',middle:'',last:'TRAINING',dob:'1988.03.14',gender:'F',reminders:[] },
  'cih-historical-admin': { chart:'900146',status:'A',first:'HISTORICAL ADMIN',middle:'',last:'TRAINING',dob:'1988.03.14',gender:'F',home:'555-0106',reminders:[] },
  'cih-narrative-2014-source': { chart: '900143', status: 'A', first: 'NARRATIVE SOURCE', middle: '', last: 'TRAINING', dob: '1988.03.14', gender: 'F', reminders: [] },
  'cih-narrative-2014-own-seven': { chart: '900143', status: 'A', first: 'NARRATIVE SOURCE', middle: '', last: 'TRAINING', dob: '1988.03.14', gender: 'F', reminders: [] },
  'cih-narrative-2014-own-eight': { chart: '900143', status: 'A', first: 'NARRATIVE SOURCE', middle: '', last: 'TRAINING', dob: '1988.03.14', gender: 'F', reminders: [] },
  'cih-narrative-2014-other-author': { chart: '900143', status: 'A', first: 'NARRATIVE SOURCE', middle: '', last: 'TRAINING', dob: '1988.03.14', gender: 'F', reminders: [] },
  'cih-multi-report-source': { chart: '900145', status: 'A', first: 'MULTI REPORT', middle: '', last: 'TRAINING', dob: '1988.03.14', gender: 'F', reminders: [] },
  'cih-preference-standard-source': { chart: '900140', status: 'A', first: 'PREFERENCE STANDARD', middle: '', last: 'TRAINING', dob: '1988.03.14', gender: 'F', reminders: [] },
  'cih-measures-source': { chart: '900138', status: 'A', first: 'MEASURES', middle: '', last: 'TRAINING', dob: '1988.03.14', gender: 'F', reminders: [] },
  'cih-office23035-source': { chart: '900138', status: 'A', first: 'MEASURES', middle: '', last: 'TRAINING', dob: '1988.03.14', gender: 'F', reminders: [] },
  'cih-medication-document-source': { chart: '900139', status: 'A', first: 'BPMH AND INJECTION', middle: '', last: 'TRAINING', dob: '1988.03.14', gender: 'F', reminders: [] },
  'cih-preference-document-source': { chart: '900140', status: 'A', first: 'PREFERENCE DOCUMENT', middle: '', last: 'TRAINING', dob: '1988.03.14', gender: 'F', reminders: [] },
  'cih-quick-entry-source': { chart: '900141', status: 'A', first: 'QUICK ENTRY', middle: '', last: 'TRAINING', dob: '1988.03.14', gender: 'F', reminders: [] },
  'cih-inbox-source': { chart: '900142', status: 'A', first: 'INBOX', middle: '', last: 'TRAINING', dob: '1988.03.14', gender: 'F', reminders: [] },

  'cih-risk-legacy-male': { chart: '900137', status: 'A', first: 'HISTORICAL MALE RISK', middle: '', last: 'TRAINING', dob: '1988.03.14', gender: 'M', reminders: [] },
  'cih-mail-merge-source': { chart: '900135', status: 'A', first: 'LETTER ONE', middle: '', last: 'TRAINING', dob: '1988.03.14', gender: 'F', reminders: [] },
  'cih-reminder-source': { chart: '900134', status: 'A', first: 'REMINDER', middle: '', last: 'TRAINING', dob: '1988.03.14', gender: 'F', reminders: [] },
  'cih-partial-vaccine-source': { chart: '900133', status: 'A', first: 'PARTIAL VACCINE', middle: '', last: 'TRAINING', dob: '2026.03.14', gender: 'F', reminders: [] },
  'cih-tst-contact-source': { chart: '900132', status: 'A', first: 'TB CONTACT', middle: '', last: 'TRAINING', dob: '1988.03.14', gender: 'F', reminders: [] },
  'cih-mhsu-historical-2017':{chart:'900215',status:'A',first:'MHSU 2017 SOURCE',middle:'',last:'TRAINING',dob:'1988.03.14',gender:'F',reminders:[]},
  'cih-tb-full-followup-source':{chart:'900214',status:'A',first:'TB FULL FORM',middle:'',last:'TRAINING',dob:'1988.03.14',gender:'F',reminders:[]},
  'cih-tb-requisition-source': { chart: '900132', status: 'A', first: 'TB CONTACT', middle: '', last: 'TRAINING', dob: '1988.03.14', gender: 'F', reminders: [] },
  'cih-encounter-wrong-chart': { chart: '900130', status: 'A', first: 'WRONG ENCOUNTER CHART', middle: '', last: 'TRAINING', dob: '1988.03.14', gender: 'F', reminders: [] },
  'cih-encounter-wrong-visit': { chart: '900130', status: 'A', first: 'WRONG ENCOUNTER CHART', middle: '', last: 'TRAINING', dob: '1988.03.14', gender: 'F', reminders: [] },
  'cih-encounter-nonoriginal': { chart: '900130', status: 'A', first: 'WRONG ENCOUNTER CHART', middle: '', last: 'TRAINING', dob: '1988.03.14', gender: 'F', reminders: [] },
  'cih-encounter-attachment-denied': { chart: '900130', status: 'A', first: 'WRONG ENCOUNTER CHART', middle: '', last: 'TRAINING', dob: '1988.03.14', gender: 'F', reminders: [] },
  'cih-orders-workflow': { chart: '900129', status: 'A', first: 'ORDER WORKFLOW', middle: '', last: 'TRAINING', dob: '1988.03.14', gender: 'F', reminders: [] },
  'cih-risk-legacy-infant': { chart: '900128', status: 'A', first: 'HISTORICAL INFANT RISK', middle: '', last: 'TRAINING', dob: '2026.09.14', gender: 'F', reminders: [] },
  'cih-risk-legacy-adult': { chart: '900122', status: 'A', first: 'HISTORICAL RISK', middle: '', last: 'TRAINING', dob: '1988.03.14', gender: 'F', reminders: [] },
  'cih-cch-source': { chart: '900127', status: 'A', first: 'COMPLEX CARE HOUSING', middle: '', last: 'TRAINING', dob: '1988.03.14', gender: 'F', reminders: [] },
  'cih-falls-source': { chart: '900126', status: 'A', first: 'FALLS', middle: '', last: 'TRAINING', dob: '1940.01.01', gender: 'F', reminders: [] },
  'cih-mrr-source': { chart: '900125', status: 'A', first: 'MRR', middle: '', last: 'TRAINING', dob: '1988.03.14', gender: 'F', reminders: [] },
  'cih-lab-requisition-source': { chart: '900124', status: 'A', first: 'LAB REQUISITION', middle: '', last: 'TRAINING', dob: '1988.03.14', gender: 'F', reminders: [] },
  'cih-aefi-source': { chart: '900123', status: 'A', first: 'AEFI', middle: '', last: 'TRAINING', dob: '1988.03.14', gender: 'F', reminders: [] },
  'cih-risk-historical-2014': { chart: '900122', status: 'A', first: 'HISTORICAL RISK', middle: '', last: 'TRAINING', dob: '1988.03.14', gender: 'F', reminders: [] },
  'cih-quality-review': { chart: '900106', status: 'A', first: 'QUALITY', middle: '', last: 'TRAINING', dob: '1988.03.14', gender: 'F', reminders: [] },
  'cih-joint-followups': { chart: '900105', status: 'A', first: 'ADULT', middle: '', last: 'TRAINING', dob: '1988.03.14', gender: 'F', reminders: [] },
  'cih-encounter-followups': { chart: '900105', status: 'A', first: 'ADULT', middle: '', last: 'TRAINING', dob: '1988.03.14', gender: 'F', reminders: [] },
  'cih-reaction-empty': { chart: '900107', status: 'A', first: 'REACTION', middle: '', last: 'TRAINING', dob: '1988.03.14', gender: 'F', reminders: [] },
  'cih-dental-kindergarten': { chart: '900110', status: 'A', first: 'KINDERGARTEN', middle: '', last: 'TRAINING', dob: '2021.09.18', gender: 'F', reminders: [] },
  'cih-dynamic-error': { chart: '900111', status: 'A', first: 'WRONG CHART', middle: '', last: 'TRAINING', dob: '2012.03.14', gender: 'F', reminders: [] },
  'cih-rcd-followups': { chart: '900113', status: 'A', first: 'RCD', middle: '', last: 'TRAINING', dob: '1988.03.14', gender: 'F', reminders: [] },
  'cih-rcd-contact': { chart: '900114', status: 'A', first: 'CONTACT', middle: '', last: 'TRAINING', dob: '1988.03.14', gender: 'F', reminders: [] },
  'cih-rcd-retain': { chart: '900115', status: 'A', first: 'RETAIN', middle: '', last: 'TRAINING', dob: '1988.03.14', gender: 'F', reminders: [] },
  'cih-indigenous-identity': { chart: '900116', status: 'A', first: 'SELF IDENTIFICATION', middle: '', last: 'TRAINING', dob: '1988.03.14', gender: 'F', reminders: [] },
  'cih-clinical-breastfeeding-mother': { chart: '900117', status: 'A', first: 'BREASTFEEDING MOTHER', middle: '', last: 'TRAINING', dob: '1995.09.18', gender: 'F', reminders: [] },
  'cih-dental-phone-discharge': { chart: '900118', status: 'A', first: 'DENTAL PHONE', middle: '', last: 'TRAINING', dob: '2024.09.18', gender: 'F', reminders: [] },
  'cih-rcd-child': { chart: '900119', status: 'A', first: 'RCD CHILD', middle: '', last: 'TRAINING', dob: '2026.03.14', gender: 'F', reminders: [] },
  'cih-risk-current-adult': { chart: '900120', status: 'A', first: 'CURRENT RISK', middle: '', last: 'TRAINING', dob: '1988.03.14', gender: 'F', reminders: [] },
  'cih-risk-current-infant': { chart: '900121', status: 'A', first: 'CURRENT INFANT RISK', middle: '', last: 'TRAINING', dob: '2026.09.14', gender: 'F', reminders: [] },
  'cih-dental-case': { chart: '900108', status: 'A', first: 'DENTAL', middle: '', last: 'TRAINING', dob: '2025.09.18', gender: 'F', reminders: [] },
  'cih-quality-review-measure': { chart: '900109', status: 'A', first: 'QUALITY MEASURE', middle: '', last: 'TRAINING', dob: '1988.03.14', gender: 'F', reminders: [] },
  'cih-clinical-infant': { chart: '900101', status: 'A', first: 'INFANT', middle: '', last: 'TRAINING', dob: '2026.09.14', gender: 'F', reminders: [] },
  'cih-clinical-maternal': { chart: '900102', status: 'A', first: 'MATERNAL', middle: '', last: 'TRAINING', dob: '1994.03.14', gender: 'F', reminders: [] },
  'cih-clinical-child': { chart: '900103', status: 'A', first: 'CHILD', middle: '', last: 'TRAINING', dob: '2026.03.14', gender: 'F', reminders: [] },
  'cih-clinical-minor': { chart: '900104', status: 'A', first: 'MINOR', middle: '', last: 'TRAINING', dob: '2012.03.14', gender: 'F', reminders: [] },
}

/** Supplied second chart for the retained wrong-chart documentation exercise. */
export const CIH_CLINICAL_ADDITIONAL_PATIENTS: Record<string, Patient[]> = {
 ...Object.fromEntries(CARE52_FIXTURES.map(id=>[id,[CIH_CLINICAL_PATIENTS['care52-foreign']!]])),
 [ICY_OPS_FIXTURE]:[CIH_CLINICAL_PATIENTS[ICY_OPS_FIXTURE+'-peer']!],
 'cih-clerical-phase-two':CLERICAL_RECALL_PATIENTS,
 'cih-rcd-him-source':[HIM_PATIENTS[1]!],
 'cih-rcd-him-excluded-source':[HIM_PATIENTS[0]!],
  'cih-reminder-source': [{ chart: '900144', status: 'A', first: 'REMINDER CONTACT', middle: '', last: 'TRAINING', dob: '1988.03.14', gender: 'F', reminders: [] }],
  'cih-encounter-wrong-chart': [{ chart: '900131', status: 'A', first: 'CORRECT ENCOUNTER CHART', middle: '', last: 'TRAINING', dob: '1988.03.14', gender: 'F', reminders: [] }],
  'cih-encounter-nonoriginal': [{ chart: '900131', status: 'A', first: 'CORRECT ENCOUNTER CHART', middle: '', last: 'TRAINING', dob: '1988.03.14', gender: 'F', reminders: [] }],
  'cih-encounter-attachment-denied': [{ chart: '900131', status: 'A', first: 'CORRECT ENCOUNTER CHART', middle: '', last: 'TRAINING', dob: '1988.03.14', gender: 'F', reminders: [] }],
  'cih-mail-merge-source': [{ chart: '900136', status: 'A', first: 'LETTER TWO', middle: '', last: 'TRAINING', dob: '1988.03.14', gender: 'F', reminders: [] }],
  'cih-dynamic-error': [{ chart: '900112', status: 'A', first: 'CORRECT CHART', middle: '', last: 'TRAINING', dob: '2012.03.14', gender: 'F', reminders: [] }],
}

/** The source-specific perinatal exercises use the existing supplied fictional age groups. */
CIH_CLINICAL_PATIENTS['cih-perinatal-prenatal'] = CIH_CLINICAL_PATIENTS['cih-clinical-maternal']!
CIH_CLINICAL_PATIENTS['cih-perinatal-postpartum'] = CIH_CLINICAL_PATIENTS['cih-clinical-maternal']!
CIH_CLINICAL_PATIENTS['cih-perinatal-newborn'] = CIH_CLINICAL_PATIENTS['cih-clinical-infant']!
CIH_CLINICAL_PATIENTS['cih-perinatal-child'] = CIH_CLINICAL_PATIENTS['cih-clinical-child']!

/** Distinct historical source aliases preserve the existing fictional chart facts. */
CIH_CLINICAL_PATIENTS['cih-bbe-2014-source']=CIH_CLINICAL_PATIENTS['cih-clinical-infant']!
CIH_CLINICAL_PATIENTS['cih-bbe-2014-other']=CIH_CLINICAL_PATIENTS['cih-clinical-infant']!
CIH_CLINICAL_PATIENTS['cih-mbe-2014-source']=CIH_CLINICAL_PATIENTS['cih-clinical-maternal']!
CIH_CLINICAL_PATIENTS['cih-mbe-2014-other']=CIH_CLINICAL_PATIENTS['cih-clinical-maternal']!
CIH_CLINICAL_PATIENTS['cih-reaction-2020-source']=CIH_CLINICAL_PATIENTS['cih-reaction-empty']!
CIH_CLINICAL_PATIENTS['cih-virtual-2020-source']=CIH_CLINICAL_PATIENTS['cih-reaction-empty']!

CIH_CLINICAL_ADDITIONAL_PATIENTS['cih-archived-prenatal-source']=[CIH_CLINICAL_PATIENTS['cih-archived-prenatal-child']!]

CIH_CLINICAL_ADDITIONAL_PATIENTS['cih-archived-prenatal-child']=[CIH_CLINICAL_PATIENTS['cih-archived-prenatal-source']!]

CIH_CLINICAL_PATIENTS['cih-cpp-configuration']={chart:'900179',status:'A',first:'CPP ACCESS',middle:'',last:'TRAINING',dob:'1986.03.14',gender:'F',reminders:[]}

CIH_CLINICAL_ADDITIONAL_PATIENTS['cih-phaseii-compositions']=[{chart:'9002182',status:'A',first:'GROUP TWO',middle:'',last:'TRAINING',dob:'1988.03.14',gender:'F',reminders:[]},{chart:'9002183',status:'A',first:'GROUP THREE',middle:'',last:'TRAINING',dob:'1988.03.14',gender:'F',reminders:[]}]

/** Source2014 outcome compositions retain the original supplied identities under separate clean aliases. */
CIH_CLINICAL_PATIENTS['cih-birth2014-maternal']=CIH_CLINICAL_PATIENTS['cih-clinical-maternal']!
CIH_CLINICAL_PATIENTS['cih-birth2014-infant']=CIH_CLINICAL_PATIENTS['cih-clinical-infant']!
CIH_CLINICAL_ADDITIONAL_PATIENTS['cih-birth2014-maternal']=[CIH_CLINICAL_PATIENTS['cih-clinical-infant']!]
CIH_CLINICAL_ADDITIONAL_PATIENTS['cih-birth2014-infant']=[CIH_CLINICAL_PATIENTS['cih-clinical-maternal']!]

CIH_CLINICAL_PATIENTS['cih-aefi-historical-details-source']=CIH_CLINICAL_PATIENTS['cih-aefi-historical-source']!
CIH_CLINICAL_PATIENTS['cih-aefi-historical-details-infant']=CIH_CLINICAL_PATIENTS['cih-clinical-infant']!

CIH_CLINICAL_PATIENTS['cih-renewal-2016-source']=CIH_CLINICAL_PATIENTS['cih-oat-medication-source']!

CIH_CLINICAL_PATIENTS['cih-aefi-historical-analyst-source']=CIH_CLINICAL_PATIENTS['cih-aefi-historical-source']!

for(const id of Object.keys(TB_COMPLEMENT_FIXTURES))CIH_CLINICAL_PATIENTS[id]={...CIH_CLINICAL_PATIENTS['cih-tb-recommendation-recommendations']!,address:'1 TRAINING WAY',home:'2505550114',bchn:'9700000214',insurance:'9700000214',insuranceBy:'BC'}

CIH_CLINICAL_PATIENTS['cih-aefi-historical-manager-source']=CIH_CLINICAL_PATIENTS['cih-aefi-historical-source']!

Object.assign(CIH_CLINICAL_PATIENTS,Object.fromEntries(Object.keys(HISTORICAL_MAR_COMPLEMENT_FIXTURES).map(id=>[id,{...CIH_CLINICAL_PATIENTS['cih-historical-immunization'],reminders:[]}])));

for(const [id,profile] of Object.entries(HISTORICAL_RECALL_FIXTURES))CIH_CLINICAL_PATIENTS[id]={...CIH_CLINICAL_PATIENTS[profile.base]!,reminders:[]};

CIH_CLINICAL_PATIENTS['cih-birth2014-aai-family']=CIH_CLINICAL_PATIENTS['cih-clinical-maternal']!
CIH_CLINICAL_ADDITIONAL_PATIENTS['cih-birth2014-aai-family']=[CIH_CLINICAL_PATIENTS['cih-clinical-infant']!]

for(const id of ['cih-tb2017-letter-1','cih-tb2017-letter-2','cih-tb2017-no-active-captured'])CIH_CLINICAL_PATIENTS[id]={chart:'900249',status:'A',first:'TB2017 SOURCE',middle:'',last:'TRAINING',dob:'1988.03.14',gender:'F',reminders:[]}

CIH_CLINICAL_PATIENTS[CLERICAL_PAP_FIXTURE]={...CIH_CLINICAL_PATIENTS[CLERICAL_ATTACH_FIXTURE]!}
CIH_CLINICAL_ADDITIONAL_PATIENTS[CLERICAL_PAP_FIXTURE]=CLERICAL_PAP_PATIENTS

CIH_CLINICAL_PATIENTS['cih-tb2017-nontb-change']={chart:'900249',status:'A',first:'TB2017 SOURCE',middle:'',last:'TRAINING',dob:'1988.03.14',gender:'F',reminders:[]}

for(const id of ['cih-tb-current-initial-contact','cih-tb-current-infection-date'])CIH_CLINICAL_PATIENTS[id]={chart:'900249',status:'A',first:'CURRENT INDEX',middle:'',last:'TRAINING',dob:'1988.03.14',gender:'F',insurance:'9999990249',insuranceBy:'BC',reminders:[]}
CIH_CLINICAL_ADDITIONAL_PATIENTS['cih-tb-current-initial-contact']=[{chart:'900270',status:'A',first:'CURRENT CONTACT',middle:'',last:'TRAINING',dob:'1982.03.14',gender:'F',insurance:'9999990270',insuranceBy:'BC',address:'100 FICTIONAL TRAINING ROAD',reminders:[]}]

for(const id of ['cih-tb2024-treatment-start','cih-tb2024-treatment-end'])CIH_CLINICAL_PATIENTS[id]={chart:'900249',status:'A',first:'CURRENT TB SOURCE',middle:'',last:'TRAINING',dob:'1988.03.14',gender:'F',reminders:[]}

for(const id of ['cih-tb2017-treatment-start','cih-tb2017-treatment-end'])CIH_CLINICAL_PATIENTS[id]={chart:'900249',status:'A',first:'TB2017 SOURCE',middle:'',last:'TRAINING',dob:'1988.03.14',gender:'F',reminders:[]}

CIH_CLINICAL_PATIENTS[CLERICAL_TRANSFER_FIXTURE]={...CIH_CLINICAL_PATIENTS[CLERICAL_ATTACH_FIXTURE]!}
CIH_CLINICAL_ADDITIONAL_PATIENTS[CLERICAL_TRANSFER_FIXTURE]=[CLERICAL_PAP_PATIENTS[0]!]

CIH_CLINICAL_PATIENTS[HUDDLE_FIXTURE]={...CIH_CLINICAL_PATIENTS[CLERICAL_ATTACH_FIXTURE]!}
CIH_CLINICAL_ADDITIONAL_PATIENTS[HUDDLE_FIXTURE]=CLERICAL_PAP_PATIENTS
CIH_CLINICAL_PATIENTS[CLERICAL_VISIT_FIXTURE]={...CIH_CLINICAL_PATIENTS[CLERICAL_ATTACH_FIXTURE]!}
CIH_CLINICAL_ADDITIONAL_PATIENTS[CLERICAL_VISIT_FIXTURE]=CLERICAL_PAP_PATIENTS
CIH_CLINICAL_PATIENTS[CLERICAL_CARETEAM_FIXTURE]={...CLERICAL_CARETEAM_PATIENT}
for(const fixture of Object.keys(HISTORICAL_INVOICE_FIXTURES))CIH_CLINICAL_PATIENTS[fixture]={chart:HISTORICAL_INVOICE_CHART,status:'A',first:'HISTORICAL INVOICE',middle:'',last:'TRAINING',dob:'1988.03.14',gender:'U',reminders:[]}

for(const id of ['cih-srh253-pickup','cih-srh253-new-history','cih-srh253-returning-history'])CIH_CLINICAL_PATIENTS[id]={chart:'900253',status:'A',first:'SRH SOURCE',middle:'',last:'TRAINING',dob:'1988.03.14',gender:'F',reminders:[]}

for(const id of ['cih-tb2017-side-effect-start','cih-tb2017-side-effect-within-seven','cih-tb2017-side-effect-after-seven'])CIH_CLINICAL_PATIENTS[id]={chart:'900249',status:'A',first:'TB2017 SOURCE',middle:'',last:'TRAINING',dob:'1988.03.14',gender:'F',reminders:[]}

for(const id of ['cih-tb2017-dot-single','cih-tb2017-dot-multiple'])CIH_CLINICAL_PATIENTS[id]={chart:'900249',status:'A',first:'TB2017 SOURCE',middle:'',last:'TRAINING',dob:'1988.03.14',gender:'F',reminders:[]}

for(const id of Object.keys(TELADOC256_FIXTURES))CIH_CLINICAL_PATIENTS[id]={chart:'900256',status:'A',first:'TELADOC SOURCE',middle:'',last:'TRAINING',dob:'1988.03.14',gender:'U',reminders:[]}

CIH_CLINICAL_PATIENTS['cih-tb2017-cdhub-documentary']={chart:'900249',status:'A',first:'TB2017 SOURCE',middle:'',last:'TRAINING',dob:'1988.03.14',gender:'F',reminders:[]}

for(const id of TB2017_COMM_FIXTURES)CIH_CLINICAL_PATIENTS[id]={chart:'900249',status:'A',first:'TB2017 SOURCE',middle:'',last:'TRAINING',dob:'1988.03.14',gender:'F',reminders:[]}
for(const id of TB_CURRENT_COMM_FIXTURES)CIH_CLINICAL_PATIENTS[id]={chart:'900249',status:'A',first:'CURRENT TB SOURCE',middle:'',last:'TRAINING',dob:'1988.03.14',gender:'F',reminders:[]}
CIH_CLINICAL_PATIENTS[TB_CURRENT_TEMPORARY_FIXTURE]={chart:'900249',status:'A',first:'CURRENT TB SOURCE',middle:'',last:'TRAINING',dob:'1988.03.14',gender:'F',reminders:[]}

CIH_CLINICAL_PATIENTS[LEADERSHIP_NOTIFICATION_FIXTURE]={...LEADERSHIP_NOTIFICATION_PATIENT}

for(const id of Object.keys(MATERNITY257_FIXTURES))CIH_CLINICAL_PATIENTS[id]={chart:'900257',status:'A',first:'MATERNITY SOURCE',middle:'',last:'TRAINING',dob:'1990.01.01',gender:'F',insuranceBy:'PP',insurance:'TRAINING-MAT-257',reminders:[]}
CIH_CLINICAL_ADDITIONAL_PATIENTS['cih-maternity-smithers-baby']=[{chart:'900258',status:'A',first:'MATERNITY INFANT',middle:'',last:'TRAINING',dob:'2026.09.18',gender:'U',insuranceBy:'PP',insurance:'TRAINING-MAT-258',reminders:[]}]

CIH_CLINICAL_PATIENTS[LEADERSHIP_WORKSPACE_FIXTURE]={...CLERICAL_CARETEAM_PATIENT}

CIH_CLINICAL_PATIENTS[LEADERSHIP_BACKLOG_FIXTURE]={...CLERICAL_CARETEAM_PATIENT}

CIH_CLINICAL_PATIENTS[LEADERSHIP_ORDER_FIXTURE]={...CLERICAL_CARETEAM_PATIENT}

CIH_CLINICAL_PATIENTS[LEADERSHIP_SHIFTS_FIXTURE]={...CLERICAL_CARETEAM_PATIENT}

CIH_CLINICAL_PATIENTS[HISTORICAL_INVOICE_EXTRA_FIXTURE]={chart:HISTORICAL_INVOICE_EXTRA_CHART,status:'A',first:'HISTORICAL INVOICE',middle:'',last:'TRAINING',dob:'1988.03.14',gender:'U',reminders:[]}

for(const id of [SRSP259_FIXTURE,SRSP259_UNKNOWN_FIXTURE])CIH_CLINICAL_PATIENTS[id]={chart:SRSP259_CHART,status:'A',first:'RENT SUPPLEMENT',middle:'',last:'TRAINING',dob:'1990.01.01',gender:'U',benefits:[],reminders:[]}

for(const fixture of [HISTORICAL_DAYBOOK_FIXTURE,HISTORICAL_PREPARE_FIXTURE])CIH_CLINICAL_PATIENTS[fixture]={chart:HISTORICAL_DAYBOOK_CHART,status:'A',first:'HISTORICAL INVOICE',middle:'',last:'TRAINING',dob:'1988.03.14',gender:'U',insurance:'9999990255',insuranceBy:'BC',reminders:[]}

for(const fixture of Object.keys(HARBOUR_SCHEDULING_FIXTURES))CIH_CLINICAL_PATIENTS[fixture]={chart:HARBOUR_CHART,status:'A',first:'HARBOUR SOURCE',middle:'',last:'TRAINING',dob:'1980.01.01',gender:'U',reminders:[]}

CIH_CLINICAL_PATIENTS[HARBOUR_TASK_FIXTURE]={chart:HARBOUR_CHART,status:'A',first:'HARBOUR SOURCE',middle:'',last:'TRAINING',dob:'1980.01.01',gender:'U',reminders:[]}

for(const fixture of Object.keys(HARBOUR_ORDER_FIXTURES))CIH_CLINICAL_PATIENTS[fixture]={chart:HARBOUR_CHART,status:'A',first:'HARBOUR SOURCE',middle:'',last:'TRAINING',dob:'1980.01.01',gender:'U',reminders:[]}

CIH_CLINICAL_PATIENTS[HARBOUR_CLINICAL_FIXTURE]={chart:HARBOUR_CHART,status:'A',first:'HARBOUR SOURCE',middle:'',last:'TRAINING',dob:'1980.01.01',gender:'U',reminders:[]}

CIH_CLINICAL_PATIENTS[HARBOUR_CONNECTION_FIXTURE]={chart:HARBOUR_CHART,status:'A',first:'HARBOUR SOURCE',middle:'',last:'TRAINING',dob:'1980.01.01',gender:'U',reminders:[]}

for(const fixture of Object.keys(HARBOUR_NOSHOW_FIXTURES))CIH_CLINICAL_PATIENTS[fixture]={chart:HARBOUR_CHART,status:'A',first:'HARBOUR SOURCE',middle:'',last:'TRAINING',dob:'1980.01.01',gender:'U',reminders:[]}

CIH_CLINICAL_PATIENTS[HARBOUR_NOCHARGE_FIXTURE]={chart:HARBOUR_CHART,status:'A',first:'HARBOUR SOURCE',middle:'',last:'TRAINING',dob:'1980.01.01',gender:'U',reminders:[]}

for(const id of Object.keys(MAR264_FIXTURES))CIH_CLINICAL_PATIENTS[id]={...CIH_CLINICAL_PATIENTS['cih-historical-immunization']!,chart:MAR264_CHART,first:'HISTORICAL ADOLESCENT',last:'TRAINING',dob:'2010.04.12',reminders:[]}

CIH_CLINICAL_PATIENTS[POSTCOVID261_FIXTURE]={...POSTCOVID261_PATIENTS[0]!}
CIH_CLINICAL_ADDITIONAL_PATIENTS[POSTCOVID261_FIXTURE]=POSTCOVID261_PATIENTS.slice(1).map(p=>({...p}))

for(const fixture of Object.keys(HARBOUR_FINANCE_FIXTURES))CIH_CLINICAL_PATIENTS[fixture]={chart:HARBOUR_CHART,status:'A',first:'HARBOUR SOURCE',middle:'',last:'TRAINING',dob:'1980.01.01',gender:'U',reminders:[]}

CIH_CLINICAL_PATIENTS[HARBOUR_ICBC_FIXTURE]={chart:HARBOUR_CHART,status:'A',first:'HARBOUR SOURCE',middle:'',last:'TRAINING',dob:'1980.01.01',gender:'U',reminders:[]}

for(const fixture of Object.keys(HARBOUR_WCB_FIXTURES))CIH_CLINICAL_PATIENTS[fixture]={chart:HARBOUR_CHART,status:'A',first:'HARBOUR SOURCE',middle:'',last:'TRAINING',dob:'1980.01.01',gender:'U',reminders:[]}

for(const fixture of Object.keys(IMAGING262_FIXTURES))CIH_CLINICAL_PATIENTS[fixture]={...IMAGING262_PATIENT}

for(const id of Object.keys(MHSU266_FIXTURES))CIH_CLINICAL_PATIENTS[id]={chart:MHSU266_CHART,status:'A',first:'MHSU TRAINING FLOW',middle:'',last:'TRAINING',dob:'1980.01.01',gender:'U',reminders:[]}

for(const fixture of Object.keys(HARBOUR_CODING_FIXTURES))CIH_CLINICAL_PATIENTS[fixture]={chart:HARBOUR_CHART,status:'A',first:'HARBOUR SOURCE',middle:'',last:'TRAINING',dob:'1980.01.01',gender:'U',reminders:[]}

CIH_CLINICAL_PATIENTS[PANEL268_FIXTURE]={...PANEL268_PATIENT}

for(const fixture of Object.keys(HARBOUR_ROI_FIXTURES))CIH_CLINICAL_PATIENTS[fixture]={chart:HARBOUR_CHART,status:'A',first:'HARBOUR SOURCE',middle:'',last:'TRAINING',dob:'1980.01.01',gender:'U',reminders:[]}

for(const fixture of Object.keys(HARBOUR_REFILL_FIXTURES))CIH_CLINICAL_PATIENTS[fixture]={chart:HARBOUR_CHART,status:'A',first:'HARBOUR SOURCE',middle:'',last:'TRAINING',dob:'1980.01.01',gender:'U',reminders:[]}

CIH_CLINICAL_PATIENTS[CONSISTENT269_FIXTURE]={...CIH_CLINICAL_PATIENTS['cih-census-scan-source']!}

for(const fixture of Object.keys(E2E267_FIXTURES))CIH_CLINICAL_PATIENTS[fixture]={...E2E267_PATIENT}

for(const fixture of Object.keys(HARBOUR_FAX_FIXTURES))CIH_CLINICAL_PATIENTS[fixture]={chart:HARBOUR_CHART,status:'A',first:'HARBOUR SOURCE',middle:'',last:'TRAINING',dob:'1980.01.01',gender:'U',reminders:[]}

CIH_CLINICAL_PATIENTS[E2E267_MISC_FIXTURE]={...E2E267_PATIENT}

for(const id of [TB_CURRENT_NON_TB_FIXTURE,TB_CURRENT_CONSULT_FIXTURE])CIH_CLINICAL_PATIENTS[id]={chart:'900249',status:'A',first:'CURRENT TB SOURCE',middle:'',last:'TRAINING',dob:'1988.03.14',gender:'F',reminders:[]}

for(const fixture of Object.keys(POSTPARTUM_BOOKING_FIXTURES)){CIH_CLINICAL_PATIENTS[fixture]={...CIH_CLINICAL_PATIENTS['cih-perinatal-draft-postpartum']!};CIH_CLINICAL_ADDITIONAL_PATIENTS[fixture]=[{...CIH_CLINICAL_PATIENTS['cih-perinatal-draft-newborn']!}]}

CIH_CLINICAL_PATIENTS[MINIMUM_HCC_UNKNOWN_FIXTURE]={chart:MINIMUM_HCC_UNKNOWN_CHART,status:'A',first:'MINIMUM CORE',middle:'',last:'TRAINING',dob:'1990.01.01',gender:'U',insuranceBy:'',insurance:'',ethnicity:{self:{type:'',race:'',code:'',category:'',codeSystem:'',lookupProvenance:'',selfIdd:false}},firstNationStatus:'',relationshipStatus:'',livingArrangements:'',reminders:[]}

CIH_CLINICAL_PATIENTS[TB_CURRENT_DOT_FIXTURE]={chart:'900249',status:'A',first:'CURRENT TB SOURCE',middle:'',last:'TRAINING',dob:'1988.03.14',gender:'F',reminders:[]}

for(const [fixture,chart] of Object.entries(POSTPARTUM_DOC_FIXTURES)){CIH_CLINICAL_PATIENTS[fixture]={...CIH_CLINICAL_PATIENTS[chart==='900205'?'cih-perinatal-draft-postpartum':'cih-perinatal-draft-newborn']!};CIH_CLINICAL_ADDITIONAL_PATIENTS[fixture]=[{...CIH_CLINICAL_PATIENTS[chart==='900205'?'cih-perinatal-draft-newborn':'cih-perinatal-draft-postpartum']!}]}

CIH_CLINICAL_PATIENTS[TB_CURRENT_DEMOGRAPHIC_FIXTURE]={chart:'900249',status:'A',first:'CURRENT TB SOURCE',middle:'',last:'TRAINING',dob:'1988.03.14',gender:'F',insurance:'9999990249',insuranceBy:'BC',address:'1 TRAINING WAY',home:'2505550149',reminders:[]}

CIH_CLINICAL_PATIENTS[TB_CURRENT_ADDITIONAL_LETTER_FIXTURE]={chart:'900249',status:'A',first:'CURRENT TB SOURCE',middle:'',last:'TRAINING',dob:'1988.03.14',gender:'F',reminders:[]}

for(const [fixture,chart] of Object.entries(PERINATAL_CONTINUITY_FIXTURES)){const original=chart==='900237'?'cih-prenatal-registry-source':'cih-nhvc-postpartum-own-documentation';CIH_CLINICAL_PATIENTS[fixture]={...CIH_CLINICAL_PATIENTS[original]!};if(chart==='900205')CIH_CLINICAL_ADDITIONAL_PATIENTS[fixture]=[{...CIH_CLINICAL_PATIENTS['cih-nhvc-newborn-own-documentation']!}]}

CIH_CLINICAL_PATIENTS['cih-tb-recommendation-current-investigation']={chart:'900214',status:'A',first:'TB FULL FORM',middle:'',last:'TRAINING',dob:'1988.03.14',gender:'F',reminders:[]}

for(const fixture of Object.keys(POSTPARTUM_ORIGIN_FIXTURES)){CIH_CLINICAL_PATIENTS[fixture]={...CIH_CLINICAL_PATIENTS['cih-nhvc-postpartum-own-documentation']!};CIH_CLINICAL_ADDITIONAL_PATIENTS[fixture]=[{...CIH_CLINICAL_PATIENTS['cih-nhvc-newborn-own-documentation']!}]}

CIH_CLINICAL_PATIENTS[POSTPARTUM_CSSRS_FIXTURE]={...CIH_CLINICAL_PATIENTS['cih-nhvc-postpartum-own-documentation']!};CIH_CLINICAL_ADDITIONAL_PATIENTS[POSTPARTUM_CSSRS_FIXTURE]=[{...CIH_CLINICAL_PATIENTS['cih-nhvc-newborn-own-documentation']!}];

CIH_CLINICAL_PATIENTS['cih-tb-current-consent-provided-paper']={chart:'900173',status:'A',first:'TB MEDICATION',middle:'',last:'TRAINING',dob:'1988.03.14',gender:'F',reminders:[]}

CIH_CLINICAL_PATIENTS['cih-snippet182-regional-source']={chart:'900277',status:'A',first:'REGIONAL SNIPPETS',middle:'',last:'TRAINING',dob:'1988.03.14',gender:'U',reminders:[]}

CIH_CLINICAL_PATIENTS[POSTCOVID222_DEMOGRAPHIC_FIXTURE]={...CIH_CLINICAL_PATIENTS[POSTCOVID222_DEMOGRAPHIC_FIXTURE]!,...POSTCOVID222_INITIAL_CONTACT};

const family2020Roster=[{chart:'900272',status:'A',first:'FAMILY ADULT',middle:'',last:'TRAINING',dob:'1990.01.01',gender:'U' as const,home:'2505550272',insurance:'DEMO-NOT-A-PHN-272',bchn:'DEMO-NOT-A-PHN-272',insuranceBy:'BC',address:'272 TRAINING STREET',city:'PRINCE GEORGE',reminders:[]},{chart:'900273',status:'A',first:'FAMILY CHILD',middle:'',last:'TRAINING',dob:'2016.01.01',gender:'U' as const,home:'2505550272',insurance:'DEMO-NOT-A-PHN-273',bchn:'DEMO-NOT-A-PHN-273',insuranceBy:'BC',address:'273 TRAINING STREET',city:'PRINCE GEORGE',reminders:[]}]
CIH_CLINICAL_PATIENTS['cih-covid2020-family-source']=family2020Roster[0]!
CIH_CLINICAL_ADDITIONAL_PATIENTS['cih-covid2020-family-source']=[family2020Roster[1]!]
CIH_CLINICAL_PATIENTS['cih-covid2020-family-child-source']=family2020Roster[1]!
CIH_CLINICAL_ADDITIONAL_PATIENTS['cih-covid2020-family-child-source']=[family2020Roster[0]!]

for(const id of Object.keys(OVERVIEW615_FIXTURES))CIH_CLINICAL_PATIENTS[id]={chart:OVERVIEW615_CHART,status:'A',first:'OVERVIEW FLOW',middle:'',last:'TRAINING',dob:'1988.03.14',gender:'F',reminders:[]};

for(const id of Object.keys(NHVSUC132_FIXTURES))CIH_CLINICAL_PATIENTS[id]={chart:NHVSUC132_CHART,status:'A',first:'NHVSUC SOURCE',middle:'',last:'TRAINING',dob:'1988.03.14',gender:'F',reminders:[]};

for(const id of Object.keys(COVID2020_OLDER_FIXTURES))CIH_CLINICAL_PATIENTS[id]={...family2020Roster[0]!};

CIH_CLINICAL_PATIENTS[FAMILY287_FIXTURE]={...CIH_CLINICAL_PATIENTS[TRAINING287_FIXTURE]!,dob:'2026.09.17',gender:'M',...FAMILY287_OLD}
CIH_CLINICAL_ADDITIONAL_PATIENTS[FAMILY287_FIXTURE]=[{chart:'900102',status:'A',first:'SUPPLIED MOTHER',middle:'',last:'TRAINING',dob:'1994.03.14',gender:'F',reminders:[],...FAMILY287_CORRECT}]

for(const fixture of Object.keys(CALL290_FIXTURES))CIH_CLINICAL_PATIENTS[fixture]={...CALL290_PERSON};

for(const fixture of Object.keys(CALL291_FIXTURES))CIH_CLINICAL_PATIENTS[fixture]={...CALL291_PERSON};

for(const [fixture,kind]of Object.entries(ADMIN110_FIXTURES))CIH_CLINICAL_PATIENTS[fixture]={chart:ADMIN110_CHARTS[kind],status:'A',first:'ADMIN '+kind.toUpperCase(),middle:'',last:'TRAINING',dob:'1988.03.14',gender:'F',emailHome:kind==='information'?ADMIN110_EMAIL:'',generalNotes:kind==='translator'?ADMIN110_PRIOR_NOTE:'',reminders:[]};

for(const fixture of SOURCE770_FIXTURES)CIH_CLINICAL_PATIENTS[fixture]={...SOURCE770_PATIENT};
for(const fixture of Object.keys(CALL292_FIXTURES))CIH_CLINICAL_PATIENTS[fixture]={...CALL292_PERSON};

// Isolated source66034506 historical administrative training charts; no permission or clinical facts inferred.
CIH_CLINICAL_PATIENTS['cih-roi660-historical-recall']={chart:'900336',status:'A',first:'ROI HISTORICAL',middle:'',last:'TRAINING',dob:'1977.03.18',gender:'U',reminders:[]}
CIH_CLINICAL_PATIENTS['cih-roi660-historical-foreign']={chart:'900337',status:'A',first:'ROI FOREIGN',middle:'',last:'TRAINING',dob:'1988.03.14',gender:'U',reminders:[]}
CIH_CLINICAL_ADDITIONAL_PATIENTS['cih-roi660-historical-recall']=[CIH_CLINICAL_PATIENTS['cih-roi660-historical-foreign']!]

CIH_CLINICAL_PATIENTS['cih-office82-medication-condition']={chart:'900346',status:'A',first:'MEDICATION CONDITION',middle:'',last:'TRAINING',dob:'1988.03.14',gender:'U',reminders:[]}

CIH_CLINICAL_PATIENTS[PAPER2023_FIXTURE]={...PAPER2023_PATIENT}
CIH_CLINICAL_PATIENTS[PAPER2023_FOREIGN_FIXTURE]={...PAPER2023_FOREIGN_PATIENT}
CIH_CLINICAL_ADDITIONAL_PATIENTS[PAPER2023_FIXTURE]=[{...PAPER2023_FOREIGN_PATIENT}]

CIH_CLINICAL_PATIENTS[CLERICAL_MONTH_FIXTURE]={...CLERICAL_MONTH_PATIENT}
CIH_CLINICAL_ADDITIONAL_PATIENTS[CLERICAL_MONTH_FIXTURE]=[{...CLERICAL_MONTH_PEER}]
