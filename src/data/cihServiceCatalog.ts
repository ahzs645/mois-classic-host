import source from './cihServiceCatalog.json'
/** Source 70471976 current service tables. Names in provider/issue lookups below
 * are bounded fictional training records, never a production directory. */
export const cihServiceEpisodes = source.episodes
export const cihServiceEvents = source.events
export const cihServiceProviders = [
  { code: 'TRAINING CLINICIAN', description: 'Fictional most responsible provider' },
  { code: 'TRAINING NURSE', description: 'Fictional registered nurse' },
]
export const cihServiceMemberships = [
  { code: 'PCIPT 1 PRG', description: 'Fictional interprofessional team' },
  { code: 'TOPS PRG', description: 'Fictional Transition and Outreach Primary Service team' },
  { code: 'TRAINING CCH TEAM', description: 'Fictional Complex Care Housing team' },
]
export const cihServiceIssues = [
  {code:'27836007',description:'Positive for Pertussis'},
  // Exact source84882876 service indication. It is not a global RCD Condition.
  {code:'84504404',description:'Suspected COVID'},
  { code: 'TRAIN-ISSUE-1', description: 'FICTIONAL PROVIDED HEALTH ISSUE' },
  // Exact risk concepts visible in source280299417; selecting one transcribes supplied documentation only.
  { code: '609402003', description: 'HIGH CARIES RISK' },
  { code: '609400006', description: 'LOW CARIES RISK' },
  { code: '609401005', description: 'MODERATE CARIES RISK' },
  // Source110297602 exact supplied Chlamydia mapping; selection transcribes provided facts.
  {code:'105629000',description:'Positive for Chlamydia (Genital)'},
]
export const cihServiceStops = [
  { code: 'C', description: 'CLIENT REFUSED' },
  { code: 'TRAIN-COMPLETE', description: 'COMPLETED TREATMENT' },
  { code: 'TRAIN-TRANSFER', description: 'TRANSFER TO ACUTE CARE' },
]
