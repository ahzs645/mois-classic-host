import { currentEnvironment } from './environment'
/* Mock content transcribed from the MOIS training-environment screenshots. */
import type { PBTreeNode } from '../pb'
import type { PBMenuItem } from '../pb/components/chrome'
import { menusFor, type MenuGo, type MenuName } from './menus'
import { CARECONNECT_ENABLED_ROW, isYes, systemSettingValue } from './systemSettings'
import {
  IconBasket, IconBook, IconCalendarGrid, IconClock, IconEnvelope,
  IconFolder, IconTaskCheck,
  IconIdCard, IconPeople, IconReport,
} from '../pb'

const f = (id: string, label: string, children?: PBTreeNode[]): PBTreeNode => ({
  id, label, icon: <IconFolder />, children,
})

export const patientChartTree: PBTreeNode[] = [
  { id: 'summary', label: 'Patient Summary', icon: <IconIdCard />, children: [
    f('demographic', 'Demographic'),
    f('determinants', 'Determinants of Health'),
    f('encounters', 'Encounters'),
    f('measures', 'Measures'),
    f('imaging', 'Imaging'),
    f('consults', 'Consults'),
    f('procedures', 'Procedures'),
    f('interventions', 'Interventions'),
    f('famhx', 'Family History'),
    f('allergy', 'Allergy / Intolerances', [f('reaction', 'Reaction Risks'), f('events', 'Events')]),
    f('ltm', 'Long Term Meds'),
    f('rx', 'Prescriptions', [f('printhx', 'Print History')]),
    f('mar', 'MAR'),
    f('socialhx', 'Social History'),
    f('documents', 'Documents'),
    f('issues', 'Health Issues', [f('conditions', 'Conditions'), f('risks', 'Risks for Conditions'), f('needs', 'Needs for Care')]),
    f('careplan', 'Care Plan', [
      f('prefs', 'Preferences'), f('goals', 'Goals'), f('actions', 'Planned Actions'),
      f('barriers', 'Barriers to Care'), f('resources', 'Patient Resources'), f('summarysettings', 'Summary Settings'),
    ]),
    f('forms', 'Forms', [f('paper', 'Paper Forms'), f('dynamic', 'Dynamic Forms'), f('encforms', 'Encounter Forms')]),
    f('orders', 'Orders'),
    f('admissions', 'Facility Admissions'),
    f('notifications', 'Notifications'),
    f('alerts', 'Alerts'),
    f('mhk', 'myhealthkey'),
  ]},
]

export const schedulerTree: PBTreeNode[] = [
  { id: 'prov', label: 'Provider Schedules', icon: <IconCalendarGrid />, children: [
    f('p-daybook', 'Day Book'),
    f('p-week1', 'Week View - 1 Provider'),
    f('p-day1', 'Day View - 1 Provider'),
    f('p-day3', 'Day View - 3 Providers'),
    f('p-day8', 'Day View - 8 Providers'),
  ]},
  { id: 'res', label: 'Resource Schedules', icon: <IconCalendarGrid />, children: [
    f('r-daybook', 'Day Book'),
    f('r-week1', 'Week View - 1 Resource'),
    f('r-day3', 'Day View - 3 Resources'),
    f('r-day8', 'Day View - 8 Resources'),
  ]},
  { id: 'group', label: 'Group Bookings', icon: <IconPeople /> },
  { id: 'waiting', label: 'Waiting List', icon: <IconBook />, children: [
    f('w-prov', 'Provider Lists'), f('w-res', 'Resource Lists'),
  ]},
  { id: 'blocks', label: 'Reservation Blocks', icon: <IconClock />, children: [
    f('b-prov', 'Provider'), f('b-res', 'Resource'),
  ]},
  { id: 'shift', label: 'Shift Manager', icon: <IconFolder />, children: [
    f('s-prov', 'Provider Shifts'), f('s-res', 'Resource Shifts'),
  ]},
]

/* --- trees for the other five modules ------------------------------------ */
/**
 * Transcribed from `workspace_summary.PNG`: the Workspace opens on its
 * Summary, and the rest of the tree is the three places work arrives —
 * Basket, Task List, Message Board — plus My Settings. The eight basket
 * folders are the ones the manual's "Workspace Summary" article lists.
 */
export const workspaceTree: PBTreeNode[] = [
  f('ws-summary', 'Workspace Summary'),
  { id: 'ws-basket', label: 'Basket', icon: <IconBasket />, children: [
    f('ws-measures', 'Measures'), f('ws-imaging', 'Imaging'), f('ws-consults', 'Consults'),
    f('ws-procedures', 'Procedures'), f('ws-documents', 'Documents'),
    f('ws-admissions', 'Facility Admissions'), f('ws-progress', 'Progress Note'),
    f('ws-orders', 'Orders'),
    /* 303492 v2.31.41: "Workspace > Basket > Unmatched Items" (place INFERRED;
       screens/UnmatchedResultViews.tsx) */
    f('ws-unmatched', 'Unmatched Items'),
  ]},
  { id: 'ws-tasklist', label: 'Task List', icon: <IconTaskCheck />, children: [
    f('ws-task-inbox', 'Inbox'), f('ws-task-sent', 'Sent Tasks'),
  ]},
  { id: 'ws-board', label: 'Message Board', icon: <IconEnvelope />, children: [
    f('ws-msg-inbox', 'Inbox'), f('ws-msg-sent', 'Sent Messages'),
  ]},
  { id: 'ws-settings', label: 'My Settings', icon: <IconFolder />, children: [
    f('ws-set-workspace', 'Workspace'), f('ws-set-meds', 'Favourite Medications'),
  ]},
  /* 3799734 "select Other from the folder options available and open My
     Private Notes"; the order after My Settings is the Security Profile's
     Window / Tree Access list (3799750 `ed3a6269…png`).
     screens/PrivateNotesViews.tsx */
  { id: 'ws-other', label: 'Other', icon: <IconFolder />, children: [
    f('ws-private-notes', 'My Private Notes'),
  ]},
]

/**
 * Transcribed from `image(55).png` and `Screenshot_2026-03-16_142613.png` on
 * the MOIS help site — the current cloud build (v02.31.23 / v02.31.41), which
 * is the only one with all five folders. Older on-prem captures have just MSP
 * Claims and Invoices; `image(455).png` (v02.24.34) calls PBF Management
 * `PCPC Management`.
 *
 * `Unack` and `Enrollment CR` are the product's own abbreviations, kept.
 * Invoices is a folder with no children, and MSP Claims is a folder no
 * capture shows a view for.
 */
export const billingTree: PBTreeNode[] = [
  { id: 'bl-msp', label: 'MSP Claims', icon: <IconFolder />, children: [
    f('bl-unsent', 'Unsent Claims'), f('bl-sent', 'Sent Claims'),
  ]},
  { id: 'bl-invoices', label: 'Invoices', icon: <IconFolder /> },
  { id: 'bl-pbf', label: 'PBF Management', icon: <IconFolder />, children: [
    f('bl-pbf-enrol', 'Patient Enrollment'), f('bl-pbf-elig', 'Eligibility Request'),
    f('bl-pbf-cr', 'Enrollment CR'), f('bl-pbf-unsent', 'Unsent Enrollment Claims'),
    f('bl-pbf-unack', 'Unack Enrollment Claims'), f('bl-pbf-failed', 'Failed Enrollment Claims'),
    f('bl-pbf-review', 'MSP CR Review'), f('bl-pbf-audit', 'MSP Registry Audit'),
    f('bl-pbf-history', 'Enrollment Claim History'), f('bl-pbf-pcpc', 'PCPC Complexity Index'),
    /* PBF Configuration: 2257761 `58b8f835…` / `fc17dba2…` place it last.
       The v02.31 clinic-user captures do not show it — it is set up by BHSS
       ("This is to be enabled and set up by BHSS") — but the lessons for
       2257761 need it (A2 stream) */
    f('bl-pbf-config', 'PBF Configuration'),
  ]},
  { id: 'bl-lfp', label: 'LFP Management', icon: <IconFolder />, children: [
    f('bl-lfp-setup', 'LFP Setup'), f('bl-lfp-reg', 'Provider Registration'),
    f('bl-lfp-time', 'Provider Time Summary'),
  ]},
  { id: 'bl-pas', label: 'PAS Management', icon: <IconFolder />, children: [
    f('bl-pas-changes', 'Patient Changes'), f('bl-pas-panel', 'Panel Review'),
  ]},
]

/**
 * The Administration tree, transcribed from the annotated master capture in
 * article 303377 (the seven sections with the manual's own one-line
 * descriptions) and brought forward to the current build — `v02.30.11
 * b230504` — from 302650, 2069798, 2873865 and 303121.
 *
 * The earlier transcription here was taken from `encounter_limit.PNG` and
 * `encounters.png`, two Configuration-focused crops that never showed the top
 * of the tree. It was missing `User Management`, `Address Book` and
 * `Codeset Management` entirely, and had hoisted four of Clinic Management's
 * fourteen children to the top level as if they were sections.
 *
 * Ordering inside Clinic Management is neither alphabetical nor stable across
 * builds: `Service Groups/Pathways` sits between `Resource List` and
 * `Facility List`, and `Folder Registration` between `Facility List` and
 * `Service Centers`. Both are as captured.
 *
 * `Web Forms Admin` appears in Designer Section on b220906, is missing on
 * b230504, and is back — between Task Set Templates and Quick Entry — on the
 * current build: user capture 2026-09-25 #48, #50, #51 (v02.31.23), which
 * outrank the older captures. It is licence-gated rather than removed; it
 * opens the frame's labelled placeholder, since no capture shows its window.
 * The same captures confirm the Clinic Management children and their order
 * (#54), Address Book ▸ Contact List (#50, #54), User Management ▸ Security
 * Profiles / User Accounts / User Groups (#54), and Prompt / Selection List
 * Mgt's five children (#50).
 *
 * One node stays deliberately absent: `myhealthkey (BETA)` survives only as
 * a partially-scrolled fragment (`Settings`, `Provid…`) with no capture
 * showing its full child list.
 */
