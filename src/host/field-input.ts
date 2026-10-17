/* ============================================================================
   host/field-input — replaying "type into / pick from / tick" a field.

   `host.mois.setField {field, value}` is what autoplay does where a learner
   would type a date, pick a Status Code or tick a box: it finds the control
   behind `host.mois.field.{field}` and changes it the way the learner's hand
   would, through the events React listens for, so the window's own onChange
   runs and nothing is written around it.

   - a checkbox is clicked until it reads `value` (true / false);
   - a <select> takes `value` as the option's value;
   - a drop-down DataWindow (`.pb-dddw`) is opened and the list row whose text
     contains `value` is picked, as a click on it would;
   - any other input or text area is typed into.
   ========================================================================= */

import { anchoredControl } from './anchored-control'

const nextFrame = () => new Promise<void>((resolve) => requestAnimationFrame(() => resolve()))

function nativeSet(el: HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement, value: string) {
  const proto = el instanceof HTMLSelectElement ? HTMLSelectElement.prototype
    : el instanceof HTMLTextAreaElement ? HTMLTextAreaElement.prototype : HTMLInputElement.prototype
  Object.getOwnPropertyDescriptor(proto, 'value')?.set?.call(el, value)
}

export async function setFieldValue(root: HTMLElement, field: string, value: unknown): Promise<void> {
  const id = `host.mois.field.${field}`
  const anchor = anchoredControl(root, id)
  const sourceRadios = anchor ? [...anchor.querySelectorAll<HTMLInputElement>('input[type="radio"]')] : []
  if (sourceRadios.length && anchor?.dataset.moisChoiceLabels) {
    const labels = JSON.parse(anchor.dataset.moisChoiceLabels) as Record<string,string>
    const wanted = labels[String(value)] ?? String(value ?? '')
    // Exact native values take precedence. Wrapping labels commonly have no
    // htmlFor/id; two empty strings must not associate another radio's label.
    const option = sourceRadios.find(radio => radio.value === String(value))
      ?? sourceRadios.find(radio => radio.closest('label')?.textContent?.trim() === wanted
        || (!!radio.id && [...anchor.querySelectorAll<HTMLLabelElement>('label')].some(label => label.htmlFor === radio.id && label.textContent?.trim() === wanted))
        || radio.closest('.ms-ChoiceField')?.querySelector('label')?.textContent?.trim() === wanted)
    if (!option) throw new Error(`${id} has no source radio choice "${wanted}".`)
    option.click()
    return
  }
  const sourceDropdown = anchor?.querySelector<HTMLElement>('[role="combobox"]')
  if (sourceDropdown && anchor?.dataset.moisChoiceLabels) {
    const labels = JSON.parse(anchor.dataset.moisChoiceLabels) as Record<string, string>
    const label = labels[String(value)] ?? String(value ?? '')
    sourceDropdown.click()
    await nextFrame()
    await nextFrame()
    const option = [...document.querySelectorAll<HTMLElement>('[role="option"]')].find(item => item.getClientRects().length && item.textContent?.trim() === label)
    if (!option) throw new Error(`${id} has no visible source choice "${label}".`)
    option.click()
    return
  }
  const control = anchor?.matches('input, textarea, select')
    ? anchor
    : anchor?.querySelector<HTMLElement>('input, textarea, select')
  if (!control) throw new Error(`No MOIS field is on screen for ${id}.`)

  if (control instanceof HTMLInputElement && control.type === 'checkbox') {
    if (control.checked !== (value === true || value === 'true')) control.click()
    return
  }
  if (control instanceof HTMLInputElement && control.type === 'radio') {
    if (value === true || value === 'true' || value === control.value) control.click()
    return
  }
  const text = String(value ?? '')
  if (control instanceof HTMLSelectElement) {
    nativeSet(control, text)
    control.dispatchEvent(new Event('change', { bubbles: true }))
    return
  }
  if (control instanceof HTMLInputElement && control.closest('.pb-dddw')) {
    control.blur()
    control.focus()
    await nextFrame()
    const want = text.toUpperCase()
    const rows = [...document.querySelectorAll<HTMLElement>('.pb-dddw__list tbody tr')]
    const row = rows.find(tr => [...tr.querySelectorAll('td')].some(cell => (cell.textContent ?? '').trim().toUpperCase() === want))
      ?? rows.find(tr => (tr.textContent ?? '').toUpperCase().includes(want))
    if (!row) throw new Error(`${id} has no list entry "${text}".`)
    row.dispatchEvent(new MouseEvent('mousedown', { bubbles: true }))
    return
  }
  if (control instanceof HTMLInputElement || control instanceof HTMLTextAreaElement) {
    nativeSet(control, text)
    control.dispatchEvent(new Event('input', { bubbles: true }))
  }
}
