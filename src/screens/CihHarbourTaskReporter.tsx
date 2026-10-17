import {harbourTask,harbourTaskSnapshot} from '../data/cih-harbour-task-source'
import {useWorkspaceStore} from '../data/workspaceStore'
import {useWorkspaceExtras} from '../data/workspaceExtras'
import {useScreenReport} from '../host/screen-state'
export function CihHarbourTaskReporter(){harbourTask.use();useWorkspaceStore();useWorkspaceExtras();useScreenReport(harbourTaskSnapshot());return null}
