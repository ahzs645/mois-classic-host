import {currentPreviousAefiMessageMetadata} from '../data/cih-current-aefi-previous-documentary'
import {useScreenReport} from '../host/screen-state'
import {phaseI175MessageReplySource} from '../data/cih-phasei175-message'
import {PHASEI175_MESSAGE_REPLY} from '../data/cih-phasei175-message-contract'
import {programme251Directory} from '../data/cih-programme251-source'
import {root40HandoffDirectory} from '../data/cih-root40-handoff-source'
import {nhvcSopDirectory,isNhvcSopSource} from '../data/cih-nhvc-sop-source'
import {aefiManagerEnabled,AEFI_MANAGER_ROLE,AEFI_MANAGER_COPY} from '../data/cih-aefi-manager-outgoing'
import {aefiAnalystEnabled,AEFI_ANALYST_ROLE} from '../data/cih-aefi-analyst-handoff'
import {TB_RECEIVING_ROLES,tbRecommendationEnabled,cihTbRecommendations} from '../data/cih-tb-recommendation-followups'
import {cihProgrammeDirectory} from '../data/cih-programme-source'
import {cihRcdSource} from '../data/cih-rcd-source'
import { useState } from 'react'
import { MOIS_TODAY } from '../data/patients'
import { argStr } from '../data/text'
import { CURRENT_USER, TASK_PRIORITIES, WORKSPACE_USERS } from '../data/tasks'
import { workspaceStore } from '../data/workspaceStore'
import { PBInput, PBLookup, PBRadio, PBSelect, PBTextArea } from '../pb'
import { registerAreaWindow, type AreaWindowProps } from './areaWindowRegistry'
import { DialogFooter, FormLabel } from './formKit'
import { DialogButton, FormBand, FormRule, WorkspaceDialogFrame } from './WorkspaceDialogFrame'
import { MhkMessageNotes, MhkSendToPatient } from './MyHealthKeyChartView'

/* ============================================================================
   Create New Message.

   PROVENANCE
   · 303767 image `cd5ed806` (v02.21.18) — opened with Create Message on
     Acknowledge - Consults: a "Message Information" band; on the left two
     stacked grids, Send To and Copies To, each ending in a greyed
     `< select user >` row; on the right the four Priority radios in one row
     with Medium chosen, Message (the title), Detail pre-filled from the
     record, and a footer reading Chart / Patient on the left and Linked to /
     Record ID on the right. Its button is Save (F2).
   · 303597 image `2d2878a0` (v02.17.19) — the same window from Notifications
     ▸ Messages ▸ New Record, with nothing linked: Chart is an editable field
     with the ellipsis (F4), Patient under it, and the button reads
     Create (F2). The article text says "Create (F2)" throughout.

   The v02.21.18 capture is the build this emulator's Workspace follows, so
   the button is Save (F2) when the window is opened on a record and
   Create (F2) when it is not — exactly the two captures.

   Saving sends a copy to everyone in Send To and Copies To at once and files
   the message in Sent Messages (art. 303597: "this will immediately send a
   copy to the recipient(s) listed").

   ARGS (all optional): `chart`, `patient`, `linkedTo` (the record type, e.g.
   "Consult"), `recordId` ("Consult - record id: 500090"), `detail`,
   `subject`, `sendTo` (a user to pre-fill — Create Message from Task puts the
   task's creator there, art. 303599).
   ========================================================================= */

const SELECT_USER = '< select user >'

/** One of the two recipient grids: a blue caption, the picked users, and the
    `< select user >` row that picks the next one. */
function RecipientGrid({ caption, users, onChange, id,choices=WORKSPACE_USERS }: {
  caption: string; users: string[]; onChange: (next: string[]) => void; id: string;choices?:string[]
}) {
  const [cur, setCur] = useState(users.length)
  return (
    <div style={{ display: 'flex', flexDirection: 'column', flex: '1 1 0', minHeight: 0, background: '#fff' }} data-tutorial-id={`host.mois.field.${id}`}>
      <div style={{ display: 'flex', height: 19, flex: 'none', background: '#c6dcf5' }}>
        <span style={{ width: 16, flex: 'none', background: '#e6e6e6' }} />
        <span style={{ flex: '1 1 auto', textAlign: 'center', lineHeight: '19px' }}>{caption}</span>
      </div>
      {[...users, null].map((u, i) => (
        <div
          key={i}
          onMouseDown={() => setCur(i)}
          style={{ display: 'flex', height: 20, flex: 'none', alignItems: 'center', background: i === cur ? '#f6b8a0' : undefined }}
        >
          <span style={{ width: 16, flex: 'none', textAlign: 'center', fontSize: 9 }}>{i === cur ? '>' : ''}</span>
          {u !== null ? (
            <span style={{ flex: '1 1 auto', padding: '0 3px' }}>{u}</span>
          ) : (
            /* the placeholder row is the picker: choosing a user adds a row */
            <PBSelect
              className="pb-select--cell"
              style={{ flex: '1 1 auto', color: '#8a8a8a' }}
              value=""
              options={[{ value: '', label: SELECT_USER }, ...choices.filter((w) => !users.includes(w))]}
              data-tutorial-id={`host.mois.field.${id}-select-user`}
              onChange={(e) => { if (e.target.value) { onChange([...users, e.target.value]); setCur(users.length + 1) } }}
            />
          )}
        </div>
      ))}
    </div>
  )
}