export const adminTree: PBTreeNode[] = [
  { id: 'ad-user-mgt', label: 'User Management', icon: <IconFolder />, children: [
    f('ad-security-profiles', 'Security Profiles'), f('ad-users', 'User Accounts'),
    f('ad-user-groups', 'User Groups'),
  ]},
  { id: 'ad-clinic-mgt', label: 'Clinic Management', icon: <IconFolder />, children: [
    f('ad-provider-list', 'Provider List'), f('ad-org-role-list', 'Org Role List'),
    f('ad-org-list', 'Organization List'), f('ad-resource-list', 'Resource List'),
    f('ad-service-groups', 'Service Groups/Pathways'), f('ad-facility-list', 'Facility List'),
    f('ad-folder-registration', 'Folder Registration'), f('ad-service-centers', 'Service Centers'),
    f('ad-locations', 'Service Location'), f('ad-computer', 'Computer Registration'),
    f('ad-reminders', 'Global Reminders'), f('ad-meds', 'Clinic Favourite Meds'),
    f('ad-immunization', 'Immunization Inventory'), f('ad-efax', 'eFax Accounts'),
  ]},
  { id: 'ad-address-book', label: 'Address Book', icon: <IconFolder />, children: [
    f('ad-contact-list', 'Contact List'),
  ]},
  { id: 'ad-prompts', label: 'Prompt / Selection List Mgt', icon: <IconFolder />, children: [
    f('ad-prompt-lists', 'Prompt Lists'), f('ad-selection-lists', 'Selection Lists'),
    f('ad-auto-update', 'Auto-Update Utilities'), f('ad-text-labels', 'Text / Labels'),
    f('ad-snippet', 'Snippet'),
  ]},
  { id: 'ad-designer', label: 'Designer Section', icon: <IconFolder />, children: [
    f('ad-concept', 'Concept Mapping'), f('ad-encounter-form', 'Encounter Form'),
    f('ad-flowsheet', 'Flowsheet'), f('ad-panel-setup', 'Panel Setup'),
    f('ad-measure-inputs', 'Measurement Inputs'), f('ad-letters', 'Letter Templates'),
    f('ad-paper-forms', 'Paper (PDF) Forms'), f('ad-careplan-templates', 'Care Plan Templates'),
    f('ad-task-sets', 'Task Set Templates'), f('ad-web-forms-admin', 'Web Forms Admin'),
    f('ad-quick-entry', 'Quick Entry'),
  ]},
  { id: 'ad-external', label: 'External Service Providers', icon: <IconFolder />, children: [
    f('ad-clinics', 'Clinics'), f('ad-providers', 'Providers'),
    f('ad-organizations', 'Organizations'), f('ad-static-recipients', 'Static Recipients'),
  ]},
  { id: 'ad-config', label: 'Configuration', icon: <IconFolder />, children: [
    f('ad-settings', 'System Settings'), f('ad-chart-summaries', 'Chart Summaries'),
    f('ad-field-audit', 'Field Audit Setup'), f('ad-password', 'Password Policy'),
    f('ad-printer-configs', 'Printer Configurations'), f('ad-printer-profiles', 'Printer Profiles'),
    /* 3768908 `5e0a163c…` (current build): under Printer Profiles */
    f('ad-user-agreements', 'User Agreements'),
  ]},
  { id: 'ad-codesets', label: 'Codeset Management', icon: <IconFolder />, children: [
    f('ad-code-sources', 'Sources'), f('ad-code-systems', 'Systems'),
    f('ad-codes', 'Codes'), f('ad-reference-sets', 'Reference Sets'),
    f('ad-value-sets', 'Value Sets'), f('ad-code-mapping', 'Mapping'),
    f('ad-lookup-settings', 'Lookup Settings'),
  ]},
  /* 2280708 "myhealthkey": "a new folder in the Administration module" with
     Settings, Providers, Locations, Patients, Registration Activity and
     Communication History, in the article's order (its captures are the
     folders' windows, not the tree, so the ORDER and the root's place at
     the foot of the tree are INFERRED; the root's caption is the article's
     "Administration - myhealthkey (BETA)"). screens/MyHealthKeyAdminViews.tsx */
  { id: 'ad-mhk', label: 'myhealthkey (BETA)', icon: <IconFolder />, children: [
    f('ad-mhk-settings', 'Settings'), f('ad-mhk-providers', 'Providers'),
    f('ad-mhk-locations', 'Locations'), f('ad-mhk-patients', 'Patients'),
    f('ad-mhk-registration', 'Registration Activity'), f('ad-mhk-communication', 'Communication History'),
  ]},
  /* 3799750 `2f2f9da1…png`: Chart Access Control after myhealthkey, with
     Management, Break Glass Audit and Private Notes. Only Private Notes is
     built here (screens/PrivateNotesViews.tsx); the other two are not part
     of the private-notes articles and are left out rather than drawn empty. */
  { id: 'ad-access-control', label: 'Chart Access Control', icon: <IconFolder />, children: [
    f('ad-private-notes', 'Private Notes'),
  ]},
]

/**
 * Transcribed from `data_exchange_contents1.png`, the annotated tree in the
 * manual's "Data Exchange Contents" article, and corroborated by
 * `data_infobar1.png`. The module is where results are entered or exchanged
 * before they land in a chart and in the ordering physician's basket.
 */
export const exchangeTree: PBTreeNode[] = [
  { id: 'dx-manual', label: 'Manual Entry', icon: <IconFolder />, children: [
    f('dx-measures', 'Measures'), f('dx-imaging', 'Imaging'), f('dx-consults', 'Consults'),
    f('dx-procedures', 'Procedures'), f('dx-documents', 'Documents'),
    f('dx-admissions', 'Facility Admissions'), f('dx-orders', 'Orders'),
  ]},
  /* 3797121 `b3f1d93d…`, `76fd6b13…` (current build): Document Center between
     Manual Entry and Attachment Utilities (screens/DocumentCenterViews.tsx) */
  { id: 'dx-doc-center', label: 'Document Center', icon: <IconFolder />, children: [
    f('dx-inbound-docs', 'Inbound Documents'), f('dx-outbound-docs', 'Outbound Documents'),
  ]},
  { id: 'dx-attach', label: 'Attachment Utilities', icon: <IconFolder />, children: [
    f('dx-scan', 'Scan Files'), f('dx-attach-files', 'Attach Files'),
  ]},
  { id: 'dx-msp', label: 'MSP', icon: <IconFolder />, children: [
    f('dx-prepare-bills', 'Prepare Bills'), f('dx-teleplan', 'Launch Teleplan'),
    f('dx-remittance', 'Reconcile Remittance'),
  ]},
  { id: 'dx-interfaces', label: 'Electronic Interfaces', icon: <IconFolder />, children: [
    f('dx-sendreceive', 'Send/Receive Data'), f('dx-lab-results', 'Lab Results'),
    f('dx-inbound-msg', 'Inbound Messages'), f('dx-outbound-msg', 'Outbound Messages'),
    f('dx-distribution', 'Inbox Distribution'), f('dx-setup', 'Setup / Registration'),
    f('dx-matching', 'Matching History'), f('dx-audit', 'Interface Data Audit'),
    /* 303492 v2.31.41: "Data Exchange > Electronic Interfaces > User Alias ID
       Review" (a folder permission); no capture of the tree, so its place at
       the foot of the section is INFERRED (screens/UnmatchedResultViews.tsx) */
    f('dx-alias-review', 'User Alias ID Review'),
  ]},
  { id: 'dx-notifications', label: 'Automated Notifications', icon: <IconFolder />, children: [
    f('dx-call-lists', 'Call Lists'), f('dx-notif-setup', 'Setup / Registration'),
  ]},
  { id: 'dx-scorecard', label: 'Scorecard Export', icon: <IconFolder />, children: [
    f('dx-amcare', 'AMCARE'),
  ]},
  { id: 'dx-chart-exchange', label: 'Chart Exchange', icon: <IconFolder />, children: [
    f('dx-export-charts', 'Export Chart(s)'), f('dx-export-logs', 'Export Logs'),
    f('dx-import-charts', 'Import Chart(s)'), f('dx-import-logs', 'Import Logs'),
  ]},
]

/**
 * Reports keeps nothing in the navigator but one node: the catalogue of
 * sixteen report folders is the work area itself. Transcribed from
 * `DynamicForms1.png` — see `data/reportCatalogue.ts`.
 */
export const reportsTree: PBTreeNode[] = [
  { id: 'rp-list', label: 'Report List', icon: <IconReport /> },
]

/* the module bar's icons are MOIS's own (pb/tree.css .pb-modicon) */
const modIcon = (id: string) => <span className={`pb-modicon pb-modicon--${id}`} />

export const modules = [
  { id: 'chart', label: 'Patient Chart', icon: modIcon('chart') },
  { id: 'workspace', label: 'Workspace', icon: modIcon('workspace') },
  { id: 'scheduler', label: 'Scheduler', icon: modIcon('scheduler') },
  { id: 'billing', label: 'Billing', icon: modIcon('billing') },
  { id: 'admin', label: 'Administration', icon: modIcon('admin') },
  { id: 'exchange', label: 'Data Exchange', icon: modIcon('exchange') },
  { id: 'reports', label: 'Reports', icon: modIcon('reports') },
]

export type PBTheme = '' | 'pb-theme--flat' | 'pb-theme--classic'

export const THEMES: { id: PBTheme; label: string }[] = [
  { id: '', label: 'MOIS Hybrid (Win10 frame, Win32 controls)' },
  { id: 'pb-theme--flat', label: 'Windows 10 Flat' },
  { id: 'pb-theme--classic', label: 'Classic 95 / 98' },
]

/**
 * How the client area's text is rasterised — an axis of its own, orthogonal to
 * the three appearances. See `pb/text.css`.
 */
export type PBTextMode = '' | 'pb-text--pixel'

export const TEXT_MODES: { id: PBTextMode; label: string }[] = [
  { id: '', label: 'Tahoma 11 (smooth)' },
  { id: 'pb-text--pixel', label: 'Bitmap MS Sans Serif (default)' },
]

/**
 * How the whole window is put on a high-DPI screen — a third axis. MOIS is a
 * 96-dpi PowerBuilder program: on a Windows display set to 200% it is drawn at
 * 1x and Windows stretches the picture to twice the size, smoothing it, which
 * is the soft look of every 2026-09-29 TRAINING capture. `pb-scale--200`
 * reproduces that stretch (pb/scale.css); `''` draws the window sharp, the
 * way MOIS looks at 100%. See docs/rendering-fidelity.md.
 */
export type PBScaleMode = '' | 'pb-scale--200'

export const SCALE_MODES: { id: PBScaleMode; label: string }[] = [
  { id: 'pb-scale--200', label: 'Windows 200%, as captured (default)' },
  { id: '', label: 'Windows 100% (sharp)' },
]

type MdiLike = {
  instances: { key: string; title: string }[]
  focus: (key: string) => void
  closeAll: () => void
}

/* ---------------------------------------------------------------------------
   The menu bar.

   PROVENANCE: every item, accelerator and separator below is transcribed from
   the seven menu captures in `reference/menus/` (Record … Maintenance);
   there is no capture of Help, which follows art. 304393 instead, and
   Utilities ▸ Chart Merging… follows arts. 301557 / 301558 (see there). Two
   things are the emulator's rather than MOIS's, because the kit needs them
   and MOIS has no equivalent: the open MDI sheets listed at the foot of
   Views, and the Appearance switch at the foot of Maintenance.
   ------------------------------------------------------------------------ */
