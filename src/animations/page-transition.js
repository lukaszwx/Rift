// O navegador conserva a página anterior durante a troca: sem camada preta intermediária.
export function createPageTransition(getMotion, commit, surface=document, fallback=update=>update()) {
  let active,revision=0;
  function clear(){revision++;active?.skipTransition();active=undefined;}
  function navigate(url){
    clear();
    const request=revision;
    if(getMotion()==='minimal'){commit(url);return;}
    if(!surface.startViewTransition){fallback(()=>{if(request===revision)commit(url);});return;}
    active=surface.startViewTransition(()=>{if(request===revision)commit(url);});
    active.finished.catch(()=>{});
  }
  return {navigate,clear};
}
