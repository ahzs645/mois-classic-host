/** May22,2026 memo, source118129729v53 attachment315654226v1.
 * Fictional clinic/provider/date/phone are explicitly supplied training premises, not source vendor mappings. */
export const ICE2026_CASES={allow:{chart:'900356',fixture:'cih-ice2026-allow',initial:'NOT ALLOW',expected:'ALLOW',title:'Allow reminder calls'},forever:{chart:'900357',fixture:'cih-ice2026-forever-optout',initial:'ALLOW',expected:'NOT ALLOW',title:'Opt out of all reminder calls'},appointment:{chart:'900358',fixture:'cih-ice2026-one-appointment',initial:'ALLOW',expected:'ALLOW',title:'Opt out for one appointment'}} as const
export type Ice2026Kind=keyof typeof ICE2026_CASES
export const ICE2026_KINDS=Object.keys(ICE2026_CASES) as Ice2026Kind[]
export const ICE2026_CONTROL_CHART='900359'
export const ICE2026_CONTROL_FIXTURE='cih-ice2026-control'
export const ICE2026_PHONE='2505550156'
export const ICE2026_PROVIDER='TRAINING ICE CLINICIAN'
export const ICE2026_LOCATION='TRAINING ICE CLINIC'
export const ICE2026_AC_LOCATION=ICE2026_LOCATION+' - AC'
export const ICE2026_BOOKING_DATE='2026.09.22'
export const ICE2026_BOOKING_REFERENCE_UTC='2026-09-18T09:00:00.000Z'
export const ICE2026_REASON='SUPPLIED FICTIONAL ADMINISTRATIVE APPOINTMENT'
export const ICE2026_PATHS=['ice2026PhoneConfirmedSaved','ice2026PreferenceSaved','ice2026PreferenceSameId','ice2026PreferenceUnchanged','ice2026AppointmentSaved','ice2026AppointmentSameEncounter','ice2026TwoDayLeadGiven','ice2026PeersRetained','ice2026ForeignRetained','ice2026CallsSent','ice2026ClinicalConsentDetermined','ice2026DisplayedPreference','ice2026AppointmentForeground'] as const