export const makeMainMenu = (
  setTheme: (t: PBTheme) => void,
  setTextMode: (t: PBTextMode) => void,
  onLogin: () => void,
  mdi?: MdiLike,
  /** opens the component gallery; omitted when embedded, where the host owns the URL */
  onKit?: () => void,
  /** navigation the frame owns, so a menu item lands on the same screen a click would */
  go?: MenuGo,
  /** where the frame is: the module and folder whose menus replace the chart's */
  place?: { module: string; node: string; trainingFixture?: string },
) => {
  const printItem = (label: string) => ({ label, onSelect: () => go?.print?.(label) })
  const view = (label: string, node: string, key?: string) => ({ label, key, onSelect: () => go?.node?.(node) })
  const bar = [
    { label: 'Record', menu: [
      /* New / Delete / Save act on the window in front — the same as its
         command-row button (art. 304393's Record table) */
      { label: 'New', key: 'Ctrl+N', onSelect: () => go?.command?.('new-record') },
      { label: 'Delete', key: 'Shift+F2', onSelect: () => go?.command?.('delete-record') },
      { label: 'Find', key: 'F9', onSelect: () => go?.lookup?.() },
      { label: 'Next', key: 'F8', onSelect: () => go?.stepChart?.(1) },
      { label: 'Previous', key: 'F7', onSelect: () => go?.stepChart?.(-1) },
      /* Superfind opens the Find Patient window for the folder in front
         (303787 `95d0bdaa…png`: between Previous and Find First, with their
         Shift+F9 / Shift+F8 / Shift+F7 accelerators) */
      { label: 'Superfind', key: 'Shift+F9', onSelect: () => go?.open?.('find-patient') },
      { label: 'Superfind Next', key: 'Shift+F8' },
      { label: 'Superfind Previous', key: 'Shift+F7' },
      { label: 'Find First' },
      { label: 'Find Last' },
      { label: 'Save', key: 'F2', onSelect: () => go?.command?.('save') },
      { label: 'Prompt', key: 'F4', onSelect: () => go?.prompt?.() },
      /* 303227 `3404d09b…png` (current build): New Historical, last, which
         starts a historical (HX) row on Prescriptions — the way a CPP written
         on a triplicate pad is entered (screens/ControlledRxWindows.tsx) */
      { label: 'New Historical', disabled: place?.trainingFixture==='cih-rx-ltm263-policy-pca'||place?.node !== 'rx'&&!(place?.node==='ltm'&&place.trainingFixture?.startsWith('cih-rx-ltm263-')), onSelect: () => go?.open?.('rx-new-historical') },
    ]},
    { label: 'Modules', menu: [
      { label: 'Patient Chart', onSelect: () => go?.module?.('chart') },
      { label: 'Workspace', onSelect: () => go?.module?.('workspace') },
      { label: 'Schedule', onSelect: () => go?.module?.('scheduler') },
      { label: 'Billing', onSelect: () => go?.module?.('billing') },
      { label: 'Administration', onSelect: () => go?.module?.('admin') },
      { label: 'Data Exchange', onSelect: () => go?.module?.('exchange') },
      { label: 'Reports', onSelect: () => go?.module?.('reports') },
    ]},
    { label: 'Views', menu: [
      view('Patient Summary', 'summary', 'Alt+H'),
      view('Demographics', 'demographic', 'Alt+1'),
      view('Determinants Of Health', 'determinants'),
      view('Encounters', 'encounters', 'Alt+2'),
      view('Measurements', 'measures', 'Alt+3'),
      view('Imaging Reports', 'imaging', 'Alt+4'),
      view('Consults', 'consults', 'Alt+5'),
      view('Procedures', 'procedures', 'Alt+6'),
      view('Interventions', 'interventions'),
      view('Family History', 'famhx', 'Alt+7'),
      { label: 'Allergy/Intolerances', menu: [
        view('Reaction Risks', 'reaction'),
        view('Events', 'events'),
      ]},
      view('Long Term Meds', 'ltm', 'Alt+C'),
      view('Medication Administration', 'mar'),
      view('Prescriptions', 'rx', 'Alt+S'),
      view('Prescriptions Hx', 'printhx'),
      view('Social History', 'socialhx', 'Alt+O'),
      view('Documents', 'documents', 'Alt+K'),
      { label: 'Health Issues', menu: [
        view('Conditions', 'conditions'),
        view('Risks for Conditions', 'risks'),
        view('Needs for Care', 'needs'),
      ]},
      { label: 'Care Plan', menu: [
        view('Preferences', 'prefs'),
        view('Goals', 'goals'),
        view('Planned Actions', 'actions'),
        view('Barriers to Care', 'barriers'),
        view('Patient Resources', 'resources'),
        view('Summary Settings', 'summarysettings'),
      ]},
      { label: 'Forms', menu: [
        view('Paper Forms', 'paper'),
        view('Dynamic Forms', 'dynamic'),
        view('Encounter Forms', 'encforms'),
      ]},
      view('Orders', 'orders', 'Alt+F'),
      view('Facility Admissions', 'admissions'),
      view('Notification', 'notifications'),
      view('Alerts', 'alerts'),
      view('myhealthkey', 'mhk'),
      { sep: true },
      { label: 'Daybook', key: 'Alt+8', onSelect: () => go?.node?.('p-daybook') },
      /* Billing's folders from anywhere (303601 "ALT + 9 … ALT + 0") */
      { label: 'Unsent to MSP', key: 'Alt+9', onSelect: () => go?.node?.('bl-unsent') },
      { label: 'Sent to MSP', key: 'Alt+0', onSelect: () => go?.node?.('bl-sent') },
      /* emulator extra: the MDI sheets this frame has open */
      { sep: true },
      ...(mdi?.instances.length
        ? mdi.instances.map((i, n) => ({ label: `${n + 1}  ${i.title}`, onSelect: () => mdi.focus(i.key) }))
        : [{ label: '(no windows open)', disabled: true }]),
      { label: 'Close All Views', disabled: !mdi?.instances.length, onSelect: () => mdi?.closeAll() },
    ]},
    { label: 'Action', menu: [
      { label: 'Account Summary', key: 'Alt+F1', onSelect: () => go?.open?.('account-summary') },
      { label: 'Invoice Window', key: 'Alt+I', onSelect: () => go?.node?.('bl-invoices') },
      { label: 'Create Referral Note', key: 'Ctrl+R', onSelect: () => go?.letter?.('referral') },
      { label: 'Create Consult Note', key: 'Ctrl+Shift+R', onSelect: () => go?.letter?.('consult') },
      { label: 'Create Information Request', onSelect: () => go?.letter?.('information-request') },
      { label: 'Distribute Encounter Summary', key: 'Ctrl+Shift+E' },
      { label: 'Print Label', key: 'Ctrl+L', onSelect: () => go?.open?.('print-label') },
      { sep: true },
      { label: 'Change Desktop Provider', key: 'Alt+D', onSelect: () => go?.open?.('desktop-provider') },
      { label: 'Create an Appointment' },
      { sep: true },
      /* the Workspace's Create New Task / Create New Message windows, raised
         from the open chart (303596, 303597) */
      { label: 'Create Task', key: 'Ctrl+K', onSelect: () => go?.open?.('chart-create-task') },
      { label: 'Create Message', key: 'Ctrl+M', onSelect: () => go?.open?.('chart-create-message') },
      { sep: true },
      { label: 'Workflow Summary' },
    ]},
    { label: 'Utilities', menu: [
      { label: 'Lock MOIS / Switch User', key: 'Ctrl+Alt+L', onSelect: onLogin },
      { label: 'Paste Patient Text', onSelect: () => go?.open?.('patient-text') },
      /* Chart Merging… is on the menu of a user granted the Merge Chart
         special function (art. 301557 `365e0b39…png`, art. 301558
         `35a602d8…png`); the v02.31 capture in reference/menus/ was taken by a
         user without it. The stage's user has it. */
      { label: 'Chart Merging...', menu: [
        { label: 'Merge Chart', onSelect: () => go?.open?.('merge-chart') },
        { label: 'Unmerge Chart', onSelect: () => go?.open?.('unmerge-chart') },
        { label: 'View Merge Log', onSelect: () => go?.open?.('merge-log') },
      ]},
      { sep: true },
      /* both open their windows (303225, 303789; screens/encounterAreaWindows) */
      { label: 'Health Maintenance Review', key: 'Ctrl+H', onSelect: () => go?.open?.('health-maintenance-review') },
      { label: 'Flow Sheet Review', onSelect: () => go?.open?.('flow-sheet-review') },
      { label: 'MSP Eligibility Check', onSelect: () => go?.open?.('msp-eligibility') },
      /* only while System Settings ▸ APP SETTING - CARECONNECT ▸ Enabled is Y
         (3318194 `30bf032e…`, `197c5a32…`; screens/CareConnectWindow.tsx) */
      ...(isYes(systemSettingValue(CARECONNECT_ENABLED_ROW))
        ? [{ label: 'Launch CareConnect', onSelect: () => go?.open?.('launch-careconnect') }]
        : []),
      /* 303377: opens the Master Provider List; the pick is copied
         (screens/AdminUtilityWindows.tsx) */
      { label: 'Provider Address to Clipboard', onSelect: () => go?.open?.('provider-address-clipboard') },
      { label: 'Patient Address to Clipboard (lookup)', onSelect: () => go?.lookup?.() },
      { sep: true },
      { label: 'Change Teleplan Password', onSelect: () => go?.open?.('change-teleplan-password') },
      { label: 'Patient Address to Clipboard (current)', onSelect: () => go?.open?.('patient-address-clipboard') },
      { label: 'Chart Navigator - Load from File', onSelect: () => go?.open?.('select-file') },
    ]},
    { label: 'Print', menu: [
      /* Every item asks the frame to print it. `go.print` looks the label up in
         `printReports` and opens whatever that row describes — a Selection
         Parameter window, or the preview directly when the report has no
         fields — and does nothing when there is no row yet, which is how an
         unimplemented report behaves in the stage.

         These used to be bare labels with `onSelect` on only two of them, so
         clicking any other one just closed the menu. Autoplay never noticed:
         `host.mois.print` calls `printReportByMenu` itself, so the lesson
         passed while the same step in practice mode sat there forever waiting
         for a preview no click could open. Wire the label, not the exception. */
      ...([
        'Day Sheet - Desktop Provider',
        'Day Sheet - All Providers',
        'Current Daybook as Slate',
      ].map(printItem)),
      { sep: true },
      { label: 'Form' },
      ...([
        'Problem List for Patient',
        'Cumulative Lab Data for Patient',
        'Lab Code for Patient',
        /* 680492 lists "Lab Profile for Patient" here; the user's v02.31
           capture (reference/menus/print.png) does not have it, and the
           current build wins. Its report still opens by name through
           `host.mois.print {menu: 'Lab Profile for Patient'}` (C3). */
        'Radiology Reports for Patient',
        'Consultations for Patient',
        'Facility Admission for Patient',
        'Procedure List for Patient',
        'Medications for Patient',
        'Prescriptions for Patient',
        'Interventions for Patient',
        'MAR History',
        'Family History (Hx) for Patient',
        'Social History for Patient',
        'Cumulative Progress Notes for Patient',
        'Reminder List for Patient',
        'Clinical History Segment',
        'Clinical History Tabular',
        'Clinical Summary',
        'Access List',
      ].map(printItem)),
      { label: 'Print Select Text', key: 'Ctrl+Shift+N' },
      ...(place?.node==='rx'&&place.trainingFixture?.startsWith('cih-rx-ltm263-')?[{label:'Prescription Label',onSelect:()=>go?.open?.('cih-rx-ltm263-label')}]:[]),
    ]},
    { label: 'Maintenance', menu: [
      { label: 'User Settings' },
      /* 3768908, 3076723: the workstation's printers and Printer Profile
         (screens/ComputerSettingsWindow.tsx) */
      { label: 'Computer Settings', onSelect: () => go?.open?.('computer-settings') },
      { label: 'Default Value Setting', onSelect: () => go?.open?.('default-value') },
      /* 303427 `e2d11224…png`: keeps the MAR's view and filters as the
         folder's default (screens/MarView.tsx) */
      { label: 'Save Window Options as My Defaults', disabled: place?.node !== 'mar', onSelect: () => go?.open?.('mar-save-window-options') },
      /* emulator extra: the three looks the kit can be dialled to, and the
         two ways its text can be rasterised */
      { sep: true },
      ...THEMES.map((t) => ({ label: `Appearance: ${t.label}`, onSelect: () => setTheme(t.id) })),
      { sep: true },
      ...TEXT_MODES.map((t) => ({ label: `Text: ${t.label}`, onSelect: () => setTextMode(t.id) })),
      ...(go?.scale ? [{ sep: true }, ...SCALE_MODES.map((m) => ({ label: `Display: ${m.label}`, onSelect: () => go.scale?.(m.id) }))] : []),
      /* emulator extra (standalone viewer only), moved off Help, which is
         MOIS's own list */
      ...(onKit ? [{ sep: true }, { label: 'UI Kit gallery…', onSelect: onKit }] : []),
    ]},
    /* Help: art. 304393's Help table, in its order ("The Help options remain
       consistent regardless of the folder opened"); the 300924 accelerator
       sheet (`b468b902…png`) corroborates it. The manual has no picture of
       the dropped menu, so where its separators fall is not known and none
       are drawn. Only About opens a window here; the rest reach websites,
       e-mail and remote-support tools outside MOIS. */
    { label: 'Help', menu: [
      { label: 'User Manual' },
      { label: 'Release Notes' },
      { label: 'Bright Health Website' },
      { label: 'Pathways' },
      { label: 'Speech Recognition' },
      { label: 'Pharmanet (via Medinet)' },
      { label: 'Up To Date' },
      { label: 'CPSBC Library' },
      { label: 'Request support (e-mail)' },
      { label: 'Launch Remote Support' },
      { label: 'End User License Agreement' },
      { label: 'MOIS Product Key' },
      { label: 'Toggle Diagnostics' },
      { label: 'Terminate Sessions' },
      { label: 'About', onSelect: () => go?.open?.('about') },
    ]},
  ]
  if (!place || !go) return bar
  const replaced = menusFor({
    module: place.module, node: place.node, trainingFixture: place.trainingFixture, go,
    base: Object.fromEntries(bar.map((entry) => [entry.label, entry.menu])) as Partial<Record<MenuName, PBMenuItem[]>>,
  })
  return bar.map((entry) => {
    const menu = replaced[entry.label as MenuName]
    return menu ? { ...entry, menu } : entry
  })
}

