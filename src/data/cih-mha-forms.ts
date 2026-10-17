/** CIH83264918 screenshots use existing TRAINING MHEL code plus a form-name
 * instruction. The written General Instructions describe another layout.
 * These labels preserve the screenshot profile without inventing form codes. */
export const CIH_MHA_FORMS = [
  ['20', 'Form 20 - Leave Authorization', 'FORM 20 - LEAVE AUTHORIZATION', 'blank'],
  ['5', 'Form 5 - Consent for Treatment (Involuntary Patient)', 'FORM 5 - CONSENT FOR TREATMENT', 'blank'],
  ['6', 'Form 6 - Renewal Certificate', 'FORM 6 - RENEWAL CERTIFICATE', 'expiry'],
  ['13-1', 'Form 13.1 - Your Rights Under MHA As An Involuntary Patient', 'FORM 13.1 - YOUR RIGHTS UNDER MHA AS AN INVOLUNTARY PATIENT', 'blank'],
  ['14-1', 'Form 14.1 - Rights Under MHA - Pt Under 16 Admitted On Request', 'FORM 14.1 - RIGHTS UNDER MHA - PT UNDER 16 ADMITTED ON REQUEST', 'blank'],
  ['22', 'Form 22 - Request For Rights Advice in Facility', 'FORM 22 - REQUEST FOR RIGHTS ADVICE IN FACILITY', 'blank'],
  ['15', 'Form 15 - Nomination of Near Relative', 'FORM 15 - NOMINATION OF NEAR RELATIVE', 'same-day'],
  ['16-1', 'Form 16.1 - Notification To Near Relative Of Adm Of Invol Pt', 'FORM 16.1 - NOTIFICATION TO NEAR RELATIVE OF ADM OF INVOL PT', 'same-day'],
  ['16-2', "Form 16.2 - Not'n To Near Relative Of Adm of Pt Under 16 On Req", "FORM 16.2 - NOT'N TO NEAR RELATIVE OF ADM OF PT UNDER 16 ON REQ", 'same-day'],
  ['extended-leave-review', 'Extended Leave Review Panel Hearing Directive', 'EXTENDED LEAVE REVIEW PANEL HEARING DIRECTIVE', 'same-day'],
  ['7', 'Form 7 - Application for Review Panel Hearing', 'FORM 7 - APPLICATION FOR REVIEW PANEL HEARING', 'hearing'],
  ['18', 'Form 18 - Notification to Near Relative (Request for a Review Panel Hearing)', 'FORM 18-NOTIFICATION NEAR RELATIVE(REQUEST REVIEW PANEL HEARING', 'same-day'],
  ['18-1', 'Form 18.1 - Notification to Near Relative (Order for a Review Panel Hearing)', 'FORM 18.1-NOTIFICATION NEAR RELATIVE(ORDER REVIEW PANEL HEARING)', 'same-day'],
  ['8', 'Form 8 - Review Panel Determination', 'FORM 8 - REVIEW PANEL DETERMINATION', 'same-day'],
  ['19', 'Form 19 - Certificate of Discharge', 'FORM 19 - CERTIFICATE OF DISCHARGE', 'same-day'],
  ['17', 'Form 17 - Notification of Near Relative of Discharge', 'FORM 17 - NOTIFICATION TO NEAR RELATIVE OF DISCHARGE', 'same-day'],
  ['section-37', 'Section 37 Care Plan', 'SECTION 37 - CARE PLAN', 'blank'],
] as const;
export const CIH_MHA_INSTRUCTIONS: string[] = CIH_MHA_FORMS.map(form => form[2]);
/** The 2023 form-specific screenshots show these exact code descriptions.
 * Internal IDs are deliberately synthetic: the source supplies descriptions,
 * not the production code dictionary identifiers. */
export const CIH_MHA_CODE_TERMS = [
  { code: 'CIH-MHA-FORM5', description: 'MHA - FORM 5 - CONSENT FOR TREATMENT', form: '5' },
  { code: 'CIH-MHA-FORM6', description: 'MHA - FORM 6 - RENEWAL CERTIFICATE', form: '6' },
  { code: 'CIH-MHA-FORM4-2', description: 'MHA - FORM 4.2 - INVOLUNTARY ADMISSION (SECOND CERTIFICATION)', form: '4-2' },
] as const;
