export const PERINATAL_CONTINUITY_FIXTURES={'cih-nhvc-prenatal-continuity':'900237','cih-nhvc-postpartum-continuity':'900205'} as const
export const PERINATAL_CONTINUITY_DATE='2026.09.18'
export const PERINATAL_CONTINUITY_RECIPIENTS=[{key:'pcipt',name:'TRAINING LOCAL PCIPT',role:'Local PCIPT'},{key:'pcp',name:'TRAINING ATTACHED PCP',role:'Attached general PCP'},{key:'maternity',name:'TRAINING DISTINCT MATERNITY PROVIDER',role:'Maternity provider different from the general PCP'}] as const
export const PERINATAL_PENDING_WORK='Supplied fictional continuity instruction: the local team should review the unassessed portions with the client. No clinical findings, urgency, safety disposition or care recommendation are supplied.'
export const PERINATAL_CONTINUITY_SUBJECT='REVIEW PROVIDED PERINATAL DOCUMENTATION — LOCAL TRAINING DRAFT'
export const perinatalContinuityFile=(chart:string)=>'PERINATAL-CONTINUITY-'+chart+'-TRAINING.pdf'
export const perinatalContinuityDocument=(chart:string)=>'perinatal-continuity-'+chart+'-500001'
export const PERINATAL_CONTINUITY_PATHS=['perinatalContinuitySourceSaved','perinatalContinuityPendingWorkSaved','perinatalContinuityPdfBound','perinatalContinuityTeamTaskSaved','perinatalContinuityPcpTaskSaved','perinatalContinuityMaternityTaskSaved','perinatalContinuitySameDocumentTasks','perinatalContinuityOriginalRecordsRetained','perinatalContinuityPairComplete','perinatalContinuityExternalDeliveryPerformed','perinatalContinuityClinicalAssessmentCompleted'] as const