/* --- the lists behind the Patient Summary drop-downs ---------------------- */

/** tdt_chart.insurance_by — who the patient is insured by. */
export const insuranceCarriers = [
  '', 'BC', 'IN', 'PP', 'WC', 'AB', 'MB', 'NB', 'NF', 'NS', 'NT', 'NU', 'ON', 'PE', 'SK', 'YT',
]

/** tdt_chart.gender, with the codes MOIS keeps beside M/F. */
export const genders = ['', 'M', 'F', 'X', 'U']

/** Chart status: active, inactive, deceased, moved, look-up only, merged. */
export const chartStatuses = ['', 'A', 'I', 'D', 'M', 'LU', 'MG']

/* The same three lists as DataWindow rows: MOIS drops a *grid* with column
   headers, not an OS menu, so the drop-downs on Patient Summary are DDDWs. */
/* Transcribed from the dropped list in the training environment: the four
   payers MOIS keeps at the top, then the other provinces alphabetically.
   The captions are `Code` and `Description`, not the column names.       */
export const insuranceCarrierRows = [
  { code: 'BC', insurer: 'British Columbia' },
  { code: 'IN', insurer: 'Insurance' },
  { code: 'PP', insurer: 'Patient Pay' },
  { code: 'WC', insurer: 'Workers Compensation' },
  { code: 'AB', insurer: 'Alberta' },
  { code: 'MB', insurer: 'Manitoba' },
  { code: 'NB', insurer: 'New Brunswick' },
  { code: 'NF', insurer: 'Newfoundland / Labrador' },
  { code: 'NS', insurer: 'Nova Scotia' },
  { code: 'NT', insurer: 'Northwest Territories' },
  { code: 'NU', insurer: 'Nunavut' },
  { code: 'ON', insurer: 'Ontario' },
  { code: 'PE', insurer: 'Prince Edward Island' },
  { code: 'SK', insurer: 'Saskatchewan' },
  { code: 'YT', insurer: 'Yukon' },
]

export const chartStatusRows = [
  { code: 'A', status: 'Active' },
  { code: 'I', status: 'Inactive' },
  { code: 'D', status: 'Deceased' },
  { code: 'M', status: 'Moved away' },
  { code: 'LU', status: 'Look-up only' },
  { code: 'MG', status: 'Merged' },
]

export const genderRows = [
  { code: 'M', gender: 'Male' },
  { code: 'F', gender: 'Female' },
  { code: 'X', gender: 'Another gender' },
  { code: 'U', gender: 'Unknown' },
]

/* --- Advanced Gender Designations ----------------------------------------
   The three designations behind the `.*.` beside Gender. Each row of that
   dialog drops its own list, and the three lists are *not* the same: only
   Preferred carries NON-BINARY and only Genotypic carries the karyotypes.
   The field shows the description; the code is what the chart stores.

   PROVENANCE: `reference/advanced-gender-administrative-list.png`,
   `…-preferred-list.png` and `…-genotypic-list.png`. The captions are
   `Gender` and `Description`, and the descriptions are upper case the way
   MOIS holds them.                                                        */
export type GenderDesignationRow = { gender: string; description: string }

export const administrativeGenderRows: GenderDesignationRow[] = [
  { gender: 'F', description: 'FEMALE' },
  { gender: 'M', description: 'MALE' },
]

export const preferredGenderRows: GenderDesignationRow[] = [
  ...administrativeGenderRows,
  { gender: 'N', description: 'NON-BINARY' },
]

export const genotypicGenderRows: GenderDesignationRow[] = [
  ...administrativeGenderRows,
  { gender: 'XO', description: 'TURNER SYNDROME' },
  { gender: 'XXY', description: 'KLINEFELTER SYNDROME' },
  { gender: 'XYY', description: 'XYY SYNDROME' },
]

/** 59px of code, then 112 of description — the dropped list halved. The two
    columns do not fill the list; `_pad` carries the rest, the way the summary
    grid does, so each caption stays centred over its own column. */
export const genderDesignationColumns = [
  { key: 'gender', header: 'Gender', width: 59 },
  { key: 'description', header: 'Description', width: 112 },
  { key: '_pad', header: '' },
]

/** Each list is its own DataWindow and sizes its own columns: the genotypic
    one is painted 161 wide, which is what KLINEFELTER SYNDROME needs. */
export const genotypicGenderColumns = [
  { key: 'gender', header: 'Gender', width: 59 },
  { key: 'description', header: 'Description', width: 161 },
  { key: '_pad', header: '' },
]

/** The description a code shows in the field, blank when nothing is set. */
export function genderDescription(rows: GenderDesignationRow[], code: string): string {
  return rows.find((r) => r.gender === code)?.description ?? ''
}

export const serviceProviderRows = [
  { provider: 'TECHNICAL SUPPORT', type: '' },
  { provider: 'ESIEVOADJE, EVONEME', type: 'MD' },
  { provider: 'GHATAVI, KAYHAN', type: 'MD' },
  { provider: 'GRUBB, HELENA', type: 'LPN' },
  { provider: 'DHALIWAL, RUPINDER', type: 'RN' },
  { provider: 'SMITH, DALENE', type: 'MD' },
  { provider: 'ROSS, ADRIENNE', type: 'NHVC' },
  { provider: 'FAKERRY, FAKER', type: 'MD' },
]

/** Desktop providers, as the Service Provider drop-down lists them. */
export const serviceProviders = [
  '',
  'TECHNICAL SUPPORT',
  'ESIEVOADJE, EVONEME',
  'GHATAVI, KAYHAN',
  'GRUBB, HELENA (LPN)',
  'DHALIWAL, RUPINDER (RN)',
  'SMITH, DALENE',
  'ROSS, ADRIENNE (NHVC)',
  'FAKERRY, FAKER',
]

/**
 * The status bar. `Go To Chart…` and `Create Appointment…` are live links.
 *
 * Cell widths are the boundaries measured in `reference/patient-summary-3598.png`
 * — 115.5, 415.5, 524, 632, 779, 877 from the window's left edge, halved from
 * the 2x capture — so the links cell is the one that grows and everything
 * after it lands where MOIS paints it.
 */
export const makeStatusCells = (
  onGoToChart?: () => void,
  onCreateAppointment?: () => void,
  /** the Workspace's outstanding tasks and messages: each cell shows its
      count and turns pink while it is above zero (art. 3268648; 303599
      image `74b97af2`, "Task Item: 2 / Msg Item: 1") */
  items?: { tasks: number; messages: number },
) => [
  { text: 'Ready.', width: 116 },
  {
    links: [
      { label: 'Go To Chart…', onSelect: onGoToChart },
      { label: 'Create Appointment…', onSelect: onCreateAppointment },
    ],
    grow: true,
  },
  {
    label: 'Task Item: ', value: items?.tasks ? String(items.tasks) : '-', width: 108,
    fill: items?.tasks ? '#ffc0c8' : undefined, slug: 'task-item',
  },
  {
    label: 'Msg Item: ', value: items?.messages ? String(items.messages) : '-', width: 108,
    fill: items?.messages ? '#ffc0c8' : undefined, slug: 'msg-item',
  },
  { label: 'User: ', value: 'JALA2', width: 147 },
  /* the environment's site and build (data/environment) */
  { label: 'Site ID: ', value: currentEnvironment().siteId, width: 98 },
  { text: `v${currentEnvironment().build} ${currentEnvironment().stamp}`, width: 123 },
]

/* --- Order ----------------------------------------------------------------
   PROVENANCE: transcribed from `reference/order-report.png`,
   `order-distribution.png`, `order-links.png`, `order-office-notes.png` and
   `order-history.png` — chart 3424's order list in the training environment.

   Those five captures are the same window with a different row current, and
   the tab captions count *that* row's children: MOIS re-retrieves
   Distribution / Links / Office Notes / History whenever the current order
   changes. The detail therefore hangs off the order, not off the window.  */

export type OrderRecipient = {
  method: string
  type: string
  name: string
  location: string
  status: string
}

/** One distribution event: the document that went out, and who received it. */
export type OrderDistribution = {
  sentAt: string
  document: string
  by: string
  recipients: OrderRecipient[]
}

export type OrderLink = { section: string; date: string; desc: string }
export type OrderNote = { date: string; author: string; note: string }
export type OrderHistoryEntry = { when: string; by: string; field: string; to: string; reason: string }

/** The Report tab — the order's own fields, plus the window's footer line. */
export type OrderDetail = {
  attending?: string
  orderedBy?: string
  responsibleOrg?: string
  referredTo?: string
  copiesTo?: string
  transcribed?: [string, string, string]
  facility?: string
  facilityRef?: string
  facilityLoc?: string
  payor?: string
  /** Appointment Booking */
  responsibility?: 'Office' | 'Patient' | ''
  bookedDate?: string
  bookedTime?: string
  notified?: boolean
  referralNote?: string
  /** Order Management */
  assignedTo?: string
  referralSource?: string
  priority?: string
  status?: string
  finishedOn?: string
  /** Finished's second box: "the date and time of its completion" (303526) */
  finishedTime?: string
  /** the footer under the tab page */
  source?: string
  sentDate?: string
  signature?: string
  created?: string
  encounter?: string
  /** what the export keeps behind the boxes, drawn nowhere (charts/orders.ts) */
  record?: OrderRecordModel
}

/** An order's ids and flags no captured control prints (charts/orders.ts). */
export type OrderRecordModel = {
  /** Order Assigned to's coded identity (str_assignedto_id / _system / _source) */
  assignedTo: { name: string; id: string; system: string; source: string }
  /** the provider-directory names of the order's id columns */
  attendingId: string; orderById: string; responsibleOrgId: string
  responsibleOrgCode: string
  /** tdt_order.str_print_* — which chart sections the requisition prints */
  prints: { allergy: boolean; familyHx: boolean; healthIssue: boolean; longTermMeds: boolean }
  author: { id: string; system: string; source: string }
  recipientSource: string
}

export type OrderRow = {
  date: string
  type: string
  by: string
  to: string
  for: string
  /** tdt_order status code: IP in process, CT complete, CM, RO, SP, WL */
  st: string
  links: string
  /** the paper-clip column */
  attach: string
  detail?: OrderDetail
  distribution?: OrderDistribution[]
  linkRows?: OrderLink[]
  notes?: OrderNote[]
  history?: OrderHistoryEntry[]
}

