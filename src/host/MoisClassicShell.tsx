import { MoisBrowserPrintContext, type MoisBrowserPrintDocument } from './browser-print'
import {configureOffice23035Source,OFFICE23035_FIXTURE} from '../data/cih-office23035-source'
import { chartNavigatorRows } from '../data/chartUtilities'
import {enableClericalMonth} from '../data/cih-clerical2016-month-source'
import {CLERICAL_MONTH_FIXTURE,CLERICAL_MONTH_MHC,CLERICAL_MONTH_START} from '../data/cih-clerical2016-month-contract'
import {CihClericalMonthReporter} from '../screens/CihClericalMonthReporter'
import {CihPhaseI175ChartReviewReporter} from '../screens/CihPhaseI175ChartReviewReporter'
import {enablePhaseI175ChartReview,isPhaseI175ChartReview} from '../data/cih-phasei175-chart-review'
import {CihCheatsheet2018PreferenceReporter} from '../screens/CihCheatsheet2018PreferenceReporter'
import {enableCheat2018Preference} from '../data/cih-cheatsheet2018-preference-source'
import {CihIce2026Reporter} from '../screens/CihIce2026Reporter'
import {enableIce2026} from '../data/cih-ice2026-source'
import {enableMhkFinite} from '../data/cih-mhk-finite-source'
import {CihMhkFiniteReporter} from '../screens/CihMhkFiniteReporter'
import {PAPER2023_FIXTURE,PAPER2023_FOREIGN_FIXTURE} from '../data/cih-paper-recovery2023-contract'
import {enablePaperRecovery2023} from '../data/cih-paper-recovery2023-source'
import {CihPaperRecovery2023Reporter} from '../screens/CihPaperRecovery2023'
import {enableCovid704} from '../data/cih-covid704-template'
import {enableRoi660} from '../data/cih-roi660-recall-source'
import {enableCurrentPreviousAefi} from '../data/cih-current-aefi-previous-documentary'
import {CihCurrentPreviousAefiReporter} from '../screens/CihCurrentPreviousAefiReporter'
import {enableCurrentImmHistoryDocument} from '../data/cih-current-immunization-history-document'
import {CihCurrentImmHistoryDocumentReporter} from '../screens/CihCurrentImmHistoryDocumentReporter'
import {enableCurrentImmDocumentaryTask} from '../data/cih-current-immunization-documentary-task'
import {CihCurrentImmDocumentaryTaskReporter} from '../screens/CihCurrentImmDocumentaryTaskReporter'
import {PREF322_FIXTURE} from '../data/cih-preference322-contract'
import {enablePreference322} from '../data/cih-preference322-source'
import {CihPreference322Reporter} from '../screens/CihPreference322'
import {POST563_FIXTURE,POST563_PEER_FIXTURE} from '../data/cih-downtime563-post-contact-contract'
import {enablePost563} from '../data/cih-downtime563-post-contact'
import {CihDowntime563PostContactReporter} from '../screens/CihDowntime563PostContact'
import {REC563_FIXTURE,REC563_PEER_FIXTURE} from '../data/cih-downtime563-recovery-contract'
import {enableRecovery563} from '../data/cih-downtime563-recovery'
import {CihDowntime563RecoveryReporter} from '../screens/CihDowntime563Recovery'
import {DT563_FIXTURE,DT563_ROLE,DT563_DATE} from '../data/cih-downtime563-contract'
import {enableDowntime563} from '../data/cih-downtime563-source'
import {CihDowntime563Reporter} from '../screens/CihDowntime563'
import{enableDental280}from'../data/cih-dental280-reaction'
import{DENTAL280_FIXTURE}from'../data/cih-dental280-reaction-contract'
import {SLIDE182_FIXTURE,SLIDE182_PROVIDER,SLIDE182_OFFSET} from '../data/cih-scheduler-slide182-contract'
import {enableSlide182} from '../data/cih-scheduler-slide182'
import {CihSchedulerSlide182Reporter} from '../screens/CihSchedulerSlide182'
import {SOURCE770_FIXTURES} from '../data/cih-source770-contract'
import {enableSource770} from '../data/cih-source770'
import {CihSource770Reporter} from '../screens/CihSource770'
import{CALL292_FIXTURES}from '../data/cih-callcentre292-contract'
import{enableCall292}from '../data/cih-callcentre292-source'
import{CihCallCentre292Reporter}from '../screens/CihCallCentre292'
import {enableSource755} from '../data/cih-source755'
import {SOURCE755_CASES} from '../data/cih-source755-contract'
import {enableCovid810Conflict} from '../data/cih-covid810-conflict-source'
import {COVID810_CONFLICT_FIXTURE} from '../data/cih-covid810-conflict-contract'
import {COVID2020_ROUTE_FIXTURES} from '../data/cih-covid2020-routes-contract'
import {enableCovid2020Route} from '../data/cih-covid2020-routes-source'
import {CihCovid2020Routes} from '../screens/CihCovid2020Routes'
import {COVID810_FIXTURES} from '../data/cih-covid810-contract'
import {enableCovid810} from '../data/cih-covid810-source'
import {CihCovid810Materials} from '../screens/CihCovid810Materials'
import {enableInfluenza171} from '../data/cih-influenza171-source'
import {INFLUENZA171_FIXTURES} from '../data/cih-influenza171-contract'
import {CihNhvsuc132Followup,CihNhvsuc132FollowupReporter} from '../screens/CihNhvsuc132Followup'
import {COVID2020_OLDER_FIXTURES} from '../data/cih-covid2020-older-contract'
import {enableOlderCovid} from '../data/cih-covid2020-older-source'
import {CihCovid2020Older} from '../screens/CihCovid2020Older'
import{FAMILY287_FIXTURE}from'../data/cih-historical-family287-contract'
import{family287Profile}from'../data/cih-historical-family287'
import{CihHistoricalFamily287Bridge}from '../screens/CihHistoricalFamily287Bridge'
import{TRAINING287_FIXTURE,PNR288_FIXTURE}from'../data/cih-historical-training287-contract'
import{CihHistoricalTraining287Bridge}from '../screens/CihHistoricalTraining287'
import {CALL291_FIXTURES}from '../data/cih-callcentre291-contract'
import {enableCall291,isCall291}from '../data/cih-callcentre291-source'
import {CihCallCentre291,CihCallCentre291Reporter}from '../screens/CihCallCentre291'
import {CALL290_FIXTURES}from '../data/cih-callcentre290-contract'
import {enableCall290}from '../data/cih-callcentre290-source'
import {CihCallCentre290Reporter}from '../screens/CihCallCentre290Reporter'
import {HISTORICAL_RESOURCE286_FIXTURE} from '../data/cih-historical-resource286-contract'
import {enableHistoricalResource286} from '../data/cih-historical-resource286-source'
import {CihHistoricalResource286Reporter} from '../screens/CihHistoricalResource286Reporter'
import {enableNhvsuc132Paper} from '../data/cih-nhvsuc132-paper'
import {CihNhvsuc132Paper,CihNhvsuc132PaperReporter} from '../screens/CihNhvsuc132Paper'
import {NHVSUC132_FIXTURES} from '../data/cih-nhvsuc132-contract'
import {nhvsuc132,enableNhvsuc132} from '../data/cih-nhvsuc132-source'
import {CihNhvsuc132,CihNhvsuc132Reporter} from '../screens/CihNhvsuc132'
import {ADMIN110_FIXTURES} from '../data/cih-admin110-contract'
import {enableAdmin110,isAdmin110,openAdmin110Task} from '../data/cih-admin110-source'
import {CihAdmin110Reporter,CihAdmin110Documents,CihAdmin110EmailMarker} from '../screens/CihAdmin110'
import {OVERVIEW615_FIXTURES} from '../data/cih-overview615-contract'
import {enableOverview615} from '../data/cih-overview615-source'
import {CihOverview615,CihOverview615Reporter} from '../screens/CihOverview615'
import {enableFamily2020} from '../data/cih-covid2020-family-source'
import {CihCovid2020FamilyReporter} from '../screens/CihCovid2020FamilyReporter'
import {enablePostCovid222Demographic} from '../data/cih-postcovid222-demographic'
import {CihPostCovid222DemographicReporter} from '../screens/CihPostCovid222DemographicReporter'
import {datedNhvcDefinition} from '../data/cih-nhvc-dated-contract'
import {CihNhvcDatedOrders} from '../screens/CihNhvcDatedOrders'
import {CHEAT265_RESIDUAL_FIXTURES} from '../data/cih-cheatsites265-residual-contract'
import {enableCheat265Residual} from '../data/cih-cheatsites265-residual-source'
import {enableSnippet182} from '../data/cih-snippet182-source'
import {CihSnippet182Source} from '../screens/CihSnippet182Source'
import {TB_CURRENT_CONSENT_PAPER_FIXTURE} from '../data/cih-tb-current-consent-paper-contract'
import {seedTbCurrentConsentPaper} from '../data/cih-tb-current-consent-paper'
import {CihTbCurrentConsentPaperBridge} from '../screens/CihTbCurrentConsentPaperBridge'
import {CihPostpartumOriginsReporter} from '../screens/CihPostpartumOriginsReporter'
import {enablePostpartumOrigins,isPostpartumOrigin,postpartumOriginOutcomes,postpartumOrigins} from '../data/cih-postpartum-origins'
import {POSTPARTUM_ORIGIN_FIXTURES} from '../data/cih-postpartum-origins-contract'
import {CihNhvcExposureOrders} from '../screens/CihNhvcExposureOrders'
import {TB_CURRENT_FOLLOWUP_FIXTURE} from '../data/cih-tb-current-followup-contract'
import {CihTbCurrentFollowupBridge} from '../screens/CihTbCurrentFollowupBridge'
import {enablePerinatalContinuity,isPerinatalContinuity} from '../data/cih-perinatal-continuity'
import {CihPerinatalContinuityReporter,CihPerinatalContinuityPanel} from '../screens/CihPerinatalContinuity'
import {TB_CURRENT_ADDITIONAL_LETTER_FIXTURE} from '../data/cih-tb-current-additional-letters-contract'
import {CHEAT265_FINAL_FIXTURES} from '../data/cih-cheatsites265-final-contract'
import {enableCheat265Final} from '../data/cih-cheatsites265-final-source'
import {TB_CURRENT_DEMOGRAPHIC_FIXTURE} from '../data/cih-tb-current-demographics-contract'
import {enableTbCurrentDemographics} from '../data/cih-tb-current-demographics'
import {CihTbCurrentDemographicBridge} from '../screens/CihTbCurrentDemographicBridge'
import {NHVC119_FIXTURES} from '../data/cih-nhvc119-contract'
import {nhvc119,enableNhvc119} from '../data/cih-nhvc119-source'
import {CihNhvc119Reporter} from '../screens/CihNhvc119Windows'
import {enablePostpartumDocumentation} from '../data/cih-postpartum-documentation'
import {CihPostpartumDocumentationReporter} from '../screens/CihPostpartumDocumentationReporter'
import {TB_CURRENT_DOT_FIXTURE} from '../data/cih-tb-current-dot-contract'
import {seedColon251Complement} from '../data/cih-programme251-colon-complements-source'
import {enableMinimumHccUnknown} from '../data/cih-minimum-hcc-unknown'
import {MINIMUM_HCC_UNKNOWN_FIXTURE,MINIMUM_HCC_UNKNOWN_DATE} from '../data/cih-minimum-hcc-unknown-contract'
import {enablePostpartumBooking} from '../data/cih-postpartum-booking'
import {CihPostpartumBookingReporter} from '../screens/CihPostpartumBookingReporter'
import {TB_CURRENT_NON_TB_FIXTURE} from '../data/cih-tb-current-nontb-contract'
import {CHEAT265_NURSE_FIXTURE} from '../data/cih-cheatsites265-nurse-contract'
import {enableCheat265Nurse} from '../data/cih-cheatsites265-nurse-source'
import {enableRoleLocatorSource} from '../data/cih-account-role-locator'
import {ROLE_LOCATOR_FIXTURE} from '../data/cih-account-role-locator-contract'
import {TB_CURRENT_COMM_FIXTURES,TB_CURRENT_TEMPORARY_FIXTURE} from '../data/cih-tb-current-communication-contract'
import {CHEAT265_REFERRAL_FIXTURES} from '../data/cih-cheatsites265-referral-contract'
import {cheat265Referral,enableCheat265Referral} from '../data/cih-cheatsites265-referral-source'
import {CihCheat265ReferralReporter} from '../screens/CihCheatsites265Referral'
import {enableE2e267} from '../data/cih-e2e267-source'
import {CihE2e267Reporter} from '../screens/CihE2e267Tools'
import {CHEAT265_PGSCAN_FIXTURE} from '../data/cih-cheatsites265-pgscan-contract'
import {enableCheat265PgScan} from '../data/cih-cheatsites265-pgscan-source'
import {CONSISTENT269_FIXTURE} from '../data/cih-consistent269-contract'
import {enableConsistent269} from '../data/cih-consistent269-source'
import {CihConsistent269Reporter} from '../screens/CihConsistent269Reporter'
import {CHEAT265_REDIRECT_FIXTURES} from '../data/cih-cheatsites265-redirect-contract'
import {enableCheat265Redirect} from '../data/cih-cheatsites265-redirect-source'
import '../screens/CihCheatsites265Redirect'
import {CHEAT265_URGENT_FIXTURES} from '../data/cih-cheatsites265-urgent-contract'
import {enableCheat265Urgent} from '../data/cih-cheatsites265-urgent-source'
import {CHEAT265_GAT_FIXTURE} from '../data/cih-cheatsites265-gat-contract'
import {enableCheat265Gat} from '../data/cih-cheatsites265-gat-source'
import {enablePanel268} from '../data/cih-historical-panel268'
import {CihHfc251LtmReporter} from '../screens/CihHfc251Ltm'
import {MHSU266_FIXTURES} from '../data/cih-mhsu266-contract'
import {enableMhsu266,isMhsu266} from '../data/cih-mhsu266-source'
import {CihMhsu266Reporter} from '../screens/CihMhsu266Reporter'
import {enableImaging262} from '../data/cih-imaging262-source'
import {CihImaging262Reporter} from '../screens/CihImaging262Source'
import {CHEAT265_ASSIGN_FIXTURES} from '../data/cih-cheatsites265-contract'
import {enableCheat265} from '../data/cih-cheatsites265-source'
import {CihCheatsites265Reporter} from '../screens/CihCheatsites265'
import {HFC251_FAMILY_FIXTURE,HFC251_FAMILY_EXAMPLES} from '../data/cih-programme251-hfc-family-contract'
import {CihHfc251FamilyReporter} from '../screens/CihHfc251Family'
import {CihHfc251SnapshotReporter} from '../screens/CihHfc251Snapshot'
import {enablePostCovid261Reports} from '../data/cih-postcovid261-reports'
import {CihPostCovid261Reporter} from '../screens/CihPostCovid261Reports'
import {MAR264_FIXTURES} from '../data/cih-mar264-contract'
import {enableMar264} from '../data/cih-mar264-source'
import {CihMar264Reporter} from '../screens/CihMar264Reporter'
import {CihHfc251LetterReporter} from '../screens/CihHfc251Letter'
import {isHfc251Letter,seedHfc251Letter} from '../data/cih-programme251-hfc-letter-source'
import {enableCtaFinal} from '../data/cih-cta-final-source'
import {CihCtaFinalReporter} from '../screens/CihCtaFinalSource'
import {enableRxLtm263Life} from '../data/cih-rx-ltm263-lifecycle'
import {OFFICE82_FIXTURE} from '../data/cih-office82-medication-condition-contract'
import {initializeOffice82} from '../data/cih-office82-medication-condition'
import {enableRxLtm263} from '../data/cih-rx-ltm263-source'
import {SRSP259_FIXTURE,SRSP259_UNKNOWN_FIXTURE} from '../data/cih-srsp259-contract'
import {enableSrsp259} from '../data/cih-srsp259-source'
import {enableTb2017RxChange} from '../data/cih-tb2017-rx-change'
import {TB2024_RX_CHANGE_FIXTURE} from '../data/cih-tb2024-rx-change-contract'
import {TB2017_RX_CHANGE_FIXTURE} from '../data/cih-tb2017-rx-change-contract'
import {enableHarbourFax,isHarbourFax} from '../data/cih-harbour-fax-source'
import {CihHarbourFaxReporter} from '../screens/CihHarbourFaxWindows'
import {enableHarbourRefill} from '../data/cih-harbour-refill-source'
import {CihHarbourRefillReporter} from '../screens/CihHarbourRefillReporter'
import {enableHarbourRoi} from '../data/cih-harbour-roi-source'
import {CihHarbourRoiReporter} from '../screens/CihHarbourRoiWindows'
import {enableHarbourCoding} from '../data/cih-harbour-coding-source'
import {CihHarbourCodingReporter} from '../screens/CihHarbourCodingReporter'
import {enableHarbourWcb} from '../data/cih-harbour-wcb-source'
import {CihHarbourWcbReporter} from '../screens/CihHarbourWcbReporter'
import {enableHarbourIcbc} from '../data/cih-harbour-icbc-source'
import {CihHarbourIcbcReporter} from '../screens/CihHarbourIcbcReporter'
import {enableHarbourFinance} from '../data/cih-harbour-finance-source'
import {CihHarbourFinanceReporter} from '../screens/CihHarbourFinanceReporter'
import {enableHarbourNoCharge} from '../data/cih-harbour-nocharge-source'
import {HARBOUR_NOCHARGE_FIXTURE} from '../data/cih-harbour-nocharge-contract'
import {CihHarbourNoChargeReporter} from '../screens/CihHarbourNoChargeReporter'
import {enableHarbourNoShow} from '../data/cih-harbour-noshow-source'
import {CihHarbourNoShowReporter} from '../screens/CihHarbourNoShowReporter'
import {enableHarbourConnection} from '../data/cih-harbour-connection-source'
import {CihHarbourConnectionReporter} from '../screens/CihHarbourConnectionReporter'
import {enableHarbourClinical} from '../data/cih-harbour-clinical-source'
import {CihHarbourClinicalReporter} from '../screens/CihHarbourClinicalReporter'
import {enableHarbourOrder} from '../data/cih-harbour-order-source'
import {HARBOUR_ORDER_FIXTURES} from '../data/cih-harbour-order-contract'
import {CihHarbourOrderReporter} from '../screens/CihHarbourOrderWindows'
import {enableHarbourTask} from '../data/cih-harbour-task-source'
import {CihHarbourTaskReporter} from '../screens/CihHarbourTaskReporter'
import {enableHarbourScheduling} from '../data/cih-harbour-scheduling-source'
import {HARBOUR_SCHEDULING_FIXTURES} from '../data/cih-harbour-contract'
import {CihHarbourBookingReporter} from '../screens/CihHarbourBookingReporter'
import {enableHistoricalDaybook} from '../data/cih-historical-daybook-source'
import {HISTORICAL_DAYBOOK_FIXTURE,HISTORICAL_PREPARE_FIXTURE,HISTORICAL_DAYBOOK_DATE,HISTORICAL_DAYBOOK_PROVIDER} from '../data/cih-historical-daybook-contract'
import {CihHistoricalDaybookReporter} from '../screens/CihHistoricalDaybookReporter'
import {enableHistoricalInvoiceExtras} from '../data/cih-historical-invoice-extras-source'
import '../screens/CihCurrentMarCreationWindows'
import '../screens/CihMaternity257LabWindows'
import {enableLeadershipShifts} from '../data/cih-leadership-shifts-source'
import {LEADERSHIP_ORDER_FIXTURE,LEADERSHIP_ORDER_CHART} from '../data/cih-leadership-order-contract'
import {enableLeadershipOrder,leadershipOrderTaskTarget} from '../data/cih-leadership-order-source'
import {enableCurrentMarCreation} from '../data/cih-current-mar-creation'
import {enableLeadershipBacklog} from '../data/cih-leadership-backlog-source'
import {enableLeadershipWorkspace} from '../data/cih-leadership-workspace-source'
import {enableMaternity257} from '../data/cih-maternity257-source'
import {MATERNITY257_FIXTURES} from '../data/cih-maternity257-contract'
import {CihMaternity257Reporter} from '../screens/CihMaternity257Reporter'
import {enableLeadershipNotifications,recordLeadershipReminderPopup} from '../data/cih-leadership-notification-source'
import {CLERICAL_CARETEAM_FIXTURE} from '../data/cih-clerical-careteam-contract'
import {enableClericalCareTeam} from '../data/cih-clerical-careteam-source'
import {enableTb2017Communication} from '../data/cih-tb2017-communication'
import {TB2017_COMM_FIXTURES} from '../data/cih-tb2017-communication-contract'
import {enableTb2017CdHub} from '../data/cih-tb2017-cdhub'
import {HISTORICAL_INVOICE_FIXTURES} from '../data/cih-historical-invoice-contract'
import {enableHistoricalInvoice} from '../data/cih-historical-invoice-source'
import {CihHistoricalInvoiceReporter} from '../screens/CihHistoricalInvoiceReporter'
import {enableTb2017Dot} from '../data/cih-tb2017-dot'
import {TB2017_DOT_FIXTURES} from '../data/cih-tb2017-dot-contract'
import {CLERICAL_VISIT_FIXTURE} from '../data/cih-clerical-visit-recall-contract'
import {seedClericalVisitRecall,recordClericalVisitPopup} from '../data/cih-clerical-visit-recall-source'
import {enableTeladoc256} from '../data/cih-teladoc256-source'
import {TELADOC256_FIXTURES} from '../data/cih-teladoc256-contract'
import {CihTeladoc256AccountsReporter} from '../screens/CihTeladoc256Accounts'
import {CihTeladoc256Reporter} from '../screens/CihTeladoc256'
import {enableBilling252Admin} from '../data/cih-billing252-admin-source'
import {CihBilling252AdminReporter} from '../screens/CihBilling252Admin'
import {enableTb2017SideEffects} from '../data/cih-tb2017-side-effects'
import {TB2017_SIDE_EFFECT_FIXTURES} from '../data/cih-tb2017-side-effects-contract'
import {seedRoot40ConditionParent} from '../data/cih-root40-condition-papers'
import {enableSrh253} from '../data/cih-srh253-source'
import {SRH253_FIXTURES} from '../data/cih-srh253-contract'
import {clericalHuddle,seedClericalHuddle} from '../data/cih-clerical-huddle-source'
import {HUDDLE_FIXTURE} from '../data/cih-clerical-huddle-contract'
import {enableBilling252Review} from '../data/cih-billing252-review-source'
import {CihBilling252ReviewReporter} from '../screens/CihBilling252Review'
import {IPT_MOIS_FIXTURES} from '../data/cih-ipt-contract'
import {seedIptMois} from '../data/cih-ipt-source'
import {CihIptSourceReporter} from '../screens/CihIptSourceWindows'
import {seedClericalTransfer,CLERICAL_TRANSFER_FIXTURE} from '../data/cih-clerical-transfer-source'
import {enableBilling252,billing252} from '../data/cih-billing252-source'
import {BILLING252_FIXTURES} from '../data/cih-billing252-contract'
import {CihBilling252Reporter} from '../screens/CihBilling252Source'
import {enableTb2017Treatment} from '../data/cih-tb2017-treatment'
import {TB2024_TREATMENT_FIXTURES} from '../data/cih-tb2024-treatment-contract'
import {tbCurrentTreatmentNotice} from '../data/cih-tb2024-treatment-notice'
import {TB2017_TREATMENT_FIXTURES} from '../data/cih-tb2017-treatment-contract'
import {enableTb2017MedicationChange,TB2017_MED_CHANGE_FIXTURE} from '../data/cih-tb2017-medication-change'
import {seedClericalPap} from '../data/cih-clerical-pap-source'
import {CihClericalChainReporter} from '../screens/CihClericalChainReporter'
import {CLERICAL_ATTACH_FIXTURE,CLERICAL_PAP_FIXTURE} from '../data/cih-clerical-chain-contract'
import {seedClericalAttachSource} from '../data/cih-clerical-attachment-source'
import {enableProgramme251Followup} from '../data/cih-programme251-followup-source'
import {CihProgramme251FollowupReporter} from '../screens/CihProgramme251Followup'
import {enableCtbFinal} from '../data/cih-ctb-final-source'
import {CTB_FINAL_FIXTURES} from '../data/cih-ctb-final-contract'
import {CihCtbFinalReporter} from '../screens/CihCtbFinalSource'
import {CihProgramme251PathReporter} from '../screens/CihProgramme251PathConsult'
import {isPath251} from '../data/cih-programme251-path-source'
import {enableProgramme251} from '../data/cih-programme251-source'
import {PROGRAMME251_FIXTURES} from '../data/cih-programme251-contract'
import {CihProgramme251Reporter} from '../screens/CihProgramme251Source'
import {TB2017_FIXTURES,enableTb2017Source} from '../data/cih-tb2017-source'
import {CihTb2017DueLetterReporter} from '../screens/CihTb2017DueLetter'
import {enableSummaryRefresh} from '../data/cih-summary-refresh-source'
import {CihRoot40HandoffPanel} from '../screens/CihRoot40HandoffPanel'
import {enableCurrentMarSource,CURRENT_MAR_FIXTURES} from '../data/cih-current-mar-source'
import {ROOT40_TB_FIXTURE,ROOT40_TB_PARENT_FIXTURES,ROOT40_CCM_FIXTURES} from '../data/cih-root40-handoff-contract'
import {enableRoot40Tb,enableRoot40Ccm,root40CcmKind} from '../data/cih-root40-handoff-source'
import {CihPhaseI175B12RecallReporter} from '../screens/CihPhaseI175B12RecallReporter'
import '../screens/CihPhaseI175B12RecallWindow'
import {enablePhaseI175B12Recall} from '../data/cih-phasei175-b12-recall'
import {PHASEI175_B12_RECALL_FIXTURE} from '../data/cih-phasei175-b12-recall-contract'
import {CihPhaseI175PreferenceReporter} from '../screens/CihPhaseI175PreferenceReporter'
import '../screens/CihPhaseI175PreferenceReminder'
import {enablePhaseI175Preferences} from '../data/cih-phasei175-preferences'
import {CihPhaseI175AefiReporter} from '../screens/CihPhaseI175AefiReporter'
import {enablePhaseI175Aefi,isPhaseI175Aefi} from '../data/cih-phasei175-aefi'
import {PHASEI175_AEFI_FIXTURES} from '../data/cih-phasei175-aefi-contract'
import {CihPhaseI175AdminReporter} from '../screens/CihPhaseI175AdminReporter'
import {enablePhaseI175Admin} from '../data/cih-phasei175-admin'
import {PHASEI175_ADMIN_FIXTURES} from '../data/cih-phasei175-admin-contract'
import {CihPhaseI175ReactionReporter} from '../screens/CihPhaseI175ReactionReporter'
import {enablePhaseI175Reactions} from '../data/cih-phasei175-reactions'
import {CihPhaseI175MeasureReporter} from '../screens/CihPhaseI175MeasureReporter'
import '../screens/CihPhaseI175HtnPreview'
import {enablePhaseI175Measures} from '../data/cih-phasei175-measures'
import {PHASEI175_MEASURE_FIXTURE} from '../data/cih-phasei175-measure-contract'
import {CihPhaseI175Reporter} from '../screens/CihPhaseI175Reporter'
import {enablePhaseI175Mar,PHASEI175_MAR_FIXTURES} from '../data/cih-phasei175-mar'
import {enablePhaseI175Notes,isPhaseI175Note} from '../data/cih-phasei175-notes'
import {PHASEI175_NOTE_FIXTURES} from '../data/cih-phasei175-note-contract'
import {CihHccLocalSubmitReporter} from '../screens/CihHccLocalSubmitReporter'
import {enableHccLocalSubmit} from '../data/cih-hcc-local-submit'
import {HCC_LOCAL_SUBMIT_FIXTURE} from '../data/cih-hcc-local-submit-contract'
import {enablePhaseI175} from '../data/cih-phasei175-source'
import {PHASEI175_FIXTURES,PHASEI175_SCHEDULE_CHART} from '../data/cih-phasei175-contract'
import {CihPhaseI175SharingReporter} from '../screens/CihPhaseI175SharingReporter'
import {enablePhaseI175Sharing} from '../data/cih-phasei175-sharing'
import {CihCurrentAefiReturnReporter} from '../screens/CihCurrentAefiReturnReporter'
import {CihMha2023CapturedReporter} from '../screens/CihMha2023CapturedReporter'
import {CihCapturedPreferenceVariantReporter} from '../screens/CihCapturedPreferenceVariantReporter'
import {enableCapturedPreferenceVariant} from '../data/cih-captured-preference-variants'
import {enableMha2023Captured} from '../data/cih-mha2023-captured-source'
import {enableCurrentAefiReturn,openCurrentAefiReturn} from '../data/cih-current-aefi-return'
import {CURRENT_AEFI_RETURN_FIXTURE} from '../data/cih-current-aefi-return-contract'
import {CihCurrentImmunizationTaskReporter} from '../screens/CihCurrentImmunizationTaskReporter'
import {enableCurrentImmunizationTasks} from '../data/cih-current-immunization-tasks'
import {CihPhaseI175OrderReporter} from '../screens/CihPhaseI175OrderReporter'
import {enablePhaseI175Orders} from '../data/cih-phasei175-orders'
import {PHASEI175_ORDER_FIXTURES} from '../data/cih-phasei175-order-contract'
import {CihPhaseI175MessageReporter} from '../screens/CihPhaseI175MessageReporter'
import {enablePhaseI175Message,phaseI175MessageProfile,phaseI175MessageOrigin,recordPhaseI175MessageOpen} from '../data/cih-phasei175-message'
import {CihPhaseI175JointReporter} from '../screens/CihPhaseI175JointReporter'
import {enablePhaseI175Joint} from '../data/cih-phasei175-joint'
import {CihHistoricalJoReporter} from '../screens/CihHistoricalJoReporter'
import {enableMhaLeaveSource} from '../data/cih-mha-leave-source'
import {ORG_CONVERSION_FIXTURE} from '../data/cih-org-conversion-contract'
import {enableOrgConversion} from '../data/cih-org-conversion-source'
import {CihOrgConversionSource} from '../screens/CihOrgConversionSource'
import '../screens/CihPnrSourceForm'
import {enablePnrSource,PNR_SOURCE_FIXTURE} from '../data/cih-pnr-source'
import {CihCollateralSourceReporter} from '../screens/CihCollateralSourceReporter'
import {COLLATERAL_SOURCE_FIXTURE,enableCollateralSource,collateralSourceOutcomes} from '../data/cih-collateral-source'
import {enableAai2014Complement,AAI2014_FIXTURES} from '../data/cih-aai2014-complements'
import {TOPS_FIXTURES} from '../data/cih-tops-contract'
import {enableTopsSource} from '../data/cih-tops-source'
import {CihTopsReporter} from '../screens/CihTopsSource'
import {NHVC_SOP_FIXTURES,enableNhvcSopSource} from '../data/cih-nhvc-sop-source'
import {addSections,updateSection} from '../data/summarySettings'
import {CihRenalSourceReportReporter} from '../screens/CihRenalSourceReportReporter'
import {SOURCE_MEASURE_NAV_FIXTURES} from '../data/cih-measures70457124-navigation-contract'
import {seedSourceMeasureNavigation} from '../data/cih-measures-70457124-navigation'
import {SourceMoca247RuntimeContext,CihSourceMoca247Reporter} from '../screens/CihSourceMoca247'
import {CihSourceMeasureNavigationReporter} from '../screens/CihSourceMeasureNavigation247'
import {SOURCE_MEASURES_FIXTURE} from '../data/cih-measures-70457124-contract'
import {seedMeasures70457124} from '../data/cih-measures-70457124-source'
import {CihMeasures70457124Reporter} from '../screens/CihMeasures70457124Reporter'
import {seedCprpSource} from '../data/cih-cprp-source'
import {CPRP_FIXTURES} from '../data/cih-cprp-source-contract'
import {CihCprpSourceReporter} from '../screens/CihCprpSourceReporter'
import {SCP2017_FIXTURE} from '../data/cih-scp2017-contract'
import {enableSourceBehaviour,sourceBehaviour} from '../data/cih-source-behaviour'
import {SOURCE_BEHAVIOUR_FIXTURES} from '../data/cih-source-behaviour-contract'
import {CihSourceBehaviourReporter} from '../screens/CihSourceBehaviour'
import {seedKidneySource} from '../data/cih-kidney-source'
import {KIDNEY_FIXTURES} from '../data/cih-kidney-source-contract'
import {CihKidneySourceReporter} from '../screens/CihKidneySource'
import {enableMergePractice} from '../data/cih-merge-practice-source'
import {MERGE_PRACTICE_FIXTURE} from '../data/cih-merge-practice-contract'
import {CihMergePracticeBridge} from '../screens/CihMergePracticeBridge'
import {HISTORICAL_RECALL_FIXTURES} from '../data/cih-historical-recall-contract'
import {historicalRecall2013} from '../data/cih-historical-recalls'
import {HISTORICAL_MAR_COMPLEMENT_FIXTURES} from '../data/cih-historical-mar-contract'
import {historicalMarComplements} from '../data/cih-historical-mar-complements'
import {seedWellnessPaperFiles} from '../data/cih-wellness-paper-source'
import {WellnessPaperRuntimeContext,CihWellnessPaperReporter} from '../screens/CihWellnessPaperWindows'
import {enableWellnessSource} from '../data/cih-wellness-source'
import {WELLNESS_FIXTURES} from '../data/cih-wellness-contract'
import {CihWellnessSourceReporter} from '../screens/CihWellnessSourceReporter'
import {aefiManagerProfile} from '../data/cih-aefi-manager-outgoing'
import {CihAefiManagerBridge} from '../screens/CihAefiManagerOutgoing'
import {enableSourceFaxMoisFollowup,SOURCE_FAX_MOIS_FIXTURES} from '../data/cih-sendfax-mois-followup'
import {CihSendfaxMoisFollowupReporter} from '../screens/CihSendfaxMoisFollowupReporter'
import {enablePerinatalNpConnection} from '../data/cih-perinatal-connection-source'
import {CihPerinatalConnectionReporter} from '../screens/CihPerinatalConnectionSource'
import {enableCdxSource,cdxQualitySource} from '../data/cih-cdx-quality-source'
import {CihCdxQualityReporter,CihCdxInbound,CihCdxNavigator,CihCdxDocument,CihCdxWorkspace} from '../screens/CihCdxQualitySource'
import {configureCiiOoj} from '../data/cih-cii-ooj-source'
import {CihCiiOojBridge} from '../screens/CihCiiOojSource'
import {configureCiiPcpSource} from '../data/cih-cii-pcp-source'
import {CihCiiPcpSourceBridge,CihCiiPcpSavedDocuments} from '../screens/CihCiiPcpSourceWindows'
import {seedPhaseIILegacyAliases} from '../data/cih-phaseii-legacy-demographic'
import {seedIntake157Plan} from '../data/cih-intake157-plan'
import {CihIntake157PlanReporter} from '../screens/CihIntake157PlanReporter'
import {seedCareContactRoi} from '../data/cih-care-contact-roi'
import {CihCareContactRoiReporter} from '../screens/CihCareContactRoiReporter'
import {mhkStructuralShortcut} from './cih-mhk-shortcut'
import {censusInitialEncounterSession,recordCensusEncounterSession} from '../data/cih-census-encounters'
import {TB_COMPLEMENT_FIXTURES,enableTbScreeningComplement} from '../data/cih-tb-screening-complements'
import {CihTbScreeningComplementBridge} from '../screens/CihTbScreeningComplementBridge'
import {aefiAnalystProfile} from '../data/cih-aefi-analyst-handoff'
import {CihAefiAnalystBridge} from '../screens/CihAefiAnalystBridge'
import {renewal2016Profile} from '../data/cih-renewal2016-source'
import {aefiHistoricalDetailsProfile} from '../data/cih-aefi-historical-details'
import {CihAefiHistoricalDetailsBridge} from '../screens/CihAefiHistoricalDetailsBridge'
import {CihArchivedLabListReporter} from '../screens/CihArchivedLabListSurface'
import {birth2014Profile} from '../data/cih-birth2014-source'
import {CihBirth2014Bridge,CihBirth2014Conditions} from '../screens/CihBirth2014Windows'
import {POSTCOVID_FIXTURES} from '../data/cih-postcovid-contract'
import {seedPostCovidSource,disablePostCovidSource,isPostCovidSource} from '../data/cih-postcovid-source'
import {CihPostCovidSourceReporter} from '../screens/CihPostCovidSourceReporter'
import {CihPostCovidDocumentsPanel} from '../screens/CihPostCovidSourceWindows'
import {CIH_ARCHIVED_LAB_FIXTURES} from '../data/cih-archived-labs-contract'
import {seedCihArchivedLabs} from '../data/cih-archived-labs'
import {CihArchivedLabReporter} from '../screens/CihArchivedLabExchange'
import {CihNhvcAssessmentOrders} from '../screens/CihNhvcAssessmentOrders'
import {enableCihPhaseIICompositions} from '../data/cih-phaseii-compositions'
import {enableTbRecommendationSource,disableTbRecommendationSource,TB_CURRENT_CONSULT_FIXTURE,cihTbRecommendations,tbRecommendationOutcomes,type TbRecommendationScenario} from '../data/cih-tb-recommendation-followups'
import {CihNhvcWelcomeSource} from '../screens/CihNhvcWelcomeSource'
import {seedCihCcmExistingElectronicConsent} from '../data/cih-ccm-consent-source'
import {CihCovidRegistrationStation} from '../screens/CihCovidRegistrationStation'
import {seedCovidStation,STATION_PROVIDER,STATION_OFFSET} from '../data/cih-covid-station'
import {seedCihCtbRouting} from '../data/cih-ccm-ctb-routing-source'
import type {CihCtbRouteValue} from '../data/cih-ccm-ctb-routing-contract'
import {enableMhkScheduling,mhkScheduling,mhkSchedulingSnapshot,type MhkSchedulingCase} from '../data/cih-mhk-scheduling'
import {seedCihCcmExistingService} from '../data/cih-ccm-service-source'
import {enableCihMhsu2017} from '../data/cih-mhsu-2017-source'
import {seedCihCcmReceivedPcr} from '../data/cih-ccm-measure-source'
import {seedAefiRecommendationReturn,aefiReturnEnabled,aefiReturnOutcomes} from '../data/cih-aefi-recommendation-return'
import {sourceFax,sourceFaxOutcomes,enableSourceFax,type SourceFaxRole} from '../data/cih-sendfax-source'
import {seedCihCcmSiblingHistory} from '../data/cih-ccm-sibling-source'
import {enableMhkSource,type MhkSourceScenario} from '../data/cih-mhk-source'
import {enablePrenatalDraftF4} from '../data/cih-prenatal-draft-f4'
import {CihPerinatalDraftF4Source} from '../screens/CihPerinatalDraftF4'
import {CihSeasonalMar2014} from '../screens/CihSeasonalMar2014'
import {resetSeasonalMar} from '../data/cih-seasonal-mar-source'
import {CihPhoneAlertSource} from '../screens/CihPhoneAlertSource'
import {CIH_PROGRAMME_FIXTURES,seedCihProgramme} from '../data/cih-programme-source'
import {enableCare52,isCare52} from '../data/cih-careplan52-source'
import {enableIcyOpsReports} from '../data/cih-icy-operational-reports'
import {CihProgrammeSourceReporter} from '../screens/CihProgrammeSourceReporter'
import {seedCovidProcedure,type CovidProcedureKind} from '../data/cih-vaccination-procedures'
import {CihVaccinationProcedureTools} from '../screens/CihVaccinationProcedures'
import {enableTbCurrentInitial,isTbCurrentInitial} from '../data/cih-tb-current-initial'
import {CihTbCurrentInitialConditions} from '../screens/CihTbCurrentInitialConditions'
import {seedTbContactSource} from '../data/cih-tb-contact-tracing'
import {CihTbIndexConditions} from '../screens/CihTbIndexConditions'
import {enableClericalPhaseTwo} from '../data/cih-clerical-phase-two'
import {enableCihIptNotificationSource} from '../data/cih-ipt-notification-source'
import {CihIptNotificationReporter} from '../screens/CihIptNotificationSource'
import {enableNhvcResultsSource,type NhvcResultCase} from '../data/cih-nhvc-results-source'
import {seedBpmhComplement,clearBpmhComplement,type BpmhComplementKind} from '../data/cih-nhvc-bpmh-complements'
import {seedNhvcBpmh} from '../data/cih-nhvc-bpmh'
import {CihNhvcBpmhTools} from '../screens/CihNhvcBpmh'
import {enableInactivationSource,type InactivationCase} from '../data/cih-inactivation-source'
import {seedNhvcGuide,type NhvcGuideKind} from '../data/cih-nhvc-guides'
import {CihNhvcGuideTools} from '../screens/CihNhvcGuideTools'
import {seedCihRcdRetain} from '../data/cih-rcd-source-forms'
import {seedTbAdherence} from '../data/cih-tb-adherence'
import {enablePrenatalVc} from '../data/cih-prenatal-vc'
import {CihPrenatalVcSource} from '../screens/CihPrenatalVc'
import {CihPowerChartCarePlanReporter} from '../screens/CihPowerChartCarePlanSource'
import {enableCihPowerChartCarePlanSource} from '../data/cih-powerchart-careplan-source'
import '../screens/CihCdxTeamSource'
import {enableCihCdxTeamSource} from '../data/cih-cdx-team-source'
import {seedCovidClinic} from '../data/cih-vaccination-clinic'
import {seedCovidHimRecords} from '../data/cih-vaccination-waitlist'
import {CihVaccinationClinic} from '../screens/CihVaccinationClinic'
import {CihVaccinationWaitlist} from '../screens/CihVaccinationWaitlist'
import {CihWdnyDocumentsPanel} from '../screens/CihWdnyWindows'
import {enableWdnySource,isWdnyChart,wdnySource,wdnySnapshot,wdnyShortcut} from '../data/cih-wdny-source'
import {configureCihCcmSource,type CihCcmKind} from '../data/cih-ccm-source'
import {seedCihHim,cihHim} from '../data/cih-him-rcd'
import {CihCppConfigurationReport} from '../data/cih-cpp-configuration'
import {CihWebformSourceFolder} from '../screens/CihWebformSourceFolder'
import {CihPrenatalSourceBridge} from '../screens/CihArchivedPrenatalForm'
import {CihAntenatalDocuments} from '../screens/CihAntenatalSource'
import {CihAntenatalRasterDocuments} from '../screens/CihAntenatalRaster'
import {seedCensusScanning} from '../data/cih-census-scanning'
import {CihStiAttachmentDialog} from '../screens/CihStiForms'
import {seedCihRcdSource} from '../data/cih-rcd-source'
import {CihRcdSourceReporter} from '../screens/CihRcdSourceWindows'
import {seedCihCommunication} from '../data/cih-additional-source-followups';
import {configureCihStiCovid,type CihStiCovidKind} from '../data/cih-sti-covid-source'
import {seedCensusClosure} from '../data/cih-census-closure'
import {seedCensusEncounter} from '../data/cih-census-encounters'
import {seedCihDocumentationCensus} from '../data/cih-documentation-census'
import {CihAccessReasonAlerts} from '../screens/CihDocumentationCensus'
import {enableCihDeterminantsSource} from '../data/cihDeterminantsSource'
import {enableCihCoreDataset} from '../data/cih-core-datasets'
import {cihCppSourceProfile,cihCppConfiguration} from '../data/cih-cpp-source'
import {sourceTemplateProfile} from '../data/cih-template-media'
import {dragTemplateMedia} from './template-media-input'
import {levelsetStore} from '../data/cih-level-set'
import '../screens/CihLevelsetWorksheet'
import {CihAai2014Folder} from '../screens/CihAai2014'
import {enableHistoricalClinical} from '../data/cihHistoricalClinicalContrasts'
import {CihOrganizations2014Folder} from '../screens/CihOrganizations2014'
import {resetCihOrganizations2014} from '../data/cihOrganizations2014'
import {historicalAefiProfile} from '../data/cih-historical-immunization'
import {CihHistoricalWaiting,CihHistoricalAlerts} from '../screens/CihHistoricalAdmin'
import {cihHistoricalOcrSeed} from '../data/cih-historical-ocr'
import {seedCihMultiReportSource} from '../data/cih-multi-report-source'
import {seedCihNarrative2014} from '../data/cihNarrative2014'
import {cihPreferenceStandardProfile} from '../data/cih-preference-source'
import {seedCihQuickEntrySource} from '../data/cih-quick-entry-source'
import {stopCihSavedReminder} from '../data/cih-saved-reminders'
import {seedCihWrongNotes} from '../data/cihWrongNotes'
import { cihOrderWorkflowProfile } from '../data/cih-order-workflow'
import { enableCihFallsSource } from '../data/cih-source-measure-panels'
import '../screens/CihLabRequestWindow'
import '../screens/CihRncSerology'
import '../screens/CihOatPapers'
import '../screens/CihMrrSourceAudit'
import { enableCihMrrSource } from '../data/cih-mrr-source'
import {seedCihFullQuality,type CihQualityFamily} from '../data/cih-quality-full-source'
import {CihFullQualityRecords} from '../screens/CihFullQualityRecords'
import { seedCihQualityReview } from '../data/cihQualityReview'
import { CihFamilyHistoryView } from '../screens/CihFamilyHistoryView'
import { cihEncounterProcedureProfile } from '../data/cihEncounterMetadata'
import '../screens/CihChrStarterDashboard'
import '../screens/CihManualConsultWindows'
import { seedCihManualConsultDistribution } from '../data/cihManualConsultDistribution'
import { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState, type ReactNode } from 'react'
import { MoisDesktopProvider } from '../screens/dialogKit'
import { currentEnvironment, requestedEnvironment, setMoisEnvironment } from '../data/environment'
import { attachConfirmBadges, confirmCurrentCss, confirmCurrentShown } from './confirmCurrent'
import { basketFolders } from '../data/basket'
import { resetSessionStores } from '../data/sessionStore'
import { billingAdminViews } from '../data/billingAdmin'
import { chartRowsFor } from '../data/chart-records'
import { hasChartExport, loadChartExport } from '../data/charts'
import { chartScreens, moduleScreens, schedulerScreens, type ChartScreen } from '../data/chartScreens'
import { clinicListSpecs } from '../data/clinicManagement'
import {
  apptStatusOf, billedCount, bookedCount, dayRows, encounterOf, offsetOfStamp, providerOfSlug,
  schedulerKitAction, schedulerSnapshot, schedulerStore, useSchedulerStore,
} from '../data/schedulerStore'
import { SCHEDULER_EXTRA_NODES, SchedulerExtraView } from '../screens/scheduler/SchedulerExtraView'
import { designerNodes } from '../data/designerSection'
import {
  adminTree, billingTree,
  exchangeTree, makeMainMenu, makeStatusCells, modules,
  patientChartTree, reportsTree, schedulerTree, workspaceTree,
  type CarePlanKey, type PBScaleMode, type PBTextMode, type PBTheme
} from '../data/mois'
import { PatientProvider } from '../data/patient-context'
import { dueOpeningReminders, dueEventReminders, type OpeningReminder } from '../data/opening-reminders'
import { stopCihSavedRecall } from '../data/cih-saved-recalls'
import {
  DEFAULT_CHART, MOIS_TODAY, findPatient, normalizePatient,
  stepChart,
  patients as trainingRoster,
  type Patient,
} from '../data/patients'
import { printReportByMenu, type PrintReport } from '../data/printReports'
import { reportScreens } from '../data/reportScreens'
import { taskScreens } from '../data/tasks'
import { userManagementNodes } from '../data/userManagement'
import { adminListNodes } from '../data/adminLists'
import { AdminListsView } from '../screens/AdminListsView'
/* Designer Section ▸ Quick Entry (art. 3071982) and its template store */
import { QuickEntryListView } from '../screens/QuickEntryListView'
import { resetConcepts } from '../data/concepts'
import {
  PBInstrumentationProvider, PBMdiHost, PBMdiProvider, PBMenuBar, PBMessageBox, PBModuleBar, PBStatusBar, PBTree, PBWindow,
  pbSlug, useMdi, usePBWindowDriver, type PBBox, type PBInstrumentationPayload, type PBResizeEdge, type PBTreeNode, type PBWindowClass,
  PBScaleOverlay,
} from '../pb'
import '../pb/kit.css'
import { AddAttachmentDialog } from '../screens/AddAttachmentDialog'
import { AdvanceChartSearchDialog } from '../screens/AdvanceChartSearchDialog'
import { AdvancedLookupDialog } from '../screens/AdvancedLookupDialog'
import { BasketFolderView } from '../screens/BasketFolderView'
import { BillingAdminView } from '../screens/BillingAdminView'
import { InvoiceView, SentMspView, UnsentMspView } from '../screens/BillingViews'
import { CarePlanSummaryView } from '../screens/CarePlanSummaryView'
import { SummarySettingsView } from '../screens/SummarySettingsView'
import { CarePlanView } from '../screens/CarePlanView'
import {
  InboundMessagesView, OutboundMessagesView, PatientMessageDetailWindow, RecordNavigatorWindow,
} from '../screens/CdxMessageViews'
import { ChartNavigatorWindow } from '../screens/ChartNavigatorWindow'
import { ChartSectionView } from '../screens/ChartSectionView'
import { ClaimPromptDialog, type ClaimPrompt } from '../screens/ClaimPromptDialog'
import { ClinicalReportView } from '../screens/ClinicalReportView'
import { ClinicListView } from '../screens/ClinicListView'
import { DayGridView } from '../screens/DayGridView'
import { DemographicsView } from '../screens/DemographicsView'
import { seedCihDemographics } from '../screens/cih-demographics-session'
import { tutorialShortcut } from './keyboard-input'
import { drawTrainingStroke } from './stroke-input'
import { CihMoisAccessView } from '../screens/CihMoisAccessView'
import { cihRegistrationStore, useCihRegisteredPatients } from '../data/cih-registration-session'
import { cihFacilitySourceProfile } from '../data/cihFacilitySource'
import { enableCihIndigenousIdentity } from '../data/cih-indigenous-identity'
import { seedCihDentalPhoneDischarge } from '../data/cih-dental-phone-discharge'
import { seedCihMergedForms } from '../data/cihMergedForms'
import { seedCihAdoptionWorksheet } from '../data/cihAdoptionWorksheet'
import { CIH_CLINICAL_PATIENTS, CIH_CLINICAL_ADDITIONAL_PATIENTS } from '../data/cih-clinical-patients'
import { CihMoisBugReportView } from '../screens/CihMoisBugReportView'
import { cihDocuments } from '../data/cih-document-session'
import { CihHealthConditionsFolder } from '../screens/CihHealthConditionsFolder'
import { CihCurrentRiskConditionsFolder } from '../screens/CihCurrentRiskConditionsFolder'
import { CihFacilityAdmissions, seedCihFacilityAdmissions } from '../screens/cih-facility-admissions'
import { DesignerSectionView } from '../screens/DesignerSectionView'
import { DeterminantsView } from '../screens/DeterminantsView'
import { EncounterWindow, type EncounterRecord } from '../screens/EncounterWindow'
import { EXCHANGE_NODES, ExchangeView } from '../screens/ExchangeView'
import { seedDaySheetPractice } from '../data/daySheet'
import { seedEncounterDeletion } from '../data/encounterDeletion'
import { EMPTY_SESSION, encounterRowById, performEncounterAction } from './encounterArea'
import { FindPatientDialog } from '../screens/FindPatientDialog'
import { GoalDialog } from '../screens/GoalDialog'
import { GoalsView } from '../screens/GoalsView'
import { GroupVisitView } from '../screens/GroupVisitView'
import { LetterSetupWindow, SelectLetterTemplateDialog, startLetter } from '../screens/LetterFlow'
import { LetterWriterWindow } from '../screens/LetterWriterWindow'
import { LoginDialog } from '../screens/LoginDialog'
import { LockoutStatusReporter, registerLockoutWindows } from '../screens/LockoutWindows'
import { registerNotificationServiceWindows } from '../screens/NotificationServiceWindows'
import { MarView } from '../screens/MarView'
import { MedicationView, PrintHistoryView } from '../screens/MedicationView'
import { ProviderWorkloadView, UserManagementLanding } from '../screens/ModuleLandingViews'
import '../screens/NewAppointmentDialog'
import { NotificationView } from '../screens/NotificationView'
import { OrderLinkingServiceDialog } from '../screens/OrderLinkingServiceDialog'
import { OpeningChartReminderDialog } from '../screens/OpeningChartReminderDialog'
import { EncounterListView, OrderView } from '../screens/OrderView'
import { PatientSummaryView } from '../screens/PatientSummaryView'
import { RichtextReportWindow, SelectionParameterDialog } from '../screens/PrintFlow'
import { ReportListView } from '../screens/ReportListView'
import { ReviewingDialog } from '../screens/ReviewingDialog'
import { SchedulerView, daybookOffsetAfter, daybookStamp, type DaybookMove } from '../screens/SchedulerView'
import { ServiceEventDialog } from '../screens/ServiceEventDialog'
import { SystemSettingsView } from '../screens/SystemSettingsView'
import { TagToCarePlanDialog } from '../screens/TagToCarePlanDialog'
import { TaskListView } from '../screens/TaskListView'
import { UserManagementView } from '../screens/UserManagementView'
import { WaitingListView } from '../screens/WaitingListView'
import { WaitingListSummaryView } from '../screens/scheduler/WaitingListSummaryView'
import { WorkspaceSummaryView, SourceRefreshBasketView } from '../screens/WorkspaceSummaryView'
import { AreaWindowLayer, AreaWindowProvider, isAreaWindow } from '../screens/areaWindowRegistry'
import { ActiveEncounterProvider } from '../screens/ActiveEncounterWindow'
import '../screens/areaWindows.register'
import { FolderViewLayer, isFolderView } from '../screens/folderViewRegistry'
import '../screens/folderViews.register'
import { reportNavigatorRows } from '../data/reportParams'
import { useWorkspaceStore } from '../data/workspaceStore'
import { workspaceItemCounts } from '../data/workspaceLists'
import { setFrameNodeOpener } from './frame-nav'
import { WorkspaceSettingsView } from '../screens/WorkspaceSettingsView'
import { FavouriteMedicationListView } from '../screens/FavouriteMedicationListView'
import { MOIS_CLASSIC_NO_CHART_FIXTURE, MOIS_CLASSIC_TUTORIAL_CHART, launchModeOfFixture, resolveMoisClassicFixture, type MoisClassicLaunchStart } from './manifest'
import { LaunchModeHost } from '../screens/LaunchModeWindows'
import { ScreenWindowProvider, isScreenWindow, type ScreenWindow } from './screen-windows'
import '../screens/screen-windows-register'
import { AppliedWorkspaceSharing } from '../screens/CihReportsWorkspaceWindows'
import { AppliedPrinterSettings } from '../screens/ComputerSettingsWindow'
import { ScreenStateProvider, mergeScreenReports, type ScreenReport, type ScreenReporter } from './screen-state'
import { promptCurrentField, useMoisHotkeys } from './hotkeys'
import { setFieldValue } from './field-input'
import { anchoredControl } from './anchored-control'
import { auditAnswerFor, currentAuditTarget, describeAuditTarget, fieldSlugOf, findControlForEntry } from './field-audit'
import { FieldAuditLayer, type FieldAuditStep } from '../screens/FieldAuditWindows'
import { DesktopProviderField } from '../screens/ChartBasicsWindows'
import type { HostRecord, HostShellApi, HostShellProps, HostValue } from './types'
/* Registers each module's menu overrides. Imported last, from the frame
   rather than from data/mois.tsx: the menu files import data that imports
   data/mois.tsx, and loading them from inside it made an import cycle. */
