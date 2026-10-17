import type{Patient}from './patients'
export const CALL292_CHART='900292',CALL292_DATE='2026.09.24',CALL292_LOCATION='TRAINING HEALTH UNIT';
export const CALL292_PERSON:Patient={chart:CALL292_CHART,status:'A',first:'CALL CENTRE EARLY',middle:'',last:'TRAINING',dob:'1988.03.14',gender:'F',insuranceBy:'BC',insurance:'9999990392',home:'2505550392',address:'1 TRAINING WAY',reminders:[]};
/** Exact indexed source editions; source c1 expansion and clipped prefixes are not dictionary entries. */
export const CALL292_CASES={
 'jan10-manual-create':{provider:'OHS NURSE 1 NI',reason:'COVID-19 VACCINATION',mode:'create',images:['81004648','81004662','81004698'],captureVersion:'MOIS v02.26.20 b201204; source81004662 footer',edition:'January10 full literal manual reason; c1 shortcut expansion unprovided'},
 'jan08-original-cancel':{provider:'OHS NURSE 1 NI',reason:'COVID-19 VACCINATION',mode:'cancel',images:['81004762','81004763'],captureVersion:'Indexed January08 capture; version footer unprovided in crop',edition:'January08 original reason retained and AS C'},
 'jan08-directive':{provider:'OHS NURSE 1 NI',reason:'',mode:'directive',images:['81004764'],captureVersion:'Indexed January08 capture; version footer unprovided in crop',edition:'January08 exact blank instruction Detail native Directive'},
 'jan12-ohs-inventory-cancel':{provider:'OHS NURSE 1 NW',reason:'C19 - NO INVENTORY',mode:'inventory',images:['81005160'],captureVersion:'Indexed January12 capture; version footer unprovided in crop',edition:'January12 OHS NURSE1NW actual C status'},
 'jan12-ph-inventory-cancel':{provider:'PH COVID BURNS LAKE',reason:'C19 - NO INVENTORY',mode:'inventory',images:['81006074'],captureVersion:'Indexed January12 capture; version footer unprovided in crop',edition:'January12 PH COVID BURNS LAKE actual C status'},
}as const;
export type Call292Kind=keyof typeof CALL292_CASES;
export const CALL292_FIXTURES=Object.fromEntries(Object.keys(CALL292_CASES).map(k=>['cih-callcentre292-'+k,k]))as Record<string,Call292Kind>;
export const CALL292_PATHS=['call292Saved','call292PeerRetained','call292ExactDirective','call292Created','call292OriginalRetained']as const;
