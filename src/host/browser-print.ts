import { createContext } from 'react'

export interface MoisBrowserPrintDocument {
  title: string
  html: string
  viewport: { width: number; height: number }
}

export const MoisBrowserPrintContext = createContext<((document: MoisBrowserPrintDocument) => Promise<void>) | undefined>(undefined)

/** Package just the selected report pages. Preview zoom and the surrounding
 * workspace, form controls and open chart are outside the print document. */
export function moisBrowserPrintDocument(
  title: string, landscape: boolean, pages: readonly HTMLElement[], range: string,
): MoisBrowserPrintDocument {
  const selected = new Set<number>()
  if (/^(all|all pages)?$/i.test(range.trim())) pages.forEach((_page, index) => selected.add(index))
  else for (const span of range.split(',')) {
    const match = /^\s*(\d+)\s*(?:-\s*(\d+)\s*)?$/.exec(span)
    const start = Number(match?.[1]), end = Number(match?.[2] ?? match?.[1])
    if (!Number.isSafeInteger(start) || start < 1 || end < start || end > pages.length) {
      throw Error('Enter a page number or range within this report.')
    }
    for (let page = start; page <= end; page++) selected.add(page - 1)
  }
  if (!selected.size) throw Error('The report has no pages to print.')
  const document = pages[0]!.ownerDocument.implementation.createHTMLDocument(title)
  const style = document.createElement('style')
  style.textContent = `@page{size:letter ${landscape ? 'landscape' : 'portrait'};margin:0}html,body{margin:0;padding:0}section{break-after:page}section:last-child{break-after:auto}`
  document.head.append(style)
  for (const [index, page] of pages.entries()) {
    if (!selected.has(index)) continue
    const copy = document.importNode(page, true)
    copy.style.zoom = ''
    copy.style.margin = '0'
    copy.style.border = '0'
    const section = document.createElement('section')
    section.append(copy)
    document.body.append(section)
  }
  return {
    title,
    html: '<!doctype html>' + document.documentElement.outerHTML,
    viewport: { width: landscape ? 1056 : 816, height: landscape ? 816 : 1056 },
  }
}
