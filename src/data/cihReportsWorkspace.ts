import { createStore } from './sessionStore'
/** Session-scoped synthetic outcomes; no report parameters or identifiers leak to host state. */
export const cihReportsWorkspace = createStore({ runs: 0, lastReport: '', lastOutput: '', rows: 0, exported: false, sharing: [] as { owner: string; start: string; stop: string; user: string }[] })
