// Fictional single-clinic exercise, BC LFP schedule effective 1 September 2026,
// §§30–33, 45–47 and 54. The historical time wizard remains a separate lesson.
import { LFP_TIME_PATIENT, TIME_CODES } from './billingPrograms'
import { blankClaim, unsentClaims, type ClaimForm, type UnsentClaim } from './claims'
import { rosterName, rosterProvider } from './clinicRoster'
import { rowFromForm } from './billingStore'

export type PracticeDay = {
  locum: boolean
  clinic: number
  phone: number
  results: number
  review: number
  report: boolean
  supplies: boolean
}

export const sampleDay: PracticeDay = {
  locum: false, clinic: 20, phone: 30, results: 25, review: 15, report: false, supplies: false,
}

export const practiceDate = '2026.09.15'
const host = rosterProvider(rosterName('BEARDWOOD'))!
const relief = rosterProvider(rosterName('HOWSER'))!

type Person = Pick<UnsentClaim, 'chart'|'last'|'first'|'dob'>
type Line = {
  doctor: string
  date: string
  fee: string
  start: string
  stop: string
  units: number
  facility: string
  location: string
  payee: string
  sub: string
  host?: string
}

// The list alone loses the number of services and the service interval when
// Prompt - Patient reopens a row. Use the same full form as Unsent Claims.
function draft(l: Line, person: Person, insurance: string, diagnosis: string, amount: string, hold: boolean) {
  const form: ClaimForm = {
    ...blankClaim(l.date, l.doctor),
    chart: person.chart, first: person.first, last: person.last, dob: person.dob, insurance,
    fee: l.fee, unit: amount, diag1: diagnosis, noService: l.units.toFixed(4), sub: l.sub,
    location: l.location, facility: l.facility, start: l.start, finish: l.stop,
    ref1: l.host ? 'By' : 'N/A', ref1Pract: l.host ?? '',
    changePayee: !!l.payee && l.payee !== rosterProvider(l.doctor)?.payee, payeeOverride: l.payee,
    hold, holdReason: hold ? 'LFP practice only' : '', status: 'Complete', state: 'saved',
    created: l.date + '  TRAINING',
  }
  return rowFromForm(form, form.status)
}

export function timeDraft(line: Line, practice = false) {
  return draft(line, LFP_TIME_PATIENT, LFP_TIME_PATIENT.phn, 'L23', practice ? '32.50' : '0.00', practice)
}

const stamp = (minute: number) =>
  String(Math.floor(minute / 60)).padStart(2, '0') + ':' + String(minute % 60).padStart(2, '0')

export function practiceLines(day: PracticeDay) {
  const doctor = day.locum ? relief : host
  const base = { doctor: doctor.name, payee: doctor.payee, date: practiceDate, facility: '00001', location: 'L', sub: 'R' }
  const second = day.report ? 0 : day.phone
  const start = 9 * 60
  const durations = [day.clinic + second, day.results, day.supplies ? 0 : day.review]
  const starts = [start, 13 * 60, 15 * 60]
  const time = TIME_CODES.map((code, i) => {
    const minutes = durations[i]!
    const fee = day.locum ? code.locumFee : code.fee
    const units = Math.floor(minutes / 15)
    return {
      name: code.logger, minutes, units, fee,
      row: units ? timeDraft({
        ...base, fee, units, start: stamp(starts[i]!), stop: stamp(starts[i]! + minutes),
        host: day.locum ? host.pract : undefined,
      }, true) : null,
    }
  })
  // Only the fixture identities are used. Never draw from an open chart.
  const visits = [
    { chart: '10012', diagnosis: '401', fee: day.locum ? '98061' : '98031', at: start, duration: day.clinic },
    { chart: '10041', diagnosis: '250', fee: day.locum ? '98062' : '98032', at: start + day.clinic, duration: second },
  ].filter(v => v.duration > 0).map(v => {
    const patient = unsentClaims.find(c => c.chart === v.chart)!
    return draft({ ...base, fee: v.fee, start: stamp(v.at), stop: stamp(v.at + v.duration), units: 1 },
      patient, patient.insrNbr, v.diagnosis, '25.00', true)
  })
  const units = time.reduce((sum, t) => sum + t.units, 0)
  const rows = [...time.flatMap(t => t.row ? [t.row] : []), ...visits]
  const total = units * 32.5 + visits.length * 25
  return { time, visits, units, rows, total, doctor, host }
}
