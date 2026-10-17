/** July2013 / Dec02,2013 source18284657. Originals18284662,18284658,18284660 supply local strings IMR17,TST1,DNT1; canonical cross-system identifiers remain unverified. */
export const HISTORICAL_RECALL_FIXTURES={
 'cih-recall2013-immunization-source':{kind:'immunization',base:'cih-historical-dep1-child'},
 'cih-recall2013-plan-source':{kind:'plan',base:'cih-historical-immunization'},
 'cih-recall2013-contact-tst-source':{kind:'tst-contact',base:'cih-tst-contact-source'},
 'cih-recall2013-fluoride-source':{kind:'fluoride',base:'cih-clinical-child'},
} as const
export type HistoricalRecallKind=typeof HISTORICAL_RECALL_FIXTURES[keyof typeof HISTORICAL_RECALL_FIXTURES]['kind']
export const HISTORICAL_RECALL_PATHS=['cihRecall2013SavedCount','cihRecall2013Under24TwoVaccines','cihRecall2013VaccinesStoppedRetained','cihRecall2013PlanSaved','cihRecall2013PlanNextIndependent','cihRecall2013TstContactStopped','cihRecall2013FluorideStopped','cihRecall2013SourceProvenance','cihRecall2013SelectedStandard'] as const
