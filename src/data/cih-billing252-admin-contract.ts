export const BILLING252_ADMIN_FIXTURES={'cih-billing252-role-maintain':'maintain','cih-billing252-role-departure':'departure','cih-billing252-role-members':'members'} as const
export type Billing252AdminKind=typeof BILLING252_ADMIN_FIXTURES[keyof typeof BILLING252_ADMIN_FIXTURES]
export const BILLING252_ADMIN_ROLE='RNP ROLE1 TRAINING'
export const BILLING252_ADMIN_OLD_USER='RNP EXISTING TRAINING USER'
export const BILLING252_ADMIN_NEW_USER='RNP NEW TRAINING USER'
export const BILLING252_ADMIN_PATHS=['billing252RoleFieldsSaved','billing252DepartedNurseMspRemoved','billing252RoleMembershipChanged','billing252RoleOriginalRetained'] as const
