import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import './original-entry.css';
gsap.registerPlugin(ScrollTrigger);

// Exclusivo da página Original. O contexto desfaz tudo em navegação ou redução de movimento.
export function createOriginalEntry(getMotion) {
  let context, root, level;
  function clear() { context?.revert(); context=undefined; root=undefined; level=undefined; }
  return {
    clear,
    refresh() {
      const entry=document.querySelector('.original-entry');
      const motion=getMotion();
      if (entry===root && motion===level) return;
      clear();
      if (!entry) return;
      root=entry;level=motion;
      if (motion==='minimal') return;
      const product=document.querySelector('.entry-product');
      context=gsap.context(()=>{
        const full=motion==='full';
        gsap.timeline({scrollTrigger:{trigger:entry,start:'top top',end:'bottom top',scrub:full ? .7 : .35,onUpdate:()=>document.querySelector('.adaptive-cursor')?.classList.remove('visible'),invalidateOnRefresh:true}})
          .to(entry.querySelector('.entry-landscape'),{yPercent:full?10:3,scale:1,opacity:.48,ease:'none'},0)
          .to(entry.querySelector('.entry-green-light'),{opacity:0,ease:'none'},0)
          .to(entry.querySelector('.entry-heading'),{y:full?-28:-10,opacity:0,ease:'none'},0);
        gsap.fromTo(product.querySelector('.product-wrap'),
          {opacity:0,y:full?44:18,scale:full?.97:1},
          {opacity:1,y:0,scale:1,ease:'power2.out',scrollTrigger:{trigger:product.querySelector('.product-stage'),start:'top 95%',end:'top 38%',scrub:full?.65:.3,invalidateOnRefresh:true}});
        gsap.fromTo(product.querySelectorAll('.hero-copy > *'),
          {opacity:0,y:full?22:10},
          {opacity:1,y:0,stagger:.09,ease:'power2.out',scrollTrigger:{trigger:product.querySelector('.hero-copy'),start:'top 95%',end:'top 38%',scrub:full?.65:.3,invalidateOnRefresh:true}});
      });
      ScrollTrigger.refresh();
    },
  };
}