export const orderRows: OrderRow[] = [
  {
    date: '2026.07.27', type: 'CONSULTATION', by: 'BEARDWOOD, WALTER', to: '', for: '',
    st: 'IP', links: '-', attach: '-',
    detail: {
      orderedBy: 'BEARDWOOD, WALTER',
      priority: 'ROUTINE',
      status: 'IN PROCESS',
      source: 'SYSTEM',
      sentDate: '2026.07.27',
      signature: 'UNSIGNED',
      created: '2026.07.27  13:40  BEARDWOOD, WALTER',
      encounter: '10064858',
    },
  },
  { date: '2026.05.22', type: 'CONSULTATION', by: 'FAIRCHILD, NESRIN L', to: 'PCIPT 1 PRG', for: 'DIETARY REGIME ASSESSMENT', st: 'CT', links: '-', attach: '-' },
  { date: '2026.04.16', type: 'CONSULTATION', by: 'WEBB, SHIRLEY', to: '', for: 'HOME SUPPORT LONG TERM', st: 'IP', links: '-', attach: '-' },
  { date: '2026.04.16', type: 'CONSULTATION', by: 'WEBB, SHIRLEY', to: '', for: '', st: 'IP', links: '-', attach: '-' },
  { date: '2026.03.31', type: 'CONSULTATION', by: 'DUCHARME, AMARILYS', to: 'PRESTON, ANTHONY JO…', for: 'ACUTE ADMISSION FOR PSYCHIATRIC…', st: 'RO', links: '-', attach: '-' },
  { date: '2026.03.31', type: 'CONSULTATION', by: 'DUCHARME, AMARILYS', to: '', for: '', st: 'IP', links: '-', attach: '-' },
  { date: '2025.08.26', type: 'CONSULTATION', by: 'GRAHAM, CHELSEA', to: 'HS 1 DGS', for: 'HOME SUPPORT SHORT TERM', st: 'CM', links: '-', attach: '2' },
  { date: '2025.08.18', type: '', by: 'GRAHAM, CHELSEA', to: '', for: '', st: 'IP', links: '-', attach: '-' },
  { date: '2025.08.15', type: 'CONSULTATION', by: 'SHEWCHUK, LEAH', to: '', for: '', st: 'IP', links: '-', attach: '-' },
  { date: '2025.08.11', type: 'LAB', by: 'PATRICK, TAMMY', to: '', for: '', st: 'IP', links: '-', attach: '1' },
  { date: '2025.07.31', type: 'CONSULTATION', by: 'PCIPT 1 NURSE 6 PRG', to: 'PCIPT 1 FSJ', for: 'ACTIVITIES OF DAILY LIVING ASSESS…', st: 'IP', links: '-', attach: '1' },
  { date: '2025.07.11', type: 'CONSULTATION', by: 'BUFFAY, PHOEBE', to: 'PCIPT 1 LKD', for: 'HOME SUPPORT LONG TERM', st: 'SP', links: '1', attach: '-' },
  {
    date: '2025.07.09', type: 'CONSULTATION', by: 'HOWSER, DOOGIE (NH…', to: 'PCIPT 1 TER', for: 'ANXIETY',
    st: 'IP', links: '1', attach: '-',
    linkRows: [{ section: 'DOCUMENT', date: '2025.07.09', desc: 'ANXIETY' }],
  },
  { date: '2025.07.09', type: 'LAB', by: 'HOWSER, DOOGIE (NH…', to: '', for: 'PLMS STANDARD OUTPATIENT LAB R…', st: 'IP', links: '-', attach: '1' },
  { date: '2025.06.19', type: 'CONSULTATION', by: 'BEARDWOOD, WALTER', to: 'TEST 4', for: 'ACTIVE OR PASSIVE IMMUNIZATION', st: 'IP', links: '1', attach: '1' },
  {
    date: '2025.05.12', type: 'CONSULTATION', by: 'HOWSER, DOOGIE (NH…', to: 'SUS NOW 1 TER',
    for: 'INTAKE/SCREENING/WALK-IN AND/O…', st: 'IP', links: '-', attach: '1',
    distribution: [
      {
        sentAt: '2025.05.27 11:38',
        document: 'REFERRAL NOTE - INTAKE/SCREENING/WALK-IN AND/OR BRIEF IN',
        by: 'DUCHARME, AMARILYS',
        recipients: [
          {
            method: 'INTERNAL', type: 'PRIMARY RECIPIENT', name: 'SUS NOW 1 TER',
            location: 'Distribution to another party inside of your clinic.', status: 'SUCCESS',
          },
        ],
      },
    ],
  },
  { date: '2025.05.08', type: 'CONSULTATION', by: 'RAJANNA, NANDA', to: 'NH_CDX2TESTCLINIC1', for: 'ADVANCE CARE PLANNING', st: 'IP', links: '1', attach: '1' },
  { date: '2025.05.01', type: 'CONSULTATION', by: 'BUDAC, LEAH', to: 'FAIRCHILD, NESRIN L', for: 'ANEMIA - HEMOGLOBINURIA', st: 'IP', links: '1', attach: '1' },
  { date: '2024.10.25', type: 'CONSULTATION', by: 'SINGH, SANDEEP', to: '', for: '', st: 'IP', links: '-', attach: '-' },
  { date: '2024.10.25', type: 'CONSULTATION', by: 'SINGH, SANDEEP', to: '', for: '', st: 'IP', links: '-', attach: '-' },
  { date: '2024.10.25', type: 'CONSULTATION', by: 'SINGH, SANDEEP', to: '', for: '', st: 'IP', links: '-', attach: '-' },
  { date: '2024.10.23', type: 'CONSULTATION', by: 'SELF', to: 'PCIPT 1 PRG', for: 'INTAKE/SCREENING/WALK-IN AND/O…', st: 'WL', links: '-', attach: '-' },
  { date: '2024.10.23', type: 'CONSULTATION', by: 'SINGH, SANDEEP', to: 'PCIPT 1 PRG', for: 'CLINICAL NUTRITION', st: 'IP', links: '-', attach: '1' },
  { date: '2024.10.22', type: 'CONSULTATION', by: 'SELF', to: 'PCIPT 1 PRG', for: 'INTAKE/SCREENING/WALK-IN AND/O…', st: 'IP', links: '-', attach: '-' },
  { date: '2024.10.11', type: 'CONSULTATION', by: 'JEKYLL, HENRY', to: 'PCIPT 1 PRG', for: 'CLINICAL SOCIAL WORKER', st: 'WL', links: '-', attach: '1' },
  { date: '2024.10.11', type: 'CONSULTATION', by: 'ANATOLE, RACHEL', to: 'DASKAREV, ALBENA MAR', for: 'ACUTE ADMISSION FOR PSYCHIATRIC…', st: 'CM', links: '-', attach: '1' },
  { date: '2024.10.11', type: 'CONSULTATION', by: 'ANATOLE, RACHEL', to: 'DASKAREV, ALBENA MAR', for: 'ASSISTED LIVING', st: 'IP', links: '-', attach: '1' },
  { date: '2024.10.07', type: 'CONSULTATION', by: 'HOWSER, DOOGIE (NH…', to: 'OLMSTEAD, TIMOTHY GA', for: 'CLINICAL NUTRITION', st: 'IP', links: '-', attach: '-' },
  { date: '2024.10.04', type: 'CONSULTATION', by: 'JEKYLL, HENRY', to: 'PCIPT 1 PRG', for: 'CLINICAL SOCIAL WORKER', st: 'IP', links: '-', attach: '1' },
  { date: '2024.10.03', type: 'CONSULTATION', by: '(MD) JEKYLL, HENRY', to: 'PCIPT 1 PRG', for: 'CLINICAL SOCIAL WORKER', st: 'IP', links: '-', attach: '1' },
  { date: '2024.10.03', type: 'CONSULTATION', by: '(MD) JEKYLL, HENRY', to: 'PCIPT 2 PRG', for: 'CLINICAL SOCIAL WORKER', st: 'IP', links: '-', attach: '1' },
  { date: '2024.10.03', type: 'CONSULTATION', by: 'SELF', to: 'PCIPT 1 PRG', for: 'INTAKE/SCREENING/WALK-IN AND/O…', st: 'IP', links: '-', attach: '-' },
  {
    date: '2024.10.03', type: 'CONSULTATION', by: 'JEKYLL, HENRY', to: 'PCIPT 1 PRG',
    for: 'CLINICAL SOCIAL WORKER', st: 'CT', links: '-', attach: '1',
    detail: {
      orderedBy: 'JEKYLL, HENRY',
      assignedTo: 'PCIPT 1 PRG',
      priority: 'ROUTINE',
      status: 'COMPLETE',
      source: 'SYSTEM',
      sentDate: '2024.10.03',
      signature: 'UNSIGNED',
      created: '2024.10.03  13:25  SINGH, SANDEEP',
      encounter: '10064102',
    },
    distribution: [
      {
        sentAt: '2024.10.03 13:31',
        document: 'REFERRAL NOTE - CLINICAL SOCIAL WORKER',
        by: 'SINGH, SANDEEP',
        recipients: [
          { method: 'INTERNAL', type: 'PRIMARY RECIPIENT', name: 'PCIPT 1 PRG', location: 'Distribution to another party inside of your clinic.', status: 'SUCCESS' },
          { method: 'INTERNAL', type: 'COPY RECIPIENT', name: 'PCIPT 2 PRG', location: 'Distribution to another party inside of your clinic.', status: 'SUCCESS' },
        ],
      },
    ],
    notes: [{ date: '2024.10.03', author: 'SINGH, SANDEEP', note: 'CONTACT THE CLIENT' }],
    history: [
      { when: '2024.10.03 13:30', by: 'SINGH, SANDEEP', field: 'Status', to: 'CT', reason: '' },
      { when: '2024.10.03 13:25', by: 'SINGH, SANDEEP', field: 'Assigned To', to: 'PCIPT 1 PRG', reason: '' },
    ],
  },
  { date: '2024.10.03', type: 'CONSULTATION', by: 'JEKYLL, HENRY', to: 'PCIPT 2 PRG', for: 'CLINICAL SOCIAL WORKER', st: 'IP', links: '-', attach: '1' },
  { date: '2024.10.01', type: 'LAB', by: 'HOWSER, DOOGIE (NH…', to: '', for: 'NH STANDARD OUT PATIENT LABOR…', st: 'IP', links: '-', attach: '1' },
  { date: '2024.09.23', type: 'CONSULTATION', by: 'HOWSER, DOOGIE (NH…', to: 'PCIPT 1 LKD', for: 'HOME CARE NURSING', st: 'CM', links: '-', attach: '1' },
]

/** The drop-downs on the Order report page. */
export const orderPriorities = ['', 'ROUTINE', 'URGENT', 'EMERGENT']
export const orderStatuses = ['', 'IN PROCESS', 'COMPLETE', 'CANCELLED', 'ON WAIT LIST', 'SUSPENDED']
export const orderReferralSources = ['', 'SELF', 'PHYSICIAN', 'HOSPITAL', 'COMMUNITY AGENCY']
export const orderPayors = ['', 'MSP', 'WCB', 'ICBC', 'PRIVATE PAY']

/**
 * Whose day book you are looking at. The manual's "How to View a Different
 * Provider's Day Book" says the field takes a typed name or a pick from the
 * drop-down, and that the grid changes with every provider selected.
 */
export const daybookProviders = [
  { provider: 'TECHNICAL SUPPORT', type: 'Desktop', loc: 'DAW HEALTH UNIT' },
  { provider: 'BEARDWOOD, WALTER', type: 'Physician', loc: 'DAW HEALTH UNIT' },
  { provider: 'DUCHARME, AMARILYS', type: 'Physician', loc: 'ACROPOLIS MANOR' },
  { provider: 'FAIRCHILD, NESRIN L', type: 'Nurse Practitioner', loc: 'DAW HEALTH UNIT' },
  { provider: 'HOWSER, DOOGIE', type: 'Physician', loc: 'PRINCE GEORGE' },
  { provider: 'SHEWCHUK, LEAH', type: 'Nurse', loc: 'DAW HEALTH UNIT' },
  /* a resident's own day book (art. 304078 scenario 1: provider "Resident
     A", no practitioner or payee number; the day book's Alias names the
     preceptor the claims bill under) */
  { provider: 'RESIDENT A', type: 'Resident', loc: 'DAW HEALTH UNIT' },
]

