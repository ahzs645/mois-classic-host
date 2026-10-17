/** Source84884111 / attached MOIS Scheduler Tips: Alt+T then O.
 * O is structural only while the real Action menu is actually open. */
export function mhkStructuralShortcut(key:string,ctrl:boolean,alt:boolean,root:HTMLElement|null):boolean {
 if(ctrl||!root)return false;const letter=key.toLowerCase();
 return alt&&letter==='t'||!alt&&letter==='o'&&root.querySelector('[data-tutorial-id="host.mois.menu.action"]')?.getAttribute('aria-expanded')==='true';
}
