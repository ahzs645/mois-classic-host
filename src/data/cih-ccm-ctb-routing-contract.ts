/** Literal source83265993 routing categories; settings and community are provided fictional case facts, not clinical decision rules. */
export const CIH_CTB_ROUTE_VALUES=['H','M','L','I','CD'] as const
export type CihCtbRouteValue=typeof CIH_CTB_ROUTE_VALUES[number]
export const CIH_CTB_ROUTE_SETTINGS:Record<CihCtbRouteValue,string>={H:'HEALTHCARE WORKER',M:'SCHOOL',L:'PUBLIC GROUP',I:'IMMUNE STATUS ASSESSMENT REQUIRED',CD:'FIRST NATIONS COMMUNITY'}
export const cihCtbRouteSubject=(value:CihCtbRouteValue)=>'REF '+value+' ('+CIH_CTB_ROUTE_SETTINGS[value]+') (TRAINING COMMUNITY)'
