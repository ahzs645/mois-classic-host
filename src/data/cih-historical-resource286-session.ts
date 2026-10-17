import {createStore}from './sessionStore'
export const historicalResource286=createStore(()=>({enabled:false,providerKey:'',resourceKey:'',originals:[] as string[],scanOriginals:[]as string[],scanRecords:''}))
export function legacyResource286Only(key:string){const s=historicalResource286.get();return s.enabled&&s.resourceKey===key}
export function legacyResource286ProviderOnly(key:string){const s=historicalResource286.get();return s.enabled&&s.providerKey===key}
