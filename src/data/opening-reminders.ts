import {dueCihSavedReminders} from './cih-saved-reminders'
import {dueCihSavedRecalls} from './cih-saved-recalls'
import type { Patient } from './patients'

export type OpeningReminder = NonNullable<Patient['reminders']>[number]&{recallKey?:string;reminderKey?:string}

/** MOIS dates sort lexically in YYYY.MM.DD form. */
export function dueOpeningReminders(patient: Patient | undefined, today: string): OpeningReminder[] {
  return dueEventReminders(patient,'Open Chart',today)
}

/** Legacy static opening reminders retain their existing scope; saved recalls use their selected source event. */
export function dueEventReminders(patient:Patient|undefined,event:string,today:string):OpeningReminder[]{return [...((event==='Open Chart'||event==='Open Encounter Detail')?(patient?.reminders??[]).filter(reminder=>!reminder.stopped&&reminder.due<=today):[]),...dueCihSavedRecalls(patient?.chart??'',event,today),...dueCihSavedReminders(patient?.chart??'',event,today)]}