export const encounterRows = [
  { id: '10065087', date: '2030.05.03', hr: '08', mn: '15', code: 'X', mode: 'DE', nbr: '30', provider: '<SEE NOTE>', reason: '', loc: '', alert: true },
  { id: '10065086', date: '2030.05.02', hr: '08', mn: '30', code: 'X', mode: 'DE', nbr: '12', provider: '<SEE NOTE>', reason: 'LTTCM MEETING', loc: 'DAW HEALTH UNIT', alert: true },
  { id: '10065085', date: '2030.04.26', hr: '08', mn: '15', code: 'X', mode: 'DE', nbr: '30', provider: '<SEE NOTE>', reason: '', loc: '', alert: true },
  { id: '10065084', date: '2030.04.25', hr: '08', mn: '30', code: 'X', mode: 'DE', nbr: '12', provider: '<SEE NOTE>', reason: 'LTTCM MEETING', loc: 'DAW HEALTH UNIT', alert: true },
  { id: '10065083', date: '2030.04.19', hr: '08', mn: '15', code: 'X', mode: 'DE', nbr: '30', provider: '<SEE NOTE>', reason: '', loc: '', alert: true },
  { id: '10065082', date: '2030.04.18', hr: '08', mn: '30', code: 'X', mode: 'DE', nbr: '12', provider: '<SEE NOTE>', reason: 'LTTCM MEETING', loc: 'DAW HEALTH UNIT', alert: true },
  { id: '10065081', date: '2030.04.12', hr: '08', mn: '15', code: 'X', mode: 'DE', nbr: '30', provider: '<SEE NOTE>', reason: '', loc: '', alert: true },
  { id: '10065080', date: '2030.04.11', hr: '08', mn: '30', code: 'X', mode: 'DE', nbr: '12', provider: '<SEE NOTE>', reason: 'LTTCM MEETING', loc: 'DAW HEALTH UNIT', alert: true },
  { id: '10065079', date: '2030.04.05', hr: '08', mn: '15', code: 'X', mode: 'DE', nbr: '30', provider: '<SEE NOTE>', reason: '', loc: '', alert: true },
]

/* --- Demographics ▸ Demographics ----------------------------------------
   PROVENANCE: transcribed from `reference/demographics-full.png` (chart
   3424). Only the drop-down contents live here: everything the window shows
   about a patient — address, telecom, pharmacy, the coded Selected Items, the
   audit line — belongs to the chart and is carried on the record in
   `patients.ts`, so opening another chart cannot show this one's details. */

export const preferredPhones = ['', 'Home', 'Work', 'Cell', 'Pager']
export const chartFacilities = ['', 'UPCC 1 PRG', 'NHVC-AK', 'PCIPT 1 PRG', 'HS 1 DGS']
export const chartLocations = ['', 'PRINCE GEORGE', 'FORT ST JOHN', 'TERRACE', 'DAWSON CREEK']
export const chartServices = ['', 'PRIMARY CARE', 'HOME SUPPORT', 'MENTAL HEALTH', 'CLINICAL NUTRITION']
export const countries = ['', 'Canada', 'United States']

/* --- Demographics ▸ Incentives ------------------------------------------ */
export const incentiveRows = [
  { start: '2026.08.12', end: '2026.08.13', diag: 'A430', fee: '10 OR 24 HOUR TENSION CURVE - DIURNAL', freq: '12' },
]

export const mspClaimRows: Record<string, string>[] = []

/* --- Notification ▸ Messages -------------------------------------------- */
export const messageRows = [
  {
    flag: '', att: '', sent: '2026.08.11', m: '',
    subject: 'Lab results ready for review — CBC + differential',
    by: 'ESIEVOADJE, EVONEME',
    body: 'CBC and differential returned within normal limits.\r\nNo action required; filed to chart.',
  },
  {
    flag: '!', att: '\u{1F4CE}', sent: '2026.08.10', m: '',
    subject: 'Referral acknowledged — CARDIOLOGY',
    by: 'SMITH, DALENE',
    body: 'Referral received. Patient will be contacted within 10 business days.',
  },
  {
    flag: '', att: '', sent: '2026.08.08', m: '\u2713',
    subject: 'Encounter form returned incomplete',
    by: 'GRUBB, HELENA',
    body: 'Visit reason and service location were left blank on the 2026.08.08 encounter.',
  },
]

/* --- Scheduler ▸ Group Visit List --------------------------------------- */
export const groupVisitRows = [
  { date: '', hr: '00', min: '00', n: '3', provider: 'TECHNICAL SUPPORT', topic: '', desc: '', code: '', loc: '', series: false },
  { date: '', hr: '00', min: '00', n: '3', provider: 'TECHNICAL SUPPORT', topic: '', desc: 'Test', code: '', loc: '', series: false },
  { date: '2025.10.30', hr: '13', min: '00', n: '12', provider: 'MURPHY, JOAN', topic: '', desc: 'MULTIPLE PREGNANCY', code: 'G', loc: 'CLOUD CITY', series: true },
  { date: '2025.10.23', hr: '13', min: '00', n: '12', provider: 'MURPHY, JOAN', topic: '', desc: 'MULTIPLE PREGNANCY', code: 'G', loc: 'CLOUD CITY', series: true },
  { date: '2025.10.16', hr: '13', min: '00', n: '6', provider: 'PCIPT 1 NURSE 1 TER', topic: '428', desc: 'CONGESTIVE HEART FAILURE', code: 'G', loc: 'CLOUD CITY', series: false },
  { date: '2025.10.16', hr: '13', min: '00', n: '12', provider: 'MURPHY, JOAN', topic: '', desc: 'MULTIPLE PREGNANCY', code: 'G', loc: 'CLOUD CITY', series: true },
  { date: '2025.10.08', hr: '13', min: '00', n: '6', provider: 'PCIPT 1 NURSE 1 TER', topic: '428', desc: 'CONGESTIVE HEART FAILURE', code: 'G', loc: 'CLOUD CITY', series: false },
  { date: '2025.10.08', hr: '13', min: '00', n: '6', provider: 'PCIPT 1 NURSE 2 PRG', topic: '428', desc: 'CONGESTIVE HEART FAILURE', code: 'G', loc: 'CLOUD CITY', series: false },
  { date: '2025.10.08', hr: '13', min: '00', n: '6', provider: 'PCIPT 1 NURSE 1 TER', topic: '428', desc: 'CONGESTIVE HEART FAILURE', code: 'G', loc: 'CLOUD CITY', series: false },
  { date: '2025.09.25', hr: '15', min: '00', n: '3', provider: 'PCIPT 1 NURSE 3 PRG', topic: '', desc: 'TEST FOR CLONING APTS', code: 'G', loc: 'FRASER LAKE', series: false },
  { date: '2025.09.25', hr: '15', min: '00', n: '3', provider: 'PCIPT 1 NURSE 2 PRG', topic: '', desc: 'TEST FOR CLONING APTS', code: 'G', loc: 'FRASER LAKE', series: false },
  { date: '2025.09.20', hr: '15', min: '00', n: '3', provider: 'PCIPT 1 NURSE 4 PRG', topic: '', desc: 'TEST FOR CLONING APTS', code: 'G', loc: 'FRASER LAKE', series: false },
]

/* --- Encounter ▸ Measurements ------------------------------------------- */
export const measurementRows = [
  { code: '90754', name: 'OXYTETRACYCLINE SPEC-MCNT', value: '', flag: '-', units: 'mg/kg; ppm' },
]


/* --- Care Plan family ----------------------------------------------------
   One PowerBuilder window, six bindings. `descHeader`/`descLabel` and the
   Linked tabs are all that actually change between them.                  */
/* Goals outgrew this family — it has its own grid and five tabs — so it now
   lives in GoalsView. The rest still share one window. */
export type CarePlanKey =
  | 'needs' | 'actions' | 'barriers' | 'risks' | 'conditions'

export type CarePlanConfig = {
  title: string
  descLabel: string
  hasRisk: boolean
  riskLow: string
  riskHigh: string
  tabs: string[]
  linkedBand: string
  columns: CarePlanColumn[]
  rows: Record<string, string>[]
}

export type CarePlanColumn = {
  key: string
  header: React.ReactNode
  width?: number
  align?: 'left' | 'center' | 'right'
  dots?: boolean
  /** render the cell as a checkbox rather than text */
  check?: boolean
}

export const carePlanScreens: Record<CarePlanKey, CarePlanConfig> = {
  needs: {
    title: 'Need for Care', descLabel: 'Need Desc.:',
    hasRisk: true, riskLow: 'Low Risk', riskHigh: 'High Risk',
    tabs: ['Detail', 'Linked Goals'], linkedBand: 'Linked Goals - Read Only',
    columns: [
      { key: 'start', header: 'Start', width: 72, align: 'center' },
      { key: 'end', header: 'End', width: 72, align: 'center' },
      { key: 'desc', header: 'Need Description' },
      { key: 'participants', header: 'Participant(s)', width: 196 },
      { key: 's', header: 'S', width: 24, align: 'center', check: true },
      { key: 'clip', header: '\u{1F4CE}', width: 22, align: 'center' },
    ],
    rows: [{ start: '', end: '', desc: '', participants: '', clip: '-' }],
  },
  actions: {
    title: 'Planned Actions', descLabel: 'Action:',
    hasRisk: false, riskLow: '', riskHigh: '',
    tabs: ['Detail', 'Linked Goals'], linkedBand: 'Linked Goals',
    columns: [
      { key: 'start', header: <>Planned<br />Start</>, width: 66, align: 'center' },
      { key: 'end', header: <>Planned<br />End</>, width: 66, align: 'center' },
      { key: 'desc', header: 'Action' },
      { key: 'participants', header: 'Participant(s)', width: 150 },
      { key: 'completed', header: <>Action<br />Completed</>, width: 66, align: 'center', check: true },
      { key: 'compdate', header: <>Completed<br />Date</>, width: 76, align: 'center' },
      { key: 's', header: 'S', width: 24, align: 'center', check: true },
      { key: 'clip', header: '\u{1F4CE}', width: 22, align: 'center' },
    ],
    rows: [{ start: '', end: '', desc: '', participants: '', compdate: '', clip: '-' }],
  },
  risks: {
    title: 'Risk for Condition', descLabel: 'Risk:',
    hasRisk: false, riskLow: '', riskHigh: '',
    tabs: ['Detail', 'Linked Goals'], linkedBand: 'Linked Goals - Read Only',
    columns: [
      { key: 'start', header: 'Start', width: 76, align: 'center' },
      { key: 'end', header: 'End', width: 76, align: 'center' },
      { key: 'desc', header: 'Risk Code/Description' },
      { key: 'd', header: '', dots: true },
      { key: 'rank', header: 'Rank', width: 48, align: 'center' },
      { key: 'source', header: 'Source', width: 104, align: 'center' },
      { key: 's', header: 'S', width: 24, align: 'center', check: true },
      { key: 'neg', header: 'Neg.', width: 34, align: 'center', check: true },
      { key: 'm', header: 'M', width: 22, align: 'center' },
      { key: 'clip', header: '\u{1F4CE}', width: 22, align: 'center' },
    ],
    rows: [
      { start: '', end: '', desc: 'VASOVAGAL SYNCOPE*', rank: '', source: 'PROVIDER', m: '', clip: '-' },
      { start: '2025.02.26', end: '', desc: 'EYE TESTS*', rank: '', source: 'PATIENT', m: '', clip: '-' },
    ],
  },
  conditions: {
    title: 'Conditions', descLabel: 'Condition:',
    hasRisk: false, riskLow: '', riskHigh: '',
    tabs: ['Detail', 'Linked Goals'], linkedBand: 'Linked Goals - Read Only',
    columns: [
      { key: 'start', header: 'Start', width: 76, align: 'center' },
      { key: 'end', header: 'End', width: 76, align: 'center' },
      { key: 'desc', header: 'Condition' },
      { key: 'd', header: '', dots: true },
      { key: 'certainty', header: 'Certainty', width: 96, align: 'center' },
      { key: 's', header: 'S', width: 24, align: 'center', check: true },
      { key: 'm', header: 'M', width: 22, align: 'center' },
      { key: 'clip', header: '\u{1F4CE}', width: 22, align: 'center' },
    ],
    rows: [{ start: '2026.08.12', end: '', desc: 'ACROPHOBIA', certainty: 'Confirmed', m: '', clip: '-' }],
  },
  /* The tree node reads "Barriers to Care"; the view header is singular,
     "Barrier to Care" — confirmed in two builds (art. 303512). The grid is
     three columns and three flags, with no Participant(s) and no risk
     slider: its Detail tab holds a single Note field. */
  barriers: {
    title: 'Barrier to Care', descLabel: 'Note:',
    hasRisk: false, riskLow: '', riskHigh: '',
    tabs: ['Detail'], linkedBand: 'Linked Goals - Read Only',
    columns: [
      { key: 'start', header: 'Start', width: 70, align: 'center' },
      { key: 'end', header: 'End', width: 70, align: 'center' },
      { key: 'desc', header: 'Barrier to Care' },
      { key: 's', header: 'S', width: 33, align: 'center', check: true },
      { key: 'm', header: 'M', width: 29, align: 'center' },
      { key: 'clip', header: '\u{1F4CE}', width: 17, align: 'center' },
    ],
    rows: [{ start: '', end: '', desc: '', m: '', clip: '-' }],
  },
}

