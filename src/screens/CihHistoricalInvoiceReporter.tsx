import {historicalInvoiceExtras,historicalInvoiceExtraSnapshot} from '../data/cih-historical-invoice-extras-source'
import {usePatientEdits,usePatientSaved} from '../data/patient-edits'
import {useSystemSetting} from '../data/systemSettings'
import {historicalInvoice,historicalInvoiceSnapshot} from '../data/cih-historical-invoice-source'
import {useInvoices,useUnsentClaims} from '../data/billingStore'
import {HISTORICAL_INVOICE_CHART} from '../data/cih-historical-invoice-contract'
import {useScreenReport} from '../host/screen-state'
export function CihHistoricalInvoiceReporter(){historicalInvoiceExtras.use();usePatientEdits(HISTORICAL_INVOICE_CHART);usePatientSaved(HISTORICAL_INVOICE_CHART);useSystemSetting('footer-line-1');useSystemSetting('footer-line-2');historicalInvoice.use();const {state}=useInvoices(),unsent=useUnsentClaims();useScreenReport({...historicalInvoiceSnapshot(state,unsent.rows.filter(r=>r.chart===HISTORICAL_INVOICE_CHART).length),...historicalInvoiceExtraSnapshot(state,unsent.rows.filter(r=>r.chart===HISTORICAL_INVOICE_CHART).length)});return null}