export function CreateMessageDialog({ args, close }: AreaWindowProps) {
  const linked = Boolean(argStr(args.recordId) || argStr(args.linkedTo))
  const tbSource=argStr(args.sourceProfile)==='tb-recommendation'&&tbRecommendationEnabled(argStr(args.chart))
  const managerOptions=aefiManagerEnabled(argStr(args.chart))?[AEFI_MANAGER_ROLE,AEFI_MANAGER_COPY]:[]
  const analystOptions=aefiAnalystEnabled(argStr(args.chart))?[AEFI_ANALYST_ROLE]:[]
  const tbOptions=tbSource&&Array.isArray(args.recipientOptions)?args.recipientOptions.filter((name):name is typeof TB_RECEIVING_ROLES[number]=>typeof name==='string'&&TB_RECEIVING_ROLES.some(role=>role===name)):[]
  const tbSender=tbSource&&TB_RECEIVING_ROLES.some(role=>role===args.sourceSender)&&args.sourceSender===cihTbRecommendations.get().actor?String(args.sourceSender):null
  const [sendTo, setSendTo] = useState<string[]>(argStr(args.sendTo) ? [argStr(args.sendTo)] : [])
  const [copies, setCopies] = useState<string[]>(argStr(args.copiesTo) ? argStr(args.copiesTo).split(';').map((c) => c.trim()).filter(Boolean) : [])
  const [priority, setPriority] = useState('M')
  const [subject, setSubject] = useState(argStr(args.subject))
  const [detail, setDetail] = useState(argStr(args.detail))
  const [chart, setChart] = useState(argStr(args.chart))
  /* myhealthkey patient messaging (2280708 `8150b451…`; MyHealthKeyChartView.tsx):
     Send To Patient, and the record's notes (`args.notes`, ';'-separated) */
  const [toPatient, setToPatient] = useState(false)
  const [pickedNotes, setPickedNotes] = useState<string[]>([])
  const notes = argStr(args.notes) ? argStr(args.notes).split(';').map((n) => n.trim()).filter(Boolean) : []

  const sourcePhaseI=phaseI175MessageReplySource(chart,args)
  useScreenReport(sourcePhaseI?{phaseI175ReplySelfRecipientReady:sendTo.length===1&&sendTo[0]===CURRENT_USER.name&&copies.length===0}:{})
  const save = () => {
    const previousMetadata=currentPreviousAefiMessageMetadata(chart,args)
    if(args.sourceProfile==='current-previous-aefi'&&!previousMetadata)return
    if(args.sourceProfile==='phasei175-message'&&!sourcePhaseI)return
    workspaceStore.addMessage({
      p: priority,
      sent: MOIS_TODAY,
      patient: argStr(args.patient),
      subject: subject || '(no subject)',
      sentBy: tbSender?'':CURRENT_USER.login, from: tbSender??CURRENT_USER.name, linkedTo: argStr(args.linkedTo), recordId: argStr(args.recordId),
      sentTo: sendTo.join('; '),
      copiedTo: copies.join('; '),
      detail,
      chart, cihKey:sourcePhaseI?PHASEI175_MESSAGE_REPLY:`message-session-${workspaceStore.get().messages.length+1}`,
      ...(sourcePhaseI?{sourceMessageId:argStr(args.sourceMessageId)}:{}),...previousMetadata,
    })
    close()
  }

  return (
    <WorkspaceDialogFrame id="create-message" title="Create New Message" width={922} height={592} onClose={close}>
      <div style={{ margin: '12px 18px 0', border: '1px solid #a0a0a0', display: 'flex', flexDirection: 'column', flex: '1 1 auto', minHeight: 0 }}>
        <FormBand>Message Information</FormBand>
        <div style={{ display: 'flex', flex: '1 1 auto', minHeight: 0 }}>
          {/* the two recipient grids */}
          <div style={{ width: 234, flex: 'none', display: 'flex', flexDirection: 'column', borderRight: '1px solid #a0a0a0' }}>
            <RecipientGrid caption="Send To" choices={[...new Set([...WORKSPACE_USERS,...programme251Directory(chart),...root40HandoffDirectory(chart),...nhvcSopDirectory(chart).map(r=>r.name),...cihProgrammeDirectory(chart).map(r=>r.name),...tbOptions,...analystOptions,...managerOptions])]} users={sendTo} onChange={setSendTo} id="message-send-to" />
            <div style={{ height: 1, background: '#a0a0a0', flex: 'none' }} />
            <RecipientGrid caption="Copies To" choices={[...new Set([...WORKSPACE_USERS,...programme251Directory(chart),...nhvcSopDirectory(chart).map(r=>r.name),...cihProgrammeDirectory(chart).map(r=>r.name),...tbOptions,...analystOptions,...managerOptions])]} users={copies} onChange={setCopies} id="message-copies-to" />
            <MhkSendToPatient chart={chart} send={toPatient} onChange={setToPatient} />
          </div>

          <div style={{ flex: '1 1 auto', minWidth: 0, display: 'flex', flexDirection: 'column' }}>
            <div className="pb-row" style={{ gap: 8, padding: '14px 10px', flex: 'none' }} data-tutorial-id="host.mois.field.message-priority">
              <FormLabel w={76}>Priority:</FormLabel>
              <span className="pb-row" style={{ gap: 0, flex: '1 1 auto', justifyContent: 'space-between', paddingRight: 30 }}>
                {TASK_PRIORITIES.map((p) => (
                  <PBRadio key={p.code} tutorialId={sourcePhaseI?`host.mois.field.phasei175-message-priority-${p.code.toLowerCase()}`:isNhvcSopSource(chart)?`host.mois.field.nhvc-sop-message-priority-${p.code.toLowerCase()}`:argStr(args.sourceProfile)==='aefi'?`host.mois.field.aefi-message-priority-${p.code.toLowerCase()}`:cihRcdSource.get()[chart]?.role==='coordinator'?`host.mois.field.rcd-message-priority-${p.code.toLowerCase()}`:undefined} name="message-priority" label={p.label} checked={priority === p.code} onChange={() => setPriority(p.code)} />
                ))}
              </span>
            </div>
            <FormRule />
            <div style={{ display: 'grid', gridTemplateColumns: '84px 1fr', gridTemplateRows: 'auto 1fr', rowGap: 6, padding: '10px 10px', flex: '1 1 auto', minHeight: 0 }}>
              <FormLabel w={76}>Message:</FormLabel>
              <PBInput w="100%" value={subject} data-tutorial-id="host.mois.field.message-subject" onChange={(e) => setSubject(e.target.value)} />
              <FormLabel w={76}>Detail:</FormLabel>
              <PBTextArea
                value={detail}
                data-tutorial-id="host.mois.field.message-detail"
                onChange={(e) => setDetail(e.target.value)}
                style={{ height: '100%', minHeight: 150, resize: 'none' }}
              />
            </div>
            <FormRule />
            <div style={{ display: 'grid', gridTemplateColumns: '84px 1fr auto 220px', rowGap: 8, columnGap: 8, padding: '10px 10px 14px', flex: 'none' }}>
              <FormLabel w={76}>Chart:</FormLabel>
              {linked ? <span>{chart}</span> : <PBLookup w={96} value={chart} name="message-chart" onChange={setChart} />}
              {linked ? <span className="pb-form__label">Linked to:</span> : <span />}
              <span>{linked ? argStr(args.linkedTo) : ''}</span>
              <FormLabel w={76}>Patient:</FormLabel>
              <span>{argStr(args.patient)}</span>
              {linked ? <span className="pb-form__label">Record ID:</span> : <span />}
              <span style={{ overflow: 'hidden', whiteSpace: 'nowrap' }}>{linked ? argStr(args.recordId) : ''}</span>
            </div>
          </div>
        </div>
      </div>

      {toPatient && notes.length > 0 && <MhkMessageNotes notes={notes} picked={pickedNotes} onPick={setPickedNotes} />}
      <DialogFooter gap={14} padding="14px 0">
        <DialogButton id="message-save" onClick={save} isDefault>{linked ? 'Save (F2)' : 'Create (F2)'}</DialogButton>
        <DialogButton id="message-cancel" onClick={close}>Cancel</DialogButton>
      </DialogFooter>
    </WorkspaceDialogFrame>
  )
}

registerAreaWindow('create-message', CreateMessageDialog)
