/** Source119538088v10 names these tools; its paper links remain external.
 * These neutral supplied-artifact identities never imply approved clinical PDFs. */
export const WELLNESS_CSSRS_TEMPLATE='Suicide Risk Assessment'
export const WELLNESS_PAWSS_TEMPLATE='PREDICTION OF ALCOHOL WITHDRAWAL SEVERITY SCALE PAWSS TOOL'
export const WELLNESS_CIWA_TITLE='Clinical Institute Withdrawal Assessment Alcohol Scale Revised (CIWA-AR) — page 1'
export const WELLNESS_PAPER_FIXTURE='cih-wellness-paper-bindings'
export const WELLNESS_CIWA_FILES={'500001':'WELLNESS-CIWA-PAGE1-20260914.pdf','500002':'WELLNESS-CIWA-PAGE1-20260918.pdf'} as const
export const WELLNESS_PAWSS_FILE='WELLNESS-PAWSS-PROVIDED-PAPER.pdf'
export const wellnessCssrsFormId=(measure:string)=>'wellness-cssrs-draft-'+measure
export const WELLNESS_CSSRS_AUTHORITY={preset:'suicide-risk-assessment',measure:'42762',name:'SUICIDE RISK',edition:'Repository NorthernHealth nh_suicide_risk_assessment; source119538088 does not specify this instrument edition'} as const
