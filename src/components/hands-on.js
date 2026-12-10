import { gsap } from 'gsap';
import { inspectionViews, swipeDirection } from './product-inspector.js';

export function createHandsOn(root,getMotion,onSwipe){
  let gesture,suppressUntil=0;
  function reset(){
    gesture=undefined;
    root.querySelectorAll('.inspectable .photo-slot,#hero .product-wrap').forEach(el=>{gsap.killTweensOf(el);gsap.set(el,{clearProps:'transform,opacity'});});
  }
  function inspect(button){
    const stage=button.closest('.inspectable'),view=inspectionViews[button.dataset.inspect];
    if(!stage || !view)return;
    const photo=stage.querySelector('.photo-slot');
    stage.dataset.inspection=button.dataset.inspect;
    stage.querySelectorAll('[data-inspect]').forEach(el=>el.setAttribute('aria-pressed',String(el===button)));
    gsap.to(photo,{scale:view.scale,yPercent:view.y,xPercent:0,duration:getMotion()==='minimal'?0:.7,ease:'power3.out',overwrite:true});
  }
  root.addEventListener('click',event=>{
    if(performance.now()<suppressUntil && event.target.closest('#hero')){event.preventDefault();event.stopImmediatePropagation();}
  },true);
  root.addEventListener('dragstart',event=>{if(event.target.closest('#hero .product-stage'))event.preventDefault();});
  root.addEventListener('pointerdown',event=>{
    if(event.button!==0 || event.isPrimary===false || document.querySelector('dialog[open]'))return;
    const hero=event.target.closest('#hero');
    if(!hero || !event.target.closest('#scene') || event.target.closest('button,.cta,.hero-copy'))return;
    gesture={id:event.pointerId,x:event.clientX,y:event.clientY,hero,wrap:hero.querySelector('.product-wrap')};
  });
  root.addEventListener('pointermove',event=>{
    if(!gesture || gesture.id!==event.pointerId)return;
    const x=event.clientX-gesture.x,y=event.clientY-gesture.y;
    if(Math.abs(x)<10 || Math.abs(x)<=Math.abs(y)*1.4)return;
    gesture.dragging=true;gesture.hero.setPointerCapture?.(event.pointerId);
    if(event.cancelable)event.preventDefault();
    if(getMotion()!=='minimal')gsap.to(gesture.wrap,{x:Math.max(-28,Math.min(28,x*.18)),rotation:Math.max(-2,Math.min(2,x*.025)),duration:.25,ease:'power2.out',overwrite:true});
  });
  function release(event,cancelled=false){
    if(!gesture || gesture.id!==event.pointerId)return;
    const saved=gesture;gesture=undefined;
    if(saved.dragging)suppressUntil=performance.now()+400;
    gsap.to(saved.wrap,{x:0,rotation:0,duration:getMotion()==='minimal'?0:.5,ease:'power3.out',overwrite:true});
    const direction=cancelled?0:swipeDirection(event.clientX-saved.x,event.clientY-saved.y,saved.hero.clientWidth);
    if(direction)onSwipe(direction);
  }
  root.addEventListener('pointerup',event=>release(event));
  root.addEventListener('pointercancel',event=>release(event,true));
  function settle(){gesture=undefined;root.querySelectorAll('.inspectable [data-inspect][aria-pressed=true]').forEach(inspect);}
  return {inspect,reset,settle};
}