import '../data/menus/register'

/* ============================================================================
   MoisClassicShell — the MOIS MDI frame as an embeddable, instrumented host.

   The standalone viewer and Webforms' tutorial stage both render this. What
   the host page gets back:

   - `onAction`     every navigation the learner makes, as `host.mois.*`
                    semantic actions with slug-only payloads;
   - `onStateChange` the frame's structural state (module, node, view, tab,
                    dialog, open windows, theme) for practice checks;
   - `onReady(api)` `perform()` replays any manifest action so autoplay and
                    resume work without simulated clicks on hidden controls;
   - `data-tutorial-id` anchors on the desktop, navigator, work area, every
                    tree node, module button, command button, tab and menu item.
   ========================================================================= */

type View =
  /* 'closed': Close Window shut the sheet; the work area is empty until a
     tree node is opened again */
  | 'closed'
  | 'cihaccess'
  | 'cihbugreport'
  /* Administration's Prompt / Selection List, Chart Summary and Codeset
     windows (screens/AdminListsView.tsx) */
  | 'adminlist'
  | 'providerworkload' | 'userlanding' | 'summary' | 'order' | 'encounters' | 'scheduler' | 'demographics' | 'notifications'
  | 'groupvisit' | 'careplan' | 'goals' | 'imaging' | 'resourcebook' | 'section' | 'daygrid' | 'rx' | 'ltm' | 'printhx' | 'waitsummary' | 'waitprov' | 'waitres' | 'report' | 'mar' | 'determinants' | 'settings' | 'wssummary' | 'reportlist' | 'unsentmsp' | 'sentmsp' | 'invoice' | 'basket' | 'billingadmin' | 'tasklist' | 'cliniclist' | 'designer' | 'cdxinbound' | 'cdxoutbound' | 'usermgt'
  /* Scheduler ▸ Reservation Blocks and Shift Manager (screens/scheduler) */
  | 'schedx'
  /* Workspace ▸ My Settings: Workspace Settings, Favourite Medication List */
  | 'wssettings' | 'favmeds'
  /* every Data Exchange folder's own window (screens/ExchangeView.tsx) */
  | 'exchange'
  /* Administration ▸ Designer Section ▸ Quick Entry (screens/QuickEntryListView.tsx) */
  | 'quickentry'
  /* a node registered in screens/folderViewRegistry.ts */
  | 'folder'

/* The MDI window classes this frame can instantiate. Each is opened by key,
   so the same record never opens twice. */
const WINDOW_CLASSES: Record<string, PBWindowClass> = {
  encounter: EncounterWindow,
}

/* the Administration / frame windows registered by id (see the files) */
registerLockoutWindows()
registerNotificationServiceWindows()

const DEFAULT_EXPANDED = [
  'summary', 'allergy', 'rx', 'issues', 'careplan', 'forms',
  'prov', 'res', 'waiting', 'blocks', 'shift',
  'ws-basket', 'ws-tasklist', 'ws-board', 'ws-settings', 'dx-manual', 'dx-interfaces',
  /* the Administration sections that have screens behind them. The annotated
     master capture shows every section open; the rest stay shut until they
     are more than a labelled fallback. */
  'ad-user-mgt', 'ad-clinic-mgt', 'ad-designer', 'ad-config',
  /* open in the v02.31.23 captures too (user capture 2026-09-25 #48, #50, #54) */
  'ad-address-book', 'ad-prompts', 'ad-external',
  /* the Billing tree draws no +/- boxes in any capture: it is always open */
  'bl-msp', 'bl-pbf', 'bl-lfp', 'bl-pas',
]

const MODULE_TREES: Record<string, { tree: PBTreeNode[]; label: string; first: string }> = {
  chart:     { tree: patientChartTree, label: 'Patient Chart',  first: 'orders' },
  workspace: { tree: workspaceTree,    label: 'Workspace',      first: 'ws-summary' },
  scheduler: { tree: schedulerTree,    label: 'Scheduler',      first: 'p-daybook' },
  billing:   { tree: billingTree,      label: 'Billing',        first: 'bl-unsent' },
  admin:     { tree: adminTree,        label: 'Administration', first: 'ad-settings' },
  exchange:  { tree: exchangeTree,     label: 'Data Exchange',  first: 'dx-orders' },
  reports:   { tree: reportsTree,      label: 'Reports',        first: 'rp-list' },
}

