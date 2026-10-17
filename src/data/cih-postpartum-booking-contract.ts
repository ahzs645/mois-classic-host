/** Canonical119538109 v2; archived ancestry, WAITING ON APPROVAL.
 * R/TL/four5-minute slots/date/time/provider initials are independent fictional
 * booking instructions, not defaults recovered from the absent CheatSheet. */
export const POSTPARTUM_BOOKING_DATE='2026.09.18'
export const POSTPARTUM_BOOKING_RESOURCE='VC6NHA'
export const POSTPARTUM_BOOKING_LOCATION='URGENT VIRTUAL CLINIC NHA'
export const POSTPARTUM_BOOKING_CASUAL='NHVC 1 NURSE CAS NHA'
export const POSTPARTUM_BOOKING_PERMANENT='TRAINING CLINICIAN'
export const POSTPARTUM_BOOKING_ROOM='TC'
export const POSTPARTUM_BOOKING_PEOPLE={
 '900205':{first:'POSTPARTUM DRAFT',last:'TRAINING',dob:'1988.03.14',gender:'F',hr:'10',mn:'00',snippet:'`VC13',reason:'Initial Postpartum Assessment'},
 '900206':{first:'NEWBORN DRAFT',last:'TRAINING',dob:'2026.09.17',gender:'U',hr:'10',mn:'20',snippet:'`VC14',reason:'Initial Newborn Assessment'},
} as const
export type PostpartumBookingChart=keyof typeof POSTPARTUM_BOOKING_PEOPLE
export const postpartumBookingPerson=(chart:string)=>Object.prototype.hasOwnProperty.call(POSTPARTUM_BOOKING_PEOPLE,chart)?POSTPARTUM_BOOKING_PEOPLE[chart as PostpartumBookingChart]:undefined
export const POSTPARTUM_BOOKING_FIXTURES={
 'cih-nhvc-postpartum-booking-casual':{provider:POSTPARTUM_BOOKING_CASUAL},
 'cih-nhvc-postpartum-booking-permanent':{provider:POSTPARTUM_BOOKING_PERMANENT},
} as const
export type PostpartumBookingFixture=keyof typeof POSTPARTUM_BOOKING_FIXTURES
export const postpartumBookingConfig=(fixture:string)=>Object.prototype.hasOwnProperty.call(POSTPARTUM_BOOKING_FIXTURES,fixture)?POSTPARTUM_BOOKING_FIXTURES[fixture as PostpartumBookingFixture]:undefined
export const POSTPARTUM_BOOKING_PATHS=['postpartumBothActualAppointments','postpartumBothActualEncounters','postpartumBothActualRooms','postpartumPriorRecordsRetained','postpartumPairBookingsComplete']
