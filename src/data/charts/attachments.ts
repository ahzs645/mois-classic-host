import {onSessionReset} from '../sessionStore'
/* ============================================================================
   The files a chart's documents point at, loaded on demand.

   tdt_document.str_link names a file the export carries beside its XML
   (`0001x.<str_link>`). scripts/import-chart.mjs copies those into
   attachments/<chart>/ and writes chart-<num>.attachments.ts, which maps each
   link to its asset URL. That module is imported only when a viewer asks, so
   opening a chart never pulls in the list, let alone the files.

   Attachment contents are Git-ignored local data. Repository entries are
   placeholders until a real chart export supplies their files.

   A link with no file — a WEBFORM document's str_link is the webform record's
   id, and an export may simply leave a file out — resolves to `missing`; the
   viewer says so rather than drawing a stand-in page.
   ========================================================================= */
import { useEffect, useState } from 'react'
import type { ChartAttachment } from './types'

const loaders: Record<string, () => Promise<Record<string, ChartAttachment>>> = {
  '900328':()=>import('../cih-current-immunization-history-document').then(source=>source.currentImmHistoryPaperFiles),
  '900326':()=>import('../cih-downtime563-recovery').then(source=>source.recovery563PaperFilesFor('900326')),
  '900327':()=>import('../cih-downtime563-recovery').then(source=>source.recovery563PaperFilesFor('900327')),
  '900299':()=>import('../cih-phasei175-orders').then(s=>s.phaseI175OrderFiles),
  '900300':()=>import('../cih-admin110-source').then(s=>s.admin110PaperFiles),
  '900283':()=>import('../cih-nhvsuc132-paper').then(source=>source.nhvsuc132PaperFiles),
  '900173':()=>import('../cih-tb-current-consent-paper').then(source=>source.tbCurrentConsentPaperFiles),
  ...Object.fromEntries(['900237','900205','900206'].map(chart=>[chart,()=>import('../cih-perinatal-continuity').then(source=>source.perinatalContinuityPaper(chart))])),
  '900181':()=>import('../cih-cta-final-source').then(source=>source.ctaFinalPaperFiles),
  '900182':()=>import('../cih-cta-final-source').then(source=>source.ctaFinalPaperFiles),
  '900251':()=>Promise.all([import('../cih-programme251-path-paper-source'),import('../cih-maternity257-lab'),import('../cih-programme251-sus-paper-source')]).then(([path,lab,sus])=>({...path.path251PaperFiles,...lab.maternity257LabFiles,...sus.sus251PaperFiles})),
  '900249':()=>Promise.all([import('../cih-tb2017-cdhub'),import('../cih-tb2017-rx-change'),import('../cih-tb-current-initial')]).then(([a,b,c])=>({...a.tb2017CdHubFiles,...b.tb2017RxChangeFiles,...c.tbCurrentManagementFiles})),
  '900253':()=>import('../cih-srh253-source').then(module=>module.srh253PaperFiles),
  '900254':()=>import('../cih-ipt-source').then(module=>module.iptPaperFiles),
  '900226':()=>import('../cih-wellness-paper-source').then(module=>module.wellnessPaperFiles),
  '900235':()=>import('../cih-nhvc-violence-draft').then(module=>module.nhvcViolencePaperFiles),
  '900248':()=>Promise.all([import('../cih-clerical-attachment-source'),import('../cih-clerical-transfer-source')]).then(([a,b])=>({...a.clericalAttachPaperFiles,...b.clericalTransferPaperFiles})),
  '824801':()=>import('../cih-clerical-transfer-source').then(module=>module.clericalTransferPaperFiles),
  '900238':()=>import('../cih-root40-handoff-papers').then(module=>module.root40PaperFiles),
  '900243':()=>import('../cih-root40-handoff-papers').then(module=>module.root40PaperFiles),
  '900256':()=>import('../cih-maternity257-lab').then(module=>module.maternity257LabFiles),
  '900257':()=>import('../cih-maternity257-lab').then(module=>module.maternity257LabFiles),
  '900265':()=>Promise.all([import('../cih-cheatsites265-gat-source'),import('../cih-cheatsites265-redirect-source'),import('../cih-cheatsites265-pgscan-source')]).then(([gat,redirect,pg])=>({...gat.cheat265GatFiles,...redirect.cheat265RedirectFiles,...pg.cheat265PgScanFiles})),
  '900260':()=>Promise.all([import('../cih-harbour-order-source'),import('../cih-harbour-roi-source'),import('../cih-harbour-fax-source')]).then(([order,roi,fax])=>({...order.harbourOrderPaperFiles,...roi.harbourRoiPaperFiles,...fax.harbourFaxPaperFiles})),
  '900247':()=>import('../cih-measures-70457124-source').then(module=>module.measures70457124PaperFiles),
  '900244':()=>import('../cih-mha-leave-source').then(module=>module.mhaLeavePaperFiles),
  '900233':()=>import('../cih-cprp-source').then(module=>module.cprpPaperFiles),
  '900229':()=>import('../cih-kidney-source').then(module=>module.kidneySourcePapers),
  '900227':()=>import('../cih-intake157-plan').then(module=>module.intake157PaperFiles),
  '900224':()=>import('../cih-care-contact-roi').then(module=>module.careContactRoiPaperFiles),
  '900200':()=>import('../cih-programme-lab').then(module=>module.programmeLabPaperFiles),
  '900174':()=>import('../cih-oat-papers').then(module=>module.oatPaperFiles),
  '900167':()=>import('../cih-rnc-result-review').then(module=>module.cihRncResultFiles),
  '900175':()=>import('../cih-rcd-source-forms').then(module=>module.cihRcdSourceFormFiles),
  '900180':()=>import('../cih-wdny-source').then(module=>module.wdnyPaperFiles),
  '900159': () => import('../cih-census-scanning').then(module=>module.censusScanPaperFiles),
  '900177':()=>import('../cih-him-rcd').then(module=>module.cihHimPaperFiles),
  '900178':()=>import('../cih-him-rcd').then(module=>module.cihHimPaperFiles),
  '900176': () => import('../cih-rcd-source').then(module=>module.cihRcdSourcePaperFiles),
  '900145': () => import('../cih-multi-report-papers').then(module=>module.cihMultiReportPaperAttachments),
  '900225':()=>import('../cih-cii-ooj-source').then(module=>module.ciiOojPaperFiles),
  '900139': () => import('../cih-training-paper-attachments').then(module=>module.cihTrainingPaperAttachmentsFor('900139')),
  '900140': () => import('../cih-training-paper-attachments').then(module=>module.cihTrainingPaperAttachmentsFor('900140')),
  '900138': () => import('../cih-training-paper-attachments').then(module=>module.cihTrainingPaperAttachmentsFor('900138')),
  '87288': () => import('./chart-87288.attachments').then((m) => m.chart87288Attachments),
}

