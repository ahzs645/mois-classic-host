import {isCurrentPreviousAefi,currentPreviousAefiOriginalValid,currentPreviousAefiSavedMessage,saveCurrentPreviousAefiClosing} from '../data/cih-current-aefi-previous-documentary'
import {CURRENT_IMM_JOIN_GIVEN as PREVIOUS_GIVEN} from '../data/cih-current-immunization-documentary-joins-contract'
import{isDental280,dental280AgentTerms,dental280ReactionTerms,validDental280Input,rememberDental280Risk,dental280Outcomes}from'../data/cih-dental280-reaction'
import{DENTAL280_SEVERITY}from'../data/cih-dental280-reaction-contract'
import {CihSource770NewRisk} from './CihSource770'
import {SOURCE770_FIXTURE,SOURCE770_LEGACY} from '../data/cih-source770-contract'
import {source770LegacyEnabled,source770LegacyAgentTerms,source770LegacyReactionTerms,fileSource770LegacyRisk} from '../data/cih-source770'
import {isSource770,source770} from '../data/cih-source770'
import {phaseI175AgentTerms,phaseI175ReactionTerms} from '../data/cih-phasei175-reactions'
import {aefiAnalystEnabled,aefiAnalystMayRecord,saveAefiAnalystNote} from '../data/cih-aefi-analyst-handoff'
import {aefiReturnEnabled,aefiReturnOutcomes,viewProvidedAefiRecommendation} from '../data/cih-aefi-recommendation-return'
import {useEffect} from 'react'
import {historicalClinicalEnabled} from '../data/cihHistoricalClinicalContrasts'
import {historicalAefiProfile,HISTORICAL_TEMPORAL_NOTE} from '../data/cih-historical-immunization'
import {currentAefiReturnProvidedRecord} from '../data/cih-current-aefi-return'
import {useAllergySession,saveAefi} from '../data/allergySession'
import { CIH_AGENT_TERMS, CIH_REACTION_TERMS } from '../data/cihClinicalCatalog'
import { useOpenWindow } from './areaWindowRegistry'
import { useFolderReviews } from '../data/folder-reviews'
import { useScreenReport } from '../host/screen-state'
import { useState, type CSSProperties } from 'react'
import type { MoisRecord } from '../data/charts'
import { MOIS_TODAY } from '../data/patients'
import { addReactionRisk, type AgentType } from '../data/allergySession'
import { usePatient } from '../data/patient-context'
import { registerScreenWindows, useScreenWindow, useSessionState } from '../host/screen-windows'
import { PBBand, PBButton, PBCheckbox, PBInput, PBLookup, PBRadio, PBSelect, PBTextArea } from '../pb'
import {
  ADVERSE_WINDOWS, AdverseEventWindows, EventAgentsPane, EventDetailPane, EventReactionsPane, LinkPickerWindow,
  LinkedEventsPane, LinkedRisksPane, RiskReactionsPane, useAllergyIndex,
} from './AdverseEventWindows'
import { AefiWindow } from './AefiWindow'
import { recordKeyOf } from './reportRecordEdits'
import { FooterButton, StageWindow } from './StageWindow'

/* ============================================================================
   Allergy / Intolerances: the New Reaction Risk window, the Adverse Events
   Recommendations tab, and the read-only Text Viewer a locked comment opens.
   ========================================================================= */

export const ALLERGY_WINDOWS = {
  newRisk: 'new-reaction-risk',
  textViewer: 'text-viewer',
} as const

registerScreenWindows(Object.values(ALLERGY_WINDOWS))

