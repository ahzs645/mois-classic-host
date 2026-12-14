/** Synthetic examples for the two Scheduler practice lessons. Report only
 * whether an entry matches, never the actual contents of a form field. */
export function practiceBookingName(first?: string, last?: string) {
  return first?.trim().toUpperCase() === 'TRAINING' && last?.trim().toUpperCase() === 'ZZPRACTICE'
}

export function practiceRegistration(draft: { first?: string; last?: string; dob?: string; gender?: string; home?: string }) {
  return practiceBookingName(draft.first, draft.last) && draft.dob?.replace(/\D/g, '') === '20000101'
    && draft.gender === 'F' && draft.home?.replace(/\D/g, '') === '2505550199'
}

export function practiceWaitingReason(reason?: string) {
  return reason?.trim().toLowerCase() === 'training follow-up'
}