export const linkedGoalRows = [
  {
    group: 'GOALS', start: '2026.08.12', end: '', desc: 'DEV AUDIT GOAL',
    phase: 'INITIATION', s: '', by: 'JALIL, AHMAD', when: '2026.08.12  12:26',
  },
]


/* --- Notification: each tab is its own DataWindow ------------------------ */
export type NotificationTab = {
  list: string
  columns: { key: string; header: string; width?: number; align?: 'left' | 'center' | 'right' }[]
  filters: 'wide' | 'recall' | 'task' | 'one' | 'none'
  /** Responses stacks a second read-only grid instead of a detail pane */
  split?: boolean
  lower?: { list: string; columns: NotificationTab['columns'] }
  lowerTabs?: string[]
  rows: Record<string, string>[]
}

export const notificationTabs: Record<string, NotificationTab> = {
  Reminders: {
    list: 'Reminder List', filters: 'one',
    columns: [
      { key: 'flag', header: '', width: 16, align: 'center' },
      { key: 'reminder', header: 'Reminder' },
      { key: 'start', header: 'Start Date', width: 100, align: 'center' },
      { key: 'stop', header: 'Stop', width: 74, align: 'center' },
      { key: 'm', header: 'M', width: 24, align: 'center' },
    ],
    rows: [],
  },
  Recalls: {
    list: 'Recall List', filters: 'recall',
    columns: [
      { key: 'flag', header: '', width: 16, align: 'center' },
      { key: 'code', header: 'Code', width: 110, align: 'center' },
      { key: 'note', header: 'Note' },
      { key: 'due', header: 'Due', width: 100, align: 'center' },
      { key: 'stop', header: 'Stop', width: 74, align: 'center' },
      { key: 'm', header: 'M', width: 24, align: 'center' },
    ],
    rows: [],
  },
  Tasks: {
    list: 'Task List', filters: 'task', lowerTabs: ['Detail', 'Follow Up Notes (0)'],
    columns: [
      { key: 'flag', header: '', width: 16, align: 'center' },
      { key: 'att', header: '', width: 16, align: 'center' },
      { key: 'due', header: 'Due', width: 86, align: 'center' },
      { key: 'task', header: 'Task' },
      { key: 'ack', header: 'Ack.', width: 46, align: 'center' },
      { key: 'complete', header: 'Complete', width: 62, align: 'center' },
      { key: 'created', header: 'Created', width: 70, align: 'center' },
      { key: 'by', header: 'Created By', width: 94 },
      { key: 'm', header: 'M', width: 24, align: 'center' },
    ],
    rows: [],
  },
  Messages: {
    list: 'Message List', filters: 'wide', lowerTabs: ['Detail', 'Attachments'],
    columns: [
      { key: 'flag', header: '', width: 16, align: 'center' },
      { key: 'att', header: '', width: 16, align: 'center' },
      { key: 'sent', header: 'Sent', width: 96, align: 'center' },
      { key: 'subject', header: 'Subject' },
      { key: 'by', header: 'Sent By', width: 148 },
      { key: 'm', header: 'M', width: 24, align: 'center' },
    ],
    rows: messageRows,
  },
  /* the Responses tab is two stacked read-only grids, with no filter row
     and no lower tab set */
  'Responses - READ ONLY': {
    list: '[READ-ONLY] Response Summary', filters: 'none', split: true,
    columns: [
      { key: 'called', header: 'Called', width: 120, align: 'center' },
      { key: 'contact', header: 'Contact', width: 130, align: 'center' },
      { key: 'desc', header: 'Description' },
      { key: 'status', header: 'Status', width: 190, align: 'center' },
      { key: 'response', header: 'Response', width: 142, align: 'center' },
    ],
    lower: {
      list: '[READ-ONLY] Call Statistics',
      columns: [
        { key: 'last', header: 'Last Called', width: 120, align: 'center' },
        { key: 'contact', header: 'Contact', width: 130, align: 'center' },
        { key: 'data', header: 'Contact Data' },
        { key: 'status', header: 'Status', width: 190, align: 'center' },
        { key: 'total', header: 'Total Calls', width: 110, align: 'center' },
      ],
    },
    rows: [],
  },
}

/* --- Goals ▸ list ------------------------------------------------------- */
export const goalRows = [
  {
    start: '2026.08.12', end: '', goal: 'DEV AUDIT GOAL', phase: 'INITIATION',
    quant: true, commit: '', importance: '', s: false,
  },
  {
    start: '2026.08.12', end: '2026.08.13', goal: 'DEV GOAL', phase: 'TERMINATION',
    quant: false, commit: '', importance: '', s: false,
  },
]

/* --- Demographics ▸ Settings -------------------------------------------- */
export const clinicContactRows = [
  { reason: 'SCHEDULER', order: '1', method: 'VOICE', source: 'PREFERRED', contact: '' },
  { reason: 'SCHEDULER', order: '2', method: 'VOICE', source: 'CELL', contact: '' },
  { reason: 'SCHEDULER', order: '3', method: 'VOICE', source: 'HOME', contact: '' },
]

export const patientContactRows = [
  { reason: 'OTHER', order: '1', method: 'EMAIL', source: 'PREFERRED', contact: 'leminor@gmail.com' },
]

/* --- Demographics ▸ Benefits -------------------------------------------- */
export const benefitRows = [
  { group: 'MSP', benefit: 'BASIC COVERAGE', demo: 'X', careplan: 'X' },
]

/* --- Imaging Reports ----------------------------------------------------- */
export const imagingRows: Record<string, string>[] = []

/* --- Goals ▸ Linked tabs -------------------------------------------------
   Unlike the read-only "Linked X" tabs on the care-plan window, these carry
   their own command row and a different column set each.                  */
export const goalLinkedTabs = {
  'Linked Health Issue(s)': {
    commands: ['Link Health Issue(s)', 'Unlink Health Issue'],
    group: 'HEALTH CONDITION',
    flags: [{ key: 'sensitive', header: 'Sensitive', width: 62 }],
    rows: [
      { group: 'HEALTH CONDITION', start: '2026.08.12', end: '', desc: 'ACROPHOBIA',
        by: 'JALIL, AHMAD', when: '2026.08.12  11:52' },
    ],
  },
  'Linked Action(s)': {
    commands: ['New Action', 'Delete Action', 'Link Action(s)', 'Unlink Action', 'Edit Action'],
    group: 'PLANNED ACTIONS',
    flags: [
      { key: 'completed', header: 'Completed', width: 66 },
      { key: 'sensitive', header: 'Sensitive', width: 62 },
    ],
    rows: [
      { group: 'PLANNED ACTIONS', start: '', end: '', desc: '',
        by: 'JALIL, AHMAD', when: '2026.08.12  12:28' },
    ],
  },
} as const

/* --- Patient Service Event ----------------------------------------------- */
export const serviceHealthIssueRows = [
  { issue: 'ADJUSTMENT REACTION - OTHER', certainty: 'Confirmed' },
]

export const linkedOrderRows = [
  { date: '2025-12-30', by: 'GRAHAM, CHELSEA', to: 'TECHNICAL SUPPORT', desc: 'test' },
]

/* --- Rx / Long Term Medications ------------------------------------------ */
export const prescriptionRows = [
  { order: '2026.07.06', med: 'CEFTRIAXONE FOR INJECTION USP 250 mg Powder For Solution', dose: '', amount: '', type: '', m: '', clip: '-',
    generic: 'CEFTRIAXONE (CEFTRIAXONE SODIUM) 250 mg [Intramuscular Powder For Solution]' },
  { order: '2026.06.26', med: 'CEFTRIAXONE SODIUM FOR INJECTION BP 500 mg Powder For …', dose: '', amount: '', type: '', m: '', clip: '-', generic: '' },
  { order: '2026.06.26', med: 'NH0041', dose: '', amount: '', type: '', m: '', clip: '-', generic: '' },
  { order: '2026.05.14', med: 'METHADONE HYDROCHLORIDE 1 mg [Oral Solution]', dose: '', amount: '', type: 'CPP', m: '', clip: '-', generic: '' },
  { order: '2026.05.08', med: 'CEFTRIAXONE FOR INJECTION USP 250 mg Powder For Solution', dose: '', amount: '', type: '', m: '', clip: '-', generic: '' },
  { order: '2026.05.07', med: 'SUBOXONE 8 mg Tablet', dose: '', amount: '', type: 'CPP', m: '', clip: '-', generic: '' },
  { order: '2026.04.21', med: 'BICILLIN L-A 1200000 unit Suspension', dose: '1 DOSE Intramuscular WEE…', amount: '', type: '', m: '\u21e9', clip: '-', generic: '' },
  { order: '2026.04.21', med: 'BICILLIN L-A 1200000 unit Suspension', dose: '1 DOSE Intramuscular DAIL…', amount: '1 DAY', type: '', m: '\u21e9', clip: '-', generic: '' },
  { order: '2026.02.23', med: 'HYDROMORPHONE HYDROCHLORIDE 10MG LIQUID', dose: '', amount: '', type: 'CPP', m: '', clip: '-', generic: '' },
  { order: '2026.02.19', med: 'ISONIAZID', dose: '400 MG Oral DAILY', amount: '3 MONTH', type: '', m: '', clip: '-', generic: '' },
]