/* --- New Reaction Risk -----------------------------------------------------
   303210 `b9130e47…png` (v02.17.19): Reaction Type Allergy / Intolerance;
   Agent Type Drug (Specific) / Food / Drug (Category) / Environmental; Date of
   Onset (today) and Stopped; Agent Code "…" and Description (the salmon
   required field); Reaction 1–3, each a code "…" and a description; Severity
   ▾; Comments; More… · Link Event(s)…; Save (F2) · Cancel.

   Save files the risk into data/allergySession.ts (which also drops a
   `** NO KNOWN **` assertion, 303131). Link Event(s)… opens the Link Event(s)
   pick list over this window (303131: "Opens a new window to allow adverse
   events to be linked" — the list is INFERRED); the ticked events are linked
   when the risk is saved. More… stays inert. */
export const SEVERITIES = ['', 'MILD', 'MODERATE', 'SEVERE', 'SEVERE TO LIFE THREATENING']

export function NewReactionRiskWindow({ onSaved, onClose }: {
  onSaved: () => void
  onClose: () => void
}) {
  const { chart } = usePatient()
  source770.use()
  const ix = useAllergyIndex()
  const [dentalError,setDentalError]=useState(false),[dentalReactionPicked,setDentalReactionPicked]=useState(false)
  const [linking, setLinking] = useState(false)
  const [linkEvents, setLinkEvents] = useState<string[]>([])
  const [onset, setOnset] = useState(MOIS_TODAY)
  const [stopped, setStopped] = useState('')
  const [agentCode, setAgentCode] = useState('')
  const historicalCoded=historicalClinicalEnabled('reaction2020',chart)
  const [agentPicked,setAgentPicked]=useState(false),[historicalRequired,setHistoricalRequired]=useState(false)
  const [comments, setComments] = useState('')
  const [type, setType] = useState<'Allergy' | 'Intolerance'>('Allergy')
  const [agentType, setAgentType] = useState('Drug (Specific)')
  const [agent, setAgent] = useState('')
  const [reactions, setReactions] = useState(['', '', ''])
  const [severity, setSeverity] = useState('')
  const [reactionCodes, setReactionCodes] = useState(['', '', ''])
  const open = useOpenWindow()
  const pickAgent = () => open('cih-clinical-lookup', { title: `Agent — ${agentType}`, terms: dental280AgentTerms(chart,agentType)??source770LegacyAgentTerms(chart,agentType as AgentType)??phaseI175AgentTerms(chart,agentType as AgentType), onPick: (term: { code: string; term: string }) => { setAgentCode(term.code); setAgent(term.term);setAgentPicked(true);setHistoricalRequired(false) } })
  const pickReaction = (index: number) => open('cih-clinical-lookup', { title: 'Reactions', terms: dental280ReactionTerms(chart)??source770LegacyReactionTerms(chart)??phaseI175ReactionTerms(chart), onPick: (term: { code: string; term: string }) => { if(index===0)setDentalReactionPicked(true);setReactionCodes(old => old.map((value, i) => i === index ? term.code : value)); setReactions(old => old.map((value, i) => i === index ? term.term : value)) } })
  useScreenReport(source770LegacyEnabled(chart)&&source770.get().fixture==='cih-source770-penicillin2014'?{source770LegacyPenAllergyDraftReady:type==='Allergy'&&onset===SOURCE770_LEGACY['cih-source770-penicillin2014'].date}:{})
  useScreenReport({cihHistoricalReactionRequired:historicalCoded&&historicalRequired,cihHistoricalReactionPicked:historicalCoded&&agentPicked, cihReactionCoded: !!agentCode && reactionCodes.some(Boolean), cihReactionType: type, cihAgentType: agentType })
  const save = () => {
    if(historicalCoded&&(!agentPicked||!CIH_AGENT_TERMS[agentType as AgentType].some(t=>t.code===agentCode&&t.term===agent))){setHistoricalRequired(true);return}
    const input = {
      reactionType: type, agentType: agentType as AgentType, agentCode, agentTerm: agent,
      reactions: reactions.map((term, i) => ({ code: reactionCodes[i] ?? '', term })).filter(reaction => !!reaction.term),
      severity, firstOccurrence: onset || MOIS_TODAY, stopped, comments, linkEvents,
    };
    if(isDental280(chart)&&(!agentPicked||!dentalReactionPicked||!validDental280Input(input))){setDentalError(true);return}
    if(source770LegacyEnabled(chart)){if(!fileSource770LegacyRisk(chart,input,agentPicked)){setHistoricalRequired(true);return}}else{const actualId=addReactionRisk(chart,input);rememberDental280Risk(chart,actualId)}
    onSaved()
  }
  const radio = (label: string) => (
    <PBRadio name="agent-type" label={label} checked={agentType === label} tutorialId={`host.mois.field.cih-agent-type-${label.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/-$/, '')}`} onChange={() => { setAgentType(label); setAgentCode(''); setAgent('');setAgentPicked(false) }} />
  )
  return (
    <StageWindow id={ALLERGY_WINDOWS.newRisk} title="New Reaction Risk" width={isDental280(chart)?624:620} height={isDental280(chart)?546:undefined} onClose={onClose}
      footer={<>
        <span className="pb-footer__spacer" />
        <FooterButton primary onClick={save} tutorialId="host.mois.command.reaction-risk-save">Save (F2)</FooterButton>
        <FooterButton onClick={onClose} tutorialId="host.mois.command.reaction-risk-cancel">Cancel</FooterButton>
        <span className="pb-footer__spacer" />
      </>}>
      {isDental280(chart)&&dentalError&&<p role='alert'>Select both exact supplied coded terms and retain the source onset, visible severity prefix and unchanged comment before Save.</p>}
      {source770LegacyEnabled(chart)&&historicalRequired&&<p role='alert'>Retain the supplied source date, mother provenance and all selected reaction codes before Save.</p>}
      <div style={{ margin: isDental280(chart)?'10px 12px 0':'8px 10px 0', border: '1px solid var(--pb-border)', padding: '10px 14px', display: 'grid', gridTemplateColumns: isDental280(chart)?'84px 1fr':'92px 1fr', gap: '8px 8px', alignItems: 'center', ...(isDental280(chart)?{height:455,boxSizing:'border-box',flex:'0 0 455px'}:{}) }}>
        <span>Reaction Type:</span>
        <div className="pb-row" style={{ gap: 90 }} data-tutorial-id="host.mois.field.reaction-type">
          <PBRadio name="reaction-type" label="Allergy" tutorialId="host.mois.field.cih-reaction-type-allergy" checked={type === 'Allergy'} onChange={() => setType('Allergy')} />
          <PBRadio name="reaction-type" label="Intolerance" tutorialId="host.mois.field.cih-reaction-type-intolerance" checked={type === 'Intolerance'} onChange={() => setType('Intolerance')} />
        </div>
        <span style={{ alignSelf: 'start' }}>Agent Type:</span>
        <div style={{ display: 'grid', gridTemplateColumns: isDental280(chart)?'140px 1fr':'1fr 1fr', gap: '4px 0' }} data-tutorial-id="host.mois.field.agent-type">
          {radio('Drug (Specific)')}{radio('Food')}{radio('Drug (Category)')}{radio('Environmental')}
        </div>
        <span>Date of Onset:</span>
        <div className="pb-row"><PBInput w={74} align="center" data-tutorial-id="host.mois.field.cih-reaction-onset" value={onset} onChange={(e) => setOnset(e.target.value)} /><span style={{ marginLeft: 20 }}>Stopped:</span><PBInput w={74} data-tutorial-id="host.mois.field.cih-reaction-stopped" value={stopped} onChange={(e) => setStopped(e.target.value)} /></div>
        <span />
        <div className="pb-row" style={{ gap: 0 }}><span style={{ width: 124 }}>Code</span><span>Description</span></div>
        <span>Agent:</span>
        {historicalCoded&&<div>HistoricalMOIS2.24.49: select a coded Agent through the lookup; this source forbids a free-text agent. {historicalRequired&&<span role="alert">Choose the actual coded agent before Save.</span>}</div>}
        <div className="pb-row" style={{ gap: 0 }} data-tutorial-id="host.mois.field.reaction-agent">
          <PBLookup w={124} value={agentCode} onChange={value=>{setAgentCode(value);setAgentPicked(false)}} name="cih-reaction-agent" fieldId="host.mois.field.cih-reaction-agent-code" onDots={pickAgent} />
          <PBInput w="100%" data-tutorial-id="host.mois.field.cih-reaction-agent-description" value={agent} readOnly={historicalCoded} onChange={(e) => {if(!historicalCoded)setAgent(e.target.value)}} style={{ background: isDental280(chart)?'#fff':'var(--pb-dw-flag, #f8c7a8)', flex: '1 1 auto' }} />
        </div>
        {[0, 1, 2].map((i) => (
          <span key={`l${i}`} style={{ display: 'contents' }}>
            <span>Reaction {i + 1}:</span>
            <div className="pb-row" style={{ gap: 0 }} data-tutorial-id={i === 0 ? 'host.mois.field.reactions' : undefined}>
              <PBLookup w={124} value={reactionCodes[i]} onChange={value => {if(i===0)setDentalReactionPicked(false);setReactionCodes(old => old.map((previous, index) => index === i ? value : previous))}} name={`cih-reaction-${i + 1}`} fieldId={`host.mois.field.cih-reaction-${i + 1}-code`} onDots={() => pickReaction(i)} />
              <PBInput w="100%" style={{ flex: '1 1 auto' }} data-tutorial-id={`host.mois.field.cih-reaction-${i + 1}-description`} value={reactions[i]} onChange={(e) => {if(i===0)setDentalReactionPicked(false);setReactions((r) => r.map((x, j) => (j === i ? e.target.value : x)))}} />
            </div>
          </span>
        ))}
        <span>Severity:</span>
        <span data-tutorial-id="host.mois.field.reaction-severity"><PBSelect w={124} data-tutorial-id="host.mois.field.cih-reaction-severity" value={severity} options={isDental280(chart)?['',DENTAL280_SEVERITY]:source770LegacyEnabled(chart)?[...SEVERITIES,'LIFE THREATENING']:SEVERITIES} onChange={(e) => setSeverity(e.target.value)} /></span>
        <span style={{ alignSelf: 'start' }}>Comments:</span>
        <PBTextArea rows={6} w="100%" style={isDental280(chart)?{height:137}:undefined} value={comments} onChange={(e) => setComments(e.target.value)} data-tutorial-id="host.mois.field.reaction-comments" />
        <span />
        <div className="pb-row" style={{ justifyContent: 'flex-end' }}>
          {linkEvents.length > 0 && <span style={{ marginRight: 'auto' }} data-tutorial-id="host.mois.field.reaction-linked-events">{linkEvents.length} event(s) to link</span>}
          <PBButton wide>More...</PBButton>
          <PBButton wide command="reaction-risk-link-events" onClick={() => setLinking(true)}>Link Event(s)...</PBButton>
        </div>
      </div>
      {linking && (
        <LinkPickerWindow id="reaction-risk-link-events" title="Link Event(s)" band="Adverse Events"
          rows={ix.events.map(({ record: _r, ...e }) => e)}
          columns={[{ key: 'onset', header: 'Onset', width: 86 }, { key: 'agents', header: 'Agents' }, { key: 'reactions', header: 'Reactions', width: 200 }]}
          onOk={(ids) => { setLinkEvents(ids); setLinking(false) }} onClose={() => setLinking(false)} />
      )}
    </StageWindow>
  )
}