const cache: Record<string, Promise<Record<string, ChartAttachment>>> = {}
// This synthetic chart has distinct immutable provided-paper profiles. Reload its manifest for each actual new frame.
onSessionReset(()=>{for(const chart of ['900249','900237','900205','900206'])delete cache[chart]})
const manifestFor = (chart: string) => (cache[chart] ??= loaders[chart]?.() ?? Promise.resolve({}))

/** A dynamic asset context allows a checkout without the ignored local files. */
export function chartAttachmentUrl(chart: string, file: string): string {
  try {
    return new URL(`./attachments/${chart}/${file}`, import.meta.url).href
  } catch {
    return ''
  }
}

export type AttachmentState =
  | { status: 'loading' }
  | { status: 'missing' }
  | { status: 'ready'; attachment: ChartAttachment; text?: string }

/** the attachment a document links to; `.TXM` documents come back with their text */
export function useChartAttachment(chart: string, link: string | undefined): AttachmentState {
  const [state, setState] = useState<AttachmentState>({ status: link ? 'loading' : 'missing' })
  useEffect(() => {
    if (!link) { setState({ status: 'missing' }); return }
    let live = true
    setState({ status: 'loading' })
    manifestFor(chart)
      .then(async (manifest) => {
        const attachment = manifest[link]
        if (!attachment?.url) return { status: 'missing' } as const
        // Dev servers may return their HTML fallback for an absent local asset.
        const response = await fetch(attachment.url, attachment.kind === 'pdf' ? { method: 'HEAD' } : undefined)
        if (!response.ok || response.headers.get('content-type')?.includes('text/html')) return { status: 'missing' } as const
        if (attachment.kind === 'pdf') return { status: 'ready', attachment } as const
        const text = await response.text()
        return { status: 'ready', attachment, text } as const
      })
      .catch(() => ({ status: 'missing' }) as const)
      .then((next) => { if (live) setState(next) })
    return () => { live = false }
  }, [chart, link])
  return state
}

/** whether a chart has any attachment manifest at all (cheap, no import) */
export const chartHasAttachments = (chart: string): boolean => chart in loaders
