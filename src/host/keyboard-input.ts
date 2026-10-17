/** Only structural shortcuts are recorded; ordinary typed content is excluded. */
export function tutorialShortcut(key: string, ctrl: boolean): boolean {
  return ['Enter', 'F2', 'F4', 'F5', 'F8', 'Tab', 'Escape', 'Delete'].includes(key) || (ctrl && ['f', 'a', 't', 'r', 'h'].includes(key.toLowerCase()))
}