/* --- Adverse Events ▸ Recommendations --------------------------------------
   303212 `268301a3…png`: "Recommendations for Further Administration" with
   its seven checkboxes, Name, Professional Status (MOH/MHO · MD · RN · Other,
   specify), Comments, Phone / Ext. / Date, View Recommendation History, and —
   once signed — the red "Recommendations are LOCKED." and Unsign
   Recommendations. Signed, the whole tab is read only, and the Comments box
   never takes focus: clicking it opens the Text Viewer.

   Geometry: 2026-09-29 TRAINING capture c16 (unsigned, chart 2429): every
   box 17 tall, the ticks on a 19 pitch in two columns (15 and 287 in), Name
   and Comments from 115 to 793, the radios at 115 / 205 / 295 / 385, Phone
   88 · Ext. 47 · Date 83.5; under the form View Recommendation History (159)
   at the left and Sign Recommendations (157.5) at the right, 22 tall. An
   unsigned event's button reads Sign Recommendations. */
const R_AT = (left: number, top: number, width?: number): CSSProperties => ({ position: 'absolute', left, top, width })
const R_LAB = (left: number, top: number): CSSProperties => ({ ...R_AT(left, top), lineHeight: '17px', whiteSpace: 'nowrap' })

export function RecommendationsPane({ record, onOpenText }: { record?: MoisRecord; onOpenText: () => void }) {
  const patient = usePatient()
  const key = recordKeyOf(patient.chart, 'events', record)
  /* UI drafts only: the archive shows these unsigned controls, but not the
     native filing/sign/history lifecycle or verified recommendation columns. */
  const [ticks, setTicks] = useSessionState<Record<string, boolean>>(`recommendation-ticks:${key}`, {})
  const [professionalStatus, setProfessionalStatus] = useSessionState<string | null>(`recommendation-status:${key}`, null)
  const historical=historicalAefiProfile.use(),aefi=useAllergySession(patient.chart),eventId=record?.id_adverse_event??'',stored=aefi.aefi[eventId];
  const [historicalComment,setHistoricalComment]=useState(stored?.str_comment??'');
  const previousSource=isCurrentPreviousAefi(patient.chart),previousAllowed=previousSource&&currentPreviousAefiOriginalValid(patient.chart,eventId)&&!!currentPreviousAefiSavedMessage(patient.chart)
  const [previousClosing,setPreviousClosing]=useState(stored?.str_comment??'')
  const analyst=aefiAnalystEnabled(patient.chart),historicalReviewer=analyst?aefiAnalystMayRecord(patient.chart,eventId):historical.reviewer;
  useEffect(()=>{if(aefiReturnEnabled()&&eventId)viewProvidedAefiRecommendation(patient.chart,eventId)},[patient.chart,eventId]);
  useScreenReport(aefiReturnOutcomes());
  useScreenReport({cihHistoricalAefiTemporalSaved:historical.enabled&&stored?.str_comment===HISTORICAL_TEMPORAL_NOTE&&aefi.events.some(e=>e.id===eventId),cihHistoricalAefiRetained:historical.enabled&&aefi.events.length===1&&!!stored});
  const provided2014=isSource770(patient.chart)&&record?.id_adverse_event===source770.get().event
  const providedCurrent=currentAefiReturnProvidedRecord(patient.chart,eventId)
  const provided=provided2014||providedCurrent||previousSource
  const locked = provided || record?.stp_record_state === 'SIGNED'
  const y = (k: string) => ticks[k] ?? record?.[k] === 'Y'
  const status = professionalStatus ?? record?.str_recommend_status ?? ''
  const box = (left: number, top: number, w: number, extra?: CSSProperties) => (
    <PBInput style={{ ...R_AT(left, top, w), height: 17, ...extra }} readOnly={locked} />
  )
  const tick = (left: number, top: number, label: string, k: string) => (
    <span style={{ ...R_AT(left, top), lineHeight: '17px' }}><PBCheckbox label={label} checked={y(k)} disabled={locked} onChange={value => setTicks({ ...ticks, [k]: value })} /></span>
  )
  const radio = (left: number, label: string, on: boolean) => (
    <span style={{ ...R_AT(left, 104), lineHeight: '17px' }}><PBRadio name="prof-status" label={label} checked={on} disabled={locked} onChange={() => setProfessionalStatus(label)} /></span>
  )
  return (
    <div style={{ flex: '1 1 auto', display: 'flex', flexDirection: 'column', minHeight: 0, background: 'var(--pb-face)', '--pb-band-h': '22px' } as CSSProperties} data-tutorial-id="host.mois.group.recommendations">
      <div style={{ flex: 'none', border: '1px solid #b6b6b6', borderTop: 0 }}>
        <PBBand>Recommendations for Further Administration</PBBand>
        {previousSource&&<p role="note" style={{margin:6}}>Appendix C documentary closing only. Prior recommendations were already completed as independently supplied in Section10. Clinical recommendation controls are read only; no new recommendation, MHO approval or signing authority is supplied. Save only the source closing text after the same-event local coordinator message is retained.</p>}
        <div style={{ position: 'relative', height: 274, borderTop: '1px solid #b6b6b6' }}>
          {tick(15, 7, 'No Changes to Administration Schedule', 'str_no_change')}
          {tick(287, 7, 'Controlled Setting for Next Administration', 'str_controlled_setting')}
          {tick(15, 26, 'Expert Referral, specify:', 'str_expert_referral')}
          {box(147.5, 26, 125.5)}
          {tick(287, 26, 'No Further Administrations With', 'str_no_immunizations')}
          {box(457, 26, 62)}
          <span style={R_LAB(521, 26)}>, specify:</span>
          {box(570, 26, 156)}
          {tick(15, 45.5, 'Determine Protective Antibody Level', 'str_protective_antibody')}
          {tick(287, 45.5, 'Active Follow-up for Recurrence After Next Administration', 'str_follow_up_aefi')}
          {tick(287, 64.5, 'Other, specify:', 'str_immunization_other')}
          {box(375.5, 64.5, 169)}
          <span style={R_LAB(14, 84)}>Name:</span>
          <PBInput style={{ ...R_AT(115, 84, 678), height: 17 }} readOnly={locked} defaultValue={record?.str_recommend_name ?? ''} />
          <span style={R_LAB(14, 104)}>Professional Status:</span>
          {radio(115, 'MOH/MHO', status === 'MOH/MHO')}
          {radio(205, 'MD', status === 'MD')}
          {radio(295, 'RN', status === 'RN')}
          {radio(385, 'Other, specify:', status === 'Other, specify:')}
          {box(481, 104, 312)}
          <span style={R_LAB(14, 124)}>Comments:</span>
          {/* read only, the box never takes focus: a click is what opens the
              Text Viewer, which is the only way to read past what fits */}
          {previousSource?<PBTextArea style={{...R_AT(115,124,678),height:125}} value={previousClosing} onChange={e=>setPreviousClosing(e.target.value)} readOnly={!previousAllowed} data-tutorial-id="host.mois.field.current-previous-aefi-closing"/>:historical.enabled?<PBTextArea style={{...R_AT(115,124,678),height:125}} value={aefiReturnEnabled()?stored?.str_comment??'':historicalComment} onChange={e=>setHistoricalComment(e.target.value)} readOnly={!historicalReviewer||locked} data-tutorial-id="host.mois.field.historical-aefi-recommendation"/>:<div
            className="pb-field"
            data-tutorial-id="host.mois.field.recommendation-comments"
            onClick={locked ? onOpenText : undefined}
            style={{ ...R_AT(115, 124, 678), height: 125, overflow: 'hidden', whiteSpace: 'pre-wrap', background: locked ? 'var(--pb-face)' : '#fff', cursor: 'default', padding: '2px 4px' }}
          >
            {record?.str_comment ?? ''}
          </div>}
          <span style={R_LAB(14, 251.5)}>Phone:</span>
          {box(115, 251.5, 88)}
          <span style={R_LAB(219, 251.5)}>Ext.:</span>
          {box(244, 251.5, 47)}
          <span style={R_LAB(326, 251.5)}>Date:</span>
          {box(361, 251.5, 83.5)}
        </div>
      </div>
      <div className="pb-row" style={{ flex: 'none', padding: '5px 0 0 1.5px', gap: 0 }}>
        <PBButton style={{ width: 159, minWidth: 0, height: 22, padding: 0 }}>View Recommendation History</PBButton>
        {previousSource&&<PBButton command="current-previous-aefi-save-closing" disabled={!previousAllowed||previousClosing!==PREVIOUS_GIVEN.previousClosing} onClick={()=>saveCurrentPreviousAefiClosing(patient.chart,eventId,previousClosing)}>Save documentary closing</PBButton>}
        {historical.enabled&&<PBButton command="historical-aefi-save-recommendation" disabled={!historicalReviewer||locked||!stored||!historicalComment.trim()} onClick={()=>{if(analyst){saveAefiAnalystNote(patient.chart,eventId,historicalComment);return}if(historical.reviewer&&stored&&aefi.events.some(e=>e.id===eventId))saveAefi(patient.chart,eventId,{str_comment:historicalComment,'cih:recommendation-source':'18284655','cih:recommendation-actor':'supplied-fictional-designated-reviewer'})}}>Save</PBButton>}
        <span className="pb-row__spacer" style={{ flex: '1 1 auto', textAlign: 'center' }}>
          {locked && !provided && <span style={{ color: '#d00' }} data-tutorial-id="host.mois.field.recommendations-locked">Recommendations are LOCKED.</span>}
        </span>
        <PBButton disabled={provided} style={{ width: 157.5, minWidth: 0, height: 22, padding: 0 }}>{previousSource?'Clinical recommendation controls unavailable':provided ? 'Supplied recommendation (read only)' : locked ? 'Unsign Recommendations' : 'Sign Recommendations'}</PBButton>
      </div>
    </div>
  )
}