export const longTermMedRows = [
  { start: '2026.01.10', end: '', med: 'INSULIN GLARGINE 100 UNIT [SUBCUTANEOUS SOLUTION]', dose: '2 mg daily', indic: '', type: '', m: '\u21e9',
    generic: 'INSULIN GLARGINE 100UNIT SOLUTION' },
  { start: '2025.10.31', end: '', med: 'ISONIAZID', dose: '400 MG Oral DAILY', indic: '', type: '', m: '1', generic: '' },
  { start: '2026.01.10', end: '', med: 'ISONIAZID', dose: '400 MG Oral DAILY', indic: '', type: '', m: '-', generic: '' },
  { start: '2026.01.10', end: '', med: 'TESTOSTERONE CYPIONATE 100 mg [Intramuscular Solu…', dose: '20mg (0.2ml) sc qweek', indic: '', type: '', m: '-', generic: '' },
  { start: '', end: '2026.01.10', med: '', dose: '', indic: '', type: '', m: '-', generic: '' },
  { start: '2025.01.15', end: '2026.01.10', med: 'INSULIN GLARGINE 100 unit [Subcutaneous Solution]', dose: '', indic: '', type: '', m: '\u21e9', generic: '' },
  { start: '2025.09.22', end: '2026.01.10', med: 'ISONIAZID', dose: '400 MG Oral DAILY', indic: '', type: '', m: '1', generic: '' },
  { start: '2025.09.22', end: '2025.10.31', med: 'ISONIAZID', dose: '400 MG Oral DAILY', indic: '', type: '', m: '-', generic: '' },
  { start: '2025.03.11', end: '2025.09.22', med: 'ISONIAZID', dose: '200 MG daily', indic: '', type: '', m: '1', generic: '' },
]

/* --- Provider Waiting List ----------------------------------------------- */
export const waitListNames = [
  { name: 'BIRCHVIEW', desc: '' },
  { name: 'GATEWAY', desc: '' },
  { name: 'JUBILEE', desc: '' },
  { name: 'MENTAL HEALTH SERVICES', desc: '' },
  { name: 'NURSING SERVICES', desc: '' },
  { name: 'PARKVIEW', desc: '' },
  { name: 'COVID-19 VACCINATION', desc: 'waitlist for COVID-19 vaccination appointments' },
  { name: 'HIMS - COVID DEMOGRAPHICS', desc: 'Needs demographics corrected or updated' },
  { name: 'HIMS - COVID DECEASED', desc: '' },
  { name: 'HIMS - COVID OTHER', desc: '' },
]

export const waitListRows = [
  { row: '1', last: '', first: '', chart: '', added: '2022.04.01', wt: '1594', bkd: '\u2713', list: '', reason: '', priority: '' },
  { row: '2', last: '', first: '', chart: '', added: '2025.06.19', wt: '419', bkd: '\u2717', list: '', reason: '', priority: '' },
  { row: '3', last: 'AADAMS', first: 'PATCH', chart: '10006', added: '2019.01.14', wt: '2767', bkd: '\u2713', list: '', reason: '', priority: '' },
  { row: '4', last: 'ABADZADESAHRAE', first: 'SINA', chart: '66718', added: '2023.01.31', wt: '1289', bkd: '\u2713', list: '', reason: '', priority: '' },
  { row: '5', last: 'ABBOT', first: 'MIKEL', chart: '15633', added: '2023.01.31', wt: '1289', bkd: '\u2713', list: '', reason: '', priority: '' },
  { row: '6', last: 'ABBOTT', first: 'DANIEL', chart: '33817', added: '2019.10.08', wt: '2500', bkd: '\u2713', list: '', reason: '', priority: '' },
  { row: '7', last: 'BAKER', first: 'JODI', chart: '28550', added: '2021.01.12', wt: '2038', bkd: '\u2713', list: '', reason: '', priority: '' },
  { row: '8', last: 'BLANCHARD', first: 'AARON', chart: '58211', added: '2021.01.12', wt: '2038', bkd: '\u2717', list: '', reason: '', priority: '' },
  { row: '9', last: 'FROSE', first: 'SUSIE', chart: '87168', added: '2021.01.15', wt: '2035', bkd: '\u2717', list: '', reason: '', priority: '' },
  { row: '10', last: 'MOUSE', first: 'MIC"KET', chart: '87167', added: '2023.01.31', wt: '1289', bkd: '\u2717', list: '', reason: '', priority: '' },
  { row: '11', last: 'MOUSE', first: 'MICKEY', chart: '10008', added: '2024.01.26', wt: '929', bkd: '\u2717', list: '', reason: '', priority: '' },
]

/* --- MAR ------------------------------------------------------------------ */
export const marRows = [
  { when: '2025.10.08  10:47', by: 'JORGENSON, ELLA', med: 'BICILLIN L-A 1200000 unit Suspension', dosage: '1 DOSE', route: 'IM', site: 'LEFT GLUTEAL' },
  { when: '2025.09.30  09:12', by: '(RN) ORMOND, SAMANTHA', med: 'INSULIN GLARGINE 100 unit [Subcutaneous Solution]', dosage: '20 units', route: 'SC', site: 'LEFT ARM' },
]

/* the administration-site DDDW list */
export const adminSites = [
  { site: 'LA', desc: 'LEFT ARM (LEFT DELTOID AREA)' },
  { site: 'LAF', desc: 'LEFT ARM - FOREARM' },
  { site: 'LAL', desc: 'LEFT ARM - LOWER (LEFT DELTOID)' },
  { site: 'LAU', desc: 'LEFT ARM - UPPER (LEFT DELTOID)' },
  { site: 'LG', desc: 'LEFT GLUTEAL' },
  { site: 'LL', desc: 'LEFT LEG (LEFT VASTUS LATERALUS)' },
  { site: 'LLL', desc: 'LEFT LEG - LOWER (LEFT VASTUS LATERALUS)' },
  { site: 'LLU', desc: 'LEFT LEG - UPPER (LEFT VASTUS LATERALUS)' },
  { site: 'MO', desc: 'MOUTH' },
  { site: 'NO', desc: 'NOSE' },
  { site: 'RA', desc: 'RIGHT ARM (RIGHT DELTOID AREA)' },
  { site: 'RAF', desc: 'RIGHT ARM - FOREARM' },
  { site: 'RAL', desc: 'RIGHT ARM - LOWER (RIGHT DELTOID)' },
  { site: 'RAU', desc: 'RIGHT ARM - UPPER (RIGHT DELTOID)' },
  { site: 'RG', desc: 'RIGHT GLUTEAL' },
  { site: 'RL', desc: 'RIGHT LEG (RIGHT VASTUS LATERALUS)' },
]

/* --- Determinants of Health ---------------------------------------------- */
export const determinantTabs: Record<string, {
  statusBand: string
  historyBand: string
  detailBand: string
  status: Record<string, string>[]
  columns: { key: string; header: string; width?: number; align?: 'left' | 'center' | 'right'; dots?: boolean }[]
  rows: Record<string, string>[]
  total?: { label: string; value: string }
  fields: { label: string; kind: 'text' | 'lookup'; w?: number; value?: string; pair?: { label: string; w?: number } }[]
}> = {
  Employment: {
    statusBand: 'Employment Status',
    historyBand: 'Employment History',
    detailBand: 'Employer Information',
    status: [
      { collected: '2026-06-01', name: 'EMPLOYMENT STATUS', value: 'EMPLOYED', units: '', flag: '', ranges: '' },
      { collected: '2025-12-17', name: 'TOTAL EMPLOYMENT HRS/WK', value: 'FULL TIME', units: '', flag: '', ranges: '' },
    ],
    columns: [
      { key: 'start', header: 'Start', width: 86, align: 'center' },
      { key: 'end', header: 'End', width: 86, align: 'center' },
      { key: 'occupation', header: 'Occupation' },
      { key: 'd', header: '', dots: true },
      { key: 'hrs', header: 'Hrs/Wk', width: 80, align: 'right' },
      { key: 'company', header: 'Company', width: 180 },
      { key: 'phone', header: 'Phone (M)', width: 130 },
      { key: 'clip', header: '\u{1F4CE}', width: 22, align: 'center' },
    ],
    rows: [
      { start: '2026.06.01', end: '', occupation: 'FOOD PRESERVER', hrs: '25.00', company: 'BC Tomato company', phone: '(250) 567-0000', clip: '-' },
      { start: '2025.05.21', end: '', occupation: 'CEO OF OCEAN FISHING INC', hrs: '80.00', company: 'OCEAN FISHING INC', phone: '(250) -55-5-55', clip: '-' },
      { start: '2024.12.12', end: '', occupation: 'UNEMPLOYED', hrs: '', company: '', phone: '', clip: '-' },
      { start: '2024.01.01', end: '2024.05.06', occupation: 'FISH FRYER', hrs: '', company: 'FISH FRY CO.', phone: '', clip: '-' },
    ],
    total: { label: 'Total Hrs/Wk for all Current Employment Records:', value: '105.00' },
    fields: [
      { label: 'Occupation:', kind: 'lookup', value: 'FOOD PRESERVER' },
      { label: 'Company:', kind: 'text', value: 'BC Tomato company' },
      { label: 'Address:', kind: 'text' },
      { label: '', kind: 'text' },
      { label: 'City:', kind: 'text', w: 140, pair: { label: 'Postal Code:', w: 120 } },
      { label: 'Province:', kind: 'text', w: 140, pair: { label: 'Country:', w: 120 } },
      { label: 'Office - Main:', kind: 'text', w: 140, value: '(250) 567-0000', pair: { label: 'Office - Other:', w: 120 } },
      { label: 'Office Fax:', kind: 'text', w: 140 },
    ],
  },
  Education: {
    statusBand: 'Education Status',
    historyBand: 'Education History',
    detailBand: 'Institution Information',
    status: [
      { collected: '2025-12-17', name: 'HIGHEST LEVEL OF EDUCATION', value: 'POST SECONDARY CERTIFICATE', units: '', flag: '', ranges: '' },
    ],
    columns: [
      { key: 'start', header: 'Start', width: 86, align: 'center' },
      { key: 'stop', header: 'Stop', width: 86, align: 'center' },
      { key: 'institution', header: 'Educational Institution' },
      { key: 'd', header: '', dots: true },
      { key: 'level', header: 'Level of Education', width: 200 },
      { key: 'completed', header: 'Completed', width: 76, align: 'center' },
      { key: 'clip', header: '\u{1F4CE}', width: 22, align: 'center' },
    ],
    rows: [],
    fields: [
      { label: 'Institution:', kind: 'lookup' },
      { label: 'Category:', kind: 'lookup' },
      { label: 'Field of Study:', kind: 'lookup' },
      { label: 'Enrolled As:', kind: 'text', w: 180 },
      { label: 'Completed Date:', kind: 'text', w: 120 },
      { label: 'Comment:', kind: 'text' },
    ],
  },
  Housing: {
    statusBand: 'Housing Status',
    historyBand: 'Housing History',
    detailBand: 'Residence Information',
    status: [],
    columns: [
      { key: 'start', header: 'Start', width: 86, align: 'center' },
      { key: 'stop', header: 'Stop', width: 86, align: 'center' },
      { key: 'type', header: 'Housing Type' },
      { key: 'd', header: '', dots: true },
      { key: 'occupants', header: 'Occupants', width: 90, align: 'right' },
      { key: 'clip', header: '\u{1F4CE}', width: 22, align: 'center' },
    ],
    rows: [],
    fields: [
      { label: 'Housing Type:', kind: 'lookup' },
      { label: 'Tenure:', kind: 'lookup' },
      { label: 'Occupants:', kind: 'text', w: 90 },
      { label: 'Comment:', kind: 'text' },
    ],
  },
  Socioeconomic: {
    statusBand: 'Socioeconomic Status',
    historyBand: 'Socioeconomic History',
    detailBand: 'Income Information',
    status: [],
    columns: [
      { key: 'start', header: 'Start', width: 86, align: 'center' },
      { key: 'stop', header: 'Stop', width: 86, align: 'center' },
      { key: 'measure', header: 'Measure' },
      { key: 'd', header: '', dots: true },
      { key: 'value', header: 'Value', width: 150 },
      { key: 'clip', header: '\u{1F4CE}', width: 22, align: 'center' },
    ],
    rows: [],
    fields: [
      { label: 'Income Source:', kind: 'lookup' },
      { label: 'Band:', kind: 'lookup' },
      { label: 'Comment:', kind: 'text' },
    ],
  },
}
