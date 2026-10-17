import {createStore} from './sessionStore'
import type {UserRow} from './userManagement'
import {ROLE_LOCATOR_USER,ROLE_LOCATOR_ROLE} from './cih-account-role-locator-contract'
/** Already-existing fictional read-only review account; no user or authority is created. */
export const ROLE_LOCATOR_ACCOUNT:UserRow={display:'ROLE LOCATOR, TRAINING',user:ROLE_LOCATOR_USER,role:ROLE_LOCATOR_ROLE,profiles:'',ovWindow:'0',ovFunctions:'0',ovReports:'0',effective:'2026.09.18',expiry:'',status:'A'}
const profile=createStore(()=>false)
export const enableRoleLocatorSource=()=>profile.set(true)
export const isRoleLocatorSource=()=>profile.get()
export const isRoleLocatorAccount=(row:UserRow)=>isRoleLocatorSource()&&row.user===ROLE_LOCATOR_USER
export function roleLocatorAccountOutcomes(row:UserRow,profiles:string[],saves:number):Record<string,string|boolean|number>{if(!isRoleLocatorAccount(row))return{};return{sourceRoleLocatorAccountOpen:true,sourceRoleLocatorUser:String(row.user),sourceRoleLocatorLiteralRole:String(row.role),sourceRoleLocatorProfilesBlank:profiles.length===0,sourceRoleLocatorNoChanges:saves===0&&row.role===ROLE_LOCATOR_ROLE&&row.profiles===''}}