/* --- Text Viewer ------------------------------------------------------------
   303212 `31645e8c…png`: a grey header naming what is being read ("
   Recommendations - Read Only"), a Text Viewer group box with the whole text
   scrolling inside it, and one Close. */
export function TextViewerWindow({ heading, text, onClose }: { heading: string; text: string; onClose: () => void }) {
  return (
    <StageWindow id={ALLERGY_WINDOWS.textViewer} title="Text Viewer" width={880} height={634} onClose={onClose}
      footer={<><span className="pb-footer__spacer" /><FooterButton primary onClick={onClose} tutorialId="host.mois.command.text-viewer-close">Close</FooterButton><span className="pb-footer__spacer" /></>}>
      <div style={{ background: '#8a8a8a', color: '#fff', fontWeight: 700, fontSize: '1.25em', padding: '3px 8px', flex: 'none' }}>{heading}</div>
      <fieldset className="pb-fieldset pb-fieldset--fill" style={{ margin: '6px 10px 0', flex: '1 1 auto', minHeight: 0, display: 'flex' }}>
        <legend className="pb-fieldset__legend">Text Viewer</legend>
        <div className="pb-field" style={{ flex: '1 1 auto', height: 'auto', minHeight: 0, overflow: 'auto', whiteSpace: 'pre-wrap', background: '#fff', padding: '3px 5px' }} data-tutorial-id="host.mois.field.text-viewer">
          {text}
        </div>
      </fieldset>
    </StageWindow>
  )
}

