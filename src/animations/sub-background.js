import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import '../components/sub-background.css';
gsap.registerPlugin(ScrollTrigger);

export function createSubBackground(getMotion) {
  let context, root, mode, small;
  const compact=matchMedia('(max-width:800px)');
  function clear(){context?.revert();context=undefined;root=undefined;mode=undefined;}
  function refresh(){
    const section=document.querySelector('.has-sub-background');
    const motion=getMotion();
    if(section===root && motion===mode && small===compact.matches)return;
    clear();if(!section)return;
    root=section;mode=motion;small=compact.matches;
    if(motion==='minimal')return;
    context=gsap.context(()=>{
      const distance=motion==='full' && !small ? 3 : 1;
      gsap.fromTo(section.querySelector('.sub-drift'),{xPercent:-distance,yPercent:1,opacity:.8},
        {xPercent:distance,yPercent:-1,opacity:1,ease:'none',scrollTrigger:{trigger:section,start:'top bottom',end:'bottom top',scrub:motion==='full'?.8:.4,invalidateOnRefresh:true}});
      gsap.fromTo(section.querySelector('.sub-floor'),{scale:1.04,opacity:.7},{scale:1,opacity:1,ease:'none',scrollTrigger:{trigger:section,start:'top bottom',end:'bottom top',scrub:.7}});
      if(motion==='full' && !small)gsap.fromTo(section.querySelector('.sub-shape'),{y:10},{y:-10,ease:'none',scrollTrigger:{trigger:section,start:'top bottom',end:'bottom top',scrub:.8,invalidateOnRefresh:true}});
    });
  }
  compact.addEventListener('change',refresh);
  return {clear,refresh};
}
