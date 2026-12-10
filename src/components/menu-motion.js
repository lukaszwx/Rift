import { gsap } from 'gsap';

// Um único timeline: fechar ou navegar interrompe a entrada sem acumular animações.
export function createMenuMotion(getMotion) {
  let timeline;
  function clear() { timeline?.kill(); timeline=undefined; }
  function close(done) {
    const dialog=document.querySelector('#menu-panel');
    clear();
    const finish=()=>{dialog?.close();done?.();};
    if(!dialog?.open || getMotion()==='minimal'){finish();return;}
    timeline=gsap.timeline({onComplete:finish})
      .to(dialog.querySelectorAll('nav a'),{opacity:0,y:-10,duration:.16,stagger:.025},0)
      .to(dialog,{opacity:0,x:24,duration:.28,ease:'power2.in'},.04);
  }
  function open(dialog) {
    clear();
    gsap.set([dialog,...dialog.querySelectorAll('nav a')],{clearProps:'opacity,transform'});
    dialog.oncancel=event=>{event.preventDefault();close();};
    dialog.onclick=event=>{if(event.target===dialog){const r=dialog.getBoundingClientRect();if(event.clientX<r.left || event.clientX>r.right || event.clientY<r.top || event.clientY>r.bottom)close();}};
    if(getMotion()==='minimal')return;
    timeline=gsap.timeline()
      .fromTo(dialog,{opacity:0,x:40},{opacity:1,x:0,duration:.55,ease:'power3.out',clearProps:'opacity,transform'})
      .fromTo(dialog.querySelectorAll('nav a'),{opacity:0,y:28},{opacity:1,y:0,duration:.55,stagger:.07,ease:'power3.out',clearProps:'opacity,transform'},.12);
  }
  function settle(){clear();const d=document.querySelector('#menu-panel');if(d?.open)gsap.set([d,...d.querySelectorAll('nav a')],{clearProps:'opacity,transform'});}
  return {open,close,clear,settle};
}
