/** Five independently dated source contracts; no patient or production identifier. */
export const SOURCE_BEHAVIOUR_CHART='900240'
export const SOURCE_BEHAVIOUR_FIXTURES={
 'cih-source-measure-order-retention':'measure',
 'cih-source-referral-assignment':'referral',
 'cih-source-org-role-refresh':'orgrole',
 'cih-source-mandatory-226':'mandatory226',
 'cih-source-mandatory-224':'mandatory224',
 'cih-source-joint-code-retention':'joint',
} as const
export type SourceBehaviourKind=typeof SOURCE_BEHAVIOUR_FIXTURES[keyof typeof SOURCE_BEHAVIOUR_FIXTURES]
export const SOURCE_MEASURE_ID='source-original-orderer-240'
export const SOURCE_ORDER_ID='source-original-order-240'
export const SOURCE_MEASURE_ORDERER='TRAINING ORIGINAL TEST ORDERER'
export const SOURCE_ORDER_ORDERER='TRAINING FOLLOW-UP ORDERER'
export const SOURCE_REFERRAL_ASSIGNEE='TRAINING RECEIVING ROLE'
export const SOURCE_ORG_ROLE='ACCESS COORDINATOR'
