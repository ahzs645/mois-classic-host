import {UniversalSearchDialog} from './CodeLookupDialogs'
import {PROGRAMME_PALLIATIVE_CONDITION} from '../data/cih-programme-source'
/** Exact226624901 term/refset. This transcribes a supplied existing palliative designation. */
export function CihProgrammeConditionLookup({onPick,onClose}:{onPick:()=>void;onClose:()=>void}){return <UniversalSearchDialog systems={['SNOMED-CT']} referenceSets={['PROCEDURE']} checkedSets={['PROCEDURE']} more={false} page={[{term:PROGRAMME_PALLIATIVE_CONDITION.description,category:'PROCEDURE',code:PROGRAMME_PALLIATIVE_CONDITION.code,system:'SNOMED-CT',sets:['PROCEDURE'],alternates:[]}]} onClose={onClose} onPick={onPick}/>}