/* Tree nodes that have a screen behind them. Everything else falls back to
   the shared chart-section window, the way an unimplemented MOIS node lands
   somewhere. */
const ROUTES: Record<string, View> = {
  prov: 'providerworkload',
  'ad-user-mgt': 'userlanding',
  'ad-settings': 'settings',
  'ws-summary': 'wssummary',
  'ws-set-workspace': 'wssettings',
  'ws-set-meds': 'favmeds',
  'rp-list': 'reportlist',
  ...Object.fromEntries(basketFolders.map((f) => [f.id, 'basket' as View])),
  ...Object.fromEntries(billingAdminViews.map((v) => [v.node, 'billingadmin' as View])),
  ...Object.fromEntries(taskScreens.map((t) => [t.node, 'tasklist' as View])),
  ...Object.fromEntries(clinicListSpecs.map((v) => [v.node, 'cliniclist' as View])),
  ...Object.fromEntries(designerNodes.map((n) => [n, 'designer' as View])),
  ...Object.fromEntries(userManagementNodes.map((n) => [n, 'usermgt' as View])),
  ...Object.fromEntries(adminListNodes.map((n) => [n, 'adminlist' as View])),
  ...Object.fromEntries(EXCHANGE_NODES.map((n) => [n, 'exchange' as View])),
  'dx-inbound-msg': 'cdxinbound',
  'ad-quick-entry': 'quickentry',
  'dx-outbound-msg': 'cdxoutbound',
  'bl-unsent': 'unsentmsp',
  'bl-sent': 'sentmsp',
  'bl-invoices': 'invoice',
  summary: 'summary',
  orders: 'order',
  demographic: 'demographics',
  notifications: 'notifications',
  encounters: 'encounters',
  group: 'groupvisit',
  goals: 'goals',
  imaging: 'report',
  consults: 'report',
  procedures: 'report',
  paper: 'report',
  measures: 'report',
  mar: 'mar',
  determinants: 'determinants',
  /* allergy (Allergy / Intolerances) is the folder summary registered by
     screens/FolderSummaryView.tsx (2026-09-29 TRAINING capture c03): a
     ROUTES entry here would shadow the registry */
  reaction: 'report',
  admissions: 'report',
  interventions: 'report',
  famhx: 'report',
  alerts: 'report',
  conditions: 'report',
  socialhx: 'report',
  barriers: 'report',
  resources: 'report',
  prefs: 'report',
  events: 'report',
  rx: 'rx',
  ltm: 'ltm',
  printhx: 'printhx',

  'p-daybook': 'scheduler',
  res: 'resourcebook',
  waiting: 'waitsummary',
  'w-prov': 'waitprov',
  'w-res': 'waitres',
  'r-daybook': 'resourcebook',
  ...Object.fromEntries(SCHEDULER_EXTRA_NODES.map((n) => [n, 'schedx' as View])),
}

/* the multi-column day and week views share one grid component */
const DAY_GRIDS: Record<string, { columns: number; mode: 'day' | 'week'; title: string }> = {
  'p-week1':  { columns: 1, mode: 'week', title: 'Week View - 1 Provider' },
  'p-day1':   { columns: 1, mode: 'day',  title: 'Day View - 1 Provider' },
  'p-day3':   { columns: 3, mode: 'day',  title: 'Day View - 3 Providers' },
  'p-day8':   { columns: 8, mode: 'day',  title: 'Day View - 8 Providers' },
  'r-week1':  { columns: 1, mode: 'week', title: 'Week View - 1 Resource' },
  'r-day3':   { columns: 3, mode: 'day',  title: 'Day View - 3 Resources' },
  'r-day8':   { columns: 8, mode: 'day',  title: 'Day View - 8 Resources' },
}

/* a module tree's root node opens that module's landing screen */
/* A module tree that hangs off one root node opens that root's first child.
   Administration has no single root — its folders sit at the top level. */
const MODULE_ROOTS: Record<string, string> = {}

/* six tree nodes share one window, bound to a different DataWindow each */
const CARE_PLAN: Record<string, CarePlanKey> = {
  needs: 'needs',
  actions: 'actions',
  barriers: 'barriers',
  risks: 'risks',
  conditions: 'conditions',
}

/** The ids of every ancestor of `id` in `nodes`, root first; null when absent. */
function ancestorsOf(nodes: PBTreeNode[], id: string, trail: string[] = []): string[] | null {
  for (const node of nodes) {
    if (node.id === id) return trail
    if (node.children) {
      const found = ancestorsOf(node.children, id, [...trail, node.id])
      if (found) return found
    }
  }
  return null
}

/** A node's caption, for the window a node with no screen of its own opens. */
function labelOf(nodes: PBTreeNode[], id: string): string | null {
  for (const node of nodes) {
    if (node.id === id) return node.label
    const found = node.children ? labelOf(node.children, id) : null
    if (found) return found
  }
  return null
}

/**
 * The window a tree node opens when nothing purpose-built is registered for
 * it. MOIS has a window behind every node; the emulator has one behind most,
 * so the rest get a list captioned with the node's own name rather than
 * whatever screen happened to be showing. Without this a node falls through to
 * the Order window and reads as the wrong screen entirely.
 */
function fallbackScreen(label: string): ChartScreen {
  return {
    title: label,
    noEncounter: true,
    noPatient: true,
    placeholder: true,
    commands: ['Close Window'],
    columns: [],
  }
}

/** Other captions a Record-menu command goes by on some windows. */
const COMMAND_CAPTIONS: Record<string, string[]> = { 'new-record': ['new'], 'delete-record': ['delete'] }

/** Which module tree holds `id`. */
function moduleOfNode(id: string): string | null {
  for (const [module, { tree }] of Object.entries(MODULE_TREES)) {
    if (ancestorsOf(tree, id)) return module
  }
  return null
}

const cx = (...v: (string | false | undefined | null)[]) => v.filter(Boolean).join(' ')

/* ---------------------------------------------------------------------------
   The frame window's geometry.

   Maximised it fills the desktop with the inset a Windows app keeps; restored
   it is an ordinary movable, resizable window whose `MIN_W` is the width below
   which the PowerBuilder window stops shrinking and the desktop scrolls
   instead — real MOIS behaves the same way, and it is worth being able to see.

   A *maximised* window keeps no minimum: a maximised Windows app never hangs
   off its desktop. Holding one there pushed the right edge of the work area —
   the summary grid's Hyperlink column among it — past the stage's own edge on
   any pane narrower than MIN_W, which is the one place the emulator was
   showing less than MOIS would.
   ------------------------------------------------------------------------ */
/** The desktop margin the frame keeps when maximised. Exported because a
    viewer that wants the window at a painted size has to size the desktop
    around it. */
export const FRAME_INSET = { left: 24, top: 18, bottom: 18 }
/* The narrowest MOIS actually paints this window at. Both 1000px-wide
   captures (`reference/patient-summary-3598.png`, `-3924.png`) show every
   grid column inside the frame at that width, so 1180 was too wide a floor —
   it made the emulator refuse a window size the real client uses. */
const MIN_W = 1000
const MIN_H = 420

type Rect = { left: number; top: number; width: number; height: number }

/* useLayoutEffect where there is a DOM, so the window is placed before the
   first paint rather than jumping from maximised to its painted size. */
const useIsoLayoutEffect = typeof window === 'undefined' ? useEffect : useLayoutEffect

function useFrameGeometry(
  desktopRef: React.RefObject<HTMLDivElement | null>,
  windowSize?: { width: number; height: number },
) {
  const inset = FRAME_INSET
  /* A host that knows what size the real window is painted at opens it at
     that size on its desktop; otherwise the frame starts maximised, which is
     how the standalone viewer and the older stages come up. */
  const [maximized, setMaximized] = useState(!windowSize)
  const [rect, setRect] = useState<Rect | null>(null)

  useIsoLayoutEffect(() => {
    if (!windowSize) return
    const desktop = desktopRef.current
    if (!desktop) return
    const place = () => {
      const width = Math.min(windowSize.width, desktop.clientWidth)
      const height = Math.min(windowSize.height, desktop.clientHeight)
      setRect({
        left: Math.max(0, Math.round((desktop.clientWidth - width) / 2)),
        top: Math.max(0, Math.round((desktop.clientHeight - height) / 2)),
        width,
        height,
      })
    }
    /* A desktop with no size yet — a hidden pane or background tab, a
       collapsed container — would open the window at 0 x 0 and keep it
       there, since the rect is only taken once. Wait for a real size. */
    if (desktop.clientWidth > 0 && desktop.clientHeight > 0) { place(); return }
    if (typeof ResizeObserver === 'undefined') return
    const observer = new ResizeObserver(() => {
      if (desktop.clientWidth > 0 && desktop.clientHeight > 0) { observer.disconnect(); place() }
    })
    observer.observe(desktop)
    return () => observer.disconnect()
    /* only where the window opens: a resize moves the desktop under it, the
       way it does under a real window, and `current()` keeps it on screen */
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])
  /** The box the window occupies now, whether maximised or not. */
  const current = useCallback((): Rect => {
    const desktop = desktopRef.current
    const width = desktop?.clientWidth ?? MIN_W + 48
    const height = desktop?.clientHeight ?? MIN_H + 36
    if (!maximized && rect) {
      /* A restored window is kept on its desktop. Its rect outlives the
         desktop it was dragged on — a stage resized around it, a pane
         narrowed, a hot reload that keeps state — and a window parked off the
         bottom right of a smaller desktop is unreachable, since the title bar
         you would drag it back by is the part that is gone. Windows itself
         pulls windows back on a resolution change for the same reason. */
      const w = Math.min(rect.width, Math.max(MIN_W, width))
      const h = Math.min(rect.height, Math.max(MIN_H, height))
      return {
        width: w,
        height: h,
        left: Math.max(0, Math.min(rect.left, width - w)),
        top: Math.max(0, Math.min(rect.top, height - h)),
      }
    }
    return {
      left: inset.left,
      top: inset.top,
      width: Math.max(MIN_W, width - inset.left * 2),
      height: Math.max(MIN_H, height - inset.top - inset.bottom),
    }
  }, [desktopRef, inset, maximized, rect])

  const toggleMaximized = useCallback(() => {
    /* restoring down for the first time: come back a little smaller, the way
       a window remembers a size it has never actually had yet. Computed out
       here — a setState inside another one's updater does not run reliably. */
    if (maximized && !rect) {
      const box = current()
      setRect({
        left: box.left + 20,
        top: box.top + 16,
        width: Math.max(MIN_W, Math.round(box.width * 0.86)),
        height: Math.max(MIN_H, Math.round(box.height * 0.88)),
      })
    }
    setMaximized((was) => !was)
  }, [current, maximized, rect])

  /* The move and the resize are the window driver's (pb/window-driver): while
     the pointer is down the box goes straight to the window's element, and
     `rect` takes the final one on release. */
  const driver = usePBWindowDriver()
  const gesture = useCallback((event: React.PointerEvent<HTMLElement>, start: Rect) => {
    const win = event.currentTarget.closest<HTMLElement>('.pb-window')
    return {
      rect: { x: start.left, y: start.top, width: start.width, height: start.height },
      place: (box: PBBox) => {
        if (win) Object.assign(win.style, { left: `${box.x}px`, top: `${box.y}px`, width: `${box.width}px`, height: `${box.height}px` })
      },
      commit: (box: PBBox) => setRect({ left: box.x, top: box.y, width: box.width, height: box.height }),
    }
  }, [])
  /** A press that starts a drag: the main button, and not on a title-bar
      button (they live inside the drag surface). */
  const pressed = (event: React.PointerEvent<HTMLElement>) => {
    if (event.button !== 0 || (event.target as HTMLElement).closest('.pb-titlebar__btn')) return false
    event.preventDefault()
    return true
  }
  /* the window stays below and right of the desktop's origin; the desktop
     scrolls to one dragged past its other edges */
  const DESKTOP = { left: 0, top: 0, right: Infinity, bottom: Infinity }

  /** The size a maximised window comes back to, so a drag has somewhere to go. */
  const restoredBox = useCallback((box: Rect): Rect => (rect ?? {
    left: box.left + 20,
    top: box.top + 16,
    width: Math.max(MIN_W, Math.round(box.width * 0.86)),
    height: Math.max(MIN_H, Math.round(box.height * 0.88)),
  }), [rect])

  /**
   * Dragging a maximised window's title bar restores it and keeps dragging,
   * the way Windows does — the pointer stays at the same place along the bar
   * so the window does not jump out from under it.
   */
  const onMovePointerDown = useCallback((event: React.PointerEvent<HTMLElement>) => {
    if (!pressed(event)) return
    let start = current()
    if (maximized) {
      const restored = restoredBox(start)
      const grip = ((event.clientX - start.left) / start.width) * restored.width
      start = { ...restored, left: event.clientX - grip, top: Math.max(0, event.clientY - 12) }
      setMaximized(false)
      setRect(start)
    }
    driver.beginMove(event, { ...gesture(event, start), keep: { area: DESKTOP, overhangLeft: false } })
  }, [current, driver, gesture, maximized, restoredBox])

  /** Dragging any edge does the same: a maximised window restores under the grip. */
  const onResizePointerDown = useCallback((edge: PBResizeEdge, event: React.PointerEvent<HTMLElement>) => {
    if (!pressed(event)) return
    const start = current()
    if (maximized) {
      setMaximized(false)
      setRect(start)
    }
    driver.beginResize(event, edge, { ...gesture(event, start), limits: { minWidth: MIN_W, minHeight: MIN_H }, area: DESKTOP })
  }, [current, driver, gesture, maximized])

  const style: React.CSSProperties = maximized
    ? {
        position: 'absolute',
        left: inset.left,
        top: inset.top,
        bottom: inset.bottom,
        width: `calc(100% - ${inset.left * 2}px)`,
      }
    : { position: 'absolute', ...current(), minWidth: MIN_W }

  return { maximized, style, toggleMaximized, onMovePointerDown, onResizePointerDown }
}

export interface MoisClassicShellProps extends HostShellProps {
  onPrintDocument?: (document: MoisBrowserPrintDocument) => Promise<void>
  /** Standalone viewer only: adds Help ▸ UI Kit gallery. */
  onOpenKit?: () => void
  /**
   * How the client area's text is rasterised (see `pb/text.css`). Omitted,
   * the frame takes `?text=pixel|tahoma` off the URL, then whatever the
   * Utilities menu last chose. Passing it pins the mode instead.
   */
  text?: PBTextMode
  /**
   * The high-DPI stretch (data/mois.tsx PBScaleMode). Omitted, the frame takes
   * `?scale=100|200` off the URL, then Maintenance ▸ Display's last choice,
   * else 200%. Passing it pins the mode.
   */
  scale?: PBScaleMode
  /**
   * Start MOIS in an alternate launch mode — Encounter Lite, My Encounters,
   * or the chooser in front of one (screens/LaunchModeWindows.tsx). Wins over
   * the fixture's own (`MOIS_CLASSIC_LAUNCH_MODES` in host/manifest.ts).
   * Omitted, with an ordinary fixture, the Main Program opens as before.
   */
  launchMode?: MoisClassicLaunchStart
}

/* --- text rasterisation, remembered ---------------------------------------
   The choice is a viewing preference rather than frame state, so it does not
   ride `onStateChange` — it lives in the URL for a link to pin and in local
   storage for the next visit.

   The frame starts in the bitmap mode. MOIS asks for Tahoma and Windows hints
   it onto the pixel grid; nothing turns that hinting on for macOS or Linux, so
   Tahoma here comes out soft and the stage stops looking like the captures.
   The bitmap reconstruction lands on the grid everywhere, which is what a
   learner should see by default — Maintenance > Text still switches back.

   The key is versioned because the old one was written on every mount, not
   only when the menu changed it, so a stored "tahoma" there recorded nothing
   but a visit. */
const TEXT_MODE_KEY = 'pb.text-mode.2'

function textModeParam(): PBTextMode | null {
  if (typeof window === 'undefined') return null
  const asked = new URLSearchParams(window.location.search).get('text')
  if (asked === 'pixel' || asked === 'bitmap') return 'pb-text--pixel'
  if (asked === 'tahoma' || asked === 'smooth') return ''
  return null
}

function initialTextMode(pinned?: PBTextMode): PBTextMode {
  const fromUrl = textModeParam()
  if (fromUrl !== null) return fromUrl
  if (pinned !== undefined) return pinned
  try {
    return window.localStorage.getItem(TEXT_MODE_KEY) === 'tahoma' ? '' : 'pb-text--pixel'
  } catch {
    return 'pb-text--pixel'
  }
}

/* The display stretch (data/mois.tsx PBScaleMode, pb/scale.css). On by
   default: the TRAINING captures the emulator is measured against are all a
   200% Windows display. `?scale=100|200` overrides; Maintenance ▸ Display
   switches and is remembered. */
const SCALE_MODE_KEY = 'pb.display-scale'

function initialScaleMode(pinned?: PBScaleMode): PBScaleMode {
  if (typeof window !== 'undefined') {
    const asked = new URLSearchParams(window.location.search).get('scale')
    if (asked === '200') return 'pb-scale--200'
    if (asked === '100') return ''
  }
  if (pinned !== undefined) return pinned
  try {
    return window.localStorage.getItem(SCALE_MODE_KEY) === '100' ? '' : 'pb-scale--200'
  } catch {
    return 'pb-scale--200'
  }
}

function rememberScaleMode(mode: PBScaleMode) {
  try {
    window.localStorage.setItem(SCALE_MODE_KEY, mode === 'pb-scale--200' ? '200' : '100')
  } catch {
    /* storage blocked — the menu still works for this visit */
  }
}

function rememberTextMode(mode: PBTextMode) {
  try {
    window.localStorage.setItem(TEXT_MODE_KEY, mode === 'pb-text--pixel' ? 'pixel' : 'tahoma')
  } catch {
    /* private mode, or storage the host has blocked — the menu still works */
  }
}

export function MoisClassicShell(props: MoisClassicShellProps) {
  /* the environment is set before any screen renders, and a change of it
     opens a fresh frame (data/environment) */
  const env = requestedEnvironment(props.environment)
  setMoisEnvironment(env)
  return (
    <PBMdiProvider>
      <MoisBrowserPrintContext.Provider value={props.onPrintDocument}>
        <Frame key={env} {...props} />
      </MoisBrowserPrintContext.Provider>
    </PBMdiProvider>
  )
}