/* --- Adverse Events: the tabs other than Recommendations -------------------
   Recommendations is the captured one (above). Detail, Agents, Reactions and
   Linked Reaction Risks are screens/AdverseEventWindows.tsx (303131
   `4f7a5861…`, `0d3d5d53…`, `b7ebbce5…`, `10f68120…`). */
export function AdverseEventTab({ tab, record }: { tab: string; record?: MoisRecord }) {
  const win = useScreenWindow()
  if (tab === 'Recommendations') {
    return <RecommendationsPane record={record}
      onOpenText={() => win.open(ALLERGY_WINDOWS.textViewer, { heading: 'Recommendations - Read Only' })} />
  }
  if (tab === 'Agents') return <EventAgentsPane key={record?.id_adverse_event} record={record} />
  if (tab === 'Reactions') return <EventReactionsPane key={record?.id_adverse_event} record={record} />
  if (tab === 'Linked Reaction Risks') {
    return <LinkedRisksPane key={record?.id_adverse_event} record={record}
      onLink={() => win.open(ADVERSE_WINDOWS.linkRisks, { event: record?.id_adverse_event ?? '' })} />
  }
  return <EventDetailPane record={record} />
}

/** Reaction Risks' lower tabs other than Detail: Reactions (evidence/
    MATRIX-R0681-code) and Linked Events (`1a8f753b…`). The report frame
    draws Linked Events through LinkedEventsPane already; its Reactions tab
    comes here for RiskReactionsPane (ClinicalReportView). */
