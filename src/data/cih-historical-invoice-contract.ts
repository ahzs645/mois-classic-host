export type HistoricalInvoiceKind='full'|'partial'
export const HISTORICAL_INVOICE_CHART='900255'
export const HISTORICAL_INVOICE_FIXTURES:Record<string,HistoricalInvoiceKind>={'cih-historical-invoice-full-source':'full','cih-historical-invoice-partial-source':'partial'}
export const HISTORICAL_INVOICE_DATE='2026.09.18'
export const HISTORICAL_INVOICE_COMMENT='PROVIDED PRINTABLE ADMINISTRATIVE INVOICE COMMENT'
export const HISTORICAL_INVOICE_MESSAGE='PROVIDED OFFICE-ONLY ADMINISTRATIVE MESSAGE'
export const HISTORICAL_INVOICE_PROVIDER='BEARDWOOD, WALTER'
export const HISTORICAL_INVOICE_PATHS=['historicalInvoiceSamePatient','historicalInvoiceSavedExact','historicalInvoiceChargeGiven','historicalInvoicePaymentGiven','historicalInvoiceBalanceExact','historicalInvoiceStatementExact','historicalInvoicePaidReceiptExact','historicalInvoiceOfficeMessageNotPrinted','historicalInvoiceOriginalPeerRetained','historicalInvoiceNoMspClaim','historicalInvoiceComplete']