function Frame({
  fixture, patients, chart: chartProp, onChartChange,
  onAction, onStateChange, onReady, formSlot, className, onOpenKit, text, scale, windowSize, launchMode: launchModeProp,
  loadEncounterForms, encounterFormSlot,
}: MoisClassicShellProps) {
  const start = useMemo(() => resolveMoisClassicFixture(fixture), [fixture])
  const cihDemographics = start.id.startsWith('cih-demographics') || start.id === 'cih-facility-coded-followups' || start.id === 'cih-ipt-notification-source'
  /* an alternate launch mode hides the MDI frame until Launch Main Program */
  const [initialLaunch] = useState(() => launchModeProp ?? launchModeOfFixture(start.id))
  const [mainShown, setMainShown] = useState(!initialLaunch || initialLaunch === 'main')
  /* the roster this frame can open: the host's charts, or the training set */
  const registeredPatients = useCihRegisteredPatients()
  const roster: Patient[] = useMemo(
    () => [...(CIH_CLINICAL_PATIENTS[start.id] ? [CIH_CLINICAL_PATIENTS[start.id], ...(CIH_CLINICAL_ADDITIONAL_PATIENTS[start.id] ?? [])] : patients?.length ? patients.map(normalizePatient) : trainingRoster)
      .filter(patient => !registeredPatients.some(created => created.chart === patient.chart)), ...registeredPatients],
    [patients, registeredPatients, start.id],
  )
  const [module, setModule] = useState<string>(start.module)
  const [view, setView] = useState<View>(start.view)
  const [selected, setSelected] = useState<string>(start.node)
  const [recordSelection, setRecordSelection] = useState<{ chart: string; node: string; id: string } | null>(null)
  const [expanded, setExpanded] = useState<Set<string>>(() => new Set(DEFAULT_EXPANDED))
  const mdi = useMdi()
  /* a New Record on the Encounters list, unsaved: the frame holds it so the
     tutorial layer can grade "you started one, then saved it" */
  const [encounterDraft, setEncounterDraft] = useState(false)
  /* days from the day book's opening day — the manual's Today / < / > / << / >> */
  const [daybook, setDaybook] = useState(0)
  /* whose day book is on screen — the manual's "Daybook For" field */
  const [daybookProvider, setDaybookProvider] = useState('TECHNICAL SUPPORT')
  /* the day book's current row, and the AS code set against each row */
  const [apptRow, setApptRow] = useState(0)
  /* the AS codes, bookings and bills themselves live in data/schedulerStore.ts;
     New Appointment is a registered window (screens/NewAppointmentDialog.tsx) */
  const [newApptOpen, setNewApptOpen] = useState(false)
  /* which of Billing's four "Prompt -" lookups is open, if any */
  const [claimPrompt, setClaimPrompt] = useState<ClaimPrompt | null>(null)
  /* a print in flight: first its Selection Parameter window, then the
     Richtext Report window Ok opens */
  const [printParams, setPrintParams] = useState<PrintReport | null>(null)
  const [printOutput, setPrintOutput] = useState<PrintReport | null>(null)
  /* how many basket items have been acknowledged and refreshed away */
  const [basketAck, setBasketAck] = useState(0)
  /* the open invoice: Pay Balance writes a P transaction and clears the
     balance, which is what art. 303603's "Mark an Invoice as Paid" grades on */
  const [invoicePaid, setInvoicePaid] = useState(false)
  const [serviceEventOpen, setServiceEventOpen] = useState(false)
  const [goalOpen, setGoalOpen] = useState(false)
  const [theme, setTheme] = useState<PBTheme>('')
  const [textMode, setTextModeState] = useState<PBTextMode>(() => initialTextMode(text))
  /* only a deliberate choice is remembered — see TEXT_MODE_KEY */
  const setTextMode = useCallback((mode: PBTextMode) => {
    setTextModeState(mode)
    rememberTextMode(mode)
  }, [])
  const [scaleMode, setScaleModeState] = useState<PBScaleMode>(() => initialScaleMode(scale))
  const setScaleMode = useCallback((mode: PBScaleMode) => {
    setScaleModeState(mode)
    rememberScaleMode(mode)
  }, [])
  const [loginOpen, setLoginOpen] = useState(false)
  /* the open chart: MOIS holds one at a time and every window reads it. The
     host may own it (so its own patient picker and this frame agree), in which
     case chartProp leads and onChartChange reports every change. */
  const [ownChart, setOwnChart] = useState(CIH_CLINICAL_PATIENTS[start.id]?.chart ?? (start.id.startsWith('cih-') ? MOIS_CLASSIC_TUTORIAL_CHART : DEFAULT_CHART))
  const chart = chartProp ?? (findPatient(ownChart, roster) ? ownChart : roster[0]?.chart ?? ownChart)
  /* …but MOIS opens with none loaded: Patient Summary blank and every other
     chart window refused until a chart is looked up. The host's chart is only
     which one the lookup would find; picking a chart is what loads it. */
  const [chartLoaded, setChartLoaded] = useState(start.id !== MOIS_CLASSIC_NO_CHART_FIXTURE)
  const openChart = chartLoaded ? chart : ''
  /* "Warning: No Chart Available", raised by a chart window asked for while
     no chart is loaded */
  const [noChartOpen, setNoChartOpen] = useState(false)
  const [stoppedReminders, setStoppedReminders] = useState<Set<string>>(() => new Set())
  const [reminderChart, setReminderChart] = useState<string | null>(() =>
    openChart && dueOpeningReminders(findPatient(openChart, roster), MOIS_TODAY).length ? openChart : null,
  )
  const [reminderRows, setReminderRows] = useState<OpeningReminder[]>(() => (findPatient(openChart, roster)?.reminders ?? []).filter(row => !row.stopped && row.due <= MOIS_TODAY))
  const [reminderVariant, setReminderVariant] = useState<'chart' | 'arrival' | 'booking'>('chart')
  const [lookupOpen, setLookupOpen] = useState(false)
  /* the Patient Chart's taskbar and toolbar utility windows */
  const [findPatientOpen, setFindPatientOpen] = useState(false)
  const [chartNavOpen, setChartNavOpen] = useState(false)
  const [chartNavMinimized, setChartNavMinimized] = useState(false)
  const [loadedNavigatorRows, setLoadedNavigatorRows] = useState<{ chart: string; name: string; description: string }[] | undefined>()
  const navigatorSelection = useRef('')
  const selectNavigatorChart = useCallback((next: string) => { navigatorSelection.current = next }, [])
  const navigateChart = useRef<(next: string) => void>(() => {})
  const preserveNavigator = useRef(false)
  /* the patients a Superfind found, which its Chart Navigator button loads */
  const [superfindRows, setSuperfindRows] = useState<{ chart: string; name: string; description: string }[] | undefined>()
  const [chartSearchOpen, setChartSearchOpen] = useState(false)
  const [reviewOpen, setReviewOpen] = useState(false)
  const [orderLinkOpen, setOrderLinkOpen] = useState(false)
  const [tagCarePlanOpen, setTagCarePlanOpen] = useState(false)
  const [attachmentOpen, setAttachmentOpen] = useState(false)
  const [cdxDetail, setCdxDetail] = useState(false)
  const [cdxNavigator, setCdxNavigator] = useState(false)
  const preserveCdxSourceNavigator=useRef(false)
  /* a window a screen owns (Drug Lookup, Renew, the MAR chooser…), opened
     by name — see host/screen-windows.tsx */
  const onActionRef = useRef(onAction)
  onActionRef.current = onAction
  /* Every Refresh press the tutorial is told about, oldest first. MOIS's
     Refresh re-reads what is already on screen, so it changes nothing else in
     the snapshot; this log is how a step proves its Refresh was pressed. A
     lesson grades it with a delta clause (one more entry than when the step
     began), so the press is required however many Refreshes came before. */
  const [refreshes, setRefreshes] = useState<HostRecord[]>([])
  const report_ = useCallback((id: string, payload?: HostRecord, result?: HostValue, source?: "user" | "derived") => {
    if (id === 'host.mois.command' && payload?.command === 'refresh') {
      setRefreshes((log) => [...log, { id: `refresh-${log.length + 1}` }])
    }
    onActionRef.current?.(id, payload, result, source)
  }, [])

  const [screenWindow, setScreenWindow] = useState<ScreenWindow | null>(() => start.id === 'cih-pdf-attachment' ? { id: 'mois-viewer', args: { index: 0, illustrative: true, embedded: true } } : start.id === 'cih-pdf-signature' ? { id: 'mois-viewer', args: { index: 0, illustrative: true } } : null)
  const closeScreenWindow = useCallback(() => setScreenWindow(null), [])
  const openScreenWindow = useCallback((w: ScreenWindow) => {
    report_('host.mois.openUtility', { window: w.id }, undefined, 'derived')
    setScreenWindow(w)
  }, [report_])
  /* a window the Workspace / Billing / Reports areas register by id (Create
     New Task, Create New Message, …) — see screens/areaWindowRegistry.ts —
     and the Workspace's session edits, fresh for every frame */
  const [areaWindow, setAreaWindow] = useState<{ id: string; args?: Record<string, unknown> } | null>(() => start.id in IPT_MOIS_FIXTURES?{id:'cih-ipt-source'}:start.id==='cih-mhk-scheduling-report'?{id:'advanced-report-builder'}:start.id.startsWith('cih-sendfax-')?{id:'cih-sendfax-source',args:{start:start.id.endsWith('verify')?'search':start.id.endsWith('coordinator')||start.id.endsWith('nhvc')?'login':'compose'}}: ['cih-mhk-source-portal','cih-mhk-source-appointments','cih-mhk-source-labs','cih-mhk-source-existing'].includes(start.id)?{id:'cih-mhk-source-portal'}:start.id==='cih-rcd-assistant'?{id:'cih-rcd-fax-files'}:start.id==='cih-transport-source'?{id:'cih-source-folder'}:start.id.startsWith('cih-levelset-') ? {id:'cih-levelset-worksheet'} : start.id === 'cih-lab-requisition-source' ? { id: 'cih-lab-request', args: {} } : start.id === 'cih-adoption-services-cleanup' ? { id: 'cih-adoption-worksheet' } : start.id === 'cih-chr-starter' ? { id: 'cih-chr-starter-dashboard' } : ['cih-workspace-dashboard', 'cih-pmanager'].includes(start.id) ? { id: start.id } : null)
  /* Ctrl+Shift+A (host/field-audit.ts): the audit box up, the fields the
     learner registered with Yes this session, and the last field asked about
     (its dictionary entry and MOIS's answer) for a practice check */
  const [fieldAudit, setFieldAudit] = useState<FieldAuditStep | null>(null)
  const [registeredFields, setRegisteredFields] = useState<ReadonlySet<string>>(() => new Set())
  const [lastFieldAudit, setLastFieldAudit] = useState<{ entry: string; answer: string }>({ entry: '', answer: '' })
  /* every session store registered with data/sessionStore.ts starts over —
     the Workspace, Scheduler and billing edits, the chart edits and chart
     basics, the Care Plan, allergy, goal, summary and determinant records,
     the templates, the letter in flight, the System Settings mirror… Each
     store registers its own reset; the chart-export cache and the Webforms
     app's dynamic-form writes deliberately do not (see their modules). */
  useState(() => {
    resetSessionStores()
    if (start.id === 'scheduler-day-sheets') seedDaySheetPractice()
    if (start.id === 'scheduler-encounter-deletion') seedEncounterDeletion(chart, EMPTY_SESSION)
    seedTbCurrentConsentPaper(start.id)
    enableTbCurrentDemographics(start.id)
    if(start.id===TB_CURRENT_DEMOGRAPHIC_FIXTURE){enableCihIndigenousIdentity(chart);seedCensusEncounter(chart,'source','TB — PROVIDED CURRENT DEMOGRAPHIC UPDATE');const given=censusInitialEncounterSession(chart);if(given)recordCensusEncounterSession(chart,{...given,saved:given.saved.map(r=>({...r,code:'R',provider:'TECHNICAL SUPPORT'}))});cihEncounterProcedureProfile.set(true)}
    if(start.id===MINIMUM_HCC_UNKNOWN_FIXTURE)enableMinimumHccUnknown(chart,'24814655',MINIMUM_HCC_UNKNOWN_DATE)
    if(start.id===ROLE_LOCATOR_FIXTURE)enableRoleLocatorSource()
    enableLeadershipNotifications(start.id)
    enableLeadershipWorkspace(start.id)
    enableLeadershipBacklog(start.id)
    enableLeadershipOrder(start.id)
    enableLeadershipShifts(start.id)
    enableClericalMonth(start.id);if(start.id===CLERICAL_MONTH_FIXTURE){setDaybookProvider(CLERICAL_MONTH_MHC);setDaybook(offsetOfStamp(CLERICAL_MONTH_START))}
    enableTb2017RxChange(start.id);if([TB2017_RX_CHANGE_FIXTURE,TB2024_RX_CHANGE_FIXTURE].includes(start.id))cihEncounterProcedureProfile.set(true);
    enableTb2017Communication(start.id);if(TB2017_COMM_FIXTURES.includes(start.id)||(TB_CURRENT_COMM_FIXTURES.includes(start.id)||start.id===TB_CURRENT_TEMPORARY_FIXTURE))cihEncounterProcedureProfile.set(true);
    enableTb2017CdHub(start.id);
    enableTb2017Dot(start.id);if((TB2017_DOT_FIXTURES as readonly string[]).includes(start.id)||start.id===TB_CURRENT_DOT_FIXTURE)cihEncounterProcedureProfile.set(true);
    enableTb2017SideEffects(start.id);if((TB2017_SIDE_EFFECT_FIXTURES as readonly string[]).includes(start.id))cihEncounterProcedureProfile.set(true);
    enableSrh253(start.id);if((SRH253_FIXTURES as readonly string[]).includes(start.id))cihEncounterProcedureProfile.set(true);
    enableTbCurrentInitial(start.id);
    enableTb2017Treatment(start.id);tbCurrentTreatmentNotice.set(null);if(([...TB2017_TREATMENT_FIXTURES,...TB2024_TREATMENT_FIXTURES] as readonly string[]).includes(start.id))cihEncounterProcedureProfile.set(true);
    enableTb2017MedicationChange(start.id);if(start.id===TB2017_MED_CHANGE_FIXTURE||start.id===TB_CURRENT_NON_TB_FIXTURE)cihEncounterProcedureProfile.set(true);
    enableTb2017Source(start.id);if((TB2017_FIXTURES as readonly string[]).includes(start.id)||start.id===TB_CURRENT_ADDITIONAL_LETTER_FIXTURE)cihEncounterProcedureProfile.set(true)
    enableAai2014Complement(start.id)
    enableCurrentMarCreation(start.id)
    enableCurrentMarSource(start.id);if(start.id in CURRENT_MAR_FIXTURES)seedCensusEncounter(chart,'source','SUPPLIED EXISTING MAR DOCUMENTATION')
    enableMhaLeaveSource(start.id)
    enablePnrSource(start.id==='cih-nhvc-prenatal-continuity'?PNR_SOURCE_FIXTURE:start.id);if(start.id===PNR_SOURCE_FIXTURE||start.id==='cih-nhvc-prenatal-continuity')cihEncounterProcedureProfile.set(true)
    if(start.id===MERGE_PRACTICE_FIXTURE)enableMergePractice()
    if(start.id==='cih-aefi-historical-manager-source'){aefiManagerProfile.set({enabled:true,chart,messageEvent:'',taskEvent:'',saved:null});aefiHistoricalDetailsProfile.set({enabled:true,chart})}
    enableBilling252Admin(start.id);
    enableBilling252Review(start.id);
    enableBilling252(start.id);if(start.id in BILLING252_FIXTURES)cihEncounterProcedureProfile.set(true)
    if(enableMaternity257(start.id))cihEncounterProcedureProfile.set(true);
    enableTeladoc256(start.id);if(start.id in TELADOC256_FIXTURES)cihEncounterProcedureProfile.set(true);
    enableProgramme251Followup(start.id);
    enableCtaFinal(start.id);enableProgramme251(start.id);enableNhvc119(start.id);if(start.id in NHVC119_FIXTURES)cihEncounterProcedureProfile.set(true);seedColon251Complement(start.id);enableCheat265(start.id);enableCheat265Final(start.id);enableCheat265Residual(start.id);if(start.id in CHEAT265_FINAL_FIXTURES)cihEncounterProcedureProfile.set(true);enableCheat265Gat(start.id);enableCheat265Urgent(start.id);enableCheat265Redirect(start.id);enableCheat265PgScan(start.id);enableCheat265Referral(start.id);enableCheat265Nurse(start.id);seedHfc251Letter(start.id);if(start.id in PROGRAMME251_FIXTURES)cihEncounterProcedureProfile.set(true)
    enableSummaryRefresh(start.id);
    enableRoi660(start.id);
    enableFamily2020(start.id);enableOlderCovid(start.id);
    if(enableSnippet182(start.id))cihEncounterProcedureProfile.set(true)
    if(start.id in CTB_FINAL_FIXTURES)enableCtbFinal(CTB_FINAL_FIXTURES[start.id as keyof typeof CTB_FINAL_FIXTURES]);
    enableOrgConversion(start.id);
    enableTopsSource(start.id);if(start.id in TOPS_FIXTURES)cihEncounterProcedureProfile.set(true)
    enableSourceBehaviour(start.id);if(start.id in SOURCE_BEHAVIOUR_FIXTURES)cihEncounterProcedureProfile.set(true)
    enablePerinatalNpConnection(start.id)
    enableCdxSource(start.id)
    if(start.id==='cih-cii-ooj-source'){configureCiiOoj(start.id);cihEncounterProcedureProfile.set(true)}
    if(start.id==='cih-cii-pcp-notification-source'){configureCiiPcpSource(start.id);cihEncounterProcedureProfile.set(true)}
    if(start.id in TB_COMPLEMENT_FIXTURES){const kind=TB_COMPLEMENT_FIXTURES[start.id as keyof typeof TB_COMPLEMENT_FIXTURES];enableTbScreeningComplement(chart,kind);seedCensusEncounter(chart,'source',kind==='recall'?'TST Read':kind==='noteligible'?'TST Administer — provided no test':'SUPPLIED TB SCREENING DEMOGRAPHIC UPDATE');const seeded=censusInitialEncounterSession(chart);if(seeded)recordCensusEncounterSession(chart,{...seeded,saved:seeded.saved.map(row=>({...row,code:'R',provider:'TECHNICAL SUPPORT'}))});cihEncounterProcedureProfile.set(true);if(kind==='dataentry')enableCihIndigenousIdentity(chart)}
    if(start.id==='cih-aefi-historical-analyst-source')aefiAnalystProfile.set({enabled:true,chart})
    initializeOffice82(start.id)
    enableRxLtm263(start.id);enableRxLtm263Life(start.id);if(start.id.startsWith('cih-rx-ltm263-denied-'))cihCppConfiguration.set(true)
    if(start.id==='cih-renewal-2016-source')renewal2016Profile.set({enabled:true,chart,path:'',rxIds:[],pkMounted:false,interactionMounted:false,cancelled:false})
    if(start.id.startsWith('cih-birth2014-')){birth2014Profile.set({enabled:true});cihEncounterProcedureProfile.set(true)}
    if(start.id==='cih-covid-registration-station'){seedCovidStation(chart);setDaybookProvider(STATION_PROVIDER);setDaybook(STATION_OFFSET)}
    if(start.id.startsWith('cih-sendfax-'))enableSourceFax((start.id.endsWith('coordinator')?'coordinator':start.id.endsWith('nhvc')?'nhvc':'user') as SourceFaxRole)
    seedKidneySource(start.id)
    if(start.id===SOURCE_MEASURES_FIXTURE||SOURCE_MEASURE_NAV_FIXTURES.includes(start.id)){seedMeasures70457124(chart);if(SOURCE_MEASURE_NAV_FIXTURES.includes(start.id))seedSourceMeasureNavigation(chart,start.id.endsWith('-history')?'history':'search');seedCensusEncounter(chart,'source','SUPPLIED MEASURES DOCUMENTATION — NO NEW ASSESSMENT');cihEncounterProcedureProfile.set(true)}
    seedCprpSource(start.id);if(start.id in CPRP_FIXTURES)cihEncounterProcedureProfile.set(true)
    if(start.id===COLLATERAL_SOURCE_FIXTURE){enableCollateralSource();cihEncounterProcedureProfile.set(true)}
    if(start.id===ROOT40_TB_FIXTURE||start.id in ROOT40_TB_PARENT_FIXTURES){enableRoot40Tb(chart);seedRoot40ConditionParent(chart,start.id)}
    if(start.id in ROOT40_CCM_FIXTURES){enableRoot40Ccm(chart,ROOT40_CCM_FIXTURES[start.id]);cihEncounterProcedureProfile.set(true)}
    seedIptMois(start.id);enableWellnessSource(start.id);if(start.id==='cih-wellness-paper-bindings')seedWellnessPaperFiles();if(start.id in WELLNESS_FIXTURES)cihEncounterProcedureProfile.set(true)
    if(start.id in NHVC_SOP_FIXTURES){enableNhvcSopSource(chart);cihEncounterProcedureProfile.set(true)}
    enableSourceFaxMoisFollowup(start.id);if(start.id in SOURCE_FAX_MOIS_FIXTURES)cihEncounterProcedureProfile.set(true)
    enableMhkFinite(start.id)
    if(start.id.startsWith('cih-mhk-source-'))enableMhkSource(start.id.slice('cih-mhk-source-'.length) as MhkSourceScenario)
    if(start.id.startsWith('cih-mhk-scheduling-'))enableMhkScheduling(start.id.slice('cih-mhk-scheduling-'.length) as MhkSchedulingCase)
    if(start.id.startsWith('cih-covid-procedure-')){const kind=start.id.slice('cih-covid-procedure-'.length) as CovidProcedureKind;seedCovidClinic(chart,kind==='reference-community'||kind.startsWith('community-')?'community':'call-centre');seedCovidProcedure(chart,kind);if(start.id in COVID810_FIXTURES||start.id===COVID810_CONFLICT_FIXTURE){seedCensusEncounter(chart,'source','SUPPLIED COMMUNITY COVID CLINIC BOOKING');const empty=censusInitialEncounterSession(chart)!;recordCensusEncounterSession(chart,{...empty,saved:[]});cihEncounterProcedureProfile.set(true)}}
    if(['cih-nhvc-interrai-source','cih-nhvc-displaced-source'].includes(start.id)){seedCensusEncounter(chart,'source','SUPPLIED EXISTING ADMINISTRATIVE RECORD — NO ASSESSMENT');cihEncounterProcedureProfile.set(true)}
    if(start.id.startsWith('cih-nhvc-bpmh-complement-')){seedCensusEncounter(chart,'source','SUPPLIED BPMH ADMINISTRATIVE CONTACT');clearBpmhComplement(chart);seedBpmhComplement(chart,start.id.slice('cih-nhvc-bpmh-complement-'.length) as BpmhComplementKind);cihEncounterProcedureProfile.set(true)}
    if(start.id==='cih-nhvc-bpmh-source'){clearBpmhComplement(chart);seedCensusEncounter(chart,'source','SUPPLIED BPMH ADMINISTRATIVE DOCUMENTATION');seedNhvcBpmh(chart);cihEncounterProcedureProfile.set(true)}
    if(start.id.startsWith('cih-nhvc-guide-')){seedCensusEncounter(chart,'source','SUPPLIED NHVC ADMINISTRATIVE CONTACT');seedNhvcGuide(chart,start.id.slice('cih-nhvc-guide-'.length) as NhvcGuideKind);cihEncounterProcedureProfile.set(true)}
    if(start.id==='cih-perinatal-draft-prenatal'||start.id==='cih-perinatal-draft-postpartum'||start.id==='cih-perinatal-draft-newborn'){enablePrenatalDraftF4(chart,start.id.endsWith('-postpartum')?'postpartum':start.id.endsWith('-newborn')?'newborn':'prenatal');seedCensusEncounter(chart,'source','INCOMPLETE DRAFT — source F4 template only');cihEncounterProcedureProfile.set(true)}
    if(start.id==='cih-prenatal-vc-source'){enablePrenatalVc(chart);seedCensusEncounter(chart,'source','Telephone Assessment - Prenatal');cihEncounterProcedureProfile.set(true)}
    if(start.id==='cih-ipt-notification-source')enableCihIptNotificationSource(chart)
    if(start.id==='cih-cdx-team-source')enableCihCdxTeamSource(chart)
    if(start.id==='cih-powerchart-careplan-source')enableCihPowerChartCarePlanSource(chart)
    if(start.id==='cih-covid-clinic-call-centre'||start.id==='cih-covid-clinic-community')seedCovidClinic(chart,start.id==='cih-covid-clinic-community'?'community':'call-centre')
    if(start.id==='cih-covid-him-source')seedCovidHimRecords(chart)
    if(['cih-rcd-him-source','cih-rcd-him-excluded-source'].includes(start.id)){seedCihHim();cihEncounterProcedureProfile.set(true)}
    if(start.id===CLERICAL_ATTACH_FIXTURE)seedClericalAttachSource()
    if(start.id===CLERICAL_PAP_FIXTURE)seedClericalPap()
    if(start.id===CLERICAL_TRANSFER_FIXTURE)seedClericalTransfer()
    if(start.id===HUDDLE_FIXTURE)seedClericalHuddle()
    if(start.id===PREF322_FIXTURE){enablePreference322();cihEncounterProcedureProfile.set(true)}
    if(start.id===PAPER2023_FIXTURE||start.id===PAPER2023_FOREIGN_FIXTURE)enablePaperRecovery2023()
    if(start.id===POST563_FIXTURE||start.id===POST563_PEER_FIXTURE)enablePost563()
    if(start.id===REC563_FIXTURE||start.id===REC563_PEER_FIXTURE)enableRecovery563()
    if(start.id===DT563_FIXTURE){enableDowntime563();setDaybookProvider(DT563_ROLE);setDaybook(offsetOfStamp(DT563_DATE))}
    if(start.id===SLIDE182_FIXTURE){enableSlide182();setDaybookProvider(SLIDE182_PROVIDER);setDaybook(SLIDE182_OFFSET)}
    if(SOURCE770_FIXTURES.includes(start.id))enableSource770(start.id)
    if(start.id in CALL292_FIXTURES)enableCall292(start.id)
    if(start.id in CALL291_FIXTURES)enableCall291(start.id)
    if(start.id in CALL290_FIXTURES)enableCall290(start.id)
    if(start.id===DENTAL280_FIXTURE)enableDental280()
    if(start.id in SOURCE755_CASES){enableSource755(start.id);cihEncounterProcedureProfile.set(true)}
    if(start.id===HISTORICAL_RESOURCE286_FIXTURE)enableHistoricalResource286()
    if([TRAINING287_FIXTURE,PNR288_FIXTURE].includes(start.id))cihEncounterProcedureProfile.set(true)
    family287Profile.set(start.id===FAMILY287_FIXTURE)
    if(start.id===CLERICAL_VISIT_FIXTURE)seedClericalVisitRecall()
    if(start.id===CLERICAL_CARETEAM_FIXTURE)enableClericalCareTeam()
    if(HISTORICAL_INVOICE_FIXTURES[start.id])enableHistoricalInvoice(HISTORICAL_INVOICE_FIXTURES[start.id]!)
    enableHistoricalInvoiceExtras(start.id)
    enableHarbourTask(start.id)
    enableHarbourOrder(start.id)
    enableHarbourClinical(start.id)
    enableHarbourConnection(start.id)
    enableHarbourNoShow(start.id)
    enableHarbourNoCharge(start.id)
    enableHarbourFinance(start.id)
    enableHarbourIcbc(start.id)
    enableHarbourWcb(start.id)
    enableHarbourCoding(start.id)
    enableHarbourRoi(start.id)
    enableHarbourRefill(start.id)
    enableHarbourFax(start.id)
    enablePostpartumBooking(start.id)
    enablePostpartumDocumentation(start.id==='cih-nhvc-postpartum-continuity'?'cih-nhvc-postpartum-own-documentation':start.id)
    enablePerinatalContinuity(start.id)
    enablePostpartumOrigins(start.id)
    if(start.id in POSTPARTUM_ORIGIN_FIXTURES)cihEncounterProcedureProfile.set(true)
    if(HARBOUR_SCHEDULING_FIXTURES[start.id]){enableHarbourScheduling(HARBOUR_SCHEDULING_FIXTURES[start.id]!);cihEncounterProcedureProfile.set(true)}
    if([HISTORICAL_DAYBOOK_FIXTURE,HISTORICAL_PREPARE_FIXTURE].includes(start.id)){enableHistoricalDaybook(start.id);setDaybookProvider(HISTORICAL_DAYBOOK_PROVIDER);setDaybook(offsetOfStamp(HISTORICAL_DAYBOOK_DATE))}
    if(['cih-rcd-contact-source','cih-rcd-retain-source','cih-rcd-no-lab-source','cih-rcd-coordinator','cih-rcd-assistant','cih-rcd-assistant-old-hepc'].includes(start.id)){seedCihRcdSource(chart,['cih-rcd-contact-source','cih-rcd-retain-source','cih-rcd-coordinator','cih-rcd-no-lab-source'].includes(start.id)?'coordinator':start.id==='cih-rcd-assistant'?'assistant':'old-hepc',['cih-rcd-contact-source','cih-rcd-no-lab-source'].includes(start.id));cihEncounterProcedureProfile.set(true)}
    if(POSTCOVID_FIXTURES[start.id]){seedPostCovidSource(POSTCOVID_FIXTURES[start.id]!);cihEncounterProcedureProfile.set(true)}else disablePostCovidSource()
    enableNhvsuc132(start.id);enableNhvsuc132Paper(start.id)
    enableOverview615(start.id)
    enableAdmin110(start.id)
    enablePostCovid222Demographic(start.id)
    enablePostCovid261Reports(start.id)
    enableE2e267(start.id)
    enableImaging262(start.id)
    enablePanel268(start.id)
    if(start.id==='cih-intake157-plan-received')seedIntake157Plan(chart)
    if(start.id==='cih-care-contact-roi-source')seedCareContactRoi()
    if(CIH_ARCHIVED_LAB_FIXTURES[start.id])seedCihArchivedLabs(CIH_ARCHIVED_LAB_FIXTURES[start.id]!)
    if(CIH_PROGRAMME_FIXTURES[start.id]){const p=CIH_PROGRAMME_FIXTURES[start.id]!;seedCihProgramme(chart,p.kind,p.scenario);cihEncounterProcedureProfile.set(true)}
    enableCare52(start.id)
    enableIcyOpsReports(start.id)
    enableCovid704(start.id)
    if(start.id==='cih-rcd-retain-source')seedCihRcdRetain(chart)
    const ccmKinds:Record<string,CihCcmKind>={'cih-ccm-ecom-not-allow':'cii','cih-ccm-ecom-already-allow':'cii','cih-ctb-route-h':'ctb','cih-ctb-route-m':'ctb','cih-ctb-route-l':'ctb','cih-ctb-route-i':'ctb','cih-ctb-route-cd':'ctb','cih-ctb-route-working':'ctb','cih-ctb-service-source':'ctb','cih-cii-source':'cii','cih-cii-final-source':'cii','cih-cn-source':'cn','cih-cn-final-source':'cn','cih-ctb-source':'ctb','cih-ctb-final-source':'ctb','cih-cta-archived-source':'cta','cih-quick-call-archived-source':'quick-call','cih-intake-admin-archived-source':'intake','cih-intake-empty-archived-source':'intake-empty'};if(ccmKinds[start.id]){configureCihCcmSource(ccmKinds[start.id]);seedCihCcmReceivedPcr();if(start.id.startsWith('cih-ccm-ecom-'))seedCihCcmExistingElectronicConsent(start.id==='cih-ccm-ecom-already-allow');if(start.id.startsWith('cih-ctb-route-')){const value=start.id.slice('cih-ctb-route-'.length);seedCihCtbRouting((value==='working'?'H':value.toUpperCase()) as CihCtbRouteValue,value==='working')}if(start.id==='cih-ctb-service-source')seedCihCcmExistingService();if(start.id.endsWith('-final-source'))seedCihCcmSiblingHistory(ccmKinds[start.id])}
    if(start.id==='cih-mhsu-narrative-source')seedCensusEncounter(chart,'source')
    if(start.id==='cih-communication-source')seedCihCommunication(chart)
    if(start.id.startsWith('cih-tb-recommendation-')||start.id===TB_CURRENT_CONSULT_FIXTURE){enableTbRecommendationSource(start.id===TB_CURRENT_CONSULT_FIXTURE?'recommendations':start.id.slice('cih-tb-recommendation-'.length) as TbRecommendationScenario,start.id===TB_CURRENT_CONSULT_FIXTURE);cihEncounterProcedureProfile.set(true)}else disableTbRecommendationSource()
    const historicalRecallKind=HISTORICAL_RECALL_FIXTURES[start.id as keyof typeof HISTORICAL_RECALL_FIXTURES]?.kind;if(historicalRecallKind)historicalRecall2013.set({chart,kind:historicalRecallKind,providedContact:historicalRecallKind==='tst-contact'});
    if(start.id in MHSU266_FIXTURES)enableMhsu266(start.id)
    enableCovid2020Route(start.id);
    enableCovid810(start.id);enableCovid810Conflict(start.id);
    enableInfluenza171(start.id);if(start.id in INFLUENZA171_FIXTURES)cihEncounterProcedureProfile.set(true)
    if(start.id in MAR264_FIXTURES){enableMar264(start.id);cihEncounterProcedureProfile.set(true)}
    const historicalMarKind=HISTORICAL_MAR_COMPLEMENT_FIXTURES[start.id as keyof typeof HISTORICAL_MAR_COMPLEMENT_FIXTURES];if(historicalMarKind){historicalMarComplements.set({enabled:true,chart,kind:historicalMarKind,audit:[]});cihEncounterProcedureProfile.set(true)}
    if(start.id==='cih-seasonal-mar-2014-source'){resetSeasonalMar(chart);seedCensusEncounter(chart,'source','SUPPLIED HISTORICAL SEASONAL DOCUMENTATION');cihEncounterProcedureProfile.set(true)}
    if(start.id===SCP2017_FIXTURE){seedCensusEncounter(chart,'source','SUPPLIED2017 SURVIVORSHIP DOCUMENTATION; CLINICIAN FACTS ONLY');cihEncounterProcedureProfile.set(true);addSections(chart,[{label:'CARE TEAM MEMBERS - CONNECTIONS',type:'USER'},{label:'PROCEDURES',type:'SYSTEM'},{label:'INTERVENTIONS',type:'SYSTEM'}]);updateSection(chart,'CARE TEAM MEMBERS - CONNECTIONS',{order:'0'})}
    if(start.id==='cih-oat-medication-source'){seedCensusEncounter(chart,'source','SUPPLIED OAT ADMINISTRATIVE DOCUMENTATION');cihEncounterProcedureProfile.set(true)}
    enablePhaseI175B12Recall(start.id);if(start.id===PHASEI175_B12_RECALL_FIXTURE)cihEncounterProcedureProfile.set(true)
    enablePhaseI175Preferences(start.id)
    enablePhaseI175ChartReview(start.id)
    enablePhaseI175Aefi(start.id);if(start.id in PHASEI175_AEFI_FIXTURES){seedCensusEncounter(chart,'source','SUPPLIED INCOMPLETE GOLDEN AEFI — ADMINISTRATIVE ENCOUNTER ONLY');cihEncounterProcedureProfile.set(true)}
    enablePhaseI175Admin(start.id);if(start.id in PHASEI175_ADMIN_FIXTURES)cihEncounterProcedureProfile.set(true)
    enablePhaseI175Reactions(start.id)
    enablePhaseI175Measures(start.id);if(start.id===PHASEI175_MEASURE_FIXTURE)cihEncounterProcedureProfile.set(true)
    enablePhaseI175Notes(start.id);if(PHASEI175_NOTE_FIXTURES.some(id=>id===start.id))cihEncounterProcedureProfile.set(true)
    enableHccLocalSubmit(start.id)
    enablePhaseI175Mar(start.id);if(start.id in PHASEI175_MAR_FIXTURES)cihEncounterProcedureProfile.set(true)
    // Joint/TR profile uses native chart-based Encounter creation, never the
    // generic forced source profile that could link chartless bookings.
    enablePhaseI175Joint(start.id)
    enableMha2023Captured(start.id)
    enableCapturedPreferenceVariant(start.id)
    enableCheat2018Preference(start.id)
    enableIce2026(start.id)
    enableCurrentAefiReturn(start.id);if(start.id===CURRENT_AEFI_RETURN_FIXTURE)cihEncounterProcedureProfile.set(true)
    enableCurrentPreviousAefi(start.id);
    enableCurrentImmHistoryDocument(start.id);
    enableCurrentImmDocumentaryTask(start.id);
    enableCurrentImmunizationTasks(start.id);if(start.id==='cih-current-immunization-reminder-phone-task')cihEncounterProcedureProfile.set(true)
    enablePhaseI175Orders(start.id)
    enablePhaseI175Message(start.id)
    enablePhaseI175Sharing(start.id)
    if(PHASEI175_FIXTURES.some(id=>id===start.id)){enablePhaseI175(start.id);cihEncounterProcedureProfile.set(true)}
    if(start.id==='cih-phaseii-compositions'){enableCihPhaseIICompositions(chart);seedPhaseIILegacyAliases(chart);cihEncounterProcedureProfile.set(true)}
    if(start.id==='cih-mhsu-historical-2017')enableCihMhsu2017(chart)
    if(start.id==='cih-tb-contact-tracing-source')seedTbContactSource(chart)
    if(start.id==='cih-tb-medication-source'){seedTbAdherence(chart);cihEncounterProcedureProfile.set(true)}
    if(start.id==='cih-cpp-configuration')cihCppConfiguration.set(true)
    if(start.id==='cih-cpp-source'){cihCppSourceProfile.set({enabled:true,owner:true,actor:'TRAINING PRESCRIBER'});cihDocuments.set(state=>({...state,files:[...state.files,{name:'CPP-COPY-TRAINING.pdf',folder:'OneDrive' as const,pages:1,owner:'TRAINING',rotation:0,attached:false}]}))}
    if(start.id==='cih-template-media-source')sourceTemplateProfile.set({enabled:true})
    if(start.id==='cih-levelset-empty-services')levelsetStore.set(s=>({...s,emptyServices:true}))
    if(start.id.startsWith('cih-bbe-2014-'))enableHistoricalClinical('bbe2014',chart,start.id.endsWith('-other'))
    if(start.id.startsWith('cih-mbe-2014-'))enableHistoricalClinical('mbe2014',chart,start.id.endsWith('-other'))
    if(start.id==='cih-reaction-2020-source')enableHistoricalClinical('reaction2020',chart)
    if(start.id==='cih-virtual-2020-source')enableHistoricalClinical('virtual2020',chart)
    resetCihOrganizations2014()
    configureOffice23035Source(start.id===OFFICE23035_FIXTURE?chart:null)
    const stiKinds:Record<string,CihStiCovidKind>={'cih-rnc-orderer-source':'rnc-orderer','cih-rnc-receiver-source':'rnc-receiver','cih-sti-index-source':'sti-index','cih-sti-contact-source':'sti-contact','cih-covid-swab-source':'covid','cih-covid-swab-oct14-70476114-source':'covid','cih-covid-pediatric-booking-source':'covid'}
    if(stiKinds[start.id]){configureCihStiCovid(chart,stiKinds[start.id]!,start.id==='cih-covid-swab-oct14-70476114-source'?'70476114':'70476465');cihEncounterProcedureProfile.set(true)}
    if(start.id==='cih-determinants-source')enableCihDeterminantsSource(chart)
    if(start.id===SRSP259_FIXTURE||start.id===SRSP259_UNKNOWN_FIXTURE)enableSrsp259(chart,start.id===SRSP259_UNKNOWN_FIXTURE)
    if(start.id==='cih-hcc-historical-page1')cihEncounterProcedureProfile.set(true)
    if(start.id===HCC_LOCAL_SUBMIT_FIXTURE||start.id==='cih-core-mhsu'||start.id==='cih-core-hcc'){enableCihCoreDataset(chart,start.id==='cih-core-mhsu'?'mhsu':'hcc');enableCihDeterminantsSource(chart)}
    if(start.id.startsWith('cih-aefi-historical-recommendation-'))seedAefiRecommendationReturn(chart,start.id.endsWith('-risk')?'risk':'precaution')
    if(start.id.startsWith('cih-aefi-historical-details-'))aefiHistoricalDetailsProfile.set({enabled:true,chart})
    if(start.id.startsWith('cih-aefi-historical-'))historicalAefiProfile.set({enabled:true,reviewer:start.id==='cih-aefi-historical-reviewer',duplicateBlocked:false})
    if(['cih-archived-prenatal-source','cih-antenatal-source','cih-antenatal-july2022-captured-raster','cih-baby-current-v2-incomplete-draft','cih-maternal-current-v2-incomplete-draft','cih-antenatal-raster-peer','cih-webforms-source'].includes(start.id))seedCensusEncounter(chart,'source','Supplied fictional '+start.id+' administrative documentation')
    if(start.id==='cih-wdny-source')enableWdnySource()
    if(start.id==='cih-clerical-phase-two')enableClericalPhaseTwo()
    if(start.id.startsWith('cih-nhvc-results-'))enableNhvcResultsSource(start.id.slice('cih-nhvc-results-'.length) as NhvcResultCase)
    if(start.id.startsWith('cih-inactivation-'))enableInactivationSource(start.id.slice('cih-inactivation-'.length) as InactivationCase)
    if(start.id==='cih-census-student-source')seedCihDocumentationCensus('student',chart)
    if(start.id==='cih-census-access-source')seedCihDocumentationCensus('access',chart)
    if(start.id==='cih-census-contact-source'){seedCihDocumentationCensus('contact',chart);seedCensusEncounter(chart,'contact')}
    if(start.id==='cih-census-scan-source'||start.id===CONSISTENT269_FIXTURE)seedCensusScanning(chart)
    enableConsistent269(start.id)
    if(start.id==='cih-census-death-source'){seedCihDocumentationCensus('death',chart);seedCensusEncounter(chart,'death');seedCensusClosure(chart)}
    if(start.id==='cih-historical-documentation')cihHistoricalOcrSeed()
    if(start.id==='cih-multi-report-source')seedCihMultiReportSource()
    if(start.id==='cih-preference-standard-source')cihPreferenceStandardProfile.set({enabled:true,deletionPrevented:false})
    if(start.id==='cih-quick-entry-source')seedCihQuickEntrySource()
    if(start.id==='cih-medication-document-source')cihDocuments.set(state=>({...state,files:[...state.files,...['BPMH-PAPER-TRAINING.pdf','ALLERGY-PAPER-TRAINING.pdf','INJECTION-RX-TRAINING.pdf','INJECTION-MATCHED-RX-TRAINING.pdf'].map(name=>({name,folder:'OneDrive' as const,pages:1,owner:'TRAINING',rotation:0,attached:false}))]}))
    if(start.id==='cih-preference-document-source')cihDocuments.set(state=>({...state,files:[...state.files,...['RISK-SUPPORT-TRAINING.pdf','ROI-SUPPORT-TRAINING.pdf'].map(name=>({name,folder:'OneDrive' as const,pages:1,owner:'TRAINING',rotation:0,attached:false}))]}))
    if (start.id === 'cih-measures-source') cihDocuments.set(state=>({...state,files:[...state.files,{name:'ASQ-PAPER-TRAINING.pdf',folder:'OneDrive',pages:1,owner:'TRAINING',rotation:0,attached:false}]}))
    if (start.id === 'cih-facility-coded-followups') {
      cihFacilitySourceProfile.set(true)
      cihDocuments.set(state => ({ ...state, files: [...state.files, { name: 'FACILITY-ADMISSION-TRAINING.pdf', pages: 1, owner: 'TRAINING', rotation: 0, attached: false }] }))
    }
    if (start.id === 'cih-indigenous-identity') enableCihIndigenousIdentity(chart)
    if (start.id === 'cih-mrr-source') enableCihMrrSource(chart)
    if (start.id === 'cih-encounter-wrong-chart') seedCihWrongNotes()
    if(start.id==='cih-narrative-2014-source')seedCihNarrative2014('900143')
    if(start.id==='cih-narrative-2014-own-seven')seedCihNarrative2014('900143',{existing:true,created:'2026.09.11'})
    if(start.id==='cih-narrative-2014-own-eight')seedCihNarrative2014('900143',{existing:true,created:'2026.09.10'})
    if(start.id==='cih-narrative-2014-other-author')seedCihNarrative2014('900143',{existing:true,created:'2026.09.18',author:'other'})
    if(start.id.startsWith('cih-narrative-2014-'))cihEncounterProcedureProfile.set(true)
    if (start.id === 'cih-encounter-wrong-visit') seedCihWrongNotes('900130','900130')
    if (start.id === 'cih-encounter-nonoriginal') seedCihWrongNotes('900130','900131',{author:'other'})
    if (start.id === 'cih-encounter-attachment-denied') seedCihWrongNotes('900130','900131',{canRemoveAttachment:false})
    if (start.id === 'cih-orders-workflow') cihOrderWorkflowProfile.set(true)
    if (start.id === 'cih-falls-source') enableCihFallsSource(chart)
    if (start.id === 'cih-dental-phone-discharge') seedCihDentalPhoneDischarge(chart)
    if (start.id === 'cih-merged-encounter-forms') seedCihMergedForms(chart, '531588')
    if (start.id === 'cih-adoption-services-cleanup') seedCihAdoptionWorksheet(chart)
    if(start.id==='cih-quality-review-all-source')seedCihFullQuality(chart)
    if (start.id === 'cih-quality-review') seedCihQualityReview(chart)
    if (start.id === 'cih-quality-review-measure') seedCihQualityReview(chart, 'measure')
    if (['cih-archived-prenatal-source','cih-antenatal-source','cih-antenatal-july2022-captured-raster','cih-baby-current-v2-incomplete-draft','cih-maternal-current-v2-incomplete-draft','cih-antenatal-raster-peer','cih-webforms-source','cih-mhsu-narrative-source','cih-census-student-source','cih-census-death-source','cih-historical-documentation','cih-measures-source', 'cih-medication-document-source', 'cih-preference-document-source', 'cih-quick-entry-source', 'cih-inbox-source', 'cih-encounter-followups', 'cih-joint-followups', 'cih-dental-case', 'cih-dental-kindergarten', 'cih-dynamic-error', 'cih-rcd-followups', 'cih-rcd-contact', 'cih-rcd-retain', 'cih-perinatal-prenatal', 'cih-perinatal-postpartum', 'cih-perinatal-newborn', 'cih-perinatal-child', 'cih-dental-phone-discharge', 'cih-clinical-infant', 'cih-rcd-child', 'cih-orders-workflow', 'cih-tst-contact-source', 'cih-partial-vaccine-source', 'cih-encounter-wrong-chart','cih-encounter-nonoriginal','cih-encounter-attachment-denied','cih-encounter-wrong-visit'].includes(start.id)) cihEncounterProcedureProfile.set(true)
    if (start.id === 'cih-manual-consult-distribution') seedCihManualConsultDistribution()
    if (start.id === 'cih-chr-starter') schedulerStore.book('TECHNICAL SUPPORT', 0, {
      hr: '18', mn: '30', slots: '2', chart: '', first: '', last: '', code: 'G',
      reason: 'HOSPITAL ROUNDS — fictional confirmed non-client-care administrative time.',
    })
    if (start.id === 'cih-documentation-correction') schedulerStore.book('TECHNICAL SUPPORT', 0, {
      hr: '18', mn: '30', slots: '2', chart: '87288', first: 'PATCH', last: 'AADAMS', code: 'X',
      reason: 'Fictional documentation correction exercise; use only the supplied scenario facts.',
    })
    if (start.id === 'cih-facility-coded-followups') seedCihFacilityAdmissions(chart, 'al')
    if (cihDemographics) {
      if(start.id!=='cih-ipt-notification-source')seedCihDemographics(chart)
      if (start.id === 'cih-demographics-ltc-discharge') seedCihFacilityAdmissions(chart, 'ltc')
      if (start.id === 'cih-demographics-al-discharge') seedCihFacilityAdmissions(chart, 'al')
      if (start.id === 'cih-demographics-adh-discharge') seedCihFacilityAdmissions(chart, 'adh')
    }
  })
  const sched = useSchedulerStore()
  const previousRecallScheduler = useRef(sched)
  useEffect(() => {
    const previous = previousRecallScheduler.current
    previousRecallScheduler.current = sched
    const addedKeys = new Set(previous.added.map(row => row.key))
    const booked = sched.added.find(row => row.kind === 'booked' && !addedKeys.has(row.key))
    const arrived = Object.entries(sched.statuses).find(([key, status]) => status === 'A' && previous.statuses[key] !== 'A')
    const event = arrived ? 'Patient Arrival' : booked ? 'Booking Appointment' : undefined
    const arrivalKey = arrived?.[0]
    const addedArrival = sched.added.find(row => row.key === arrivalKey)
    const keyParts = arrivalKey?.split('|')
    const arrivalRow = addedArrival?.row ?? (keyParts?.length === 3 ? dayRows(sched, keyParts[0]!, Number(keyParts[1])).find(row => row.key === arrivalKey) : undefined)
    const eventChart = arrived ? arrivalRow?.chart : booked?.row.chart
    if (!event || !eventChart) return
    const reminders = dueEventReminders(findPatient(eventChart, roster), event, MOIS_TODAY)
    if (!reminders.length) return
    recordClericalVisitPopup(eventChart,event,reminders)
    setReminderRows(reminders)
    setReminderVariant(event === 'Patient Arrival' ? 'arrival' : 'booking')
    setReminderChart(eventChart)
  }, [sched, roster])
  /* Concept Mapping's concepts start from the TRAINING export per frame
     (data/concepts.ts keeps its own store, outside data/sessionStore.ts) */
  useState(() => resetConcepts())
  const workspace = useWorkspaceStore()
  /* the Letter Writer is reached through a two-dialog run-up, so one state
     holds where in it we are rather than three booleans that can disagree */
  const [letterStep, setLetterStep] = useState<null | 'template' | 'setup' | 'writer' | 'design'>(null)
  const [carePlan, setCarePlan] = useState<CarePlanKey>('needs')
  const [section, setSection] = useState(() => chartScreens[start.node] ?? moduleScreens[start.node] ?? chartScreens.summary)
  const [report, setReport] = useState(() => reportScreens[start.node] ?? reportScreens.imaging)
  const [dayGrid, setDayGrid] = useState({ columns: 3, mode: 'day' as 'day' | 'week', title: 'Day View' })
  /* the last tab a screen reported; screens own their tab state, so this is
     cleared whenever the navigator moves on */
  const [tab, setTab] = useState<string | null>(null)
  /* what the work area's own windows report (host/screen-state.tsx) */
  const [screenReports, setScreenReports] = useState<Map<object, ScreenReport>>(() => new Map())
  const reportScreen = useCallback<ScreenReporter>((token, next) => {
    setScreenReports((prev) => {
      const map = new Map(prev)
      if (next) map.set(token, next)
      else map.delete(token)
      return map
    })
  }, [])
  const wdnyCurrent=wdnySource.use()
  const screen = useMemo<ScreenReport>(() => ({cihTbAttachmentStage:'closed',...mergeScreenReports(screenReports),...wdnySnapshot()}), [screenReports,wdnyCurrent])
  const rootRef = useRef<HTMLDivElement>(null)
  const desktopRef = useRef<HTMLDivElement>(null)
  /* the desktop element for MoisDesktopProvider: dialogs portal onto it on
     their first render (screens/dialogKit) */
  const [desktopEl, setDesktopEl] = useState<HTMLDivElement | null>(null)
  const [showConfirm] = useState(confirmCurrentShown)
  /* ?confirm=1: caption every flagged window as it opens */
  useEffect(() => {
    if (!showConfirm || !desktopEl) return
    attachConfirmBadges(desktopEl)
    const observer = new MutationObserver(() => attachConfirmBadges(desktopEl))
    observer.observe(desktopEl, { childList: true, subtree: true })
    return () => observer.disconnect()
  }, [showConfirm, desktopEl])
  const attachDesktop = useCallback((el: HTMLDivElement | null) => { desktopRef.current = el; setDesktopEl(el) }, [])
  const frame = useFrameGeometry(desktopRef, windowSize)


  const current = MODULE_TREES[module]
  const tree: PBTreeNode[] = current.tree
  const isScheduler = module === 'scheduler'

  const toggle = useCallback((id: string) => {
    setExpanded((prev) => {
      const next = new Set(prev)
      const open = !next.has(id)
      open ? next.add(id) : next.delete(id)
      report_('host.mois.toggleNode', { node: id, expanded: open })
      return next
    })
  }, [report_])

  /* purpose-built screens win; everything else falls to the shared
     chart-section window, so no tree node is a dead end */
  const routeNode = useCallback((id: string, inScheduler: boolean) => {
    if (inScheduler) {
      if (DAY_GRIDS[id]) { setDayGrid(DAY_GRIDS[id]); setView('daygrid'); return }
      if (ROUTES[id]) { setView(ROUTES[id]); return }
      if (schedulerScreens[id]) { setSection(schedulerScreens[id]); setView('section'); return }
      setView('scheduler')
      return
    }
    /* a self-registered folder view, unless ROUTES names a window of its own */
    if (!ROUTES[id] && isFolderView(id)) { setView('folder'); return }
    if (MODULE_ROOTS[id]) { setSection(moduleScreens[MODULE_ROOTS[id]]); setView('section'); return }
    if (reportScreens[id]) { setReport(reportScreens[id]); setView('report'); return }
    if (CARE_PLAN[id]) { setCarePlan(CARE_PLAN[id]); setView('careplan'); return }
    if (ROUTES[id]) { setView(ROUTES[id]); return }
    if (chartScreens[id]) { setSection(chartScreens[id]); setView('section'); return }
    if (moduleScreens[id]) { setSection(moduleScreens[id]); setView('section'); return }
    const label = labelOf(MODULE_TREES[moduleOfNode(id) ?? 'chart']?.tree ?? [], id)
    if (label) { setSection(fallbackScreen(label)); setView('section'); return }
    setView('order')
  }, [])

  /* a Patient Chart window other than the summary needs a chart open */
  const needsChart = useCallback(
    (id: string) => !chartLoaded && id !== 'summary' && moduleOfNode(id) === 'chart',
    [chartLoaded],
  )
  const refuseNoChart = useCallback(() => {
    setNoChartOpen(true)
    report_('host.mois.noChart')
  }, [report_])

  const selectNode = useCallback((id: string) => {
    if (needsChart(id)) { refuseNoChart(); return }
    setRecordSelection(null)
    if (id !== selectedRef.current) setScreenWindow(null)
    setSelected(id)
    setTab(null)
    routeNode(id, isScheduler)
    report_('host.mois.selectNode', { node: id })
  }, [isScheduler, needsChart, refuseNoChart, report_, routeNode])

  const pickModule = useCallback((id: string) => {
    const m = MODULE_TREES[id]
    if (!m) throw new Error(`Unknown MOIS module: ${id}`)
    if (id === 'chart' && chartNavOpen && navigatorSelection.current) {
      preserveNavigator.current = navigatorSelection.current !== openChart
      setChartNavMinimized(true)
      navigateChart.current(navigatorSelection.current)
    }
    setScreenWindow(null)
    setModule(id)
    /* with no chart loaded the Patient Chart can only show its summary */
    const first = needsChart(m.first) ? 'summary' : m.first
    setSelected(first)
    setTab(null)
    if (id === 'scheduler') setView('scheduler')
    else if (first === 'summary') setView('summary')
    else if (id === 'chart') setView('order')
    /* route the module's first node the way a click on it would: some of them
       (Administration ▸ System Settings) have a window of their own rather
       than a generic section screen */
    else routeNode(m.first, false)
    report_('host.mois.selectModule', { module: id })
  }, [needsChart, report_, routeNode, chartNavOpen, openChart])

  /* autoplay opens a nested node the learner never expanded: switch to its
     module, open every ancestor, then select it exactly as a click would */
  const openNode = useCallback((id: string, recordId?: string) => {
    if (needsChart(id)) { refuseNoChart(); return }
    if(isMhsu266(chart))mdi.instances.filter(instance=>instance.key===`encounter:${chart}:500001`).forEach(instance=>mdi.background(instance.key))
    setRecordSelection(recordId ? { chart, node: id, id: recordId } : null)
    if (id !== selectedRef.current) setScreenWindow(null)
    const owner = moduleOfNode(id)
    if (!owner) throw new Error(`Unknown MOIS tree node: ${id}`)
    const ancestors = ancestorsOf(MODULE_TREES[owner].tree, id) ?? []
    if (owner !== module) {
      setModule(owner)
    }
    setExpanded((prev) => {
      const next = new Set(prev)
      ancestors.forEach((a) => next.add(a))
      return next
    })
    setSelected(id)
    setTab(null)
    routeNode(id, owner === 'scheduler')
    report_('host.mois.selectNode', { node: id })
  }, [chart, module, needsChart, refuseNoChart, report_, routeNode, mdi.instances, mdi.background])

  const openEncounter = useCallback((row: EncounterRecord, origin?: { appointment: string }) => {
    report_('host.mois.openWindow', { kind: 'encounter', encounter: String(row.id), ...(origin ? { appointment: origin.appointment } : {}) }, undefined, 'derived')
    mdi.open({
      kind: 'encounter',
      key: `encounter:${chart}:${row.id}`,
      title: `Encounter ${row.id}`,
      props: { encounter: row, loadEncounterForms, encounterFormSlot },
    })
  }, [chart, mdi, report_, loadEncounterForms, encounterFormSlot])

  const closeDialogs = useCallback(() => {
    setFieldAudit(null)
    setReminderChart(null)
    setNoChartOpen(false)
    setServiceEventOpen(false)
    setGoalOpen(false)
    setLoginOpen(false)
    setLookupOpen(false)
    setNewApptOpen(false)
    setClaimPrompt(null)
    setPrintParams(null)
    setPrintOutput(null)
    setFindPatientOpen(false)
    if (!preserveNavigator.current) { setChartNavOpen(false); setChartNavMinimized(false) }
    setChartSearchOpen(false)
    setReviewOpen(false)
    setOrderLinkOpen(false)
    setTagCarePlanOpen(false)
    setAttachmentOpen(false)
    setCdxDetail(false)
    if(!preserveCdxSourceNavigator.current)setCdxNavigator(false)
    setLetterStep(null)
    setAreaWindow(null)
    setScreenWindow(null)
    report_('host.mois.closeDialog')
  }, [report_])

  /* the loaded chart, not the host's pick: with none loaded, a new pick in
     the host is only where the lookup would land */
  const phaseIIGroupOpen = useRef<{chart:string;row:EncounterRecord}|null>(null)
  const previousChart = useRef(openChart)
  useLayoutEffect(() => {
    if (previousChart.current === openChart) return
    previousChart.current = openChart
    mdi.closeAll()
    closeDialogs()
    preserveCdxSourceNavigator.current=false
    preserveNavigator.current = false
    const reminders = openChart ? dueOpeningReminders(findPatient(openChart, roster), MOIS_TODAY) : []
    setReminderRows(reminders)
    setReminderVariant('chart')
    setReminderChart(reminders.some((reminder) => !stoppedReminders.has(`${openChart}:${reminder.reminderKey ?? reminder.recallKey ?? reminder.code}`)) ? openChart : null)
    setEncounterDraft(false)
    const groupRequest=phaseIIGroupOpen.current
    if(start.id==='cih-phaseii-compositions'&&groupRequest?.chart===openChart){
      phaseIIGroupOpen.current=null
      mdi.open({kind:'encounter',key:'encounter:'+openChart+':'+groupRequest.row.id,title:'Encounter '+groupRequest.row.id,props:{encounter:groupRequest.row,loadEncounterForms,encounterFormSlot}})
    }
  }, [openChart, mdi.closeAll, mdi.open, closeDialogs, roster, stoppedReminders,start.id,loadEncounterForms,encounterFormSlot])

  /* picking a row in the Advanced Lookup Service is what changes the chart */
  const selectPatient = useCallback((next: string) => {
    const currentRoster = [...roster, ...cihRegistrationStore.get()]
    if (!findPatient(next, currentRoster)) throw new Error(`No MOIS chart ${next} is on file.`)
    setOwnChart(next)
    setChartLoaded(true)
    onChartChange?.(next)
    setLookupOpen(false)
    const reminders = dueOpeningReminders(findPatient(next, currentRoster), MOIS_TODAY)
    setReminderRows(reminders)
    setReminderVariant('chart')
    setReminderChart(reminders.some((reminder) => !stoppedReminders.has(`${next}:${reminder.reminderKey ?? reminder.recallKey ?? reminder.code}`)) ? next : null)
    recordLeadershipReminderPopup(next,reminders)
    report_('host.mois.selectPatient', { chart: next })
  }, [onChartChange, report_, roster, stoppedReminders])
  navigateChart.current = selectPatient

  const openLookup = useCallback(() => setLookupOpen(true), [])

  /* the day book's date navigator; the frame holds the day so a lesson can
     check where a move landed */
  const moveDaybook = useCallback((move: DaybookMove) => {
    setDaybook((prev) => daybookOffsetAfter(prev, move))
  }, [])

  /* A learner's own edit to an anchored field or tick box, reported the way
     the replay reports it, so a Practice step that waits for the learner (a
     check that already held) sees it done by hand. Replays dispatch untrusted
     events and report for themselves; a pick in a PB-drawn list carries
     `data-pb-learner` (pb/components/controls.tsx). Only which field, never
     what was entered. */
  useEffect(() => {
    const root = rootRef.current
    if (!root) return
    const onChange = (event: Event) => {
      const el = event.target
      if (!(el instanceof HTMLElement)) return
      if (!event.isTrusted && !el.hasAttribute('data-pb-learner')) return
      const cell = el.closest('[data-tutorial-id^="host.mois.cell."]')?.getAttribute('data-tutorial-id')
      if (cell && el instanceof HTMLInputElement && el.type === 'checkbox') {
        report_('host.mois.tickCell', { cell: cell.slice('host.mois.cell.'.length),...(el.getAttribute('data-cih-shift')==='true'?{shift:true}:{}) })
        return
      }
      const field = el.closest('[data-tutorial-id^="host.mois.field."]')?.getAttribute('data-tutorial-id')
      if (!field) return
      const name = field.slice('host.mois.field.'.length)
      const typed = (el instanceof HTMLInputElement && !['checkbox', 'radio'].includes(el.type) && !el.closest('.pb-dddw'))
        || el instanceof HTMLTextAreaElement
      report_(typed ? 'host.mois.fill' : 'host.mois.setField', { field: name })
    }
    /* …and the clicks a replay makes for itself: a banded folder's +/- box,
       an Acknowledge tick, a grid row, a top-level menu dropped, a row
       right-clicked.
       Focus in a field is left out on purpose: the studio records every
       report, and a step per click into a box is noise. */
    const slugAfter = (el: Element, prefix: string) => {
      const id = el.closest(`[data-tutorial-id^="${prefix}"]`)?.getAttribute('data-tutorial-id')
      return id ? id.slice(prefix.length) : null
    }
    const onClick = (event: MouseEvent) => {
      const el = event.target
      if (!(el instanceof Element) || !event.isTrusted) return
      const group = slugAfter(el, 'host.mois.group.')
      if (group) { report_('host.mois.openFolder', { group }); return }
      const patient = slugAfter(el, 'host.mois.check.')
      if (patient) { report_('host.mois.acknowledge', { patient }); return }
      const launcher = el.closest('.pb-menubar__item')?.getAttribute('data-tutorial-id')
      if (launcher && /^host\.mois\.menu\.[a-z0-9-]+$/.test(launcher)) {
        report_('host.mois.openMenu', { menu: launcher.slice('host.mois.menu.'.length) })
      }
    }
    const onContextMenu = (event: MouseEvent) => {
      const el = event.target
      if (!(el instanceof Element) || !event.isTrusted) return
      const row = slugAfter(el, 'host.mois.row.')
      if (row) report_('host.mois.rightClickRow', { row })
    }
    // Focus is structural evidence for a focus exercise, not another Studio step.
    const onFocus = (event: FocusEvent) => {
      if (!(event.target instanceof Element)) return
      const field = slugAfter(event.target, 'host.mois.field.')
      if (field) report_('host.mois.focusField', { field }, undefined, 'derived')
    }
    const onTextSelect=(event:Event)=>{const el=event.target;if(!event.isTrusted||!(el instanceof HTMLTextAreaElement||el instanceof HTMLInputElement)||el.selectionStart===el.selectionEnd)return;const field=slugAfter(el,'host.mois.field.');if(field)report_('host.mois.selectText',{field,start:el.selectionStart??0,end:el.selectionEnd??0})}
    const onKey = (event: KeyboardEvent) => {
      const field = event.target instanceof Element ? slugAfter(event.target, 'host.mois.field.') : null
      // The captured local worksheet handles its own copy/paste and column
      // shortcuts. Report the same real learner chords that Watch can replay,
      // only on the actual open worksheet and its two known fields.
      const levelsetKey = (start.id === 'cih-levelset-source' || start.id === 'cih-levelset-empty-services')
        && event.ctrlKey && !event.altKey && !event.shiftKey && !event.metaKey
        && event.target instanceof Element && root.contains(event.target)
        && !!event.target.closest('[data-tutorial-id="host.mois.dialog.cih-levelset-worksheet"]')
        && ((field === 'levelset-report' && event.key.toLowerCase() === 'c')
          || (field === 'levelset-sheet' && ['c', 'v', ' '].includes(event.key.toLowerCase())))
      if (!event.isTrusted || (!tutorialShortcut(event.key, event.ctrlKey) && !levelsetKey&&!(isPhaseI175Aefi(String(stateRef.current.patient))&&selectedRef.current==='events'&&event.ctrlKey&&event.key.toLowerCase()==='m'&&field==='phasei175-aefi-source')&&!(start.id.startsWith('cih-mhk-scheduling-')&&stateRef.current.module==='scheduler'&&selectedRef.current==='p-daybook'&&mhkStructuralShortcut(event.key,event.ctrlKey,event.altKey,root))&&!((start.id==='cih-covid-registration-station'||start.id===SLIDE182_FIXTURE)&&event.ctrlKey&&event.key.toLowerCase()==='q')&&!(start.id==='cih-wdny-source'&&wdnyShortcut(event.key,event.ctrlKey,field)))) return
      report_('host.mois.key', { key: event.ctrlKey && ['f', 'a'].includes(event.key.toLowerCase()) ? event.key.toLowerCase() : event.key,
        ctrl: event.ctrlKey, alt: event.altKey, shift: event.shiftKey, ...(field ? { field } : {}) })
    }
    // DataWindow selects and can replace its row on mousedown, before click.
    const onRowDown = (event: MouseEvent) => {
      if (!event.isTrusted || event.button !== 0 || !(event.target instanceof Element)) return
      const row = slugAfter(event.target, 'host.mois.row.')
      if (row) report_('host.mois.selectRow', { row })
    }
    root.addEventListener('select',onTextSelect,true)
    root.addEventListener('mousedown', onRowDown, true)
    root.addEventListener('keydown', onKey, true)
    root.addEventListener('focusin', onFocus, true)
    root.addEventListener('change', onChange, true)
    root.addEventListener('click', onClick, true)
    root.addEventListener('contextmenu', onContextMenu, true)
    return () => {
      root.removeEventListener('select',onTextSelect,true)
      root.removeEventListener('mousedown', onRowDown, true)
      root.removeEventListener('keydown', onKey, true)
      root.removeEventListener('focusin', onFocus, true)
      root.removeEventListener('change', onChange, true)
      root.removeEventListener('click', onClick, true)
      root.removeEventListener('contextmenu', onContextMenu, true)
    }
  }, [report_, openChart])

  /* instrumented kit controls (command rows, tabs, menus) report through here */
  /* the callback is created once; read the current node through a ref */
  const selectedRef = useRef(selected)
  useEffect(() => { selectedRef.current = selected }, [selected])

  const onKitAction = useCallback((action: string, payload?: PBInstrumentationPayload) => {
    if (action === 'host.mois.selectTab' && typeof payload?.tab === 'string') setTab(payload.tab)
    /* Taskbar buttons that raise a utility window. Without this the button is
       instrumented but inert: `host.mois.openUtility` opens the window, so a
       lesson passes in autoplay while the same step in practice mode waits on a
       click that does nothing. The folder gates are MOIS's own — Search sits
       only on Patient Summary and Demographics, Review only on the three
       folders that carry a review history, Link to Order only where a record
       can belong to one. */
    if (action === 'host.mois.command' && typeof payload?.command === 'string') {
      const on = (...nodes: string[]) => nodes.includes(selectedRef.current)
      if (payload.command === 'search' && on('summary', 'demographic')) { report_('host.mois.openUtility', { window: 'advance-chart-search' }, undefined, 'derived'); setChartSearchOpen(true) }
      if (payload.command === 'attachment' && on('encounters', 'documents')) { report_('host.mois.openUtility', { window: 'add-attachment' }, undefined, 'derived'); setAttachmentOpen(true) }
      if (payload.command === 'review' && on('reaction', 'allergy', 'ltm', 'conditions')) { report_('host.mois.openUtility', { window: 'reviewing' }, undefined, 'derived'); setReviewOpen(true) }
      if (payload.command === 'link-to-order' && on('measures', 'imaging', 'consults', 'procedures')) {
        report_('host.mois.openUtility', { window: 'order-linking-service' }, undefined, 'derived')
        setOrderLinkOpen(true)
      }
    }
    /* the kit only knows a "…" was pressed; the frame knows it opens the
       chart lookup, so it is the frame that reports the dialog that follows */
    const opensLookup = (action === 'host.mois.lookup' && payload?.field === 'chart')
      || (action === 'host.mois.status' && payload?.link === 'go-to-chart')
    /* an encounter the day book opened: its Save completes the note, so the
       day book's DS reads C (data/schedulerStore.ts) */
    schedulerKitAction(action, payload)
    report_(action, { ...(payload as HostRecord | undefined), ...(opensLookup ? { dialog: 'chart-lookup' } : {}) })
  }, [report_])

  /* The open chart's own records, when it has an export behind it.

     The export is a lazy chunk. Rows stay empty until it arrives;
     `loadedChart` then re-runs the lookup and resets the selected detail. */
  const [loadedChart, setLoadedChart] = useState<string | null>(null)
  useEffect(() => {
    if (!hasChartExport(chart)) return
    let live = true
    void loadChartExport(chart).then(() => { if (live) setLoadedChart(chart) }).catch(() => { if (live) setLoadedChart(null) })
    return () => { live = false }
  }, [chart])
  const exportRows = useMemo(
    () => chartRowsFor(chart, selected),
    /* loadedChart is a dependency even though it is not read: it is the signal
       that the cache `chartRowsFor` reads has been filled */
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [chart, selected, loadedChart],
  )

  /* topmost first: the Chart Navigator is opened from the Find Patient window
     and paints over it, so it has to win the chain. */
  /* an Open Chart reminder belongs to the loaded chart: a Next / Previous pick
     the host has not loaded (a pinned `chart`) raises none. Arrival and
     booking reminders name their own event's chart. */
  const reminderShown = Boolean(mainShown && reminderChart && reminderRows.length && (reminderVariant !== 'chart' || reminderChart === openChart))
  const dialog = fieldAudit ? (
      fieldAudit.step === 'not-available' ? 'audit-information-not-available'
        : fieldAudit.step === 'register' ? 'register-table-field' : 'change-audit-report'
    )
    : noChartOpen ? 'no-chart-available'
    : reminderShown ? reminderVariant === 'chart' ? 'opening-chart-reminder' : `${reminderVariant}-opening-reminder`
    : areaWindow ? areaWindow.id
    : cdxNavigator ? 'record-navigator'
    : cdxDetail ? 'patient-message-detail'
    : letterStep === 'template' ? 'select-letter-template'
    : letterStep === 'setup' ? 'letter-setup'
    : letterStep === 'writer' || letterStep === 'design' ? 'letter-writer'
    : chartNavOpen && !chartNavMinimized ? 'chart-navigator'
    : findPatientOpen ? 'find-patient'
    : attachmentOpen ? 'add-attachment'
    : chartSearchOpen ? 'advance-chart-search'
    : reviewOpen ? 'reviewing'
    : orderLinkOpen ? 'order-linking-service'
    : tagCarePlanOpen ? 'tag-to-care-plan'
    : printOutput ? 'print-report'
    : printParams ? 'print-params'
      : claimPrompt ? `claim-${claimPrompt}`
    : newApptOpen ? 'new-appointment'
    : lookupOpen ? 'chart-lookup'
    : serviceEventOpen ? 'service-event'
      : goalOpen ? 'new-goal'
        : loginOpen ? 'login'
          : typeof screen.dialog === 'string' ? screen.dialog : null
  const sourceFaxSession=sourceFax.use()
  const tbRecommendationSession=cihTbRecommendations.use()
  const mhkSchedulingSession=mhkScheduling.use()
  const state = useMemo<HostRecord>(() => ({
    module,
    node: selected,
    view,
    tab,
    dialog,
    reminderStopped: (() => {
      return reminderRows.length > 0 && reminderRows.every(reminder => stoppedReminders.has(`${reminderChart}:${reminder.reminderKey ?? reminder.recallKey ?? reminder.code}`))
    })(),
    /* '' while no chart is loaded */
    patient: openChart,
    windows: mdi.instances.length,
    draft: encounterDraft,
    invoice: invoicePaid ? 'paid' : 'open',
    appt: apptStatusOf(sched, daybookProvider, daybook, apptRow),
    booked: bookedCount(sched),
    scheduler: schedulerSnapshot(sched, daybookProvider, daybook, apptRow),
    basket: basketAck,
    billed: billedCount(sched),
    daybook: daybookStamp(daybook),
    provider: pbSlug(daybookProvider),
    theme: theme === '' ? 'hybrid' : theme === 'pb-theme--flat' ? 'flat' : 'classic',
    screen:{...screen,refreshes,...(isMhsu266(chart)?{cihMhsu266EncounterStillOpen:mdi.instances.some(instance=>instance.key===`encounter:${chart}:500001`),cihMhsu266EncounterBackgroundForOrders:selected==='orders'&&mdi.instances.some(instance=>instance.key===`encounter:${chart}:500001`&&instance.background)}:{}),...sourceFaxOutcomes(),...aefiReturnOutcomes(),...mhkSchedulingSnapshot(),...tbRecommendationOutcomes(chart)},
    /* the last Ctrl+Shift+A: the dictionary entry of the field (its evidence
       ID, '' when the dictionary has none) and what MOIS answered */
    fieldAudit: { ...lastFieldAudit, registered: registeredFields.size },
    /* what the Workspace windows have done this session (data/workspaceStore) */
    workspace: {
      tasks: workspace.tasks.length,
      messages: workspace.messages.length,
      acked: workspace.ackedMessages.length,
      reassigned: workspace.reassigned.length,
      reviews: workspace.reviews.length,
      blend: workspace.blend,
    },
  }), [refreshes,tbRecommendationSession,mhkSchedulingSession,sourceFaxSession,lastFieldAudit, registeredFields, workspace, screen, apptRow, sched, basketAck, chart, openChart, claimPrompt, printOutput, printParams, daybook, daybookProvider, dialog, encounterDraft, invoicePaid, mdi.instances, module, roster, selected, stoppedReminders, reminderRows, reminderChart, tab, theme, view])
  const stateRef = useRef(state)
  stateRef.current = state

  useEffect(() => { onStateChange?.(state) }, [onStateChange, state])

  /* exact-attribute lookup inside this shell only: ids never become selector text */
  const clickAnchor = useCallback((id: string) => {
    const root = rootRef.current
    if (!root) throw new Error('The MOIS shell is not mounted.')
    const el = anchoredControl(root, id)
    if (el) {
      if (el.hasAttribute('disabled')) throw new Error(`${id} is disabled on this screen.`)
      el.click()
      return
    }
    throw new Error(`No MOIS control is on screen for ${id}.`)
  }, [])

  const nextFrame = () => new Promise<void>((resolve) => requestAnimationFrame(() => resolve()))

  /* press a control that may still be arriving: a folder's records load
     lazily, and a button drawn only for the current record (the SIGNED /
     UNSIGNED link) appears once they land. Watch mode presses right after
     the step before it, so wait a little rather than fail at once. */
  const pressAnchor = async (id: string, timeoutMs = 3000) => {
    const until = Date.now() + timeoutMs
    for (;;) {
      try { clickAnchor(id); return } catch (error) {
        if (Date.now() > until || !String((error as Error).message).startsWith('No MOIS control')) throw error
      }
      await new Promise((resolve) => setTimeout(resolve, 50))
    }
  }

  /* Every window the frame can open by name: the `host.mois.openUtility`
     action, menu items (`go.open`) and command buttons all come through here,
     so a practice-mode click and an autoplay step open the same window. Add a
     case when you add a window; return false for an id you do not know. */
  const openWindowById = (which: string, _args?: Record<string, unknown>): boolean => {
    if(isWdnyChart(chart)&&which==='health-maintenance-review'&&areaWindow?.id==='cih-wdny-writer'){wdnySource.set(s=>({...s,hmrOpen:true}));return true}
    // Structural route only: utility arguments may contain patient or typed text.
    if (isAreaWindow(which) || [
      'find-patient', 'chart-navigator', 'advance-chart-search', 'reviewing',
      'order-linking-service', 'tag-to-care-plan', 'add-attachment',
      'select-letter-template', 'letter-writer',
    ].includes(which)) report_('host.mois.openUtility', { window: which }, undefined, 'derived')
    /* the Workspace / Billing / Reports windows, by registered id */
    if (isAreaWindow(which)) { setAreaWindow({ id: which, args: phaseI175MessageProfile.get().enabled&&which==='message-list'?{..._args,onOpenChart:(messageId:string)=>{const origin=phaseI175MessageOrigin(messageId);if(!origin)return;selectPatient(origin.chart);pickModule('chart');openNode('encounters');recordPhaseI175MessageOpen(messageId)}}:aefiReturnEnabled()&&['message-list','task-reminder'].includes(which)?{..._args,onOpenChart:(target:string)=>{if(target==='900123'){selectPatient(target);openNode('summary')}}}:_args }); return true }
    /* a window a folder's screen draws itself (host/screen-windows.tsx) */
    if (isScreenWindow(which)) { openScreenWindow({ id: which, args: _args }); return true }
    switch (which) {
      case 'find-patient': setFindPatientOpen(true); return true
      case 'chart-navigator': {
        const file = _args?.navigatorFile as { kind?: unknown; identifiers?: unknown } | undefined
        if (file && (file.kind === 'CHART' || file.kind === 'PHN') && Array.isArray(file.identifiers)) {
          const digits = (value: string) => value.replace(/\D/g, '')
          const rows = file.identifiers.filter((value): value is string => typeof value === 'string').flatMap(identifier => {
            const patient = roster.find(p => file.kind === 'CHART' ? p.chart === identifier : digits(p.insurance ?? '') === digits(identifier))
            /* a chart the roster lacks keeps the prepared sample's own row (data/chartUtilities) */
            const sample = file.kind === 'CHART' ? chartNavigatorRows.find(row => row.chart === identifier) : undefined
            return patient ? [{ chart: patient.chart, name: `${patient.last},${patient.first}`, description: `Loaded ${file.kind === 'CHART' ? 'Chart Number' : 'PHN'}:${identifier}` }] : sample ? [sample] : []
          })
          setLoadedNavigatorRows(rows)
          navigatorSelection.current = rows[0]?.chart ?? ''
        } else if(start.id===CLERICAL_VISIT_FIXTURE&&loadedNavigatorRows){
          // Restore this source's actual previously loaded CSV list after booking.
          // It remains the same native Navigator, with its actual selection.
          if(!loadedNavigatorRows.some(row=>row.chart===navigatorSelection.current))navigatorSelection.current=loadedNavigatorRows[0]?.chart??''
        } else { setLoadedNavigatorRows(undefined); navigatorSelection.current = '' }
        setChartNavMinimized(false); setChartNavOpen(true); return true
      }
      case 'advance-chart-search': setChartSearchOpen(true); return true
      case 'reviewing': setReviewOpen(true); return true
      case 'order-linking-service': setOrderLinkOpen(true); return true
      case 'tag-to-care-plan': setTagCarePlanOpen(true); return true
      case 'add-attachment': setAttachmentOpen(true); return true
      /* the letter flow's own steps, reached from Order Detail, the Send
         window and the Care Plan's Distribute... (screens/LetterWindows.tsx) */
      case 'select-letter-template': setLetterStep('template'); return true
      case 'letter-writer': setLetterStep('writer'); return true
      /* a window a screen draws itself (host/screen-windows.tsx) */
      default:
        if (isScreenWindow(which)) { openScreenWindow({ id: which, args: _args }); return true }
        return false
    }
  }
  const openWindowRef = useRef(openWindowById)
  openWindowRef.current = openWindowById

  /* Ctrl+Shift+A on the field the cursor is in (host/field-audit.ts): look
     it up in the MOIS Data Dictionary and raise what MOIS raises for it.
     Where MOIS answers nothing — a display-only cell, a field the dictionary
     does not list — nothing happens, as there. Returns the entry's ID. */
  const runFieldAudit = (control?: Element | null): string => {
    const target = control ?? currentAuditTarget(rootRef.current)
    const found = target ? describeAuditTarget(target, selectedRef.current) : null
    const answer = found ? auditAnswerFor(found, registeredFields) : { kind: 'none' as const }
    const entry = found?.entry?.id ?? ''
    setLastFieldAudit({ entry, answer: answer.kind })
    report_('host.mois.fieldAudit', { entry, answer: answer.kind, ...(target && fieldSlugOf(target) ? { field: fieldSlugOf(target) } : {}) })
    if (answer.kind === 'not-available') setFieldAudit({ step: 'not-available', table: answer.table, column: answer.column, entry })
    else if (answer.kind === 'register') setFieldAudit({ step: 'register', entry })
    else if (answer.kind === 'report') setFieldAudit({ step: 'report', entry })
    return entry
  }
  const runFieldAuditRef = useRef(runFieldAudit)
  runFieldAuditRef.current = runFieldAudit
  /* hyperlinked descriptions jump to their folder (host/frame-nav.ts) */
  setFrameNodeOpener(openNode)

  const api = useMemo<HostShellApi>(() => ({
    getState: () => stateRef.current,
    perform: async (actionId, args = {}) => {
      const slug = (key: string) => {
        const value = args[key]
        if (typeof value !== 'string' || !value) throw new Error(`${actionId} needs a "${key}" argument.`)
        return value
      }
      switch (actionId) {
        case 'host.mois.daybookColumn': {
          const root = rootRef.current
          const column = slug('column')
          const find = (kind: string, name: string) => root && anchoredControl(root, 'host.mois.field.daybook-' + kind + '-' + name)
          const heading = find('heading', column)
          if (!heading || !schedulerStore.get().editor) throw new Error('Open the day book column editor first.')
          if (args.change === 'resize') {
            const handle = find('resize', column)
            if (!handle) throw new Error('The day book resize handle is unavailable.')
            if (typeof args.width === 'number') schedulerStore.resizeColumn(column, args.width)
            else handle.dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowRight', bubbles: true, cancelable: true }))
          } else if (args.change === 'move') {
            const target = find('heading', slug('before'))
            if (!target) throw new Error('The destination column is unavailable.')
            heading.dispatchEvent(new Event('dragstart', { bubbles: true }))
            target.dispatchEvent(new Event('drop', { bubbles: true, cancelable: true }))
          } else throw new Error('Choose resize or move.')
          return undefined
        }
        case 'host.mois.dragField': {
          const root=rootRef.current;if(!root||!sourceTemplateProfile.get().enabled)throw new Error('Template image drag requires the supplied source template fixture.');
          const field=slug('field');await dragTemplateMedia(root,field,args.deltaX,args.deltaY,args.resize===true);report_('host.mois.dragField',{field,deltaX:args.deltaX as number,deltaY:args.deltaY as number,resize:args.resize===true});return undefined
        }
        case 'host.mois.drawStroke': {
          const root = rootRef.current
          if (!root) throw new Error('The MOIS shell is not mounted.')
          const field = slug('field')
          const count = await drawTrainingStroke(root, field, args.points)
          report_('host.mois.drawStroke', { field, pointCount: count })
          return undefined
        }
        case 'host.mois.key': {
          const key = slug('key')
          const ctrl = args.ctrl === true
          const mhkKey=start.id.startsWith('cih-mhk-scheduling-')&&stateRef.current.module==='scheduler'&&selectedRef.current==='p-daybook'&&mhkStructuralShortcut(key,ctrl,args.alt===true,rootRef.current)
          if (!tutorialShortcut(key, ctrl) && !(isPhaseI175Aefi(String(stateRef.current.patient))&&selectedRef.current==='events'&&ctrl&&key.toLowerCase()==='m'&&args.field==='phasei175-aefi-source') && !(key==='F7'&&!ctrl&&args.field==='progress-note'&&isPhaseI175Note(String(stateRef.current.patient))) && !(start.id in ROOT40_CCM_FIXTURES&&ctrl&&key.toLowerCase()==='t'&&args.field==='cih-connection-start-1'&&typeof stateRef.current.patient==='string'&&root40CcmKind(stateRef.current.patient)&&rootRef.current?.querySelector('[data-tutorial-id="host.mois.field.cih-connection-start-1"]')) && !(start.id in WELLNESS_FIXTURES&&ctrl&&key.toLowerCase()==='t'&&args.field==='appt-date'&&rootRef.current?.querySelector('[data-tutorial-id="host.mois.field.appt-date"]')) && !mhkKey && !((start.id==='cih-covid-registration-station'||start.id===SLIDE182_FIXTURE)&&ctrl&&key.toLowerCase()==='q') && !(start.id==='cih-wdny-source'&&wdnyShortcut(key,ctrl,args.field)) && !(start.id==='cih-antenatal-source'&&ctrl&&['c','v'].includes(key.toLowerCase())) && !(start.id.startsWith('cih-levelset-')&&ctrl&&['c','v',' '].includes(key.toLowerCase()))) throw new Error('Unsupported MOIS tutorial shortcut.')
          const root = rootRef.current
          if (!root) throw new Error('The MOIS shell is not mounted.')
          const anchoredTarget = typeof args.field === 'string'
            ? anchoredControl(root, `host.mois.field.${args.field}`)
            : root.contains(document.activeElement) ? document.activeElement as HTMLElement : root
          const nativeSourceDate = (start.id==='cih-webforms-source'||start.id in NHVC_SOP_FIXTURES||(start.id==='cih-core-hcc'||start.id===HCC_LOCAL_SUBMIT_FIXTURE)&&stateRef.current.patient==='900155'&&['dateCreated','serviceDate','dateReferralIntakeCompleted'].includes(String(args.field))) && anchoredTarget?.dataset.moisNativeDate==='true'
            /* the CIH MHSU core-data and HoNOS drafts commit Date Created the same way: a key in the native date input */
            || (start.id==='cih-core-mhsu'||start.id==='cih-mrr-source')&&args.field==='dateCreated'&&!!anchoredTarget?.querySelector('input')
          const target = nativeSourceDate ? anchoredTarget?.querySelector<HTMLInputElement>('input') ?? anchoredTarget : anchoredTarget
          if (!target) throw new Error('The shortcut field is not on screen.')
          target.focus()
          const sourceMeasureKey=chart==='900247'&&stateRef.current.module==='chart'&&selectedRef.current==='measures'&&ctrl&&key.toLowerCase()==='f'
          const nativeEvent = new KeyboardEvent('keydown', { key,...(mhkKey||sourceMeasureKey||isPhaseI175ChartReview(chart)?{code:/^F\d+$/.test(key)?key:'Key'+key.toUpperCase()}:{}), ctrlKey: ctrl, altKey: args.alt === true, shiftKey: args.shift === true, bubbles: true, cancelable: true })
          if(nativeSourceDate&&key==='Enter')Object.defineProperties(nativeEvent,{which:{value:13},keyCode:{value:13}})
          target.dispatchEvent(nativeEvent)
          if(nativeSourceDate&&key==='Enter'){const release=new KeyboardEvent('keyup',{key,bubbles:true,cancelable:true});Object.defineProperties(release,{which:{value:13},keyCode:{value:13}});target.dispatchEvent(release)}
          // A learner Tab leaves the native input; synthetic key dispatch alone
          // does not move focus and therefore cannot commit Fluent's typed date.
          if(nativeSourceDate&&key==='Tab')target.blur()
          report_('host.mois.key', { key, ctrl, alt: args.alt === true, shift: args.shift === true, ...(typeof args.field === 'string' ? { field: args.field } : {}) })
          return undefined
        }
        case 'host.mois.selectModule': pickModule(slug('module')); return undefined
        case 'host.mois.selectNode': openNode(slug('node')); return undefined
        case 'host.mois.toggleNode': toggle(slug('node')); return undefined
        case 'host.mois.command': {
          /* a command acts on records the chart export supplies (Open
             Selected Order opens the order the list is on); a replay that
             presses as soon as the button is drawn can beat the export and
             press on an empty list, so let it land and render first */
          await loadChartExport(chart)
          await nextFrame()
          await nextFrame()
          await pressAnchor(`host.mois.command.${slug('command')}`)
          return undefined
        }
        case 'host.mois.selectTab': clickAnchor(`host.mois.tab.${slug('tab')}`); return undefined
        /* a column title on a list that sorts (PBDataWindow onSort) */
        case 'host.mois.sort': clickAnchor(`host.mois.sort.${slug('column')}`); return undefined
        case 'host.mois.selectRow': {
          /* a click on a grid row: DataWindow rows take the current row on
             mousedown, so that is the event replayed. The row must be on
             screen — open its band first (host.mois.openFolder). */
          const id = `host.mois.row.${slug('row')}`
          // A provider may also be visible in the list behind its search dialog.
          // Use the same foremost-window resolver as native command replay.
          const row = rootRef.current ? anchoredControl(rootRef.current, id) : undefined
          if (!row) throw new Error(`No MOIS row is on screen for ${id}.`)
          row.dispatchEvent(new MouseEvent('mousedown', { bubbles: true }))
          report_('host.mois.selectRow', { row: slug('row') })
          return undefined
        }
        /* the AS cell on the day book's current row, or on args.row */
        case 'host.mois.apptStatus': {
          const fresh = stateRef.current,sourceTime=typeof args.appointment==='string'?args.appointment:''
          const sourceRows=fresh.patient===PHASEI175_SCHEDULE_CHART&&sourceTime?dayRows(schedulerStore.get(),providerOfSlug(String(fresh.provider)),offsetOfStamp(String(fresh.daybook))):null
          const matches=sourceRows?.filter(value=>value.chart===PHASEI175_SCHEDULE_CHART&&value.hr+value.mn===sourceTime)
          if(sourceRows&&matches?.length!==1)throw new Error('The actual source appointment must match this chart and time uniquely.')
          const row = sourceRows&&matches?sourceRows.indexOf(matches[0]!):typeof args.row === 'number' ? args.row : apptRow
          const code = String(args.status ?? '').toUpperCase()
          if (!code) throw new Error(`${actionId}: no status given`)
          setApptRow(row)
          /* statuses live with the appointment (data/schedulerStore.ts) */
          const at = stateRef.current
          schedulerStore.setStatus(providerOfSlug(String(at.provider)), offsetOfStamp(String(at.daybook)), row, code)
          return undefined
        }
        /* tick one basket row's Check box, by the patient's surname slug */
        case 'host.mois.acknowledge': {
          clickAnchor(`host.mois.check.${slug('patient')}`)
          return undefined
        }
        /* a checkbox cell (the Chart Navigator's Exclude column) */
        case 'host.mois.tickCell': {const cell=slug('cell');if(args.shift===true){const control=rootRef.current?anchoredControl(rootRef.current,`host.mois.cell.${cell}`):null;if(!(control instanceof HTMLInputElement)||control.type!=='checkbox'||!control.closest('[data-cih-range-selection="true"]'))throw new Error('Shift cell selection requires a documented source record selector.');control.dispatchEvent(new MouseEvent('click',{bubbles:true,cancelable:true,shiftKey:true}));report_('host.mois.tickCell',{cell,shift:true})}else clickAnchor(`host.mois.cell.${cell}`);return undefined}
        case 'host.mois.activateCell': {
          const cell=slug('cell'),control=rootRef.current?anchoredControl(rootRef.current,`host.mois.cell.${cell}`):null
          if(!control)throw new Error(`No MOIS cell is on screen for ${cell}.`)
          control.dispatchEvent(new MouseEvent('mousedown',{bubbles:true}));await nextFrame()
          control.dispatchEvent(new MouseEvent('dblclick',{bubbles:true}));return undefined
        }
        /* a radio button or check box that is a form field rather than a
           grid cell (Teleplan's options, Export Chart(s)' Format) */
        case 'host.mois.choose': clickAnchor(`host.mois.field.${slug('field')}`); return undefined
        /* drop a menu and leave it open, so the step shows what it holds;
           a menu already dropped stays dropped */
        case 'host.mois.openMenu': {
          const id = `host.mois.menu.${slug('menu')}`
          const launcher = [...(rootRef.current?.querySelectorAll<HTMLElement>('[data-tutorial-id]') ?? [])]
            .find((el) => el.getAttribute('data-tutorial-id') === id)
          if (!launcher) throw new Error(`No MOIS menu is on screen for ${id}.`)
          if (launcher.getAttribute('aria-expanded') !== 'true') launcher.click()
          return undefined
        }
        /* a double-click on a grid row: the row becomes current, then opens */
        case 'host.mois.activateRow': {
          const id = `host.mois.row.${slug('row')}`
          const row = [...(rootRef.current?.querySelectorAll<HTMLElement>('[data-tutorial-id]') ?? [])]
            .find((el) => el.getAttribute('data-tutorial-id') === id)
          if (!row) throw new Error(`No MOIS row is on screen for ${id}.`)
          row.dispatchEvent(new MouseEvent('mousedown', { bubbles: true }))
          await nextFrame()
          row.dispatchEvent(new MouseEvent('dblclick', { bubbles: true }))
          report_('host.mois.activateRow', { row: slug('row') })
          return undefined
        }
        case 'host.mois.rightClickField': {
          const field = slug('field')
          const root = rootRef.current
          const control = root ? anchoredControl(root, `host.mois.field.${field}`) : null
          if (!control) throw new Error('The context field is not on screen.')
          control.focus()
          const box = control.getBoundingClientRect()
          control.dispatchEvent(new MouseEvent('contextmenu', {
            bubbles: true, cancelable: true, clientX: box.left + 40, clientY: box.top + box.height / 2,
          }))
          report_('host.mois.rightClickField', { field })
          return undefined
        }
        /* a right-click on a grid row: the row's own popup menu drops at it */
        case 'host.mois.rightClickRow': {
          const id = `host.mois.row.${slug('row')}`
          const row = [...(rootRef.current?.querySelectorAll<HTMLElement>('[data-tutorial-id]') ?? [])]
            .find((el) => el.getAttribute('data-tutorial-id') === id)
          if (!row) throw new Error(`No MOIS row is on screen for ${id}.`)
          const box = row.getBoundingClientRect()
          row.dispatchEvent(new MouseEvent('contextmenu', {
            bubbles: true, cancelable: true, clientX: box.left + 40, clientY: box.top + box.height / 2,
          }))
          report_('host.mois.rightClickRow', { row: slug('row') })
          return undefined
        }
        case 'host.mois.print': {
          const menu = String(args.menu ?? '')
          const found = printReportByMenu(menu)
          if (!found) throw new Error(`${actionId}: no Selection Parameter window for "${menu}".`)
          const stage = args.stage === 'report' ? 'report' : 'params'
          if (stage === 'report') { setPrintParams(null); setPrintOutput(found) }
          else { setPrintOutput(null); setPrintParams(found) }
          return undefined
        }
        case 'host.mois.claimPrompt': {
          const want = String(args.prompt ?? '')
          if (!['patient', 'doctor', 'service', 'chart', 'recon'].includes(want)) {
            throw new Error(`${actionId}: unknown claim lookup "${want}".`)
          }
          openNode(want === 'chart' || want === 'recon' ? 'bl-sent' : 'bl-unsent')
          await nextFrame()
          setClaimPrompt(want as ClaimPrompt)
          return undefined
        }
        case 'host.mois.openFolder': {
          /* a banded folder's +/- box (the Report List's sixteen). Opening an
             already-open folder does nothing, so a replay is idempotent. */
          const id = `host.mois.group.${slug('group')}`
          const root = rootRef.current
          if (!root) throw new Error('The MOIS shell is not mounted.')
          let band: HTMLElement | undefined
          for (const el of root.querySelectorAll<HTMLElement>('[data-tutorial-id]')) {
            if (el.getAttribute('data-tutorial-id') === id) { band = el; break }
          }
          if (!band) throw new Error(`No folder is on screen for ${id}.`)
          const box = band.querySelector<HTMLElement>('.pb-dw__groupbox')
          if (!box) throw new Error(`${id} has no +/- box.`)
          if (box.dataset.state === 'shut') box.click()
          return undefined
        }
        case 'host.mois.menu': {
          const menu = slug('menu')
          /* a menu a previous step dropped (host.mois.openMenu) is already
             open: pressing its caption again would shut it */
          const launcher = [...(rootRef.current?.querySelectorAll<HTMLElement>('[data-tutorial-id]') ?? [])]
            .find((el) => el.getAttribute('data-tutorial-id') === `host.mois.menu.${menu}`)
          if (launcher?.getAttribute('aria-expanded') !== 'true') clickAnchor(`host.mois.menu.${menu}`)
          await nextFrame()
          clickAnchor(`host.mois.menu.${menu}.${slug('item')}`)
          return undefined
        }
        case 'host.mois.openWindow': {
          /* replays a double-click on a grid row: the first encounter, or
             the one at args.index, opens in its own MDI window */
          if (args.kind !== undefined && args.kind !== 'encounter') throw new Error(`${actionId}: unknown window kind ${String(args.kind)}`)
          /* args.appointment ('0830') double-clicks a day-book row instead:
             its encounter opens over the day book, not over Encounters */
          if (typeof args.appointment === 'string') {
            const at = stateRef.current
            const offset = offsetOfStamp(String(at.daybook))
            const row = dayRows(schedulerStore.get(), providerOfSlug(String(at.provider)), offset)
              .find((r) => `${r.hr}${r.mn}` === args.appointment)
            const enc = encounterOf(row, offset, chart)
            if (!row || !enc) throw new Error(`${actionId}: no encounter behind the ${String(args.appointment)} appointment`)
            await loadChartExport(chart)
            schedulerStore.openedEncounter(row.key)
            openEncounter(enc, { appointment: args.appointment })
            return undefined
          }
          const index = typeof args.index === 'number' ? args.index : 0
          await loadChartExport(chart)
          if (previousChart.current !== openChart) throw new Error(`${actionId}: chart changed while opening encounter`)
          /* args.encounter picks the visit by its encounter number, so a lesson
             does not depend on where the list happens to sort it */
          const byId = args.encounter !== undefined
          const row = (byId ? encounterRowById(chart, args.encounter) : chartRowsFor(chart, 'encounters')[index]) as EncounterRecord | undefined
          openNode('encounters')
          await nextFrame()
          if (previousChart.current !== openChart) throw new Error(`${actionId}: chart changed while opening encounter`)
          if (!row && byId) {
            /* one saved this session: double-click its row in the list */
            clickAnchor(`host.mois.row.encounter-${String(args.encounter)}`)
            const el = rootRef.current?.querySelector<HTMLElement>(`[data-tutorial-id="host.mois.row.encounter-${String(args.encounter)}"]`)
            if (!el) throw new Error(`${actionId}: no encounter ${String(args.encounter)}`)
            el.dispatchEvent(new MouseEvent('dblclick', { bubbles: true }))
            return undefined
          }
          if (!row) throw new Error(`${actionId}: no encounter row ${index}`)
          openEncounter(row)
          return undefined
        }
        case 'host.mois.lookup': {
          const lookupId = `host.mois.lookup.${typeof args.field === 'string' ? args.field : 'chart'}`
          /* Chart No.'s "…" lives on Patient Summary, so open that first —
             unless the "…" asked for is already on screen (Demographics' own
             Chart No., a list tab's Relationship) */
          const onScreen = [...(rootRef.current?.querySelectorAll<HTMLElement>('[data-tutorial-id]') ?? [])]
            .some((node) => node.getAttribute('data-tutorial-id') === lookupId)
          if (!onScreen) { openNode('summary'); await nextFrame() }
          clickAnchor(lookupId)
          return undefined
        }
        case 'host.mois.selectPatient': selectPatient(slug('chart')); return undefined
        case 'host.mois.status': {
          const id = `host.mois.status.${slug('link')}`
          const cell = [...(rootRef.current?.querySelectorAll<HTMLElement>('[data-tutorial-id]') ?? [])]
            .find((el) => el.getAttribute('data-tutorial-id') === id)
          /* a Task Item / Msg Item cell is double-clicked; a link is clicked */
          if (cell?.classList.contains('pb-statusbar__cell')) {
            cell.dispatchEvent(new MouseEvent('dblclick', { bubbles: true }))
            return undefined
          }
          clickAnchor(id)
          return undefined
        }
        case 'host.mois.fill': {
          /* type into one field (`field` + `value`) or several in order
             (`values: { field: value }`), the way a learner would: the
             native value setter, then the input/change events React reads */
          const entries: [string, unknown][] = args.values && typeof args.values === 'object' && !Array.isArray(args.values)
            ? Object.entries(args.values as Record<string, unknown>)
            : [[slug('field'), args.value]]
          for (const [field, value] of entries) {
            const id = `host.mois.field.${field}`
            const root = rootRef.current
            const anchor = root ? anchoredControl(root, id) : null
            const el = anchor?.matches('input, textarea, select') ? anchor : anchor?.querySelector<HTMLElement>('input, textarea, select')
            if (!(el instanceof HTMLInputElement || el instanceof HTMLTextAreaElement || el instanceof HTMLSelectElement)) {
              const editable=anchor?.matches('[contenteditable="true"]')?anchor:anchor?.querySelector<HTMLElement>('[contenteditable="true"]')
              if(editable){editable.focus();editable.textContent=String(value??'');editable.dispatchEvent(new InputEvent('input',{bubbles:true,inputType:'insertText'}));editable.blur();report_('host.mois.fill',{field});await nextFrame();continue}
              throw new Error(`No MOIS field is on screen for ${id}.`)
            }
            if(field==='progress-note'&&isPhaseI175Note(String(stateRef.current.patient))&&(el.disabled||('readOnly'in el&&el.readOnly)))throw new Error('The actual source progress note is read-only.')
            Object.getOwnPropertyDescriptor(Object.getPrototypeOf(el), 'value')?.set?.call(el, String(value ?? ''))
            el.dispatchEvent(new Event('input', { bubbles: true }))
            el.dispatchEvent(new Event('change', { bubbles: true }))
            report_('host.mois.fill', { field })
            await nextFrame()
          }
          return undefined
        }
        case 'host.mois.closeDialog': {
          // The detached summary owns its open state. Use its own Close
          // button so Watch and Practice return to the same folder.
          const summary = rootRef.current?.querySelector('[data-tutorial-id="host.mois.dialog.summary-tear-off"]')
          const close = summary?.querySelector<HTMLButtonElement>(':scope > .pb-titlebar .pb-titlebar__btn--close')
          if (close) close.click()
          else closeDialogs()
          return undefined
        }
        /* a reading step: the control has to be there, and nothing changes */
        case 'host.mois.look': {
          const id = `host.mois.${slug('kind')}.${slug('name')}`
          const el = [...(rootRef.current?.querySelectorAll<HTMLElement>('[data-tutorial-id]') ?? [])]
            .find((node) => node.getAttribute('data-tutorial-id') === id)
          if (!el) throw new Error(`No MOIS control is on screen for ${id}.`)
          el.scrollIntoView?.({ block: 'nearest', inline: 'nearest' })
          return undefined
        }
        /* put the cursor in a field (`host.mois.field.{field}`), the way a
           click into it does — what Record ▸ Prompt, F4 and Maintenance ▸
           Default Value Setting then read */
        case 'host.mois.focusField': {
          const id = `host.mois.field.${slug('field')}`
          const el = [...(rootRef.current?.querySelectorAll<HTMLElement>('[data-tutorial-id]') ?? [])]
            .find((node) => node.getAttribute('data-tutorial-id') === id)
          const input = el?.matches('input, textarea, select') ? el : el?.querySelector<HTMLElement>('input, textarea, select')
          if (!input) throw new Error(`No MOIS field is on screen for ${id}.`)
          input.focus()
          return undefined
        }
        /* Ctrl+Shift+A in a field: `field` puts the cursor in
           `host.mois.field.{field}` first; else `entry` finds the control on
           screen whose dictionary entry it is (a recorded step carries
           only that); with neither, the field the cursor is already in.
           Answers the field's dictionary entry ID. */
        case 'host.mois.fieldAudit': {
          let control: Element | null = null
          if (!(typeof args.field === 'string' && args.field) && typeof args.entry === 'string' && args.entry) {
            control = rootRef.current ? findControlForEntry(rootRef.current, selectedRef.current, args.entry) : null
            if (!control) throw new Error(`No MOIS field for ${args.entry} is on screen.`)
            if (control instanceof HTMLElement && control.matches('input, textarea, select')) control.focus()
          } else if (typeof args.field === 'string' && args.field) {
            const id = `host.mois.field.${args.field}`
            const el = [...(rootRef.current?.querySelectorAll<HTMLElement>('[data-tutorial-id]') ?? [])]
              .find((node) => node.getAttribute('data-tutorial-id') === id)
            const input = el?.matches('input, textarea, select') ? el : el?.querySelector<HTMLElement>('input, textarea, select') ?? el ?? null
            if (!input) throw new Error(`No MOIS field is on screen for ${id}.`)
            input.focus()
            control = input
          }
          return runFieldAuditRef.current(control)
        }
        /* type into, pick from or tick a field (host/field-input.ts) */
        case 'host.mois.setField': {
          const root = rootRef.current
          if (!root) throw new Error('The MOIS shell is not mounted.')
          await setFieldValue(root, slug('field'), args.value)
          report_('host.mois.setField', { field: slug('field') })
          return undefined
        }
        case 'host.mois.stopReminder': {
          const index = typeof args.index === 'number' ? args.index : 0
          const visibleStop = rootRef.current?.querySelector<HTMLElement>(`[data-tutorial-id="host.mois.reminder.stop.${index}"]`)
          const visibleCheckbox = visibleStop instanceof HTMLInputElement ? visibleStop : visibleStop?.querySelector<HTMLInputElement>('input[type=checkbox]')
          if (visibleCheckbox) {
            if (visibleCheckbox.checked !== (args.stopped !== false)) visibleCheckbox.click()
            return undefined
          }
          const reminder = reminderRows[index]
          if (!reminder) throw new Error(`${actionId}: no reminder row ${index}`)
          const stopped = args.stopped !== false
          if (reminder.reminderKey) stopCihSavedReminder(reminderChart ?? chart,reminder.reminderKey,stopped)
          if (reminder.recallKey) stopCihSavedRecall(reminderChart ?? chart, reminder.recallKey, MOIS_TODAY, stopped)
          setStoppedReminders((previous) => {
            const next = new Set(previous)
            stopped ? next.add(`${reminderChart ?? chart}:${reminder.reminderKey ?? reminder.recallKey ?? reminder.code}`) : next.delete(`${reminderChart ?? chart}:${reminder.reminderKey ?? reminder.recallKey ?? reminder.code}`)
            return next
          })
          return undefined
        }
        case 'host.mois.openUtility': {
          const which = slug('window')
          /* each utility window is invoked from a folder and takes its variant
             from it, so open the folder first, exactly as pressing the Taskbar
             button does. FindPatientDialog and ReviewingDialog render null for
             a folder they have no variant or noun for, which is why these
             defaults matter. */
          const folder = typeof args.node === 'string' ? args.node
            : which === 'find-patient' || which === 'reviewing' ? 'conditions'
            : which === 'tag-to-care-plan' ? 'consults'
            : which === 'advance-chart-search' ? 'summary'
            : which === 'order-linking-service' ? 'measures'
            : which === 'add-attachment' ? 'encounters' : undefined
          if (folder && stateRef.current.node !== folder) { openNode(folder); await nextFrame() }
          if (!openWindowRef.current(which, args)) throw new Error(`${actionId}: unknown utility window "${which}"`)
          return undefined
        }
        case 'host.mois.daybookFor': {
          const want = typeof args.provider === 'string' ? args.provider : ''
          openNode('p-daybook')
          await nextFrame()
          const input = rootRef.current?.querySelector<HTMLInputElement>('[data-tutorial-id="host.mois.daybookfor"] input')
          if (!input) throw new Error('The Provider Day Book picker is not on screen.')
          input.blur()
          input.focus()
          await nextFrame()
          const row = [...document.querySelectorAll<HTMLElement>('.pb-dddw__list tbody tr')]
            .find(tr => [...tr.querySelectorAll('td')].some(cell => pbSlug(cell.textContent?.trim() ?? '') === want))
          if (!row) throw new Error(`No MOIS provider matches "${want}".`)
          row.dispatchEvent(new MouseEvent('mousedown', { bubbles: true }))
          return undefined
        }
        case 'host.mois.daybook': {
          const move = typeof args.move === 'string' ? args.move : 'today'
          moveDaybook(move as DaybookMove)
          return undefined
        }
        default:
          /* the Encounter Detail Window's own menu bar and note box */
          if (await performEncounterAction(actionId, args, { root: rootRef.current, clickAnchor, nextFrame })){if(actionId==='host.mois.selectText')report_(actionId,{field:String(args.field),...(typeof args.start==='number'&&typeof args.end==='number'?{start:args.start,end:args.end}:{})});return undefined}
          throw new Error(`This MOIS action is not available: ${actionId}`)
      }
    },
  }), [apptRow, chart, clickAnchor, closeDialogs, moveDaybook, openEncounter, openNode, pickModule, roster, selectPatient, toggle])

  useEffect(() => { onReady?.(api) }, [api, onReady])

  const menu = makeMainMenu(setTheme, setTextMode, () => setLoginOpen(true), mdi, onOpenKit, {
    scale: setScaleMode,
    node: openNode,
    module: pickModule,
    lookup: openLookup,
    stepChart: (delta) => selectPatient(stepChart(chart, delta, roster)),
    print: (menu) => {
      const found = printReportByMenu(menu)
      if (!found) return
      report_('host.mois.print', { menu, stage: found.fields.length === 0 ? 'report' : 'params' }, undefined, 'derived')
      /* A report with no Selection Parameter fields — the problem list, the
         family history, the social history — goes straight to the preview in
         MOIS: there is nothing to ask for. This branch has to match
         `host.mois.print` above, because a lesson in practice mode drives this
         path with a real click while autoplay drives the action, and the two
         diverging is invisible to every test we have. */
      if (found.fields.length === 0) { setPrintParams(null); setPrintOutput(found) }
      else { setPrintOutput(null); setPrintParams(found) }
    },
    letter: (type) => {if(type==='consult'&&isHfc251Letter(chart)){openWindowRef.current('hfc251-gp-letter-choice');return}if(type==='consult'&&isPath251(chart)){openWindowRef.current('programme251-path-encounter-choice');return}startLetter(type, () => setLetterStep('template'), (id, a) => openWindowRef.current(id, a))},
    open: (id, args) => { openWindowRef.current(id, args) },
    /* Record ▸ New / Delete / Save press the window's own button, if it has one */
    /* the window's own button, under whichever caption it carries: Long Term
       Medications' row reads New / Delete where the others read New Record /
       Delete Record */
    command: (slug) => {
      for (const id of [slug, ...(COMMAND_CAPTIONS[slug] ?? [])]) {
        try { clickAnchor(`host.mois.command.${id}`); return } catch { /* not this caption */ }
      }
    },
    prompt: () => { promptCurrentField() },
  }, { module, node: selected, trainingFixture: start.id })
  /* MOIS's hot keys (host/hotkeys.ts): the menus' accelerators, F2 / F4 / F5
     / Shift+F2, Ctrl+1..9 tabs and Alt+letter menu access */
  useMoisHotkeys(rootRef, menu, {
    command: (slug) => {
      for (const id of [slug, ...(COMMAND_CAPTIONS[slug] ?? [])]) {
        try { clickAnchor(`host.mois.command.${id}`); return true } catch { /* not this caption */ }
      }
      if (slug === 'save' && module === 'workspace' && basketFolders.some(folder => folder.id === selected)) {
        try { clickAnchor('host.mois.command.refresh'); return true } catch { /* no basket view */ }
      }
      return false
    },
    report: (action, payload) => report_(action, payload),
    fieldAudit: () => { runFieldAuditRef.current() },
  })
  const itemCounts = workspaceItemCounts(workspace)
  const status = makeStatusCells(
    openLookup,
    /* the NewAppointmentDialog fills the highlighted record's patient when it
       is opened from the link */
    () => { openWindowRef.current('new-appointment', { from: 'link' }) },
    itemCounts,
  ).map((cell) => (
    /* double-clicking a flashing Task Item / Msg Item cell opens the
       Automated Notification Service (screens/NotificationServiceWindows.tsx) */
    'slug' in cell && cell.slug === 'task-item' && itemCounts.tasks
      ? { ...cell, onOpen: () => { openWindowRef.current('task-reminder') } }
      : 'slug' in cell && cell.slug === 'msg-item' && itemCounts.messages
        ? { ...cell, onOpen: () => { openWindowRef.current('message-list') } }
        : cell
  ))
  const sectionContent: ReactNode = selected === 'dynamic' && formSlot ? formSlot : undefined

  return (
    <PBInstrumentationProvider namespace="host.mois" onAction={onKitAction}>
    <ScreenWindowProvider window={screenWindow} onOpen={openScreenWindow} onClose={closeScreenWindow}>
    <PatientProvider key={openChart} chart={openChart} roster={roster}>
    <ScreenStateProvider value={reportScreen}>
      <AppliedPrinterSettings />
      <AppliedWorkspaceSharing />
    {start.id==='cih-cpp-configuration'&&<CihCppConfigurationReport/>}
    {start.id==='cih-ipt-notification-source'&&<CihIptNotificationReporter/>}
    {start.id==='cih-powerchart-careplan-source'&&<CihPowerChartCarePlanReporter/>}
    <WellnessPaperRuntimeContext.Provider value={chart==='900226'?encounterFormSlot:undefined}>
    <SourceMoca247RuntimeContext.Provider value={chart==='900247'?encounterFormSlot:undefined}>
    <AreaWindowProvider open={(id, args) => openWindowRef.current(id, args)}>
    <ActiveEncounterProvider>
    <MoisDesktopProvider value={desktopEl}>
    <CihClericalMonthReporter/><CihPhaseI175ChartReviewReporter/><CihPaperRecovery2023Reporter/><CihMhkFiniteReporter module={module} node={selected}/><CihPreference322Reporter/><CihDowntime563PostContactReporter node={selected} row={typeof screen.row==='string'?screen.row:''}/><CihDowntime563RecoveryReporter/><CihDowntime563Reporter/><CihSchedulerSlide182Reporter/><CihSource770Reporter/><CihAdmin110Reporter/><CihCallCentre292Reporter/><CihCallCentre291Reporter/><CihCallCentre290Reporter/><CihNhvsuc132FollowupReporter/><CihNhvsuc132PaperReporter/><CihNhvsuc132Reporter/><CihOverview615Reporter/><CihPostCovid222DemographicReporter/><CihPostpartumOriginsReporter/><CihPerinatalContinuityReporter/><CihPostpartumDocumentationReporter/><CihPostpartumBookingReporter/><CihE2e267Reporter/><CihPostCovid261Reporter/><CihImaging262Reporter/><CihMhsu266Reporter/><CihConsistent269Reporter/><CihMar264Reporter/><CihMaternity257Reporter/><CihTeladoc256AccountsReporter/><CihTeladoc256Reporter/><CihIptSourceReporter/><CihBilling252AdminReporter/><CihBilling252ReviewReporter/><CihBilling252Reporter/><CihProgramme251FollowupReporter/><CihCtbFinalReporter/><CihCollateralSourceReporter/><CihProgramme251Reporter/><CihNhvc119Reporter/><CihHfc251LetterReporter/><CihHfc251SnapshotReporter/><CihCheatsites265Reporter/><CihCheat265ReferralReporter/><CihHfc251FamilyReporter/><CihHfc251LtmReporter/><CihCtaFinalReporter/><CihProgramme251PathReporter/><CihTopsReporter/><CihSourceBehaviourReporter/><CihHistoricalJoReporter/><CihPhaseI175JointReporter/><CihCurrentAefiReturnReporter/><CihMha2023CapturedReporter/><CihCapturedPreferenceVariantReporter/><CihCheatsheet2018PreferenceReporter/><CihIce2026Reporter/><CihCurrentImmunizationTaskReporter/><CihCurrentImmDocumentaryTaskReporter/><CihCurrentImmHistoryDocumentReporter/><CihCurrentPreviousAefiReporter/><CihPhaseI175OrderReporter/><CihPhaseI175MessageReporter/><CihPhaseI175SharingReporter/><CihPhaseI175Reporter/><CihPhaseI175MeasureReporter/><CihPhaseI175ReactionReporter/><CihPhaseI175AdminReporter/><CihPhaseI175AefiReporter/><CihPhaseI175PreferenceReporter/><CihPhaseI175B12RecallReporter/><CihHccLocalSubmitReporter/><CihClericalChainReporter/><CihHistoricalInvoiceReporter/><CihHistoricalDaybookReporter/><CihHarbourBookingReporter/><CihHarbourTaskReporter/><CihHarbourOrderReporter/><CihHarbourClinicalReporter/><CihHarbourConnectionReporter/><CihHarbourNoShowReporter/><CihHarbourNoChargeReporter/><CihHarbourFinanceReporter/><CihHarbourIcbcReporter/><CihHarbourWcbReporter/><CihHarbourCodingReporter/><CihHarbourRoiReporter/><CihHarbourRefillReporter/><CihHarbourFaxReporter/><CihPerinatalConnectionReporter/><CihMergePracticeBridge/><CihCdxQualityReporter/><CihCiiOojBridge/><CihCiiPcpSourceBridge/><CihCareContactRoiReporter/><CihIntake157PlanReporter/><CihRcdSourceReporter/><CihProgrammeSourceReporter/><CihArchivedLabReporter/><CihArchivedLabListReporter/><CihPostCovidSourceReporter/><CihSendfaxMoisFollowupReporter/><CihWellnessSourceReporter/><CihWellnessPaperReporter/><CihKidneySourceReporter/><CihSourceMeasureNavigationReporter/><CihSourceMoca247Reporter/><CihMeasures70457124Reporter/><CihCprpSourceReporter/><CihRenalSourceReportReporter/>
    <div ref={rootRef} className={cx('pb-root', 'pb-host', theme, textMode, scaleMode, className)}>
      {/* host.screen.lockout: whether System Settings' LOCKOUT band has a lock set */}
      <LockoutStatusReporter />
      <CihPrenatalSourceBridge />
      {((TB2017_FIXTURES as readonly string[]).includes(start.id)||start.id===TB_CURRENT_ADDITIONAL_LETTER_FIXTURE)&&<CihTb2017DueLetterReporter/>}
      {(start.id.startsWith('cih-aefi-historical-details-')||start.id==='cih-aefi-historical-manager-source')&&<CihAefiHistoricalDetailsBridge/>}
      {start.id==='cih-aefi-historical-manager-source'&&<CihAefiManagerBridge/>}
      {start.id==='cih-aefi-historical-analyst-source'&&<CihAefiAnalystBridge/>}
      {start.id===TB_CURRENT_FOLLOWUP_FIXTURE&&<CihTbCurrentFollowupBridge/>}
      {start.id===TB_CURRENT_CONSENT_PAPER_FIXTURE&&<CihTbCurrentConsentPaperBridge/>}
      {start.id===TB_CURRENT_DEMOGRAPHIC_FIXTURE&&<CihTbCurrentDemographicBridge/>}
      {start.id in TB_COMPLEMENT_FIXTURES&&<CihTbScreeningComplementBridge/>}
      {start.id.startsWith('cih-birth2014-')&&<CihBirth2014Bridge/>}
      {start.id===HISTORICAL_RESOURCE286_FIXTURE&&<CihHistoricalResource286Reporter/>}
      {[TRAINING287_FIXTURE,PNR288_FIXTURE].includes(start.id)&&<CihHistoricalTraining287Bridge/>}
      {start.id===FAMILY287_FIXTURE&&<CihHistoricalFamily287Bridge/>}
      <div
        className="pb-desktop"
        data-tutorial-id="host.mois.desktop"
        ref={attachDesktop}
      >
        {view === 'cihaccess' && <CihMoisAccessView />}
        {view === 'cihbugreport' && <CihMoisBugReportView failureMode={start.id === 'cih-mois-bug-downtime'} />}
        <PBWindow
          title={currentEnvironment().title}
          /* PB windows do not reflow — they have a minimum size and the
             desktop scrolls underneath them. */
          style={mainShown && view !== 'cihaccess' && view !== 'cihbugreport' ? frame.style : { ...frame.style, display: 'none' }}
          maximized={frame.maximized}
          onMaximize={frame.toggleMaximized}
          onMovePointerDown={frame.onMovePointerDown}
          onResizePointerDown={frame.onResizePointerDown}
        >
          <PBMenuBar items={menu} />

          {/* "Desktop For:" — a face-grey panel at the top right of the MDI
              frame, from 36px down the window to the top of the work area,
              322.5 wide; the label 8.5 in, the field 216 wide ending 3.5 from
              the edge (2026-09-29 TRAINING capture set 3 c34) */}
          <div style={{ position: 'relative', height: 0 }}>
            <div className="pb-row" style={{ position: 'absolute', right: 0, top: -14, width: 322.5, height: 17.5, gap: 0, padding: '0 3.5px 0 8.5px', background: 'var(--pb-face)', zIndex: 5 }}>
              <span style={{ flex: '1 1 auto' }}>Desktop For:</span>
              {/* clicking the field changes the Desktop Provider (art. 304393) */}
              <DesktopProviderField onOpen={() => { openWindowRef.current('desktop-provider') }} />
            </div>
          </div>

          <div className="pb-split">
            {/* ---- left navigation ---- */}
            {/* the navigator stands on the desktop grey: its margin is the
                MDI client, not the panel face */}
            <div className="pb-panel" style={{ width: 186, flex: 'none', padding: '0 2px 0', background: 'var(--pb-mdi)' }} data-tutorial-id="host.mois.navigator">
              {/* the module header measures 25 in the captures, the same band
                  the view header beside it occupies */}
              <div className="pb-viewhead" style={{ height: 25.5 }}>
                <span className="pb-viewhead__title">{current.label}</span>
              </div>
              <PBTree
                nodes={tree}
                selected={selected}
                onSelect={selectNode}
                expanded={expanded}
                onToggle={toggle}
                getTutorialId={(id) => `host.mois.tree.${id}`}
                /* only the Workspace draws buttons on its root folders — see
                   PBTree, where the three captures are cited */
                rootButtons={module === 'workspace'}
              />
              <PBModuleBar
                modules={modules}
                active={module}
                onSelect={pickModule}
                getTutorialId={(id) => `host.mois.module.${id}`}
              />
            </div>

            <div className="pb-split__gutter" />

            {/* ---- right work area ---- */}
            {/* keyed on the chart and folder only: the export arriving must not
                remount the work area, or a window open in it — an Administration
                designer, a half-made record — vanishes when a lazy chunk lands */}
            <div key={`${chart}:${selected}`} className="pb-panel" style={{ flex: '1 1 auto', position: 'relative' }} data-tutorial-id="host.mois.workarea"
              data-node={showConfirm ? selected : undefined}>
              {view === 'summary' && (chart==='900238'||chart==='900243') && <CihRoot40HandoffPanel/>}
              {view === 'summary' && isPerinatalContinuity(chart) && <CihPerinatalContinuityPanel key={'perinatal-continuity:'+chart}/>}
              {view === 'summary' && start.id.startsWith('cih-perinatal-draft-') && <CihPerinatalDraftF4Source/>}
              {view === 'summary' && start.id==='cih-prenatal-vc-source' && <CihPrenatalVcSource/>}
              {view === 'summary' && (
                <PatientSummaryView
                  key={chart}
                  onLookup={openLookup}
                  onStepChart={(delta) => selectPatient(stepChart(chart, delta, roster))}
                  onOpenChart={(next) => { if (findPatient(next, roster)) selectPatient(next) }}
                  onOpenSection={openNode}
                  onIptNotification={start.id==='cih-ipt-notification-source'?()=>setAreaWindow({id:'cih-ipt-notification-review'}):undefined}
                  onPowerChartMatch={start.id==='cih-powerchart-careplan-source'?()=>setAreaWindow({id:'cih-powerchart-identity'}):undefined}
                  onCdxRequest={start.id==='cih-cdx-team-source'?()=>setAreaWindow({id:'cih-cdx-team-source'}):undefined}
                  onMrrReview={start.id === 'cih-mrr-source' ? () => setAreaWindow({ id: 'cih-mrr-source-audit' }) : undefined}
                />
              )}
              {view === 'scheduler' && (start.id==='cih-covid-clinic-call-centre'||start.id==='cih-covid-clinic-community'||start.id.startsWith('cih-covid-procedure-')) && <CihVaccinationClinic/>}
              {view === 'scheduler' && start.id==='cih-covid-registration-station' && <CihCovidRegistrationStation provider={daybookProvider} offset={daybook} onProvider={setDaybookProvider} onDate={setDaybook} onOpenChart={next=>{if(findPatient(next,roster)){if(next!==chart)selectPatient(next);openNode('summary')}}}/>}
              {view === 'scheduler' && start.id!=='cih-covid-registration-station' && !(start.id==='cih-covid-clinic-call-centre'||start.id==='cih-covid-clinic-community'||start.id.startsWith('cih-covid-procedure-')) && (
                <SchedulerView
                  offset={daybook}
                  onMove={moveDaybook}
                  onDate={offset => { setDaybook(offset); setApptRow(0) }}
                  provider={daybookProvider}
                  onProvider={setDaybookProvider}
                  apptRow={apptRow}
                  onApptRow={setApptRow}
                  /* New Appt, MSP Bill, AS and the row menus act through
                     data/schedulerStore.ts and the registered windows */
                  chart={chart}
                  onOpenEncounter={openEncounter}
                  onOpenNode={openNode}
                />
              )}
              {view === 'resourcebook' && <SchedulerView chart={start.id===HISTORICAL_RESOURCE286_FIXTURE||start.id==='cih-programme-sus-resource-capacity-source'||start.id in MATERNITY257_FIXTURES||start.id in TELADOC256_FIXTURES||start.id in NHVC_SOP_FIXTURES||start.id==='cih-phaseii-compositions'||start.id in WELLNESS_FIXTURES||start.id==='cih-oat-medication-source'||start.id.startsWith('cih-nhvc-bpmh-complement-')||['cih-nhvc-interrai-source','cih-nhvc-displaced-source'].includes(start.id)?chart:undefined} mode="resource" offset={daybook} onMove={moveDaybook} onDate={offset => { setDaybook(offset); setApptRow(0) }} />}
              {module==='chart' && start.id.startsWith('cih-covid-procedure-') && <CihVaccinationProcedureTools/>}
              {start.id in COVID810_FIXTURES && <CihCovid810Materials/>}
              {module==='chart' && view==='summary' && start.id==='cih-nhvc-displaced-source' && <CihNhvcWelcomeSource/>}
              {module==='chart' && view==='summary' && start.id in NHVSUC132_FIXTURES && <><CihNhvsuc132/><CihNhvsuc132Paper/><CihNhvsuc132Followup/></>}
              {module==='chart' && view==='summary' && start.id in OVERVIEW615_FIXTURES && <CihOverview615/>}
              {module==='chart' && (view==='summary'||view==='order') && ['cih-nhvc-interrai-source','cih-nhvc-displaced-source'].includes(start.id) && <CihNhvcAssessmentOrders/>}
              {module==='chart' && (view==='summary'||view==='order') && !!datedNhvcDefinition(chart) && <CihNhvcDatedOrders/>}
              {module==='chart' && view==='summary' && start.id==='cih-covid2020-family-source' && <CihCovid2020FamilyReporter/>}
              {module==='chart' && view==='summary' && start.id in COVID2020_ROUTE_FIXTURES && <CihCovid2020Routes/>}
              {module==='chart' && view==='summary' && start.id in COVID2020_OLDER_FIXTURES && <CihCovid2020Older/>}
              {module==='chart' && view==='summary' && start.id==='cih-snippet182-regional-source' && <CihSnippet182Source/>}
              {module==='chart' && (view==='summary'||view==='order') && ['cih-nhvc-exposure-mpox','cih-nhvc-exposure-rabies','cih-nhvc-exposure-ebola'].includes(start.id) && <CihNhvcExposureOrders/>}
              {(view === 'order'||view === 'summary'||view === 'ltm') && start.id==='cih-nhvc-bpmh-source' && <CihNhvcBpmhTools/>}
              {(view==='order'||view==='summary'||view==='ltm')&&start.id.startsWith('cih-nhvc-bpmh-complement-')&&<CihNhvcGuideTools/>}
      {(view === 'order'||view === 'summary') && (start.id.startsWith('cih-nhvc-guide-')||isPostpartumOrigin(chart)) && <CihNhvcGuideTools/>}
              {view === 'order' && start.id==='cih-wdny-source' && <CihWdnyDocumentsPanel/>}
              {view === 'order' && start.id!=='cih-quality-review-all-source' && start.id!=='cih-wdny-source' && <OrderView sourceReferralEncounter={start.id in NHVSUC132_FIXTURES?(nhvsuc132.get().referralEncounter||undefined):start.id in NHVC119_FIXTURES?(nhvc119.get().referralEncounter||undefined):start.id in CHEAT265_REFERRAL_FIXTURES?(cheat265Referral.get().encounter||undefined):start.id in BILLING252_FIXTURES?(billing252.get().referralEncounter||undefined):start.id==='cih-source-referral-assignment'?(sourceBehaviour.get().referralEncounter||undefined):undefined} sourceCommunication={start.id in CHEAT265_RESIDUAL_FIXTURES||start.id in CHEAT265_FINAL_FIXTURES||start.id in NHVC119_FIXTURES||start.id===CHEAT265_NURSE_FIXTURE||start.id in CHEAT265_REFERRAL_FIXTURES||start.id===CHEAT265_PGSCAN_FIXTURE||start.id in CHEAT265_REDIRECT_FIXTURES||start.id in CHEAT265_URGENT_FIXTURES||start.id===CHEAT265_GAT_FIXTURE||start.id in MHSU266_FIXTURES||start.id in CHEAT265_ASSIGN_FIXTURES||start.id===HARBOUR_NOCHARGE_FIXTURE||!!HARBOUR_ORDER_FIXTURES[start.id]||isHarbourFax(chart)||start.id==='cih-teladoc256-lab-cc'||start.id===LEADERSHIP_ORDER_FIXTURE||start.id in MATERNITY257_FIXTURES||start.id in BILLING252_FIXTURES||start.id in PROGRAMME251_FIXTURES||start.id in ROOT40_CCM_FIXTURES||start.id in NHVC_SOP_FIXTURES||!!WELLNESS_FIXTURES[start.id as keyof typeof WELLNESS_FIXTURES]||!!POSTCOVID_FIXTURES[start.id]||['cih-oat-medication-source','cih-rnc-orderer-source','cih-rnc-receiver-source','cih-sti-index-source','cih-sti-contact-source','cih-covid-swab-source'].includes(start.id)} sourceProfile={start.id===POST563_FIXTURE||start.id===POST563_PEER_FIXTURE?'workflow':start.id in PHASEI175_ORDER_FIXTURES?'workflow':start.id in ADMIN110_FIXTURES?'workflow':start.id in NHVSUC132_FIXTURES?'workflow':start.id in OVERVIEW615_FIXTURES?'workflow':start.id in CHEAT265_RESIDUAL_FIXTURES?'workflow':start.id in POSTPARTUM_ORIGIN_FIXTURES?'workflow':start.id in CHEAT265_FINAL_FIXTURES?'workflow':start.id in NHVC119_FIXTURES?'workflow':start.id===CHEAT265_NURSE_FIXTURE?'workflow':start.id in CHEAT265_REFERRAL_FIXTURES?'workflow':start.id===CHEAT265_PGSCAN_FIXTURE?'workflow':start.id in CHEAT265_REDIRECT_FIXTURES?'workflow':start.id in CHEAT265_URGENT_FIXTURES?'workflow':start.id===CHEAT265_GAT_FIXTURE?'workflow':start.id in MHSU266_FIXTURES?'workflow':start.id in CHEAT265_ASSIGN_FIXTURES?'workflow':start.id===HARBOUR_NOCHARGE_FIXTURE?'workflow':(HARBOUR_ORDER_FIXTURES[start.id]||isHarbourFax(chart))?'workflow':start.id==='cih-teladoc256-lab-cc'?'workflow':start.id===LEADERSHIP_ORDER_FIXTURE?'workflow':start.id in MATERNITY257_FIXTURES?'workflow':start.id in BILLING252_FIXTURES?'workflow':start.id===HUDDLE_FIXTURE?'workflow':start.id in PROGRAMME251_FIXTURES?'workflow':start.id in ROOT40_CCM_FIXTURES?'workflow':start.id in TOPS_FIXTURES?'workflow':start.id in NHVC_SOP_FIXTURES?'workflow':start.id==='cih-source-referral-assignment'?'workflow':start.id in CPRP_FIXTURES?'workflow':start.id in KIDNEY_FIXTURES?'workflow':start.id in WELLNESS_FIXTURES?'workflow':POSTCOVID_FIXTURES[start.id]?'postcovid':start.id==='cih-oat-medication-source'?'publichealth':CIH_PROGRAMME_FIXTURES[start.id]?'workflow':['cih-nhvc-interrai-source','cih-nhvc-displaced-source'].includes(start.id)?'workflow':(start.id==='cih-nhvc-bpmh-source'||start.id.startsWith('cih-nhvc-bpmh-complement-'))?'workflow':start.id.startsWith('cih-nhvc-guide-')?'workflow':start.id==='cih-covid-swab-source'?'covid':start.id==='cih-rnc-orderer-source'||start.id==='cih-rnc-receiver-source'?'rnc':(['cih-tb-requisition-source','cih-tb-full-followup-source'].includes(start.id)||start.id.startsWith('cih-tb-recommendation-'))?'tb':start.id==='cih-medication-document-source'?'medication':start.id==='cih-orders-workflow'?'workflow':start.id==='cih-falls-source'?'falls':start.id==='cih-cch-source'?'cch':start.id.startsWith('cih-rcd-')||start.id==='cih-tst-contact-source'||['cih-sti-index-source','cih-sti-contact-source'].includes(start.id) ? 'publichealth' : undefined} onAttachment={() => setServiceEventOpen(true)} />}
              {view === 'settings' && <SystemSettingsView onClose={() => setView('closed')} />}
              {view === 'userlanding' && <UserManagementLanding />}
              {view === 'providerworkload' && <ProviderWorkloadView offset={daybook} onMove={moveDaybook} onOpen={(provider) => { setDaybookProvider(provider); selectNode('p-daybook') }} />}
              {view === 'wssummary' && <WorkspaceSummaryView />}
              {view === 'wssettings' && <WorkspaceSettingsView />}
              {view === 'favmeds' && <FavouriteMedicationListView onClose={() => setView('closed')} />}
              {view === 'reportlist' && <ReportListView cih={start.id === 'cih-reporting'} />}
              {view==='basket'&&selected==='ws-documents'&&start.id.startsWith('cih-cdx-quality-')&&<CihCdxWorkspace onOpenChart={()=>{const target=cdxQualitySource.get().target;if(target&&findPatient(target,roster)){selectPatient(target);openNode('documents')}}}/>}
              {view === 'basket' && !(selected==='ws-documents'&&start.id.startsWith('cih-cdx-quality-')) && (
                <BasketFolderView
                  node={selected}
                  onOpenChart={(folder) => openNode(folder ?? 'summary')}
                  onAcknowledged={setBasketAck}
                />
              )}
              {view === 'billingadmin' && (
                <BillingAdminView
                  node={selected}
                  onClose={() => setView('closed')}
                  onOpenNode={openNode}
                  onOpenChart={(next) => { if (findPatient(next, roster)) { selectPatient(next); openNode('summary') } }}
                />
              )}
              {view === 'cliniclist' && start.id===ORG_CONVERSION_FIXTURE && <CihOrgConversionSource/>}
              {view === 'cliniclist' && start.id==='cih-organization-2014-source' && (selected==='ad-org-role-list'||selected==='ad-org-list') && <CihOrganizations2014Folder key={selected} kind={selected==='ad-org-list'?'organization':'role'}/>}
              {view === 'cliniclist' && start.id!==ORG_CONVERSION_FIXTURE && !(start.id==='cih-organization-2014-source'&&(selected==='ad-org-role-list'||selected==='ad-org-list')) && <ClinicListView node={selected} onClose={() => setView('closed')} />}
              {view === 'designer' && <DesignerSectionView node={selected} onClose={() => setView('closed')} />}
              {view === 'usermgt' && <UserManagementView node={selected} onClose={() => setView('closed')} />}
              {view === 'adminlist' && <AdminListsView node={selected} onClose={() => setView('closed')} />}
              {view === 'quickentry' && <QuickEntryListView onClose={() => setView('closed')} />}
              {view==='cdxinbound'&&start.id.startsWith('cih-cdx-quality-')&&<CihCdxInbound onTearOff={()=>setCdxNavigator(true)}/>}
              {view === 'cdxinbound' && !start.id.startsWith('cih-cdx-quality-') && (
                <InboundMessagesView
                  onOpenDetail={() => setCdxDetail(true)}
                  onTearOff={() => setCdxNavigator(true)}
                />
              )}
              {view === 'cdxoutbound' && <OutboundMessagesView onOpenChart={() => openNode('summary')} />}
              {view === 'exchange' && (
                <ExchangeView
                  node={selected}
                  go={{ node: openNode, open: (id, args) => openWindowRef.current(id, args), tearOff: () => setCdxNavigator(true), close:()=>setView('closed') }}
                />
              )}
              {view === 'tasklist' && (
                <TaskListView node={selected} onOpenChart={row=>{if(start.id===CURRENT_AEFI_RETURN_FIXTURE){if(openCurrentAefiReturn(row)){selectPatient(String(row!.chart));pickModule('chart');openNode('events')}}else if(start.id in ADMIN110_FIXTURES){if(openAdmin110Task(row)){pickModule('chart');openNode(row?.task==='PLEASE FAX LETTER'?'documents':'summary')}}else if(start.id===LEADERSHIP_ORDER_FIXTURE&&leadershipOrderTaskTarget(row)){selectPatient(LEADERSHIP_ORDER_CHART);pickModule('chart');openNode('orders')}else openNode('summary')}} />
              )}
              {view === 'unsentmsp' && <UnsentMspView onPrompt={(prompt) => { report_('host.mois.claimPrompt', { prompt }, undefined, 'derived'); setClaimPrompt(prompt) }} />}
              {view === 'sentmsp' && <SentMspView onPrompt={(prompt) => { report_('host.mois.claimPrompt', { prompt }, undefined, 'derived'); setClaimPrompt(prompt) }} />}
              {view === 'invoice' && <InvoiceView paid={invoicePaid} onPaid={() => setInvoicePaid(true)} />}
              {view === 'encounters' && (
                <EncounterListView
                  onOpen={openEncounter}
                  draft={encounterDraft}
                  onDraft={setEncounterDraft}
                />
              )}
              {view === 'demographics' && (start.id==='cih-aai-2014-source'||start.id in AAI2014_FIXTURES) && <CihAai2014Folder/>}
              {view === 'demographics' && start.id!=='cih-aai-2014-source' && !(start.id in AAI2014_FIXTURES) && <DemographicsView refreshKeepsSaved={start.id.startsWith('cih-')} connectionsSource2020={start.id==='cih-clinical-followups'} onLookup={openLookup} onStepChart={(delta) => selectPatient(stepChart(chart, delta, roster))} onRegistered={patient => selectPatient(patient.chart)} onDeleted={start.id==='cih-phaseii-compositions'?()=>selectPatient('900218'):undefined} />}
              {view === 'notifications' && <NotificationView />}
              {view === 'groupvisit' && <GroupVisitView onOpenPatient={start.id==='cih-phaseii-compositions'?(target,row)=>{if(target!==chart)phaseIIGroupOpen.current={chart:target,row};selectPatient(target);pickModule('chart');openNode('encounters');if(target===chart)mdi.open({kind:'encounter',key:'encounter:'+target+':'+row.id,title:'Encounter '+row.id,props:{encounter:row,loadEncounterForms,encounterFormSlot}})}:undefined} />}
              {view === 'careplan' && !(selected === 'risks' && (start.id==='cih-current-mar-create-risk-consent' || start.id.startsWith('cih-risk-current-') || start.id.startsWith('cih-risk-legacy-') || (start.id==='cih-aai-2014-under19'||start.id==='cih-birth2014-aai-family'))) && <CarePlanView screen={carePlan} initialRecordId={recordSelection?.chart===chart&&recordSelection.node===selected?recordSelection.id:undefined} sourceEdition={start.id==='cih-phaseii-historical-source'?'phaseii':start.id === 'cih-immunization-risk-source' ? 'immunization-2013' : undefined} />}
              {/* New Record on the Goals screen is what opens the dialog */}
              {view === 'goals' && <GoalsView onNew={() => setGoalOpen(true)} initialRecordId={recordSelection?.chart===chart&&recordSelection.node===selected?recordSelection.id:undefined} />}
              {/* Patient records come only from this chart; missing exports stay empty */}
              {view === 'report' && selected === 'famhx' && (start.id===FAMILY287_FIXTURE||start.id === HFC251_FAMILY_FIXTURE||start.id === 'cih-registration'||start.id.startsWith('cih-birth2014-')) && <CihFamilyHistoryView allowUnnamed={start.id===FAMILY287_FIXTURE} onOpenChart={start.id===FAMILY287_FIXTURE?next=>{if(findPatient(next,roster)){selectPatient(next);openNode('famhx')}}:undefined} providedConditionExamples={start.id===HFC251_FAMILY_FIXTURE&&chart==='900251'?HFC251_FAMILY_EXAMPLES:undefined} />}
              {view==='report'&&selected==='conditions'&&isCare52(chart)&&<CihHealthConditionsFolder sourceProfile="careplan52" initialRecordId={recordSelection?.chart===chart&&recordSelection.node===selected?recordSelection.id:undefined}/>}
              {view==='report'&&selected==='conditions'&&isTbCurrentInitial(chart)&&<CihTbCurrentInitialConditions/>}
              {view==='report'&&selected==='conditions'&&start.id==='cih-tb-contact-tracing-source'&&<CihTbIndexConditions/>}
              {view==='report'&&selected==='conditions'&&start.id.startsWith('cih-birth2014-')&&<CihBirth2014Conditions/>}
              {view === 'report' && selected === 'conditions' && (start.id===OFFICE82_FIXTURE || start.id in MAR264_FIXTURES || start.id===SCP2017_FIXTURE || start.id.startsWith('cih-aefi-historical-recommendation-') || (start.id==='cih-sti-index-source'||start.id==='cih-sti-contact-source'||start.id==='cih-rnc-orderer-source'||start.id==='cih-rnc-receiver-source') || ['cih-phaseii-historical-source','cih-phaseii-compositions'].includes(start.id) || start.id === 'cih-clinical-followups' || CIH_PROGRAMME_FIXTURES[start.id]?.kind==='palliative' || start.id.startsWith('cih-rcd-') || start.id.startsWith('cih-risk-current-') || start.id==='cih-tst-contact-source' || (['cih-tb-requisition-source','cih-tb-full-followup-source'].includes(start.id)||start.id.startsWith('cih-tb-recommendation-')) || start.id==='cih-mrr-source' || start.id==='cih-core-mhsu' || start.id==='cih-core-hcc') && <CihHealthConditionsFolder sourceProfile={start.id in MAR264_FIXTURES?'risk2024':start.id===SCP2017_FIXTURE?'scp2017':start.id==='cih-phaseii-compositions'?'phaseii-compositions':start.id==='cih-phaseii-historical-source'?'phaseii':start.id.startsWith('cih-aefi-historical-recommendation-')?'historical-aefi':(start.id==='cih-sti-index-source'||start.id==='cih-sti-contact-source'||start.id==='cih-rnc-orderer-source'||start.id==='cih-rnc-receiver-source')?'sti':start.id==='cih-core-mhsu'||start.id==='cih-core-hcc'?'core-dataset':(['cih-tb-requisition-source','cih-tb-full-followup-source'].includes(start.id)||start.id.startsWith('cih-tb-recommendation-'))?'tb':start.id.startsWith('cih-risk-current-')||start.id==='cih-mrr-source' ? 'risk2024' : (start.id.startsWith('cih-rcd-')&&start.id!==MERGE_PRACTICE_FIXTURE)||start.id==='cih-tst-contact-source' ? 'rcd' : undefined} />}
              {view === 'careplan' && selected === 'risks' && (start.id==='cih-current-mar-create-risk-consent' || start.id.startsWith('cih-risk-current-') || start.id.startsWith('cih-risk-legacy-') || (start.id==='cih-aai-2014-under19'||start.id==='cih-birth2014-aai-family')) && <CihCurrentRiskConditionsFolder sourceEdition={start.id==='cih-current-mar-create-risk-consent'?'mar-guide':(start.id==='cih-aai-2014-under19'||start.id==='cih-birth2014-aai-family')?'aai2014':start.id.startsWith('cih-risk-legacy-')?'risk2014':undefined} />}
              {view === 'report' && cihDemographics && selected === 'admissions' && <CihFacilityAdmissions />}
              {view==='report'&&selected==='documents'&&chart==='900161'&&<CihAntenatalDocuments/>}
              {view==='report'&&selected==='documents'&&chart==='900320'&&<CihAntenatalRasterDocuments/>}
              {selected==='demographic'&&start.id in ADMIN110_FIXTURES&&<CihAdmin110EmailMarker/>}
              {view==='report'&&selected==='documents'&&isAdmin110(chart)&&<CihAdmin110Documents/>}
              {view === 'report' && selected==='documents' && isPostCovidSource(chart) && <CihPostCovidDocumentsPanel/>}
              {view === 'report' && selected==='documents' && start.id==='cih-wdny-source' && <CihWdnyDocumentsPanel/>}
              {view==='report'&&selected==='documents'&&start.id.startsWith('cih-cdx-quality-')&&<CihCdxDocument/>}
              {view==='report'&&selected==='documents'&&start.id==='cih-cii-pcp-notification-source'&&<CihCiiPcpSavedDocuments/>}
              {view === 'report' && selected==='alerts' && start.id==='cih-census-access-source' && <CihAccessReasonAlerts/>}
              {view === 'report' && selected==='alerts' && start.id==='cih-historical-admin' && <CihHistoricalAlerts/>}
              {view === 'report' && selected==='alerts' && start.id==='cih-phone-alert-source' && <CihPhoneAlertSource/>}
              {(view==='report'||view==='order') && start.id==='cih-quality-review-all-source' && ['imaging','consults','procedures','orders','admissions'].includes(selected) && <CihFullQualityRecords key={selected} family={selected as CihQualityFamily}/>}
              {view === 'report' && !(selected==='conditions'&&isCare52(chart)) && !(selected==='conditions'&&isTbCurrentInitial(chart)) && !(selected==='documents'&&start.id.startsWith('cih-cdx-quality-')) && !(selected==='documents'&&start.id==='cih-cii-pcp-notification-source') && !(selected==='conditions'&&start.id.startsWith('cih-birth2014-')) && !(start.id==='cih-quality-review-all-source'&&['imaging','consults','procedures','orders','admissions'].includes(selected)) && !(selected==='conditions'&&start.id==='cih-tb-contact-tracing-source') && !(selected==='documents'&&(isPostCovidSource(chart)||isAdmin110(chart))) && !(selected==='documents'&&start.id==='cih-wdny-source') && !(selected==='documents'&&['900161','900320'].includes(chart)) && !(selected==='alerts' && start.id==='cih-census-access-source') && !(selected==='alerts' && start.id==='cih-historical-admin') && !(selected==='alerts' && start.id==='cih-phone-alert-source') && !(selected === 'famhx' && (start.id===FAMILY287_FIXTURE||start.id === HFC251_FAMILY_FIXTURE||start.id === 'cih-registration'||start.id.startsWith('cih-birth2014-'))) && !(selected === 'conditions' && (start.id===OFFICE82_FIXTURE || start.id in MAR264_FIXTURES || start.id===SCP2017_FIXTURE || start.id.startsWith('cih-aefi-historical-recommendation-') || (start.id==='cih-sti-index-source'||start.id==='cih-sti-contact-source'||start.id==='cih-rnc-orderer-source'||start.id==='cih-rnc-receiver-source') || ['cih-phaseii-historical-source','cih-phaseii-compositions'].includes(start.id) || start.id === 'cih-clinical-followups' || CIH_PROGRAMME_FIXTURES[start.id]?.kind==='palliative' || start.id.startsWith('cih-rcd-') || start.id.startsWith('cih-risk-current-') || start.id==='cih-tst-contact-source' || (['cih-tb-requisition-source','cih-tb-full-followup-source'].includes(start.id)||start.id.startsWith('cih-tb-recommendation-')) || start.id==='cih-mrr-source' || start.id==='cih-core-mhsu' || start.id==='cih-core-hcc')) && !(selected === 'risks' && (start.id==='cih-current-mar-create-risk-consent' || start.id.startsWith('cih-risk-current-') || start.id.startsWith('cih-risk-legacy-') || (start.id==='cih-aai-2014-under19'||start.id==='cih-birth2014-aai-family'))) && !(cihDemographics && selected === 'admissions') && (
                <ClinicalReportView
                  node={selected} screen={{ ...report, rows: exportRows }} cihSession={start.id.startsWith('cih-')}
                  initialRecordId={recordSelection?.chart === chart && recordSelection.node === selected ? recordSelection.id : undefined}
                />
              )}
              {view === 'mar' && (start.id==='cih-seasonal-mar-2014-source'?<CihSeasonalMar2014/>:<MarView />)}
              {view === 'determinants' && <DeterminantsView />}
              {view === 'rx' && <MedicationView mode="rx" />}
              {view === 'ltm' && <MedicationView mode="ltm" />}
              {view === 'printhx' && <PrintHistoryView />}
              {view === 'waitsummary' && <WaitingListSummaryView />}
              {view === 'waitprov' && (isCall291(chart)?<CihCallCentre291 onOpenChart={()=>openNode('demographic')}/>:start.id==='cih-covid-him-source'?<CihVaccinationWaitlist/>:start.id==='cih-historical-admin'?<CihHistoricalWaiting mode="provider"/>:<WaitingListView mode="provider"/>)}
              {view === 'waitres' && (start.id==='cih-historical-admin'?<CihHistoricalWaiting mode="resource"/>:<WaitingListView mode="resource"/>)}
              {view === 'section' && section.title === 'Care Plan' && <CarePlanSummaryView key={chart} screen={{ ...section, rows: chartRowsFor(chart, selected) }} />}
              {/* Care Plan ▸ Summary Settings (art. 303514) */}
              {view === 'section' && section.title === 'Summary Settings' && <SummarySettingsView key={chart} screen={section} />}
              {view==='section'&&selected==='encforms'&&chart==='900162'&&<CihWebformSourceFolder encounterFormSlot={encounterFormSlot}/>}
              {view==='section'&&selected==='ws-basket'&&start.id==='cih-workspace-summary-refresh-source'&&<SourceRefreshBasketView/>}
              {view === 'section' && !(selected==='ws-basket'&&start.id==='cih-workspace-summary-refresh-source') && !(selected==='encforms'&&chart==='900162') && section.title !== 'Care Plan' && section.title !== 'Summary Settings' && (
                <ChartSectionView
                  /* the one screen that starts over when the export lands, so
                     its current row is taken from the real rows */
                  key={`${chart}:${selected}:${loadedChart === chart}`}
                  screen={module === 'chart' ? { ...section, rows: exportRows } : section}
                  content={sectionContent}
                  loadEncounterForms={loadEncounterForms}
                  encounterFormSlot={encounterFormSlot}
                />
              )}
              {view === 'daygrid' && (
                <DayGridView columns={dayGrid.columns} mode={dayGrid.mode} title={dayGrid.title} />
              )}
              {view === 'schedx' && <SchedulerExtraView node={selected} />}
              {view === 'folder' && (
                <FolderViewLayer
                  node={selected}
                  sourceEdition={start.id === 'cih-immunization-risk-source' ? 'immunization-2013' : undefined}
                  close={() => setView('closed')}
                  openNode={openNode}
                  open={(id, args) => openWindowRef.current(id, args)}
                />
              )}

              {goalOpen && <GoalDialog onClose={closeDialogs} />}
            </div>
          </div>

          <PBStatusBar cells={status} />
        </PBWindow>

        {/* ---- an alternate launch mode's window (screens/LaunchModeWindows.tsx) ---- */}
        {initialLaunch && initialLaunch !== 'main' && (
          <LaunchModeHost initial={initialLaunch} mainShown={mainShown} onLaunchMain={() => setMainShown(true)} />
        )}

        {/* ---- MDI sheets: one per open record ---- */}
        <PBMdiHost classes={WINDOW_CLASSES} />

        {/* modal child window — layered above the MDI frame and any child */}
        {/* an alternate launch mode keeps the frame's chart reminder until the Main Program is up */}
        {reminderShown && reminderChart && findPatient(reminderChart, roster) && (
          <OpeningChartReminderDialog
            patient={findPatient(reminderChart, roster)!}
            variant={reminderVariant}
            reminders={reminderRows}
            stopped={stoppedReminders}
            onStop={(index, value) => {
              const reminder = reminderRows[index]
              if (!reminder) return
              if (reminder.reminderKey) stopCihSavedReminder(reminderChart,reminder.reminderKey,value)
              if (reminder.recallKey) stopCihSavedRecall(reminderChart, reminder.recallKey, MOIS_TODAY, value)
              setStoppedReminders((previous) => {
                const next = new Set(previous)
                value ? next.add(`${reminderChart ?? chart}:${reminder.reminderKey ?? reminder.recallKey ?? reminder.code}`) : next.delete(`${reminderChart ?? chart}:${reminder.reminderKey ?? reminder.recallKey ?? reminder.code}`)
                return next
              })
              report_('host.mois.stopReminder', { index, stopped: value })
            }}
            onClose={closeDialogs}
          />
        )}
        {noChartOpen && (
          <PBMessageBox
            title="Warning: No Chart Available"
            icon="error"
            buttons={[{ label: 'OK', value: 'ok', default: true, tutorialId: 'host.mois.command.no-chart-ok' }]}
            onClose={closeDialogs}
          >
            Please select a chart or create a new chart before opening these windows.
          </PBMessageBox>
        )}
        {serviceEventOpen && <ServiceEventDialog onClose={closeDialogs} />}
        {loginOpen && <LoginDialog onClose={closeDialogs} />}
        {printOutput && (
          <RichtextReportWindow report={printOutput} onClose={() => { report_('host.mois.closeDialog', {}); setPrintOutput(null) }} />
        )}
        {printParams && !printOutput && (
          <SelectionParameterDialog
            report={printParams}
            onOk={() => { report_('host.mois.print', { menu: printParams.menu, stage: 'report' }, undefined, 'derived'); setPrintOutput(printParams); setPrintParams(null) }}
            onClose={() => setPrintParams(null)}
          />
        )}
        {claimPrompt && (
          <ClaimPromptDialog
            prompt={claimPrompt}
            onPick={() => setClaimPrompt(null)}
            onClose={() => setClaimPrompt(null)}
          />
        )}
        {lookupOpen && (
          <AdvancedLookupDialog
            chart={chart}
            roster={roster}
            onPick={selectPatient}
            onClose={() => setLookupOpen(false)}
          />
        )}
        {findPatientOpen && (
          <FindPatientDialog
            node={selected}
            onChartNavigator={(found) => { setSuperfindRows(found); setChartNavOpen(true) }}
            onSelect={(next) => { selectPatient(next); setFindPatientOpen(false) }}
            onClose={() => setFindPatientOpen(false)}
          />
        )}
        {chartNavOpen && (
          <ChartNavigatorWindow
            /* a report run from the Reports module loads its own list (data/reportParams) */
            rows={loadedNavigatorRows ?? (module === 'reports'||cihHim.get().enabled||clericalHuddle.get().enabled||start.id===CLERICAL_CARETEAM_FIXTURE ? reportNavigatorRows() : findPatientOpen ? superfindRows : undefined)}
            onSelectChart={selectNavigatorChart}
            selectedChart={navigatorSelection.current}
            minimized={chartNavMinimized}
            onRestore={() => setChartNavMinimized(false)}
            onOpenChart={selectPatient}
            onMailMerge={() => openWindowRef.current('patient-contact')}
            onClose={() => { setChartNavOpen(false); setChartNavMinimized(false); preserveNavigator.current = false }}
          />
        )}
        {/* Ok opens a Search Results dialog that is nowhere in the corpus, so
            it only closes rather than showing an invented results window. */}
        {chartSearchOpen && (
          <AdvanceChartSearchDialog
            onOk={() => setChartSearchOpen(false)}
            onClose={() => setChartSearchOpen(false)}
          />
        )}
        {reviewOpen && <ReviewingDialog node={selected} onClose={() => setReviewOpen(false)} />}
        {orderLinkOpen && (
          <OrderLinkingServiceDialog
            onLink={() => setOrderLinkOpen(false)}
            onClose={() => setOrderLinkOpen(false)}
          />
        )}
        {tagCarePlanOpen && (
          <TagToCarePlanDialog
            node={selected}
            onOk={() => setTagCarePlanOpen(false)}
            onClose={() => setTagCarePlanOpen(false)}
          />
        )}
        {attachmentOpen&&(start.id==='cih-sti-index-source'||start.id==='cih-sti-contact-source')&&selected==='encounters'&&<CihStiAttachmentDialog onClose={()=>setAttachmentOpen(false)}/>}
        {attachmentOpen&&!((start.id==='cih-sti-index-source'||start.id==='cih-sti-contact-source')&&selected==='encounters') && (
          <AddAttachmentDialog
            onOk={() => setAttachmentOpen(false)}
            onClose={() => setAttachmentOpen(false)}
          />
        )}
        {cdxDetail && <PatientMessageDetailWindow onClose={() => setCdxDetail(false)} />}
        {cdxNavigator&&start.id.startsWith('cih-cdx-quality-')&&<CihCdxNavigator onClose={()=>setCdxNavigator(false)} onOpenRecord={()=>{const target=cdxQualitySource.get().target;if(target&&findPatient(target,roster)){preserveCdxSourceNavigator.current=target!==openChart;selectPatient(target);openNode('documents');setCdxNavigator(true)}}}/>}
        {cdxNavigator && !start.id.startsWith('cih-cdx-quality-') && <RecordNavigatorWindow onClose={() => { report_('host.mois.closeDialog', {}); setCdxNavigator(false) }} onOpenRecord={openNode} />}
        {letterStep === 'template' && (
          <SelectLetterTemplateDialog
            onSelect={() => setLetterStep('setup')}
            onClose={() => setLetterStep(null)}
          />
        )}
        {letterStep === 'setup' && (
          <LetterSetupWindow onContinue={() => setLetterStep('writer')} onClose={() => setLetterStep(null)} />
        )}
        {letterStep === 'writer' && <LetterWriterWindow onClose={() => setLetterStep(null)} />}
        {letterStep === 'design' && <LetterWriterWindow mode="template" onClose={() => setLetterStep(null)} />}
        <AreaWindowLayer
          open={areaWindow}
          onClose={() => { report_('host.mois.closeDialog', {}); setAreaWindow(null) }}
          onOpen={(id, args) => openWindowRef.current(id, args)}
        />
        {/* Ctrl+Shift+A's boxes, over whichever window holds the field */}
        <FieldAuditLayer
          open={fieldAudit}
          onChange={setFieldAudit}
          onRegister={(entry) => {
            setRegisteredFields((prev) => new Set(prev).add(entry))
            report_('host.mois.registerField', { entry })
          }}
        />
        {/* the 200% stretch, laid over everything the desktop holds */}
        <PBScaleOverlay />
        {/* ?confirm=1: badge the windows laid out from older-build evidence */}
        {showConfirm && <style>{confirmCurrentCss()}</style>}
      </div>
    </div>
    </MoisDesktopProvider>
    </ActiveEncounterProvider>
    </AreaWindowProvider>
    </SourceMoca247RuntimeContext.Provider>
    </WellnessPaperRuntimeContext.Provider>
    </ScreenStateProvider>
    </PatientProvider>
    </ScreenWindowProvider>
    </PBInstrumentationProvider>
  )
}