export function ReactionRiskTab({ tab, record }: { tab: string; record?: MoisRecord }) {
  const win = useScreenWindow()
  if (tab === 'Linked Events') {
    return <LinkedEventsPane key={record?.id_allergy} record={record}
      onLink={() => win.open(ADVERSE_WINDOWS.linkEvents, { risk: record?.id_allergy ?? '' })} />
  }
  return <RiskReactionsPane key={record?.id_allergy} record={record} />
}

/* The windows a report folder raises through the frame's by-name switch. */
export function AllergyFolderWindows({ record, onMark }: { record?: MoisRecord; onMark: (what: string, top?: boolean) => void }) {
  const {chart}=usePatient()
  const ix = useAllergyIndex()
  const [reviews] = useFolderReviews('reaction')
  useScreenReport(dental280Outcomes(chart,record))
  useScreenReport({cihHistoricalReactionSaved:historicalClinicalEnabled('reaction2020',chart)&&ix.session.risks.some(r=>!!r.input.agentCode&&Object.values(CIH_AGENT_TERMS).flat().some(t=>t.code===r.input.agentCode&&t.term===r.input.agentTerm)), cihReactionFreeTextAgent:ix.session.risks.some(r=>!r.input.agentCode&&!!r.input.agentTerm),cihReactionEventLinked:ix.session.links.some(l=>ix.session.risks.some(r=>r.id===l.risk)),cihReactionSaved: ix.session.risks.some(risk => !!risk.input.agentCode && !!risk.input.reactions?.[0]?.code), cihAllergyReviewed: reviews.length > 0, cihReactionHistorical: ix.session.risks.some(risk => !!risk.input.stopped), cihReactionMultiple: ix.session.risks.some(risk => risk.input.reactions?.length === 3), cihReactionIntolerance: ix.session.risks.some(risk => risk.input.reactionType === 'Intolerance') })
  const win = useScreenWindow()
  return (
    <>
      {win.is(ALLERGY_WINDOWS.newRisk) && (
        isSource770(chart)&&source770.get().fixture===SOURCE770_FIXTURE?<CihSource770NewRisk onClose={win.close} onSaved={() => { onMark('saved', true); win.close() }} />:<NewReactionRiskWindow onClose={win.close} onSaved={() => { onMark('saved', true); win.close() }} />
      )}
      <AdverseEventWindows win={win} onMark={onMark} />
      {win.is(ADVERSE_WINDOWS.aefi) && (
        <AefiWindow eventId={typeof win.window?.args?.event === 'string' ? win.window.args.event : undefined}
          onClose={win.close} onSaved={(created) => onMark('saved', created)} />
      )}
      {win.is(ALLERGY_WINDOWS.textViewer) && (
        <TextViewerWindow
          heading={typeof win.window?.args?.heading === 'string' ? win.window.args.heading : 'Recommendations - Read Only'}
          text={record?.str_comment ?? ''}
          onClose={win.close}
        />
      )}
    </>
  )
}
